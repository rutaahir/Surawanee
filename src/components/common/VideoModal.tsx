import React from 'react';
import { X, Play, Clock, User, Sparkles } from 'lucide-react';
import { VideoItem } from '../../types';
import { useAppLanguage } from '../../context/LanguageContext';

interface VideoModalProps {
  isOpen?: boolean;
  video: VideoItem | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, video, onClose }) => {
  const { lang } = useAppLanguage();
  if (isOpen === false || !video) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FCFAF7] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#D49622]/40"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#651728] via-[#883008] to-[#651728] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-[#F8EFD3]">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{video.category}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Real YouTube Video Player Screen */}
        <div className="relative aspect-video bg-black overflow-hidden">
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&modestbranding=1`}
            title={video.titleEn}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        {/* Video description */}
        <div className="p-5 sm:p-6 bg-[#FAF7F2]">
          <h3 className="text-lg font-serif font-bold text-[#221D18] mb-2">
            {lang === 'mr' ? video.titleMr : video.titleEn}
          </h3>
          <p className="text-sm text-[#5C5348] leading-relaxed">
            {lang === 'mr' ? video.descriptionMr : video.descriptionEn}
          </p>

          <div className="mt-4 pt-3 border-t border-[#E3D9C4] flex items-center justify-between text-xs text-[#736B61]">
            <span>Surawanee Dnyanmandir Audio-Visual Archive</span>
            <a
              href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
              target="_blank"
              rel="noreferrer"
              className="text-[#C85413] hover:underline font-semibold flex items-center gap-1"
            >
              <span>{lang === 'mr' ? 'यूट्यूब चॅनेलवर पहा' : 'Watch on Official YouTube'}</span>
              <span className="text-sm font-bold">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
