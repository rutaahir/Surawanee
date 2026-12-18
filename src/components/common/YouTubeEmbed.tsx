import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';

const API_BASE = (import.meta as any).env?.VITE_API_BASE_URL || '';

interface EmbedStatus {
  embeddable: boolean;
  reason?: string | null;
}

const statusCache = new Map<string, EmbedStatus>();
const pendingIds = new Set<string>();
const subscribers = new Map<string, Set<() => void>>();
let batchTimer: ReturnType<typeof setTimeout> | null = null;

function notifySubscribers(id: string) {
  const subs = subscribers.get(id);
  if (subs) {
    subs.forEach(cb => cb());
  }
}

async function flushBatch() {
  batchTimer = null;
  const ids = Array.from(pendingIds);
  pendingIds.clear();
  if (ids.length === 0) return;

  try {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const params = new URLSearchParams({
      ids: ids.join(','),
      origin,
    });
    const res = await fetch(`${API_BASE}/api/video-embed-status?${params.toString()}`, {
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const statuses: Record<string, EmbedStatus> = data?.statuses || {};

    ids.forEach(id => {
      statusCache.set(id, statuses[id] ?? { embeddable: true, reason: null });
      notifySubscribers(id);
    });
  } catch {
    // Fail open when backend is unreachable; iframe postMessage listener still guards runtime errors
    ids.forEach(id => {
      statusCache.set(id, { embeddable: true, reason: null });
      notifySubscribers(id);
    });
  }
}

/** Pre-fetch YouTube embed playability statuses in one batched request. */
export function prefetchVideoEmbedStatuses(ids: string[]) {
  let queued = false;
  ids.forEach(id => {
    if (id && !statusCache.has(id) && !pendingIds.has(id)) {
      pendingIds.add(id);
      queued = true;
    }
  });
  if (queued && !batchTimer) {
    batchTimer = setTimeout(flushBatch, 20);
  }
}

interface YouTubeEmbedProps {
  youtubeId: string;
  title: string;
  thumbnail?: string;
  speaker?: string;
  autoplay?: boolean;
  className?: string;
}

/**
 * Resilient YouTube embed wrapper that verifies embed playability under the
 * current host/origin and falls back to an interactive YouTube thumbnail card
 * when YouTube blocks embedding (e.g., for certain videos on bare IP URLs).
 */
export const YouTubeEmbed: React.FC<YouTubeEmbedProps> = ({
  youtubeId,
  title,
  thumbnail,
  speaker = 'Surawanee Thane',
  autoplay = false,
  className = '',
}) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [status, setStatus] = useState<EmbedStatus | null>(() => statusCache.get(youtubeId) ?? null);
  const [runtimeBlocked, setRuntimeBlocked] = useState(false);
  const [thumbFallback, setThumbFallback] = useState(false);

  useEffect(() => {
    setRuntimeBlocked(false);
    setThumbFallback(false);

    const cached = statusCache.get(youtubeId);
    if (cached) {
      setStatus(cached);
      return;
    }

    setStatus(null);
    let subs = subscribers.get(youtubeId);
    if (!subs) {
      subs = new Set();
      subscribers.set(youtubeId, subs);
    }
    const update = () => {
      const next = statusCache.get(youtubeId);
      if (next) setStatus(next);
    };
    subs.add(update);
    prefetchVideoEmbedStatuses([youtubeId]);

    return () => {
      subs?.delete(update);
    };
  }, [youtubeId]);

  // Runtime fallback via YouTube IFrame postMessage API (enablejsapi=1)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!event.origin.includes('youtube.com') && !event.origin.includes('youtube-nocookie.com')) {
        return;
      }
      if (iframeRef.current && event.source !== iframeRef.current.contentWindow) {
        return;
      }
      try {
        const payload = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (payload?.event === 'onError' && [2, 5, 100, 101, 150, 153].includes(Number(payload.info))) {
          statusCache.set(youtubeId, { embeddable: false, reason: 'Video unavailable for embed' });
          setRuntimeBlocked(true);
        }
      } catch {
        // Ignore non-JSON postMessages
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [youtubeId]);

  const watchUrl = `https://www.youtube.com/watch?v=${youtubeId}`;
  const thumbSrc = thumbFallback
    ? `https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg`
    : thumbnail || `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;

  const isEmbeddable = status?.embeddable !== false && !runtimeBlocked;

  // Show interactive YouTube card when embedding is blocked (or while status check resolves)
  if (!status || !isEmbeddable) {
    return (
      <a
        href={watchUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch ${title} on YouTube`}
        className={`relative block w-full h-full bg-stone-950 overflow-hidden group/yt ${className}`}
      >
        <img
          src={thumbSrc}
          alt={title}
          onError={() => {
            if (!thumbFallback) setThumbFallback(true);
          }}
          className="w-full h-full object-cover opacity-90 group-hover/yt:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/55" />

        {/* Top bar matching YouTube player header */}
        <div className="absolute top-3 left-3 right-3 flex items-center gap-2.5 text-white">
          <div className="w-8 h-8 rounded-full bg-[#651728] border border-white/30 flex items-center justify-center text-[11px] font-serif font-bold shrink-0">
            ॐ
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-medium text-white truncate drop-shadow">{title}</p>
            <p className="text-[11px] text-white/80 truncate">{speaker}</p>
          </div>
        </div>

        {/* Center YouTube Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          {!status ? (
            <div className="w-14 h-10 rounded-xl bg-black/70 border border-white/20 flex items-center justify-center animate-pulse">
              <Play className="w-6 h-6 text-white fill-white ml-0.5" />
            </div>
          ) : (
            <div className="w-16 h-11 rounded-2xl bg-[#FF0000] group-hover/yt:bg-[#CC0000] text-white flex items-center justify-center shadow-2xl group-hover/yt:scale-110 transition-all">
              <Play className="w-7 h-7 fill-white ml-0.5" />
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          {status && !isEmbeddable && (
            <span className="text-[10px] sm:text-[11px] px-2.5 py-1 rounded bg-black/75 text-amber-200 border border-white/15 backdrop-blur-xs">
              Plays directly on YouTube
            </span>
          )}
          <span className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-black/85 text-white text-xs font-semibold border border-white/15 group-hover/yt:bg-[#FF0000] transition-colors">
            <span>Watch on YouTube</span>
            <ExternalLink className="w-3 h-3" />
          </span>
        </div>
      </a>
    );
  }

  const embedParams = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    enablejsapi: '1',
  });
  if (autoplay) embedParams.set('autoplay', '1');

  return (
    <iframe
      ref={iframeRef}
      src={`https://www.youtube.com/embed/${youtubeId}?${embedParams.toString()}`}
      title={title}
      className={`w-full h-full border-0 ${className}`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      onLoad={() => {
        try {
          iframeRef.current?.contentWindow?.postMessage(
            JSON.stringify({ event: 'listening' }),
            'https://www.youtube.com'
          );
        } catch {
          // Cross-origin postMessage best-effort
        }
      }}
    />
  );
};
