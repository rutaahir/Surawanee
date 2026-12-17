import { Course, CommitteeMember, TimelineEvent, TrustEvent, GalleryItem, VideoItem, AudioItem, DocumentItem, Shloka, Category, EnrollmentRecord, InquiryRecord } from '../types';

export const PRIMARY_PHONE = '+91 99672 21246';

export const SECONDARY_PHONE = '+91 90296 76370';
export const SECONDARY_PHONE_NOTE = '+91 90296 76370'; // Note: Found in About Us footer on archival site
export const PRIMARY_EMAIL = 'info@surawanee.org';
export const CONTACT_PERSON = 'Rutuja Velankar';

export const LOGO_PRIMARY = 'https://www.surawanee.org/wp-content/uploads/2022/08/Surawani_new_logo-e1660680365439.png';
export const LOGO_SECONDARY = '/trust-logo.png';

export const HERO_SHLOKA: Shloka = {
  sanskrit: 'संस्कृताध्ययनेनैव संस्कृतेः प्रसरो भवेत् ।\nतस्मात्संस्कृतभाषायाः प्रसारो ध्येयमस्तु नः ||',
  transliteration: 'Saṁskṛtādhyayanenaiva saṁskṛteḥ prasaro bhavet |\nTasmātsaṁskṛtabhāṣāyāḥ prasāro dhyeyamastu naḥ ||',
  meaningEn: 'Only through the study of Sanskrit can culture spread. Therefore, the propagation of the Sanskrit language shall be our supreme goal.',
  meaningMr: 'संस्कृताच्या अध्ययनानेच संस्कृतीचा प्रसार होईल. म्हणूनच संस्कृत भाषेचा प्रसार हेच आमचे ध्येय असावे.',
  source: '— Surawanee Sanskrit Motto Verse'
};

export const MOTTO_SHLOKA: Shloka = {
  sanskrit: 'विद्या ददाति विनयं विनयाद्याति पात्रताम्।\nपात्रत्वाद्धनमाप्नोति धनाद्धर्मं ततः सुखम्॥',
  transliteration: 'Vidyā dadāti vinayaṁ vinayādyāti pātratām |\nPātratvāddhanamāpnoti dhanāddharmaṁ tataḥ sukham ||',
  meaningEn: 'True knowledge imparts humility; from humility comes worthiness; from worthiness comes prosperity; from prosperity comes righteous conduct, and from righteousness follows everlasting peace.',
  meaningMr: 'ज्ञान विनम्रता देते, नम्रतेतून पात्रता येते, पात्रतेतून संपत्ती प्राप्त होते, संपत्तीतून सत्कार्य घडते आणि त्यामुळे शाश्वत सुख मिळते.',
  source: '— Hitopadesha'
};

export const TRUST_INFO = {
  nameEn: 'Surawanee Dyan Mandir',
  nameHeading: 'SURAWANEE',
  subtitle: 'DNYANMANDIR',
  nameMr: 'सुरवाणी ज्ञानमंदिर',
  taglineEn: 'Sanskrit School (Pathashala) & Cultural Trust (Est. 1958)',
  taglineMr: 'संस्कृत पाठशाळा व शैक्षणिक संस्था (स्थापना १९५८)',
  estDate: '15th August 1958',
  estYear: 1958,
  regNo: 'Registration No E-225 Thane',
  regOrder: 'Amended order no 2182 dated 1st March 1975 of Assistant Charity Commissioner, Nashik Region, Nashik.',
  foundingStatement: 'The Organization was founded on 15th August 1958 to promote and enhance the interest in the Sanskrit Language. The organization is a Charitable Trust registered under the amended order no 2182 dated 1st March 1975 of Assistant Charity Commissioner, Nashik Region, Nashik. (Registration No E-225 Thane)',
  foundingStatementMr: 'संस्कृत भाषेविषयीची आवड वाढवण्यासाठी आणि तिचा प्रसार करण्यासाठी १५ ऑगस्ट १९५८ रोजी या संस्थेची स्थापना करण्यात आली. ही संस्था सहाय्यक धर्मादाय आयुक्त, नाशिक विभाग, नाशिक यांच्या १ मार्च १९७५ च्या सुधारित आदेश क्र. २१८२ अन्वये नोंदणीकृत धर्मादाय ट्रस्ट आहे. (नोंदणी क्र. ई-२२५ ठाणे)',
  addressEn: 'Surawanee Dyan Mandir, 3rd Flr Padma Niwas, Ram Maruti Cross Lane, Naupada, Thane 400602, Maharashtra – India',
  addressMr: 'सुरवाणी ज्ञानमंदिर, ३ रा मजला, पद्म निवास, राम मारुती क्रॉस लेन, नौपाडा, ठाणे ४००६०२, महाराष्ट्र – भारत',
  phone: PRIMARY_PHONE,
  phoneRaw: '+919967221246',
  secondaryPhoneNote: SECONDARY_PHONE_NOTE,
  contactPerson: CONTACT_PERSON,
  email: PRIMARY_EMAIL,
  coordinates: {
    lat: 19.1896,
    lng: 72.9697
  },
  taxExemption: 'Donations eligible for 80G Tax Exemption (U/S 80G of Income Tax Act)',
  hoursEn: 'Monday – Saturday: 9:00 AM – 7:30 PM | Sunday: 9:00 AM – 1:00 PM',
  hoursMr: 'सोमवार ते शनिवार: स. ९:०० ते सायं. ७:३० | रविवार: स. ९:०० ते दु. १:००'
};

export const CATEGORIES: Category[] = [
  {
    id: 'paurohitya',
    titleEn: 'Paurohitya Track',
    titleMr: 'पौरोहित्य वर्ग',
    type: 'course',
    descriptionEn: 'Priest training, ritual ceremonies, pujas, and Vedic rites',
    descriptionMr: 'पौरोहित्य प्रशिक्षण, पूजाविधी व शास्त्रोक्त संस्कार'
  },
  {
    id: 'other-courses',
    titleEn: 'Other Courses',
    titleMr: 'इतर अभ्यासक्रम',
    type: 'course',
    descriptionEn: 'General Sanskrit learning, language vargs, and teacher training',
    descriptionMr: 'सामान्य संस्कृत शिक्षण व इतर वर्ग'
  },
  {
    id: 'language',
    titleEn: 'Sanskrit Language',
    titleMr: 'संस्कृत भाषा',
    type: 'course',
    descriptionEn: 'Grammar, conversation, literature and foundation classes',
    descriptionMr: 'व्याकरण, संभाषण व भाषा परिचय वर्ग'
  },
  {
    id: 'sanskar',
    titleEn: 'Sanskar Varg',
    titleMr: 'संस्कार वर्ग',
    type: 'course',
    descriptionEn: 'Value education, shlokas, and cultural heritage for kids',
    descriptionMr: 'मुलांसाठी संस्कार, श्लोक व मूल्यांचे धडे'
  },
  {
    id: 'teachers-training',
    titleEn: 'Teachers Training',
    titleMr: 'शिक्षक प्रशिक्षण',
    type: 'course',
    descriptionEn: 'Pedagogy and advanced teaching methodologies for Sanskrit tutors',
    descriptionMr: 'संस्कृत शिक्षकांसाठी अध्यापन कौशल्ये'
  },
  {
    id: 'paurohitya-media',
    titleEn: 'Paurohitya Media',
    titleMr: 'पौरोहित्य साहित्य',
    type: 'knowledge',
    descriptionEn: 'Audio chants, ritual demonstration videos, and puja manuals',
    descriptionMr: 'पूजाविधी ध्वनी, व्हिडिओ व साहित्य'
  },
  {
    id: 'audio-recitations',
    titleEn: 'Audio Recitations',
    titleMr: 'ध्वनी फीती (Audio)',
    type: 'knowledge',
    descriptionEn: 'Authentic Veda mantras, Stotras, and pronunciation guides',
    descriptionMr: 'वेद मंत्रोच्चार, स्तोत्र पठण व शुद्ध उच्चार'
  },
  {
    id: 'video-lectures',
    titleEn: 'Video Lectures',
    titleMr: 'व्हिडिओ वर्ग',
    type: 'knowledge',
    descriptionEn: 'Recorded lectures, webinars, and event broadcasts',
    descriptionMr: 'व्याख्याने, व्हिडिओ पाठ व सोहळे'
  },
  {
    id: 'study-docs',
    titleEn: 'Study Material & PDFs',
    titleMr: 'अभ्यास साहित्य व पुस्तके',
    type: 'knowledge',
    descriptionEn: 'Downloadable PDF reference guides, research papers, and manuscripts',
    descriptionMr: 'अभ्यासक्रम मार्गदर्शिका, ई-पुस्तके व हस्तलिखिते'
  }
];

export const FOUNDER_INFO = {
  nameEn: 'Sanskrut Choodamani Raghunath Ganesh Parashtekar',
  nameMr: 'संस्कृत चूडामणी रघुनाथ गणेश पराष्टेकर',
  titleEn: 'Founder & Visionary Acharya',
  titleMr: 'संस्थापक आचार्य व प्रेरणास्थान',
  bioEn: 'The organization was founded by Sanskrut Choodamani Raghunath Ganesh Parashtekar on 15th August 1958 to foster, preserve, and propagate Sanskrit education for all generations.',
  bioMr: 'संस्कृत चूडामणी रघुनाथ गणेश पराष्टेकर यांनी १५ ऑगस्ट १९५८ रोजी सर्व पिढ्यांमध्ये संस्कृत शिक्षणाचा प्रसार करण्यासाठी सुरवाणीची स्थापना केली.',
  photo: '/Sanskrit-Choodamani-Raghunath-Ganesh-Parashtekar-updraft-pre-smush-original.png'
};

export const ABOUT_EXACT_TEXT = {
  p1: 'Surawanee Dnyan Mandir is a Sanskrut School (Pathashala) affiliated to The Sanskrut Language Broadcasting Assembly, Thane (संस्कृत भाषा प्रसरिणी सभा, ठाणे). It is a government recognized Sanskrut Pathashala. For the last 6 decades Surawanee has been in operation, running classes from school-going children to senior citizens.',
  p2: 'Surawanee conducts a Subhashit Pathan competition for school-going children; together with Thane College Arts Division it conducts a Bhagvat Geeta Chanting Competition for college students; and with Deen Dayal Prerana Kendra it conducts an interschool Stotra Pathan competition.',
  p3: 'Surawanee also conducts Paurohitya classes covering Stotra Pathan, Shodashopachar Pooja, Ganapati Pooja, and Satyanarayan Pooja, with online classes planned for students based outside India.',
  p4: 'The organization was founded by Sanskrut Choodamani Raghunath Ganesh Parashtekar.',
  p5: "Surawanee began on the first floor Sabhamandap of Shree Kaupineshwar Mandir, Thane (built during the Shilahar Dynasty), and had to relocate when the temple was renovated. Teacher Mr. Mukund Damle took enormous effort to secure Surawanee's own premises, now located in the main part of Thane city.",
  p6: 'Past Presidents/Vice-Presidents/Committee Members include: Dr. V B Pandit, S V Kulkarni, Bhau Apte, Bhatakhande, D K Soman, Medha Soman.',
  p7: 'Alongside Sanskrit, subjects like Mathematics, English, and Science were taught honorarily by dedicated teachers — remembered fondly are Damle Sir and Athalye Sir for English. Mrs. Nandedkar served as Pradhanacharya (Principal) for 30 years, through a period of changing education policy.'
};

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: 'c1',
    nameEn: 'Dr. V B Pandit',
    nameMr: 'डॉ. व्ही. बी. पंडित',
    roleEn: 'Past President / Leadership',
    roleMr: 'माजी अध्यक्ष',
    qualification: 'Eminent Sanskrit Scholar & Educationist',
    bioEn: 'Distinguished scholar who guided Surawanee Dnyan Mandir during crucial decades of institution building in Thane.',
    bioMr: 'सुरवाणी ज्ञानमंदिरच्या स्थापनेतील व विकासातील प्रमुख मार्गदर्शक.',
    photo: '/Photos/Shantaram-Apte-former-Adhyaksha-Sanman-e1660834164874-480x270.jpg'
  },
  {
    id: 'c2',
    nameEn: 'S V Kulkarni',
    nameMr: 'एस. व्ही. कुलकर्णी',
    roleEn: 'Past Vice-President / Trustee',
    roleMr: 'माजी उपाध्यक्ष / विश्वस्त',
    qualification: 'Senior Sanskritist & Administrator',
    bioEn: 'Dedicated leadership expanding the Sanskrit Pathashala network and student welfare programs.',
    bioMr: 'संस्कृत पाठशाळेच्या विस्तारासाठी महत्त्वपूर्ण योगदान देणारे ज्येष्ठ कार्यकर्ते.',
    photo: '/Photos/Shantaram-Apte-Sanman-e1660833908526-480x270.jpg'
  },
  {
    id: 'c3',
    nameEn: 'Bhau Apte',
    nameMr: 'भाऊ आपटे',
    roleEn: 'Past Committee Member & Mentor',
    roleMr: 'माजी समिती सदस्य व मार्गदर्शक',
    qualification: 'Advocate & Cultural Patron',
    bioEn: 'Guiding legal, constitutional, and governance affairs of the charitable trust.',
    bioMr: 'ट्रस्टच्या कायदेशीर व सामाजिक उपक्रमांचे मार्गदर्शक.',
    photo: '/Photos/pradhanacharya-Sanman-480x360.jpg'
  },
  {
    id: 'c4',
    nameEn: 'Bhatakhande',
    nameMr: 'भातखंडे',
    roleEn: 'Past Committee Member',
    roleMr: 'माजी समिती सदस्य',
    qualification: 'Classical Sanskrit Educator',
    bioEn: 'Pillar of curriculum development and traditional Sanskrit chanting pedagogy.',
    bioMr: 'पारंपरिक संस्कृत अध्यापन व स्तोत्र पाठणाचे आधारस्तंभ.',
    photo: '/Photos/Surawanee_Paurohitya-Varg-1-updraft-pre-smush-original.jpg'
  },
  {
    id: 'c5',
    nameEn: 'D K Soman',
    nameMr: 'डी. के. सोमन',
    roleEn: 'Past Committee Leader & Patron',
    roleMr: 'माजी समिती प्रमुख',
    qualification: 'Renowned Thane Scholar',
    bioEn: 'Instrumental in establishing the interschool Sanskrit competitions in Thane district.',
    bioMr: 'ठाणे जिल्ह्यातील आंतरशालेय संस्कृत स्पर्धांचे आयोजन करणारे प्रमुख नेते.',
    photo: '/Photos/Surwanee_competition_8-scaled-updraft-pre-smush-original.jpg'
  },
  {
    id: 'c6',
    nameEn: 'Medha Soman',
    nameMr: 'मेधा सोमन',
    roleEn: 'Committee Member & Academician',
    roleMr: 'समिती सदस्या व शिक्षणतज्ज्ञ',
    qualification: 'M.A. Sanskrit Literature',
    bioEn: 'Dedicated to women Sanskrit education and cultural outreach in Thane.',
    bioMr: 'संस्कृत साहित्य प्रचार व महिला वर्गांसाठी मार्गदर्शक.',
    photo: '/Photos/Teachers-Training-2-updraft-pre-smush-original.jpg'
  },
  {
    id: 'c7',
    nameEn: 'Mrs. Nandedkar',
    nameMr: 'श्रीमती नांदेडकर',
    roleEn: 'Pradhanacharya (Principal for 30 Years)',
    roleMr: 'प्रधानाचार्या (३० वर्षे सेवा)',
    qualification: 'Veteran Sanskrit Principal & Acharya',
    bioEn: 'Served as Pradhanacharya (Principal) for 30 distinguished years through changing educational policies with unwavering dedication.',
    bioMr: 'बदलत्या शिक्षण धोरणांच्या काळात सलग ३० वर्षे मुख्याध्यापिका म्हणून सुरवाणीचे नेतृत्व करणाऱ्या निष्ठावंत आचार्या.',
    photo: '/Photos/Pradhanacharya-Manapatra-updraft-pre-smush-original.jpg'
  },
  {
    id: 'c8',
    nameEn: 'Mr. Mukund Damle',
    nameMr: 'श्री. मुकुंद दामले',
    roleEn: 'Foundational Teacher & Estate Architect',
    roleMr: 'ज्येष्ठ शिक्षक व वास्तू शिल्पकार',
    qualification: 'Dedicated Honorary Teacher',
    bioEn: 'Took enormous effort to secure Surawanee’s own premises at Padma Niwas in central Thane after relocation from Kaupineshwar Mandir.',
    bioMr: 'कौपिनेश्वर मंदिरातील स्थलांतरानंतर ठाण्यातील सध्याच्या स्वतःच्या वास्तूसाठी (पद्म निवास) अथांग परिश्रम घेणारे शिक्षक.',
    photo: '/Photos/Surawanee_new_location-updraft-pre-smush-original.png'
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1958',
    titleEn: 'Founding at Shree Kaupineshwar Mandir',
    titleMr: 'कौपिनेश्वर मंदिर सभागृहात स्थापना',
    descriptionEn: 'Founded on 15th August 1958 by Sanskrut Choodamani Raghunath Ganesh Parashtekar on the 1st floor Sabhamandap of historic Shree Kaupineshwar Mandir, Thane (built during the Shilahar Dynasty).',
    descriptionMr: '१५ ऑगस्ट १९५८ रोजी संस्कृत चूडामणी रघुनाथ गणेश पराष्टेकर यांनी शिलाहारकालीन कौपिनेश्वर मंदिराच्या पहिल्या मजल्यावरील सभामंडपात सुरवाणीची स्थापना केली.'
  },
  {
    year: '1975',
    titleEn: 'Official Trust Registration',
    titleMr: 'धर्मादाय आयुक्त अधिकृत नोंदणी',
    descriptionEn: 'Registered under amended order no 2182 dated 1st March 1975 of Assistant Charity Commissioner, Nashik Region (Registration No E-225 Thane).',
    descriptionMr: '१ मार्च १९७५ रोजी सहाय्यक धर्मादाय आयुक्त नाशिक यांच्या आदेश क्र. २१८२ अन्वये अधिकृत नोंदणी (क्र. ई-२२५ ठाणे).'
  },
  {
    year: '1980s',
    titleEn: 'Acquisition of Padma Niwas Premises',
    titleMr: 'पद्म निवास स्वतःच्या वास्तूत स्थलांतर',
    descriptionEn: 'When Kaupineshwar Mandir underwent renovation, Teacher Mr. Mukund Damle led monumental efforts to secure Surawanee’s own permanent premises at 3rd Floor, Padma Niwas, Ram Maruti Cross Lane, Naupada, Thane.',
    descriptionMr: 'मंदिराच्या जीर्णोद्धारानंतर श्री. मुकुंद दामले यांच्या प्रयत्नांतून राम मारुती क्रॉस लेन, नौपाडा येथे स्वतःची वास्तू प्राप्त झाली.'
  },
  {
    year: '1960s – 1990s',
    titleEn: 'Three Decades of Leadership by Mrs. Nandedkar',
    titleMr: 'श्रीमती नांदेडकर यांच्या नेतृत्वाखाली ३० वर्षे',
    descriptionEn: 'Mrs. Nandedkar served as Pradhanacharya for 30 years, alongside honorary teachers like Damle Sir and Athalye Sir teaching English, Mathematics, and Science.',
    descriptionMr: 'श्रीमती नांदेडकर यांनी ३० वर्षे प्रधानाचार्या म्हणून धुरा सांभाळली; दामले सर व अथाल्ये सर यांनी मानद अध्यापन केले.'
  },
  {
    year: 'Present',
    titleEn: '6 Decades of Continuous Sanskrit Education',
    titleMr: '६ दशकांची अखंड संस्कृत ज्ञानगंगा',
    descriptionEn: 'Affiliated to The Sanskrut Language Broadcasting Assembly, Thane (संस्कृत भाषा प्रसरिणी सभा, ठाणे), running classes from school children to senior citizens.',
    descriptionMr: 'संस्कृत भाषा प्रसरिणी सभा, ठाणे संलग्नित, शालेय विद्यार्थ्यांपासून ते ज्येष्ठ नागरिकांपर्यंत अखंड ज्ञानदान.'
  }
];

export const COURSES: Course[] = [
  {
    id: 'stotra-pathan',
    titleEn: 'Stotra Pathan',
    titleMr: 'स्तोत्र पठण',
    category: 'paurohitya',
    categoryLabelEn: 'Paurohitya',
    categoryLabelMr: 'पौरोहित्य',
    subtitleEn: 'Master authentic Shastric pronunciation, rhythmic cadence, and the spiritual purpose of sacred Stotras.',
    subtitleMr: 'पूजा विधी आणि स्तोत्रांचे शुद्ध उच्चारण, लय व अध्यात्मिक ज्ञान.',
    descriptionEn: 'In Sanskrit, every syllable is a bridge to the divine—making clarity, accurate pronunciation, and rhythmic cadence essential. Guided personally by experienced Gurus, our Stotra Pathan course teaches not only how each Stotra is chanted, but also when and why it is recited. Learners receive individual attention along with curated audio recordings and pronunciation-marked study sheets, covering timeless hymns such as the Shiv Mahimna Stotra and Durga Saptashati.',
    descriptionMr: 'संस्कृत भाषेत शब्दांचे उच्चारण अत्यंत महत्त्वाचे आहे. योग्य गुरूंकडून स्तोत्रांचे शुद्ध, स्पष्ट आणि लयबद्ध उच्चारण शिकणे आवश्यक आहे. या वर्गात केवळ उच्चार नव्हे तर स्तोत्र कधी व कोणत्या हेतूने म्हणावे याचेही मार्गदर्शन केले जाते. शिव महिम्न स्तोत्र, दुर्गा सप्तशती इत्यादी विशिष्ट स्तोत्रांचा यात समावेश आहे.',
    level: 'Beginner',
    duration: '10 Weeks',
    totalLessons: 0,
    totalHours: '20+ Hours',
    mode: 'Classroom (Thane)',
    fee: 'Free',
    isFreeOrSubsidized: true,
    thumbnail: '/Photos/Surawanee_Paurohitya-Ganesh-Pooja-e1660834393968-updraft-pre-smush-original.jpg',
    upcomingBatch: 'Batch Announcements (Inquire at Padma Niwas Campus)',
    prerequisites: [
      'Interest in Sanskrit Stotra recitation and correct pronunciation',
      'Open to all levels (School children, youth, and senior citizens)'
    ],
    learningOutcomes: [
      'Clarity, perfect pronunciation and rhythmic cadence of sacred Stotras',
      'Understanding when and why each specific Stotra is chanted in daily life & Pujas',
      'Detailed study of specific texts like Shiv Mahimna Stotra and Durga Saptashati'
    ],
    certificateProvided: true,
    featured: true,
    instructor: {
      name: 'Surawanee Faculty Council',
      titleEn: 'Senior Faculty & Sanskrit Acharyas',
      titleMr: 'संस्कृत प्राध्यापक व तज्ज्ञ',
      credentials: 'Surawanee Dnyanmandir Faculty Council',
      avatar: '/Photos/Surawanee_Paurohitya-Varg-1-updraft-pre-smush-original.jpg'
    },
    modules: [
      {
        id: 'stotra-m1',
        titleEn: 'Strot Uchharan Margdarshan (स्तोत्र उच्चारण मार्गदर्शन)',
        titleMr: 'स्तोत्र उच्चारण मार्गदर्शन',
        duration: 'Module 1',
        description: 'Guidance on correct tongue placement, vowel resonance, and clarity rules.',
        topics: [
          'Phonetic foundation and clarity rules',
          'Vowel and consonant articulation guide',
          'Sanskrit Akshara Uchharana techniques',
          'Common pronunciation mistakes correction'
        ]
      },
      {
        id: 'stotra-m2',
        titleEn: 'Strot Pathan (स्तोत्र पठण) - audio',
        titleMr: 'स्तोत्र पठण (ध्वनी मुद्रिका)',
        duration: 'Module 2',
        description: 'Audio-guided recitation of selected Stotras including Shiv Mahimna & Durga Saptashati.',
        topics: [
          'Rhythmic chanting audio tracks',
          'Step-by-step recitation loops',
          'Shiv Mahimna Stotra practice',
          'Durga Saptashati & Devi Stuti recitation'
        ]
      }
    ]
  },
  {
    id: 'prashikshan-varg-pratham-star',
    titleEn: 'Prashikshan Varg (Pratham Star)',
    titleMr: 'प्रशिक्षण वर्ग (प्रथम स्तर)',
    category: 'paurohitya',
    categoryLabelEn: 'Paurohitya',
    categoryLabelMr: 'पौरोहित्य',
    subtitleEn: 'Your gateway to Shastric Paurohitya—mastering Shodashopachar Puja, Ganesh Sthapana, and Satyanarayan Vidhi.',
    subtitleMr: 'पौरोहित्य आणि वैदिक कर्मकांड विधींचा प्रथम स्तर पायाभूत वर्ग.',
    descriptionEn: 'Rooted in the growing desire to perform sacred household and community rituals strictly as prescribed in the Shastras, Prashikshan Varg (Pratham Satra) builds a rock-solid foundation in Paurohitya. Students learn the accurate pronunciation of essential Stotras alongside the complete Shodashopachar Puja, Ganesh Sthapana Puja, and Satyanarayan Puja—equipping them to lead rituals confidently at both home and society gatherings. New batches commence regularly at the auspicious onset of Shravan month.',
    descriptionMr: 'पौरोहित्य वर्गाचा पहिला टप्पा. शुद्ध मंत्रोच्चार, संकल्प विधी आणि प्राथमिक पूजा विधींचे शास्त्रोक्त शिक्षण.',
    level: 'Beginner',
    duration: '12 Weeks',
    totalLessons: 0,
    totalHours: '30 Hours',
    mode: 'Classroom (Thane)',
    fee: 'Contact Trust for Details',
    isFreeOrSubsidized: true,
    thumbnail: '/Photos/Surawanee_Paurohitya-Varg-2-updraft-pre-smush-original.jpg',
    upcomingBatch: 'Announced Annually in June / July',
    prerequisites: ['Basic ability to read Devanagari script'],
    learningOutcomes: [
      'Understanding the foundations of Vedic rituals and Puja procedures',
      'Accuracy in introductory Sankalpa, Achamana, and Pranayama mantras'
    ],
    certificateProvided: true,
    featured: true,
    instructor: {
      name: 'Surawanee Paurohitya Faculty',
      titleEn: 'Vedacharya & Ritual Specialists',
      titleMr: 'वेदाचार्य व पौरोहित्य तज्ज्ञ',
      credentials: 'Surawanee Paurohitya Department',
      avatar: '/Photos/Surawanee_Paurohitya-Varg-1-updraft-pre-smush-original.jpg'
    },
    modules: [
      {
        id: 'pau-m1',
        titleEn: 'Pratham Star Foundation & Sankalpa Vidhi',
        titleMr: 'प्रथम स्तर पायाभूत अभ्यासक्रम व संकल्प',
        duration: 'Foundational',
        description: 'Introduction to Vedic ritual structures and purification procedures.',
        topics: ['Sankalpa Vidhi & Punyahavachana', 'Panchamruta and Kalasha Sthapana', 'Purification rituals & Achamana', 'Basic Vedic Stotra Chanting']
      }
    ]
  },
  {
    id: 'pooja-vidhi',
    titleEn: 'Pooja Vidhi',
    titleMr: 'पूजा विधी',
    category: 'paurohitya',
    categoryLabelEn: 'Paurohitya',
    categoryLabelMr: 'पौरोहित्य',
    subtitleEn: 'In-depth training in specialized domestic and festive rituals—from Ghat Sthapana to Satyanarayan Pooja.',
    subtitleMr: 'षोडशोपचार पूजा, गणपती पूजा आणि सत्यनारायण पूजा विधींचे प्रत्यक्ष शिक्षण.',
    descriptionEn: 'Building upon Shodashopachar Pooja, this specialized course empowers learners to master individual sacred ceremonies such as Ghat Sthapana Pooja, Ganesh Pooja, and Satyanarayan Pooja. Each module covers both the complete ritual sequence and the dedicated Stotras associated with that worship. Participants also receive accompanying audio and video guides so they can practice independently at home and revise with complete confidence.',
    descriptionMr: 'षोडशोपचार पूजा, गणपती पूजा, सत्यनारायण पूजा आणि इतर नित्य व नैमित्तिक पूजा विधींचे परिपूर्ण शिक्षण. मंत्रोच्चार व प्रत्यक्ष कृतीचा सराव.',
    level: 'Intermediate',
    duration: '10 Weeks',
    totalLessons: 0,
    totalHours: '25 Hours',
    mode: 'Classroom (Thane)',
    fee: 'Contact Trust for Details',
    isFreeOrSubsidized: true,
    thumbnail: '/Photos/Survani-pujavidhi-updraft-pre-smush-original.png',
    upcomingBatch: 'Weekend Batches at Padma Niwas',
    prerequisites: ['Basic familiarity with Stotra recitation'],
    learningOutcomes: [
      'Mastery of Shodashopachar steps (Asana, Padya, Arghya, Snana, Vastra, etc.)',
      'Independent conduction of Ganapati Pooja and Satyanarayan Pooja'
    ],
    certificateProvided: true,
    featured: true,
    instructor: {
      name: 'Surawanee Paurohitya Faculty',
      titleEn: 'Head of Ritual Studies',
      titleMr: 'पूजा विधी मार्गदर्शक',
      credentials: 'Surawanee Dnyanmandir',
      avatar: '/Photos/Surawanee_Paurohitya-Ganesh-Pooja-e1660834393968-updraft-pre-smush-original.jpg'
    },
    modules: [
      {
        id: 'pv-m1',
        titleEn: 'Shodashopachar & Ganapati Pooja Vidhi',
        titleMr: 'षोडशोपचार व गणपती पूजा विधी',
        duration: 'Core Module',
        description: 'Complete hands-on steps for sixteen-fold worship and Satyanarayan rituals.',
        topics: ['Shodashopachar Vidhi & Mantras', 'Ganapati Pratisthapana & Pooja', 'Shri Satyanarayan Vrat Katha & Pooja', 'Aarti & Uttarpooja Procedures']
      }
    ]
  },
  {
    id: 'sanskar-varg',
    titleEn: 'Sanskar Varg',
    titleMr: 'संस्कार वर्ग',
    category: 'sanskar',
    categoryLabelEn: 'Other Courses',
    categoryLabelMr: 'इतर वर्ग',
    subtitleEn: 'Cultivating clear speech, deep focus, and joyful cultural roots in children aged 5 to 10.',
    subtitleMr: '५ ते १० वर्षे वयोगटातील मुलांसाठी विशेष संस्कार वर्ग.',
    descriptionEn: 'Thoughtfully crafted for young minds aged 5 to 10, Sanskar Varg nurtures speech clarity through Sanskrit pronunciation while sharpening concentration through Shloka and Stotra Pathan. Children explore Indian heritage through timeless Subhashits, melodious songs, Sanskrit games, and interactive storytelling—where they not only listen to simple Sanskrit stories but enact and narrate them themselves, sparking a lifelong love for the language.',
    descriptionMr: '५ ते १० वयोगटातील मुलांसाठी डिझाइन केलेला हा वर्ग. मुलांमध्ये उत्तम संस्कार, शुद्ध उच्चार, स्तोत्रपठण, गोष्टी आणि संस्कृतीची ओळख करून दिली जाते.',
    level: 'Beginner',
    duration: 'Annual Weekend Program',
    totalLessons: 0,
    totalHours: '40 Hours',
    mode: 'Classroom (Thane)',
    fee: 'Token Contribution',
    isFreeOrSubsidized: true,
    thumbnail: '/Photos/kids-rainbow-surawanee-updraft-pre-smush-original.png',
    upcomingBatch: 'Batch starting this term',
    prerequisites: ['Age 5 to 10 years'],
    learningOutcomes: [
      'Clear recitation of essential Sanskrit Shlokas and Stotras',
      'Value-based cultural foundation and creative storytelling'
    ],
    certificateProvided: true,
    featured: true,
    instructor: {
      name: 'Surawanee Bal Sanskar Faculty',
      titleEn: 'Sanskar Varg Educators',
      titleMr: 'संस्कार वर्ग शिक्षिका',
      credentials: 'Surawanee Dnyanmandir',
      avatar: '/Photos/kids-rainbow-surawanee-updraft-pre-smush-original.png'
    },
    modules: [
      {
        id: 'sv-m1',
        titleEn: 'Bal Sanskar Core Curriculum',
        titleMr: 'बाल संस्कार अभ्यासक्रम',
        duration: 'Year-round',
        description: 'Stotra chanting, moral stories, and cultural activities for 5-10 year olds.',
        topics: ['Pratah-Smarana & Daily Shlokas', 'Puranic Moral Stories & Subhashitas', 'Chanting Rhythm & Focus Exercises', 'Cultural Festivals & Value Learning']
      }
    ]
  },
  {
    id: 'sanskrut-language-classes',
    titleEn: 'Sanskrut Language Classes',
    titleMr: 'संस्कृत भाषा वर्ग',
    category: 'language',
    categoryLabelEn: 'Other Courses',
    categoryLabelMr: 'इतर वर्ग',
    subtitleEn: 'Structured school-syllabus mastery (Std 5–12), Sanskrit grammar, and 10-day conversational Sambhashan.',
    subtitleMr: 'या वर्गांमध्ये विद्यार्थ्यांना शालेय अभ्यासक्रम शिकवला जातो.',
    descriptionEn: 'Tailored for students from 5th to 7th and 8th to 12th standard, these classes provide thorough mastery of school Sanskrit syllabi—helping learners achieve top scores in board and school examinations. Alongside academic coaching, need-based classes in Introduction to Samskrut and Grammar are offered, as well as our popular 10-day Sanskrit Sambhashan program that enables students to hold simple, confident conversations in Sanskrit.',
    descriptionMr: 'या वर्गांमध्ये शालेय विद्यार्थ्यांना त्यांच्या अभ्यासक्रमानुसार संस्कृत व्याकरण, गद्य, पद्य आणि निबंधलेखनाचे मार्गदर्शन केले जाते.',
    level: 'Beginner',
    duration: 'Academic Term (aligned with School Year)',
    totalLessons: 0,
    totalHours: '60 Hours',
    mode: 'Classroom (Thane)',
    fee: 'Subsidized Trust Rates',
    isFreeOrSubsidized: true,
    thumbnail: '/Photos/Sambhashan-Varg-Vidyaniketan-updraft-pre-smush-original.jpg',
    upcomingBatch: 'Academic Year Batches (June to March)',
    prerequisites: ['School students studying Sanskrit as a subject'],
    learningOutcomes: [
      'Thorough mastery of prescribed school syllabus and Board exam requirements',
      'Strong conceptual clarity in Sanskrit grammar, Sandhi, and Vibhakti'
    ],
    certificateProvided: true,
    featured: true,
    instructor: {
      name: 'Surawanee Sanskrit Teachers',
      titleEn: 'School Syllabus Specialists',
      titleMr: 'शालेय अभ्यासक्रम तज्ज्ञ',
      credentials: 'Surawanee Dnyanmandir Faculty',
      avatar: '/Photos/Sambhashan-Varg-1-updraft-pre-smush-original.jpg'
    },
    modules: [
      {
        id: 'slc-m1',
        titleEn: 'School Syllabus Grammar & Literature',
        titleMr: 'शालेय व्याकरण व पाठ्यपुस्तक अभ्यास',
        duration: 'Semester 1 & 2',
        description: 'Complete syllabus breakdown for school students.',
        topics: ['Textbook Prose & Poetry Analysis', 'Grammar Drills (Sandhi, Vibhakti, Dhatu)', 'Essay & Letter Writing', 'Past Exam Paper Solutions']
      }
    ]
  },
  {
    id: 'teachers-training-courses',
    titleEn: 'Teachers Training Courses',
    titleMr: 'शिक्षक प्रशिक्षण वर्ग',
    category: 'teachers-training',
    categoryLabelEn: 'Other Courses',
    categoryLabelMr: 'इतर वर्ग',
    subtitleEn: 'Empowering Sanskrit educators with revised-syllabus mastery and modern classroom pedagogy.',
    subtitleMr: 'शिक्षकांना अभ्यासक्रमातील बदलांनुसार तयार करणे व अध्यापनाचे प्रशिक्षण देणे.',
    descriptionEn: 'Whenever school-level Sanskrit syllabi evolve, Surawanee steps forward to equip educators with clarity, updated methodology, and classroom readiness. Our Teachers Training workshops guide teachers seamlessly through curriculum revisions and effective pedagogy. In addition, our recorded academic lecture series—initiated during the pandemic—remains freely accessible on the official Surawanee YouTube Channel for continuous learning.',
    descriptionMr: 'नवीन अभ्यासक्रमानुसार वर्ग चालवण्यासाठी शिक्षकांना आवश्यक ती माहिती व तंत्रज्ञान देणे आणि प्रभावी अध्यापनासाठी तयार करणे.',
    level: 'Advanced',
    duration: 'Intensive Workshop Series',
    totalLessons: 0,
    totalHours: '30 Hours',
    mode: 'Hybrid',
    fee: 'Contact Trust',
    isFreeOrSubsidized: false,
    thumbnail: '/Photos/Teachers-Training-1-updraft-pre-smush-original.jpg',
    upcomingBatch: 'Special Teacher Cohorts',
    prerequisites: ['Sanskrit teachers and educators'],
    learningOutcomes: [
      'Readiness for conducting classes as per the latest revised syllabus',
      'Modern pedagogical tools and student engagement methods'
    ],
    certificateProvided: true,
    featured: true,
    instructor: {
      name: 'Senior Pedagogy Faculty',
      titleEn: 'Master Teacher Educators',
      titleMr: 'ज्येष्ठ शिक्षक मार्गदर्शक',
      credentials: 'Surawanee Academic Council',
      avatar: '/Photos/shikshak-prashikshan-updraft-pre-smush-original.jpg'
    },
    modules: [
      {
        id: 'ttc-m1',
        titleEn: 'Syllabus Adaptation & Modern Pedagogy',
        titleMr: 'अभ्यासक्रम बदल व अध्यापन कौशल्ये',
        duration: 'Module',
        description: 'Equipping teachers with new syllabus requirements.',
        topics: ['Updated Syllabus Guidelines & Structure', 'Innovative Classroom Pedagogy', 'Interactive Sanskrit Teaching Tools', 'Evaluation & Question Paper Design']
      }
    ]
  }
];

// Exact 4 Home course category cards data
export const HOME_COURSE_CATEGORIES = [
  {
    id: 'sanskar-varg',
    titleEn: 'Sanskar Varg',
    titleMr: 'संस्कार वर्ग',
    descriptionEn: 'A joyful cultural foundation for children aged 5–10—nurturing clear speech, concentration, shlokas, stories, and Sanskrit games.',
    descriptionMr: '५ ते १० वर्षे वयोगटातील मुलांसाठी संस्कार, शुद्ध उच्चार, श्लोक, गोष्टी आणि संस्कृत खेळांचा आनंददायी वर्ग.',
    badgeEn: 'Age 5-10 Years',
    badgeMr: 'वय ५-१० वर्षे',
    routeId: 'sanskar-varg',
    icon: 'Sparkles'
  },
  {
    id: 'sanskrut-language-classes',
    titleEn: 'Sanskrut Language Classes',
    titleMr: 'संस्कृत भाषा वर्ग',
    descriptionEn: 'Comprehensive coaching for Std 5–12 school syllabi, foundational grammar, and 10-day spoken Sanskrit Sambhashan.',
    descriptionMr: 'इयत्ता ५ वी ते १२ वी शालेय अभ्यासक्रम, व्याकरण आणि १० दिवसांचे संस्कृत संभाषण प्रशिक्षण.',
    badgeEn: 'School Syllabus',
    badgeMr: 'शालेय अभ्यासक्रम',
    routeId: 'sanskrut-language-classes',
    icon: 'BookOpen'
  },
  {
    id: 'space-of-paurohitya',
    titleEn: 'Space of Paurohitya',
    titleMr: 'पौरोहित्य वर्ग',
    descriptionEn: 'Authentic training in Stotra Pathan, Shodashopachar Pooja, Ganesh Sthapana, and Satyanarayan Pooja with audio & video guides.',
    descriptionMr: 'षोडशोपचार पूजा, गणपती पूजा, सत्यनारायण पूजा आणि शुद्ध स्तोत्र पठणाचे शास्त्रोक्त शिक्षण.',
    badgeEn: 'Paurohitya & Puja',
    badgeMr: 'पूजा विधी व स्तोत्र',
    routeId: 'stotra-pathan',
    icon: 'Flame'
  },
  {
    id: 'teachers-training-courses',
    titleEn: 'Teachers Training Courses',
    titleMr: 'शिक्षक प्रशिक्षण वर्ग',
    descriptionEn: 'Specialized orientation and modern pedagogy workshops preparing Sanskrit educators for revised school curricula.',
    descriptionMr: 'बदललेल्या शालेय अभ्यासक्रमानुसार संस्कृत शिक्षकांसाठी विशेष अध्यापन प्रशिक्षण कार्यशाळा.',
    badgeEn: 'Pedagogy & Methodology',
    badgeMr: 'अध्यापन पद्धती',
    routeId: 'teachers-training-courses',
    icon: 'GraduationCap'
  }
];

// Sponsors (Real sponsors from surawanee.org: TechnoAdviser and Surawanee secondary mark)
export const SPONSORS = [
  {
    id: 'technoadviser',
    name: 'TechnoAdviser',
    url: 'https://technoadviser.com',
    logoText: 'TechnoAdviser',
    subtitle: 'Technology & Web Advisory Partner',
    isPrimary: true
  },
  {
    id: 'surawanee-mark',
    name: 'Surawanee Dyan Mandir',
    url: '#',
    logoText: 'सुरवाणी ज्ञानमंदिर',
    subtitle: 'Charitable Trust (Est. 1958)',
    isOrgMark: true
  }
];

// Verified YouTube Video IDs from surawanee.org Video Gallery & Paurohitya Video Archive
export const REAL_YOUTUBE_VIDEOS: VideoItem[] = [
  {
    id: 'vid-Feuo80DVg8M',
    titleEn: 'Surawanee plus Samskrita Bharati Sambhashan Varg',
    titleMr: 'सुरवाणी आणि संस्कृत भारती संयुक्त संभाषण वर्ग',
    speaker: 'Surawanee Thane Channel',
    duration: 'Featured Video',
    category: 'Sanskrit Sambhashan',
    thumbnail: 'https://img.youtube.com/vi/Feuo80DVg8M/hqdefault.jpg',
    youtubeId: 'Feuo80DVg8M',
    descriptionEn: 'Interactive spoken Sanskrit Sambhashan Varg conducted jointly by Surawanee Dnyanmandir and Samskrita Bharati, Thane.',
    descriptionMr: 'सुरवाणी ज्ञानमंदिर आणि संस्कृत भारती यांच्या संयुक्त विद्यमाने आयोजित संस्कृत संभाषण वर्गाची झलक.'
  },
  {
    id: 'vid-QjMEtrcYNvs',
    titleEn: '15th August Independence Day & Foundation Program',
    titleMr: '१५ ऑगस्ट स्वातंत्र्यदिन व वर्धापनदिन कार्यक्रम',
    speaker: 'Surawanee Thane Channel',
    duration: 'Featured Video',
    category: 'Celebrations & Events',
    thumbnail: 'https://img.youtube.com/vi/QjMEtrcYNvs/hqdefault.jpg',
    youtubeId: 'QjMEtrcYNvs',
    descriptionEn: 'Highlights from the 15th August cultural celebration and Sanskrit recitation assembly at Surawanee Dnyanmandir, Thane.',
    descriptionMr: 'सुरवाणी ज्ञानमंदिर, ठाणे येथे पार पडलेल्या १५ ऑगस्ट सांस्कृतिक कार्यक्रमाचे व संस्कृत पठणाचे दृश्य.'
  },
  {
    id: 'vid-c-5vspMo8As',
    titleEn: 'Sampoorna Ganesh Pooja Vidhi Sequence (संपूर्ण गणेशपूजा विधी)',
    titleMr: 'संपूर्ण गणेशपूजा विधी - क्रम',
    speaker: 'Surawanee Thane Channel',
    duration: 'Paurohitya Series',
    category: 'Paurohitya & Pooja Vidhi',
    thumbnail: 'https://img.youtube.com/vi/c-5vspMo8As/hqdefault.jpg',
    youtubeId: 'c-5vspMo8As',
    descriptionEn: 'Complete step-by-step Shastric sequence for performing Sampoorna Ganesh Pooja Vidhi at home.',
    descriptionMr: 'शास्त्रोक्त पद्धतीने संपूर्ण गणेशपूजा विधी करण्याचा सविस्तर क्रम व मार्गदर्शन.'
  },
  {
    id: 'vid-2R8uYzlJyPo',
    titleEn: 'Kuladevata Smaran — Paurohitya Guidance',
    titleMr: 'कुलदेवता स्मरण — पौरोहित्य मार्गदर्शन',
    speaker: 'Surawanee Thane Channel',
    duration: 'Paurohitya Series',
    category: 'Paurohitya & Pooja Vidhi',
    thumbnail: 'https://img.youtube.com/vi/2R8uYzlJyPo/hqdefault.jpg',
    youtubeId: '2R8uYzlJyPo',
    descriptionEn: 'Traditional Kuladevata Smaran vidhi and mantra recitation taught in Surawanee Paurohitya classes.',
    descriptionMr: 'सुरवाणी पौरोहित्य वर्गात शिकवले जाणारे पारंपरिक कुलदेवता स्मरण विधी व मंत्रोच्चार.'
  },
  {
    id: 'vid-kcRUkVklWJM',
    titleEn: 'Deep Puja — Paurohitya Ritual Demonstration',
    titleMr: 'दीपपूजा — पौरोहित्य विधी प्रात्यक्षिक',
    speaker: 'Surawanee Thane Channel',
    duration: 'Paurohitya Series',
    category: 'Paurohitya & Pooja Vidhi',
    thumbnail: 'https://img.youtube.com/vi/kcRUkVklWJM/hqdefault.jpg',
    youtubeId: 'kcRUkVklWJM',
    descriptionEn: 'Authentic Deep Puja demonstration with proper mantra pronunciation for Shodashopachar worship.',
    descriptionMr: 'षोडशोपचार पूजेतील दीपपूजेचे शुद्ध मंत्रोच्चारासह प्रात्यक्षिक.'
  },
  {
    id: 'vid-peFVn-TlDV4',
    titleEn: 'Ghanta Puja — Paurohitya Ritual Demonstration',
    titleMr: 'घंटापूजा — पौरोहित्य विधी प्रात्यक्षिक',
    speaker: 'Surawanee Thane Channel',
    duration: 'Paurohitya Series',
    category: 'Paurohitya & Pooja Vidhi',
    thumbnail: 'https://img.youtube.com/vi/peFVn-TlDV4/hqdefault.jpg',
    youtubeId: 'peFVn-TlDV4',
    descriptionEn: 'Step-by-step demonstration of Ghanta Puja as part of the foundational Paurohitya curriculum.',
    descriptionMr: 'पौरोहित्य अभ्यासक्रमातील घंटापूजेचे शास्त्रशुद्ध प्रात्यक्षिक.'
  },
  {
    id: 'vid-uW7AaFFB8tY',
    titleEn: 'Shankha Puja — Paurohitya Ritual Demonstration',
    titleMr: 'शंखपूजा — पौरोहित्य विधी प्रात्यक्षिक',
    speaker: 'Surawanee Thane Channel',
    duration: 'Paurohitya Series',
    category: 'Paurohitya & Pooja Vidhi',
    thumbnail: 'https://img.youtube.com/vi/uW7AaFFB8tY/hqdefault.jpg',
    youtubeId: 'uW7AaFFB8tY',
    descriptionEn: 'Sacred Shankha Puja procedure and accompanying Vedic chants from Surawanee Dnyanmandir.',
    descriptionMr: 'सुरवाणी ज्ञानमंदिर प्रस्तुत शंखपूजा विधी व वैदिक मंत्रपठण.'
  },
  {
    id: 'vid-2nE2iiCRjWs',
    titleEn: 'Baal Sanskar Varg — Cultural & Shloka Session',
    titleMr: 'बाल संस्कार वर्ग — श्लोक व संस्कार सत्र',
    speaker: 'Surawanee Thane Channel',
    duration: 'Featured Video',
    category: 'Sanskar Varg',
    thumbnail: 'https://img.youtube.com/vi/2nE2iiCRjWs/hqdefault.jpg',
    youtubeId: '2nE2iiCRjWs',
    descriptionEn: 'Young learners in Baal Sanskar Varg reciting Sanskrit shlokas and participating in cultural activities.',
    descriptionMr: 'बाल संस्कार वर्गातील विद्यार्थ्यांचे संस्कृत श्लोक पठण व सांस्कृतिक सादरीकरण.'
  },
  {
    id: 'vid-EVFxSDpKU5A',
    titleEn: 'Interschool Stotra Recitation Competition',
    titleMr: 'आंतरशालेय स्तोत्र पठण स्पर्धा',
    speaker: 'Surawanee Thane Channel',
    duration: 'Featured Video',
    category: 'Competitions',
    thumbnail: 'https://img.youtube.com/vi/EVFxSDpKU5A/hqdefault.jpg',
    youtubeId: 'EVFxSDpKU5A',
    descriptionEn: 'Highlights from the annual interschool Stotra Pathan competition organized by Surawanee Dnyanmandir, Thane.',
    descriptionMr: 'सुरवाणी ज्ञानमंदिर, ठाणे आयोजित वार्षिक आंतरशालेय स्तोत्र पठण स्पर्धेची झलक.'
  }
];

export const VIDEO_ITEMS = REAL_YOUTUBE_VIDEOS;

// Real exact 6 Image Gallery categories
export const GALLERY_CATEGORIES = [
  { id: 'all', labelEn: 'All Photos', labelMr: 'सर्व छायाचित्रे' },
  { id: 'competition', labelEn: 'Competition', labelMr: 'स्पर्धा' },
  { id: 'paurohitya', labelEn: 'Paurohitya Classes', labelMr: 'पौरोहित्य वर्ग' },
  { id: 'bal-sanskar', labelEn: 'Bal Sanskar Classes', labelMr: 'बाल संस्कार वर्ग' },
  { id: 'teachers-training', labelEn: 'Teachers Training', labelMr: 'शिक्षक प्रशिक्षण' },
  { id: 'other-photos', labelEn: 'Other Photos', labelMr: 'इतर छायाचित्रे' },
  { id: 'sanskrit-sambhashan', labelEn: 'Sanskrit Sambhashan Varg', labelMr: 'संस्कृत संभाषण वर्ग' }
];

// Archive Photos for Carousel & Gallery (Curated with exact tags matching the 6 categories)
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-comp-1',
    titleEn: 'Subhashit Pathan & Geeta Chanting Competition',
    titleMr: 'सुभाषित व भगवद्गीता पठण स्पर्धा',
    category: 'events',
    categoryLabel: 'Competition',
    imageUrl: '/Photos/Surwanee_competition_6-scaled-updraft-pre-smush-original.jpg',
    year: 'Archive',
    captionEn: 'Subhashit Pathan competition conducted for school-going children and Bhagvat Geeta chanting with Thane College.',
    captionMr: 'शालेय विद्यार्थ्यांसाठी सुभाषित पठण स्पर्धा आणि ठाणे महाविद्यालयासोबत भगवद्गीता स्पर्धा.'
  },
  {
    id: 'gal-pau-1',
    titleEn: 'Paurohitya Practical Stotra & Puja Class',
    titleMr: 'पौरोहित्य स्तोत्र व पूजा वर्ग',
    category: 'paurohitya',
    categoryLabel: 'Paurohitya Classes',
    imageUrl: '/Photos/Surawanee_Paurohitya-Ganesh-Pooja-e1660834393968-updraft-pre-smush-original.jpg',
    year: 'Archive',
    captionEn: 'Paurohitya trainees learning proper pronunciation of specific stotras related to shodashopachar puja.',
    captionMr: 'षोडशोपचार पूजा आणि स्तोत्र पठणाचे शास्त्रशुद्ध उच्चारण शिकणारे विद्यार्थी.'
  },
  {
    id: 'gal-bal-1',
    titleEn: 'Bal Sanskar Varg Sessions (Age 5-10)',
    titleMr: 'बाल संस्कार वर्ग (वय ५-१० वर्षे)',
    category: 'classes',
    categoryLabel: 'Bal Sanskar Classes',
    imageUrl: '/Photos/kids-rainbow-surawanee-updraft-pre-smush-original.png',
    year: 'Archive',
    captionEn: 'Young children in weekend Bal Sanskar Varg learning Sanskrit shlokas and moral stories.',
    captionMr: '५ ते १० वर्षे वयोगटातील बालके संस्कार वर्गात स्तोत्र व कथा शिकताना.'
  },
  {
    id: 'gal-tt-1',
    titleEn: 'Teachers Training Workshop on New Syllabus',
    titleMr: 'नवीन अभ्यासक्रम शिक्षक प्रशिक्षण कार्यशाळा',
    category: 'convocation',
    categoryLabel: 'Teachers Training',
    imageUrl: '/Photos/Teachers-Training-1-updraft-pre-smush-original.jpg',
    year: 'Archive',
    captionEn: 'Inputs to teachers for syllabus changes and preparing them for conducting classes as per new standards.',
    captionMr: 'नवीन अभ्यासक्रमानुसार वर्ग चालवण्यासाठी शिक्षकांना मार्गदर्शन कार्यशाळा.'
  },
  {
    id: 'gal-bld-current',
    titleEn: 'Padma Niwas — Current Surawanee Premises',
    titleMr: 'पद्म निवास — संस्थेची सद्य वास्तू व कार्यालय',
    category: 'historical',
    categoryLabel: 'Premises',
    imageUrl: '/Photos/Surawanee_new_location-updraft-pre-smush-original.png',
    year: 'Current',
    captionEn: 'Permanent premises of Surawanee Dnyanmandir on 3rd Floor, Padma Niwas, Ram Maruti Cross Lane, Naupada, Thane.',
    captionMr: '३ रा मजला, पद्म निवास, राम मारुती क्रॉस लेन, नौपाडा ठाणे येथील संस्थेची सद्य अधिकृत वास्तू.'
  },
  {
    id: 'gal-bld-historic-board',
    titleEn: 'Historic Surawanee Dnyanmandir Building & Nameplate',
    titleMr: 'सुरवाणी ज्ञानमंदिर — ऐतिहासिक वास्तू व नामफलक',
    category: 'historical',
    categoryLabel: 'Historical',
    imageUrl: '/Photos/SURAWANEE_GYANMANDIR-updraft-pre-smush-original.png',
    year: 'Historic',
    captionEn: 'The revered original building facade and official board of Surawanee Dnyanmandir Pathashala.',
    captionMr: 'सुरवाणी ज्ञानमंदिर संस्कृत पाठशाळेचा मूळ ऐतिहासिक दर्शनी फलक व वास्तू.'
  },
  {
    id: 'gal-bld-1',
    titleEn: 'Historic Surawanee Building — Classrooms & Veranda',
    titleMr: 'संस्थेची जुनी वास्तू — वर्ग व ओसरी',
    category: 'historical',
    categoryLabel: 'Historical',
    imageUrl: '/Photos/Surawani_1-480x318.jpg',
    year: '1958+',
    captionEn: 'Archival view of the historic building premises and classrooms where generations learned Sanskrit.',
    captionMr: 'ज्या ऐतिहासिक वास्तूत आणि वर्गांमध्ये पिढ्यानपिढ्यांनी संस्कृतचे धडे गिरवले ते जुने संकुल.'
  },
  {
    id: 'gal-bld-2',
    titleEn: 'Old Building Assembly & Early Student Gatherings',
    titleMr: 'जुनी वास्तू व विद्यार्थी मेळावा',
    category: 'historical',
    categoryLabel: 'Historical',
    imageUrl: '/Photos/Surawani_2-480x318.jpg',
    year: 'Archival',
    captionEn: 'Early student assemblies in the historic building of Surawanee.',
    captionMr: 'सुरवाणीच्या जुन्या वास्तूतील सुरुवातीच्या काळातील विद्यार्थी मेळावा.'
  },
  {
    id: 'gal-bld-3',
    titleEn: 'Archival Surawanee Building Premises (Thane)',
    titleMr: 'सुरवाणी ऐतिहासिक वास्तू प्रांगण (ठाणे)',
    category: 'historical',
    categoryLabel: 'Historical',
    imageUrl: '/Photos/Surawani_3-480x318.jpg',
    year: 'Archival',
    captionEn: 'Preserving the memory of the early Thane premises before shifting to Padma Niwas.',
    captionMr: 'पद्म निवास येथे स्थलांतरित होण्यापूर्वीच्या ठाण्यातील ऐतिहासिक वास्तूची स्मृती.'
  },
  {
    id: 'gal-samb-1',
    titleEn: 'Sanskrit Sambhashan Interactive Session',
    titleMr: 'संस्कृत संभाषण प्रात्यक्षिक सत्र',
    category: 'classes',
    categoryLabel: 'Sanskrit Sambhashan Varg',
    imageUrl: '/Photos/Sambhashan-Varg-1-updraft-pre-smush-original.jpg',
    year: 'Archive',
    captionEn: 'Students conversing fluently in Sanskrit in the language classes affiliated with Sanskrit Bhasha Prasarini Sabha.',
    captionMr: 'संस्कृत भाषा प्रसरिणी सभा संलग्नित संभाषण वर्गातील संवादाचे सत्र.'
  },
  {
    id: 'gal-hist-1',
    titleEn: 'Historical Sanman & Pradhanacharya Honor',
    titleMr: 'प्राचार्य सन्मान व ऐतिहासिक मानपत्र',
    category: 'historical',
    categoryLabel: 'Historical',
    imageUrl: '/Photos/Pradhanacharya-Manapatra-updraft-pre-smush-original.jpg',
    year: 'Historical',
    captionEn: 'Felicitation and Manapatra honor bestowed upon Surawanee Acharyas.',
    captionMr: 'सुरवाणीच्या आचार्यांना प्रदान करण्यात आलेले मानपत्र व सन्मान.'
  },
  {
    id: 'gal-hist-2',
    titleEn: 'Spiritual Vedic Conference & Discourse',
    titleMr: 'आध्यात्मिक वैदिक संमेलन व व्याख्यान',
    category: 'events',
    categoryLabel: 'Events',
    imageUrl: '/Photos/Spiritual_surawanee-updraft-pre-smush-original.jpeg',
    year: 'Historical',
    captionEn: 'Vedic discourse and spiritual gathering at Surawanee Dnyanmandir.',
    captionMr: 'सुरवाणी ज्ञानमंदिर येथे आयोजित वैदिक व्याख्यान व आध्यात्मिक मेळावा.'
  },
  {
    id: 'gal-comp-2',
    titleEn: 'State Level Competition Award Ceremony',
    titleMr: 'राज्यस्तरीय पारितोषिक वितरण सोहळा',
    category: 'events',
    categoryLabel: 'Competition',
    imageUrl: '/Photos/Surwanee_competition_8-scaled-updraft-pre-smush-original.jpg',
    year: 'Archive',
    captionEn: 'Surawanee student team winning second prize in state-level competition.',
    captionMr: 'राज्यस्तरीय स्पर्धेत सुरवाणीच्या विद्यार्थी टीमला द्वितीय पारितोषिक.'
  },
  {
    id: 'gal-comp-3',
    titleEn: 'Annual Subhashit & Shloka Recitation Gathering',
    titleMr: 'वार्षिक सुभाषित व श्लोक पठण संमेलन',
    category: 'events',
    categoryLabel: 'Competition',
    imageUrl: '/Photos/Surwanee_competition_7.PG_-scaled-updraft-pre-smush-original.jpg',
    year: 'Competition',
    captionEn: 'Children presenting classical Sanskrit subhashitas before esteemed adjudicators.',
    captionMr: 'विद्वान परीक्षकांसमोर शालेय विद्यार्थ्यांचे सुभाषित सादरीकरण.'
  },
  {
    id: 'gal-comp-4',
    titleEn: 'Mahabharat: Between The Lines — 2nd Prize Winning Team',
    titleMr: 'महाभारत आंतरशालेय स्पर्धा — द्वितीय पारितोषिक विजेते',
    category: 'events',
    categoryLabel: 'Competition',
    imageUrl: '/Photos/TEAM-Mahabharat-Between-The-Lines-2nd-Prize-480x325.jpg',
    year: 'Award',
    captionEn: 'Surawanee student team felicitated with second prize in "Mahabharat: Between The Lines".',
    captionMr: 'महाभारत आधारित स्पर्धेत सुरवाणीच्या विद्यार्थी चमूचा द्वितीय पारितोषिकाने सन्मान.'
  },
  {
    id: 'gal-pau-2',
    titleEn: 'Paurohitya Shodashopachar Pooja Practical Session',
    titleMr: 'पौरोहित्य षोडशोपचार पूजा प्रात्यक्षिक सत्र',
    category: 'paurohitya',
    categoryLabel: 'Paurohitya Classes',
    imageUrl: '/Photos/Pooja_Surawanee-400x284.jpg',
    year: 'Classroom',
    captionEn: 'Hands-on practical training in conducting Vedic rituals and shodashopachar pooja.',
    captionMr: 'षोडशोपचार पूजा व नित्य पूजा विधींचे प्रत्यक्ष प्रात्यक्षिक प्रशिक्षण.'
  },
  {
    id: 'gal-pau-3',
    titleEn: 'Paurohitya Varg Trainees — Batch Demonstration',
    titleMr: 'पौरोहित्य वर्ग विद्यार्थी प्रात्यक्षिक',
    category: 'paurohitya',
    categoryLabel: 'Paurohitya Classes',
    imageUrl: '/Photos/Surawanee_Paurohitya-Varg-3-510x382.jpg',
    year: 'Batch',
    captionEn: 'Paurohitya batch students actively practicing ritual recitations and Kalasha Sthapana.',
    captionMr: 'कलश स्थापना व संकल्प विधीचा प्रत्यक्ष सराव करणारे पौरोहित्य विद्यार्थी.'
  },
  {
    id: 'gal-pau-4',
    titleEn: 'Advanced Paurohitya Recitation Class',
    titleMr: 'प्रगत पौरोहित्य पठण वर्ग',
    category: 'paurohitya',
    categoryLabel: 'Paurohitya Classes',
    imageUrl: '/Photos/Surawanee_paurohitya-Varg-4-e1660834345909-updraft-pre-smush-original.jpg',
    year: 'Training',
    captionEn: 'Students learning the authentic cadence and pronunciation rules for Vedic hymns.',
    captionMr: 'वैदिक मंत्रोच्चार व यती-लय शुद्धतेचे धडे घेणारे विद्यार्थी.'
  },
  {
    id: 'gal-pau-5',
    titleEn: 'Paurohitya Vidhi Diploma Batch Concluding Session',
    titleMr: 'पौरोहित्य विधी पदविका सत्र',
    category: 'paurohitya',
    categoryLabel: 'Paurohitya Classes',
    imageUrl: '/Photos/Surawanee_Paurohitya-Varg-5-e1660834308510-updraft-pre-smush-original.jpg',
    year: 'Batch',
    captionEn: 'Group photo of students upon completing foundational ritual coursework.',
    captionMr: 'पायाभूत पौरोहित्य अभ्यासक्रम पूर्ण केलेल्या विद्यार्थ्यांचा गट.'
  },
  {
    id: 'gal-samb-2',
    titleEn: 'Sanskrit Sambhashan Interactive Dialogue Varg',
    titleMr: 'संस्कृत संभाषण संवाद वर्ग',
    category: 'classes',
    categoryLabel: 'Sanskrit Sambhashan Varg',
    imageUrl: '/Photos/Sambhashan-Varg-2-updraft-pre-smush-original.jpg',
    year: 'Sambhashan',
    captionEn: 'Spoken Sanskrit sessions enabling fluent day-to-day conversation in simple Sanskrit.',
    captionMr: 'दैनंदिन संभाषणासाठी सोप्या संस्कृतमध्ये सराव करणारे विद्यार्थी.'
  },
  {
    id: 'gal-samb-3',
    titleEn: 'Joint Sambhashan Camp with Samskrita Bharati',
    titleMr: 'संस्कृत भारती सहयोगाने संभाषण शिबीर',
    category: 'classes',
    categoryLabel: 'Sanskrit Sambhashan Varg',
    imageUrl: '/Photos/Sambhashan-Varg-along-with-Sanskrit-Bharati-updraft-pre-smush-original.jpg',
    year: 'Camp',
    captionEn: 'Collaborative spoken Sanskrit workshop held jointly with Samskrita Bharati Thane.',
    captionMr: 'संस्कृत भारती ठाणे आणि सुरवाणी ज्ञानमंदिर यांच्या संयुक्त विद्यमाने आयोजित संभाषण शिबीर.'
  },
  {
    id: 'gal-samb-4',
    titleEn: 'Surawanee Sambhashan Practice & Activity Session',
    titleMr: 'सुरवाणी संभाषण वर्ग कृती सत्र',
    category: 'classes',
    categoryLabel: 'Sanskrit Sambhashan Varg',
    imageUrl: '/Photos/Surawanee-plus-SB-Sambhashan-Varg-1-updraft-pre-smush-original.jpg',
    year: 'Classroom',
    captionEn: 'Interactive learning games and speech presentations in Sanskrit.',
    captionMr: 'संस्कृत संवादाचे खेळ आणि भाषण सादरीकरण सत्र.'
  },
  {
    id: 'gal-din-1',
    titleEn: 'Sanskrit Dinotsav Cultural Assembly',
    titleMr: 'संस्कृत दिनोत्सव सांस्कृतिक सोहळा',
    category: 'events',
    categoryLabel: 'Celebrations',
    imageUrl: '/Photos/Sanskrit-DIn-2-480x640.jpg',
    year: 'Utsav',
    captionEn: 'World Sanskrit Day celebrations with classical poetry recitation and scholar tributes.',
    captionMr: 'जागतिक संस्कृत दिनानिमित्त काव्य पठण व विद्वत सन्मान सोहळा.'
  },
  {
    id: 'gal-din-2',
    titleEn: 'Sanskrit Din Gathering & Student Felicitation',
    titleMr: 'संस्कृत दिन सोहळा व विद्यार्थी सत्कार',
    category: 'events',
    categoryLabel: 'Celebrations',
    imageUrl: '/Photos/Sanskrit-Din-3-updraft-pre-smush-original.jpg',
    year: 'Utsav',
    captionEn: 'Annual gathering honoring meritorious Sanskrit students from Thane schools.',
    captionMr: 'ठाण्यातील गुणवंत संस्कृत विद्यार्थ्यांचा गौरव समारंभ.'
  },
  {
    id: 'gal-tt-2',
    titleEn: 'Sanskrit Teachers Pedagogy & Methodology Workshop',
    titleMr: 'संस्कृत शिक्षक अध्यापन पद्धती कार्यशाळा',
    category: 'convocation',
    categoryLabel: 'Teachers Training',
    imageUrl: '/Photos/Teachers-Training-3-480x360.jpg',
    year: 'Training',
    captionEn: 'Training Sanskrit teachers on modern pedagogical tools and state curriculum changes.',
    captionMr: 'नवीन अभ्यासक्रम व आधुनिक अध्यापन साधनांविषयी शिक्षकांना मार्गदर्शन.'
  },
  {
    id: 'gal-tt-3',
    titleEn: 'Teachers Training Interactive Session',
    titleMr: 'शिक्षक प्रशिक्षण संवाद सत्र',
    category: 'classes',
    categoryLabel: 'Teachers Training',
    imageUrl: '/Photos/Teachers-Training-2-updraft-pre-smush-original.jpg',
    year: 'Training',
    captionEn: 'Educators collaborating on revised school Sanskrit curriculum modules.',
    captionMr: 'सुधारित शालेय संस्कृत अभ्यासक्रमावर शिक्षकांचे चर्चासत्र.'
  },
  {
    id: 'gal-tt-4',
    titleEn: 'Shikshak Prashikshan Varg (Teacher Orientation)',
    titleMr: 'शिक्षक प्रशिक्षण वर्ग — मार्गदर्शन',
    category: 'classes',
    categoryLabel: 'Teachers Training',
    imageUrl: '/Photos/shikshak-prashikshan-updraft-pre-smush-original.jpg',
    year: 'Training',
    captionEn: 'Specialized teacher orientation workshop conducted at Surawanee Dnyanmandir.',
    captionMr: 'सुरवाणी ज्ञानमंदिर येथे आयोजित विशेष शिक्षक प्रशिक्षण कार्यशाळा.'
  },
  {
    id: 'gal-samb-5',
    titleEn: 'Sanskrit Sambhashan Varg at Vidyaniketan School',
    titleMr: 'विद्यानिकेतन शाळेत संस्कृत संभाषण वर्ग',
    category: 'classes',
    categoryLabel: 'Sanskrit Sambhashan Varg',
    imageUrl: '/Photos/Sambhashan-Varg-Vidyaniketan-updraft-pre-smush-original.jpg',
    year: 'School Outreach',
    captionEn: '10-day spoken Sanskrit Sambhashan camp for school students.',
    captionMr: 'शालेय विद्यार्थ्यांसाठी १० दिवसांचे संस्कृत संभाषण शिबीर.'
  },
  {
    id: 'gal-din-3',
    titleEn: 'Sanskrit Dinotsav — Flagship Celebration',
    titleMr: 'संस्कृत दिनोत्सव — मुख्य सोहळा',
    category: 'events',
    categoryLabel: 'Celebrations',
    imageUrl: '/Photos/Sanskrit-Din-1-updraft-pre-smush-original.jpg',
    year: 'Utsav',
    captionEn: 'Annual Sanskrit Day celebration bringing together students, parents, and scholars.',
    captionMr: 'विद्यार्थी, पालक आणि विद्वानांच्या उपस्थितीत पार पडलेला संस्कृत दिनोत्सव.'
  },
  {
    id: 'gal-pau-6',
    titleEn: 'Paurohitya Varg — Vedic Chanting Cohort',
    titleMr: 'पौरोहित्य वर्ग — वैदिक मंत्रपठण तुकडी',
    category: 'paurohitya',
    categoryLabel: 'Paurohitya Classes',
    imageUrl: '/Photos/Surawanee_Paurohitya-Varg-1-updraft-pre-smush-original.jpg',
    year: 'Batch',
    captionEn: 'Dedicated Paurohitya learners practicing Vedic hymns under senior Acharyas.',
    captionMr: 'ज्येष्ठ आचार्यांच्या मार्गदर्शनाखाली वैदिक मंत्रपठणाचा सराव करणारे विद्यार्थी.'
  },
  {
    id: 'gal-pau-7',
    titleEn: 'Paurohitya Varg — Shastric Ritual Workshop',
    titleMr: 'पौरोहित्य वर्ग — शास्त्रोक्त विधी कार्यशाळा',
    category: 'paurohitya',
    categoryLabel: 'Paurohitya Classes',
    imageUrl: '/Photos/Surawanee_Paurohitya-Varg-2-updraft-pre-smush-original.jpg',
    year: 'Batch',
    captionEn: 'Practical ritual instruction for household and community pujas.',
    captionMr: 'घरगुती व सार्वजनिक पूजाविधींचे प्रात्यक्षिक प्रशिक्षण.'
  },
  {
    id: 'gal-pau-8',
    titleEn: 'Paurohitya Pooja Vidhi Training',
    titleMr: 'पौरोहित्य पूजा विधी प्रशिक्षण',
    category: 'paurohitya',
    categoryLabel: 'Paurohitya Classes',
    imageUrl: '/Photos/Survani-pujavidhi-updraft-pre-smush-original.png',
    year: 'Classroom',
    captionEn: 'Step-by-step demonstration of Shodashopachar Pooja Vidhi.',
    captionMr: 'षोडशोपचार पूजा विधीचे टप्प्याटप्प्याने मार्गदर्शन.'
  },
  {
    id: 'gal-sanman-1',
    titleEn: 'Shri Shantaram Apte Sanman Samaroh',
    titleMr: 'श्री. शांताराम आपटे सन्मान समारंभ',
    category: 'historical',
    categoryLabel: 'Other Photos',
    imageUrl: '/Photos/Shantaram-Apte-Sanman-e1660833908526-480x270.jpg',
    year: 'Archive',
    captionEn: 'Felicitation ceremony honoring Shri Shantaram Apte for his service to Surawanee.',
    captionMr: 'सुरवाणीच्या सेवेबद्दल श्री. शांताराम आपटे यांचा सन्मान सोहळा.'
  },
  {
    id: 'gal-sanman-2',
    titleEn: 'Former President Shri Shantaram Apte Felicitation',
    titleMr: 'माजी अध्यक्ष श्री. शांताराम आपटे गौरव',
    category: 'historical',
    categoryLabel: 'Other Photos',
    imageUrl: '/Photos/Shantaram-Apte-former-Adhyaksha-Sanman-e1660834164874-480x270.jpg',
    year: 'Archive',
    captionEn: 'Honoring former Adhyaksha Shri Shantaram Apte at Surawanee Dnyanmandir.',
    captionMr: 'सुरवाणी ज्ञानमंदिरचे माजी अध्यक्ष श्री. शांताराम आपटे यांचा सत्कार.'
  },
  {
    id: 'gal-sanman-3',
    titleEn: 'Pradhanacharya Felicitation Ceremony',
    titleMr: 'प्रधानाचार्या सन्मान सोहळा',
    category: 'historical',
    categoryLabel: 'Other Photos',
    imageUrl: '/Photos/pradhanacharya-Sanman-480x360.jpg',
    year: 'Archive',
    captionEn: 'Respectful tribute to Surawanee’s revered Pradhanacharya.',
    captionMr: 'सुरवाणी ज्ञानमंदिरच्या प्रधानाचार्यांचा भावपूर्ण सत्कार.'
  }
];

// Audio items for Knowledge Share and Stotra Pathan (Real MP3s from surawanee.org)
export const AUDIO_ITEMS: AudioItem[] = [
  {
    id: 'aud-ganapati-atharva',
    titleEn: 'Ganapati Atharvashirsha (सस्वर पाठ)',
    titleMr: 'श्री गणपती अथर्वशीर्ष (सस्वर पाठ)',
    subtitleEn: 'Rigvedic cadence with precise swara accents',
    subtitleMr: 'शुद्ध स्वरांसह प्रामाणिक वैदिक उच्चारण',
    category: 'vedic-chant',
    duration: '06:42',
    reciter: 'Surawanee Paurohitya Department',
    shlokaText: 'ॐ नमस्ते गणपतये। त्वमेव प्रत्यक्षं तत्त्वमसि।\nत्वमेव केवलं कर्ताऽसि। त्वमेव केवलं धर्ताऽसि।\nत्वमेव केवलं हर्ताऽसि। त्वमेव सर्वं खल्विदं ब्रह्मासि।',
    transliteration: 'Oṁ namaste gaṇapataye | Tvameva pratyakṣaṁ tattvamasi |',
    meaning: 'Salutations unto you, O Lord Ganapati! You alone are the manifest ultimate Reality.',
    audioUrl: 'https://surawanee.org/wp-content/uploads/2022/08/Ganapati-AtharvaSheersha.mp3',
    audioFrequency: 220
  },
  {
    id: 'aud-shree-sooktam',
    titleEn: 'Shree Sooktam (श्री सूक्तम्)',
    titleMr: 'श्री सूक्तम् (सस्वर पठण)',
    subtitleEn: 'Sacred Rigvedic hymn to Goddess Lakshmi',
    subtitleMr: 'ऋग्वेदातील पवित्र श्री सूक्त पठण',
    category: 'vedic-chant',
    duration: '05:30',
    reciter: 'Surawanee Paurohitya Acharyas',
    shlokaText: 'हिरण्यवर्णां हरिणीं सुवर्णरजतस्रजाम्।\nचन्द्रां हिरण्मयीं लक्ष्मीं जातवेदो म आवह॥',
    transliteration: 'Hiraṇyavarṇāṁ hariṇīṁ suvarṇarajatasrajām |',
    meaning: 'O Agni, invoke for me Goddess Lakshmi, of golden hue, adorned with gold and silver garlands.',
    audioUrl: 'https://surawanee.org/wp-content/uploads/2022/08/shree-sooktam.mp3',
    audioFrequency: 220
  },
  {
    id: 'aud-purush-sooktam',
    titleEn: 'Purush Sooktam (पुरुष सूक्तम्)',
    titleMr: 'पुरुष सूक्तम् (वैदिक पठण)',
    subtitleEn: 'Vedic recitation with authentic swara intonation',
    subtitleMr: 'शुद्ध वैदिक स्वरांसह पुरुष सूक्त पठण',
    category: 'vedic-chant',
    duration: '06:15',
    reciter: 'Surawanee Paurohitya Acharyas',
    shlokaText: 'सहस्रशीर्षा पुरुषः सहस्राक्षः सहस्रपात्।\nस भूमिं विश्वतो वृत्वाऽत्यतिष्ठद्दशाङ्गुलम्॥',
    transliteration: 'Sahasraśīrṣā puruṣaḥ sahasrākṣaḥ sahasrapāt |',
    meaning: 'The Cosmic Being has a thousand heads, a thousand eyes, and a thousand feet, pervading the entire universe.',
    audioUrl: 'https://surawanee.org/wp-content/uploads/2022/08/Purush-Sooktam.mp3',
    audioFrequency: 220
  },
  {
    id: 'aud-ramraksha',
    titleEn: 'Shri Ramraksha Stotra (श्री रामरक्षा स्तोत्र)',
    titleMr: 'श्री रामरक्षा स्तोत्र (शुद्ध उच्चार)',
    subtitleEn: 'Complete Stotra Pathan for daily recitation',
    subtitleMr: 'नित्य पठणासाठी संपूर्ण रामरक्षा स्तोत्र',
    category: 'stotra',
    duration: '09:10',
    reciter: 'Surawanee Stotra Pathan Faculty',
    shlokaText: 'चरितं रघुनाथस्य शतकोटिप्रविस्तरम्।\nएकैकमक्षरं पुंसां महापातकनाशनम्॥',
    transliteration: 'Caritaṁ raghunāthasya śatakoṭipravistaram |',
    meaning: 'The sacred life of Raghunatha is vast; every single syllable of this hymn purifies the mind.',
    audioUrl: 'https://surawanee.org/wp-content/uploads/2022/08/ramraksha.mp3',
    audioFrequency: 220
  },
  {
    id: 'aud-maruti-stotra',
    titleEn: 'Maruti Stotra (मारुती स्तोत्र)',
    titleMr: 'भीमरूपी महारुद्रा — मारुती स्तोत्र',
    subtitleEn: 'Traditional Samarth Ramdas Swami Maruti Stotra',
    subtitleMr: 'समर्थ रामदास स्वामी विरचित मारुती स्तोत्र',
    category: 'stotra',
    duration: '04:20',
    reciter: 'Surawanee Faculty',
    shlokaText: 'भीमरूपी महारुद्रा वज्रहनुमान मारुती।\nवनारी अंजनीसूता रामदूता प्रभंजना॥',
    transliteration: 'Bhīmarūpī mahārudrā vajrahanumāna mārutī |',
    meaning: 'O mighty Hanuman, messenger of Shri Rama, embodiment of strength and devotion.',
    audioUrl: 'https://surawanee.org/wp-content/uploads/2022/08/Maruti-Stotra.mp3',
    audioFrequency: 220
  },
  {
    id: 'aud-maruti-stuti',
    titleEn: 'Maruti Stuti (मारुती स्तुती)',
    titleMr: 'मारुती स्तुती (स्तोत्र पठण)',
    subtitleEn: 'Melodious devotional praise of Lord Hanuman',
    subtitleMr: 'शुद्ध उच्चार व भक्तीपूर्ण मारुती स्तुती',
    category: 'stotra',
    duration: '03:45',
    reciter: 'Surawanee Faculty',
    shlokaText: 'मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम्।',
    transliteration: 'Manojavaṁ mārutatulyavegaṁ jitendriyaṁ buddhimatāṁ variṣṭham |',
    meaning: 'Swift as the mind, fast as the wind, master of the senses, and foremost among the wise.',
    audioUrl: 'https://surawanee.org/wp-content/uploads/2022/08/Maruti-Stuti.mp3',
    audioFrequency: 220
  },
  {
    id: 'aud-navgrah-stotra',
    titleEn: 'Navgraha Stotra (नवग्रह स्तोत्र)',
    titleMr: 'नवग्रह स्तोत्र (शुद्ध पठण)',
    subtitleEn: 'Classical Navgraha Peedahara Stotra',
    subtitleMr: 'नवग्रह स्तोत्र व शांती मंत्र',
    category: 'stotra',
    duration: '04:10',
    reciter: 'Surawanee Paurohitya Acharyas',
    shlokaText: 'जपाकुसुमसंकाशं काश्यपेयं महाद्युतिम्।\nतमोऽरिं सर्वपापघ्नं प्रणतोऽस्मि दिवाकरम्॥',
    transliteration: 'Japākusumasaṁkāśaṁ kāśyapeyaṁ mahādyutim |',
    meaning: 'I bow to Surya, radiant as the hibiscus flower, dispeller of darkness.',
    audioUrl: 'https://surawanee.org/wp-content/uploads/2022/08/Navgrah-Stotra.mp3',
    audioFrequency: 220
  },
  {
    id: 'aud-navnag-stotra',
    titleEn: 'Navnag Stotra (नवनाग स्तोत्र)',
    titleMr: 'नवनाग स्तोत्र (पठण)',
    subtitleEn: 'Traditional Navnag Stotra recitation',
    subtitleMr: 'पारंपरिक नवनाग स्तोत्र पठण',
    category: 'stotra',
    duration: '02:50',
    reciter: 'Surawanee Paurohitya Acharyas',
    shlokaText: 'अनन्तं वासुकिं शेषं पद्मनाभं च कम्बलम्।',
    transliteration: 'Anantaṁ vāsukiṁ śeṣaṁ padmanābhaṁ ca kambalam |',
    meaning: 'Salutations to the nine sacred Nagas: Ananta, Vasuki, Shesha, Padmanabha, and others.',
    audioUrl: 'https://surawanee.org/wp-content/uploads/2022/08/Navnag-Stotra.mp3',
    audioFrequency: 220
  },
  {
    id: 'aud-bharat-savitri',
    titleEn: 'Bharat Savitri Stotra (भारत सावित्री स्तोत्र)',
    titleMr: 'भारत सावित्री स्तोत्र',
    subtitleEn: 'Sacred Mahabharata concluding verses',
    subtitleMr: 'महाभारतातील पवित्र भारत सावित्री स्तोत्र',
    category: 'stotra',
    duration: '05:00',
    reciter: 'Surawanee Faculty',
    shlokaText: 'मातापितृसहस्राणि पुत्रदारशतानि च।\nसंसारेष्वनुभूतानि यान्ति यास्यन्ति चापरे॥',
    transliteration: 'Mātāpitṛsahasrāṇi putradāraśatāni ca |',
    meaning: 'Dharma is eternal; from Dharma arise both prosperity and liberation.',
    audioUrl: 'https://surawanee.org/wp-content/uploads/2022/08/Bharat-Savitri-Stotra.mp3',
    audioFrequency: 220
  },
  {
    id: 'aud-morning-prayers',
    titleEn: 'Morning Prayers (प्रातःस्मरण व प्रार्थना)',
    titleMr: 'प्रातःकालीन प्रार्थना व श्लोक',
    subtitleEn: 'Daily Pratah-Smarana shlokas for students & families',
    subtitleMr: 'दैनंदिन प्रातःस्मरण व संस्कार वर्ग प्रार्थना',
    category: 'prayers',
    duration: '04:30',
    reciter: 'Surawanee Sanskar Varg',
    shlokaText: 'कराग्रे वसते लक्ष्मीः करमध्ये सरस्वती।\nकरमूले तु गोविन्दः प्रभाते करदर्शनम्॥',
    transliteration: 'Karāgre vasate lakṣmīḥ karamadhye sarasvatī |',
    meaning: 'At the tip of the hands resides Lakshmi, in the middle Saraswati, and at the base Govinda.',
    audioUrl: 'https://surawanee.org/wp-content/uploads/2022/08/morning-prayers.mp3',
    audioFrequency: 247
  },
  {
    id: 'aud-prarthana-1',
    titleEn: 'Prarthana 1 — Surawanee Class Prayer',
    titleMr: 'प्रार्थना १ — सुरवाणी वर्ग प्रार्थना',
    subtitleEn: 'Opening invocation chanted before Sanskrit classes',
    subtitleMr: 'वर्ग प्रारंभ प्रार्थना व शांती मंत्र',
    category: 'prayers',
    duration: '02:40',
    reciter: 'Surawanee Students & Faculty',
    shlokaText: 'ॐ सह नाववतु। सह नौ भुनक्तु। सह वीर्यं करवावहै।',
    transliteration: 'Oṁ saha nāvavatu | Saha nau bhunaktu |',
    meaning: 'May we both be protected together; may we be nourished together; may our study be luminous.',
    audioUrl: 'https://surawanee.org/wp-content/uploads/2022/08/Prarthana-1.mp3',
    audioFrequency: 247
  },
  {
    id: 'aud-prarthana-2',
    titleEn: 'Prarthana 2 — Concluding Shanti Path',
    titleMr: 'प्रार्थना २ — समारोप व शांती पाठ',
    subtitleEn: 'Closing prayer chanted at Surawanee Dnyanmandir',
    subtitleMr: 'वर्ग समारोप प्रार्थना व पसायदान / शांती पाठ',
    category: 'prayers',
    duration: '03:10',
    reciter: 'Surawanee Students & Faculty',
    shlokaText: 'ॐ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः।',
    transliteration: 'Oṁ sarve bhavantu sukhinaḥ sarve santu nirāmayāḥ |',
    meaning: 'May all beings be happy; may all be free from illness; may all see auspiciousness.',
    audioUrl: 'https://surawanee.org/wp-content/uploads/2022/08/Prarthana-2.mp3',
    audioFrequency: 247
  }
];

// Document Items for Knowledge Share
export const DOCUMENT_ITEMS: DocumentItem[] = [
  {
    id: 'doc-ganapati-marking',
    titleEn: 'Ganapati Atharvashirsha with Swara Marking (PDF)',
    titleMr: 'श्री गणपती अथर्वशीर्ष (स्वर चिन्हांकित PDF)',
    category: 'Study Material',
    author: 'Surawanee Dyan Mandir Faculty',
    pages: 8,
    fileSize: 'Official PDF',
    language: 'Sanskrit',
    fileUrl: 'https://surawanee.org/wp-content/uploads/2022/08/ganapati-atharva-sheersha-with-marking.pdf',
    descriptionEn: 'Official Ganapati Atharvashirsha text with traditional swara and pronunciation markings from surawanee.org.',
    descriptionMr: 'शुद्ध स्वराघात व उच्चारण चिन्हांसह अधिकृत श्री गणपती अथर्वशीर्ष PDF.'
  },
  {
    id: 'doc-1',
    titleEn: 'Stotra Pathan Pronunciation Guide (स्तोत्र उच्चारण नियम)',
    titleMr: 'स्तोत्र उच्चारण नियम व मार्गदर्शिका',
    category: 'Study Material',
    author: 'Surawanee Dyan Mandir Faculty',
    pages: 28,
    fileSize: '1.8 MB (PDF)',
    language: 'Sanskrit & Marathi',
    descriptionEn: 'Detailed rules on Sanskrit letter articulation, rhythm, and breath discipline for Stotra chanting.',
    descriptionMr: 'स्तोत्र पठणासाठी शुद्ध वर्णोच्चार, यती, लय आणि नियमांची मार्गदर्शिका.'
  },
  {
    id: 'doc-2',
    titleEn: 'Paurohitya Shodashopachar Pooja Reference',
    titleMr: 'षोडशोपचार पूजा संदर्भ पुस्तिका',
    category: 'Syllabus',
    author: 'Surawanee Paurohitya Section',
    pages: 42,
    fileSize: '2.4 MB (PDF)',
    language: 'Sanskrit & Marathi',
    descriptionEn: 'Step-by-step guidance for Shodashopachar Puja, Ganapati Puja, and Satyanarayan rituals.',
    descriptionMr: 'गणपती पूजा, सत्यनारायण व षोडशोपचार पूजा विधींची अधिकृत पुस्तिका.'
  },
  {
    id: 'doc-3',
    titleEn: 'Subhashit Sangraha for School Competitions',
    titleMr: 'शालेय सुभाषित संग्रह व अर्थ',
    category: 'Study Material',
    author: 'Surawanee Subhashit Board',
    pages: 36,
    fileSize: '1.5 MB (PDF)',
    language: 'Sanskrit, Marathi & English',
    descriptionEn: 'Prescribed Subhashitas for interschool chanting competitions organized by Surawanee in Thane.',
    descriptionMr: 'ठाण्यातील आंतरशालेय सुभाषित पठण स्पर्धेसाठी निवडक सुभाषितांचा संग्रह.'
  }
];

// Active Trust Calendar Events
export const TRUST_EVENTS: TrustEvent[] = [
  {
    id: 'event-1',
    titleEn: 'Annual Subhashit Pathan Competition',
    titleMr: 'वार्षिक सुभाषित पठण स्पर्धा',
    date: '2027-02-15',
    day: '15',
    month: 'FEB',
    year: '2027',
    time: '05:00 PM - 08:00 PM',
    venueEn: 'Padma Niwas Sabhagruha, Thane',
    venueMr: 'पद्म निवास सभागृह, ठाणे',
    category: 'Competition',
    isPast: false,
    descriptionEn: 'Interschool Sanskrit Subhashit recitation for school children across Thane district.',
    descriptionMr: 'ठाणे जिल्ह्यातील शालेय विद्यार्थ्यांसाठी आंतरशालेय सुभाषित पठण स्पर्धा.',
    image: '/Photos/Surwanee_competition_6-scaled-updraft-pre-smush-original.jpg'
  },
  {
    id: 'event-2',
    titleEn: 'Bhagavat Geeta Chanting & Dikshant Samaroh',
    titleMr: 'भगवद्गीता पठण व दीक्षांत समारंभ',
    date: '2027-03-20',
    day: '20',
    month: 'MAR',
    year: '2027',
    time: '04:30 PM - 07:30 PM',
    venueEn: 'Thane College Arts Division Hall',
    venueMr: 'ठाणे महाविद्यालय कला विभाग सभागृह',
    category: 'Convocation',
    isPast: false,
    descriptionEn: 'Joint Geeta recitation with Thane College Arts Division and certificate distribution for Paurohitya graduates.',
    descriptionMr: 'ठाणे कॉलेज सोबत भगवद्गीता पठण आणि पौरोहित्य पदवीधरांचा दीक्षांत सोहळा.',
    image: '/Photos/Surawanee_Paurohitya-Ganesh-Pooja-e1660834393968-updraft-pre-smush-original.jpg'
  },
  {
    id: 'event-past-1',
    titleEn: 'Sanskrit Dinotsav & Vidwat Sabha (2024)',
    titleMr: 'संस्कृत दिनोत्सव व विद्वत सभा (२०२४)',
    date: '2024-08-19',
    day: '19',
    month: 'AUG',
    year: '2024',
    time: '05:00 PM - 08:30 PM',
    venueEn: 'Padma Niwas Sabhagruha, Naupada, Thane',
    venueMr: 'पद्म निवास सभागृह, नौपाडा, ठाणे',
    category: 'Celebration',
    isPast: true,
    descriptionEn: 'Grand Sanskrit Day celebration with traditional discourse, student Vakyartha presentations, and guest scholar honors.',
    descriptionMr: 'विद्वत जनांच्या उपस्थितीत संस्कृत दिनोत्सव, विद्यार्थ्यांचे संस्कृत संभाषण सादरीकरण व सन्मान सोहळा.',
    image: '/Photos/Sanskrit-Din-1-updraft-pre-smush-original.jpg'
  },
  {
    id: 'event-past-2',
    titleEn: 'Guru Purnima Vandana & Paurohitya Convocation (2023)',
    titleMr: 'गुरुपौर्णिमा वंदना व पौरोहित्य दीक्षांत सोहळा (२०२३)',
    date: '2023-07-03',
    day: '03',
    month: 'JUL',
    year: '2023',
    time: '09:30 AM - 01:00 PM',
    venueEn: 'Surawanee Sabhagruha, Thane',
    venueMr: 'सुरवाणी सभागृह, ठाणे',
    category: 'Convocation',
    isPast: true,
    descriptionEn: 'Felicitation of senior Sanskrit teachers and certificate awarding ceremony for certified Paurohitya students.',
    descriptionMr: 'ज्येष्ठ संस्कृत शिक्षकांचा सत्कार आणि पौरोहित्य प्रमाणपत्र उत्तीर्ण विद्यार्थ्यांचा दीक्षांत सोहळा.',
    image: '/Photos/Shantaram-Apte-Sanman-e1660833908526-480x270.jpg'
  }
];

export const ENROLLMENTS: EnrollmentRecord[] = [];

export const INQUIRIES: InquiryRecord[] = [];
