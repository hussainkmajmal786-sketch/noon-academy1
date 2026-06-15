// Real program content from Noon Virtual Moral School materials.

export const whyUs = [
  "Structured 3-Level Islamic Studies with simple, easy-to-follow curriculum",
  "Qualified & experienced male & female mentors",
  "Interactive live one-to-one, micro group & group classes",
  "Specialized Qur'an, Hifz & Madrasa support programs",
  "Flexible scheduling designed for busy families",
  "Continuous progress monitoring & an effective Moral Diary system",
  "Term-based assessments & recognized certifications",
  "Engaging competitions, workshops & enrichment programs",
  "Character building through Islamic values, manners & daily rituals",
];

export const corePrograms = [
  {
    title: "Three-Level Exclusive Islamic Studies (4½ Years)",
    desc: "A professionally structured curriculum providing progressive Islamic learning and character development across Basic, Mid and Higher levels.",
  },
  {
    title: "Qur'an Learning with Tajweed",
    desc: "Learn correct Qur'an recitation under certified Huffaz, with a strong focus on accuracy, fluency and excellence.",
  },
  {
    title: "Thajheez Course",
    desc: "Comprehensive training in Islamic funeral rites, burial procedures and proper condolence etiquette per authentic teachings.",
  },
  {
    title: "Madrassa Supporting Courses",
    desc: "Specialized support for students attending regular madrassas, including public exam assistance for Grades 5, 7, 10 & 12.",
  },
  {
    title: "Daily Islamic Practice Monitoring",
    desc: "Regular guidance, mentoring and follow-up to help students build strong Islamic values, habits and daily practices.",
  },
];

export const levels = [
  {
    name: "Basic Level",
    duration: "8 months",
    forClasses: "Beginners",
    points: [
      "Arabic Language Foundation — alphabet, pronunciation, reading & writing",
      "Islamic Character Development — manners, values, duas, moral lessons",
      "Qur'an Recitation & Memorization — Surah Al-Fatihah & last 10 surahs with Tajweed",
    ],
  },
  {
    name: "Mid Level",
    duration: "1½ years",
    forClasses: "Classes 2–5",
    points: [
      "In-depth study of Islamic beliefs and the Pillars of Islam",
      "Seerah of Prophet Muhammad ﷺ and its practical lessons",
      "Essential Fiqh of Wudu and Salah",
      "Guided Qur'an recitation with Tajweed & memorization of selected surahs",
    ],
  },
  {
    name: "Higher Level 1",
    duration: "1 year",
    forClasses: "Classes 5–7",
    points: [
      "Advanced Tajweed and Qur'anic recitation",
      "Islamic History and the Lives of the Prophets",
      "Aqeedah (Islamic Creed & Theology)",
      "Fiqh (Islamic Jurisprudence) and Akhlaq",
    ],
  },
  {
    name: "Higher Level 2",
    duration: "1 year",
    forClasses: "Classes 7–10",
    points: [
      "Hadith Studies",
      "History of the Sahabah (Companions)",
      "Tafsir — understanding and reflection of the Qur'an",
      "Advanced Fiqh, practical rulings & Islamic ethics",
    ],
  },
];

// Contact & social (from the official Noon promo banner).
export const contact = {
  phones: ["9539 415 313", "9539 915 313", "9562 115 313"],
  social: "noonacademy",
  // Malayalam tagline from the banner — "Let's make our children's religious
  // learning smart too." Shown alongside the English line.
  taglineMl: "നമ്മുടെ മക്കളുടെ മതപഠനവും സ്മാർട്ടാക്കാം",
  taglineEn: "Let's make our children's religious learning smart too.",
};

// Path to the official promotional banner image (drop the file in /public).
export const promoBanner = {
  src: "/promo-banner.jpg",
  alt: "Noon Virtual Moral School — Let's make our children's religious learning smart. Contact us today.",
};

// Enrollable programs (Xylem-style "batches/courses" grid). Each is a clear,
// scannable card with a tag, duration, mode, and an enroll path.
export const enrollPrograms = [
  {
    title: "Basic Level Program",
    tag: "Foundation",
    audience: "Beginners",
    duration: "8 months",
    mode: "Live + Recorded",
    highlights: ["Arabic alphabet & reading", "Last 10 surahs with Tajweed", "Islamic manners & duas"],
    popular: false,
  },
  {
    title: "Mid Level Program",
    tag: "Core Studies",
    audience: "Classes 2–5",
    duration: "1½ years",
    mode: "Live classes",
    highlights: ["Beliefs & Pillars of Islam", "Seerah of the Prophet ﷺ", "Fiqh of Wudu & Salah"],
    popular: true,
  },
  {
    title: "Higher Level 1 & 2",
    tag: "Advanced",
    audience: "Classes 5–10",
    duration: "2 years",
    mode: "Live classes",
    highlights: ["Aqeedah, Fiqh & Akhlaq", "Hadith & Tafsir studies", "History of the Sahabah"],
    popular: false,
  },
  {
    title: "Qur'an with Tajweed",
    tag: "Qur'an",
    audience: "All ages",
    duration: "Ongoing",
    mode: "1-to-1 / group",
    highlights: ["Certified Huffaz mentors", "Accuracy & fluency focus", "Memorization support"],
    popular: false,
  },
  {
    title: "Madrasa & Public Exam Support",
    tag: "Support",
    audience: "Grades 5, 7, 10, 12",
    duration: "Exam-aligned",
    mode: "Live + model exams",
    highlights: ["Exam strategies", "Previous-year analysis", "High-yield coverage"],
    popular: false,
  },
  {
    title: "Thajheez Course",
    tag: "Short course",
    audience: "Adults & youth",
    duration: "Short course",
    mode: "Live",
    highlights: ["Islamic burial practices", "Funeral rites & procedures", "Condolence etiquette"],
    popular: false,
  },
];

// Results & achievements (Xylem-style "our results" proof band).
export const achievements = [
  { value: "1,200+", label: "Students enrolled" },
  { value: "850+", label: "Certificates awarded" },
  { value: "30+", label: "Countries reached" },
  { value: "95%", label: "Term completion rate" },
];

// Mentors showcase ("learn from the best"). Photos optional → initials fallback.
export const mentors = [
  { name: "Ustadh Ali Hudawi", subject: "Islamic Studies & Academics", credential: "Hudawi" },
  { name: "Ustadh Haris Hudawi", subject: "Curriculum & Tajweed", credential: "Hudawi" },
  { name: "Ustadh Umar Baqavi", subject: "Aqeedah & Fiqh", credential: "Baqavi" },
  { name: "Ustadh Shameer Anwari", subject: "Qur'an & Mentorship", credential: "Anwari" },
];

// Impact stats (social proof band). Values are display strings.
export const stats = [
  { value: 30, suffix: "+", label: "Countries reached" },
  { value: 1200, suffix: "+", label: "Students enrolled" },
  { value: 95, suffix: "%", label: "Parent satisfaction" },
  { value: 4.5, suffix: " yr", label: "Structured curriculum", decimals: 1 },
];

// How it works — the family onboarding journey.
export const howItWorks = [
  {
    step: "01",
    title: "Choose a level",
    desc: "Pick the right starting point — Basic, Mid, or Higher — based on your child's age and prior learning.",
  },
  {
    step: "02",
    title: "Meet your mentor",
    desc: "Get matched with a qualified male or female mentor and a schedule that fits your family.",
  },
  {
    step: "03",
    title: "Learn & track daily",
    desc: "Join live classes, complete lessons, and build good habits with the daily Moral Diary tracker.",
  },
  {
    step: "04",
    title: "Grow & get certified",
    desc: "Earn XP, badges, and term-based certifications as your child progresses with confidence.",
  },
];

// Parent testimonials (social proof). Photos optional → initials fallback.
export const testimonials = [
  {
    quote:
      "My son looks forward to his classes now. The habit tracker turned daily prayers and Qur'an reading into something he's proud to keep up.",
    name: "Fatima R.",
    role: "Parent of a Mid Level student",
  },
  {
    quote:
      "The mentors are patient and truly knowledgeable. The structured levels made it easy to know exactly what my daughter is learning each term.",
    name: "Abdullah K.",
    role: "Parent of a Basic Level student",
  },
  {
    quote:
      "Living abroad, finding authentic Islamic education was hard. Noon brought a real madrasa experience right into our home with flexible timings.",
    name: "Sumayya A.",
    role: "Parent of two students",
  },
];

// Frequently asked questions.
export const faqs = [
  {
    q: "What ages and levels do you teach?",
    a: "We offer a structured 3-level curriculum: Basic (beginners), Mid (classes 2–5), and Higher 1 & 2 (classes 5–10), plus Qur'an with Tajweed and madrasa support courses.",
  },
  {
    q: "Are classes live or recorded?",
    a: "Both. Students join interactive live one-to-one, micro-group, or group classes, and can revisit recorded lessons anytime in their dashboard.",
  },
  {
    q: "Do you offer male and female mentors?",
    a: "Yes. We have qualified and experienced male and female mentors so every family can choose what suits them best.",
  },
  {
    q: "How do parents track progress?",
    a: "Parents get a dedicated dashboard with attendance, progress reports, habit streaks, and direct communication with teachers — plus weekly updates.",
  },
  {
    q: "Is the schedule flexible?",
    a: "Absolutely. Scheduling is designed for busy families, with flexible timings that work across different time zones around the world.",
  },
];

// School vision & mission
export const vision = {
  statement:
    "To raise a generation rooted in faith and refined in character — making quality Islamic and moral education accessible to every family, anywhere in the world.",
  mission:
    "Through a structured curriculum, devoted mentors, and innovative technology, we nurture knowledge, worship, and good conduct (akhlaq) so that every student grows into a confident, God-conscious, and contributing member of society.",
  values: [
    { title: "Ilm (Knowledge)", desc: "Authentic learning grounded in the Qur'an and Sunnah." },
    { title: "Akhlaq (Character)", desc: "Manners and morals at the heart of everything we teach." },
    { title: "Ihsan (Excellence)", desc: "Striving for excellence in worship, study, and service." },
    { title: "Access for all", desc: "Flexible, affordable learning for busy modern families." },
  ],
};

// Founder & directors — leadership team with individual focus / vision.
// `founder: true` highlights the founder card.
export const directors = [
  {
    name: "Umar Baqavi",
    role: "Founder & Managing Director",
    founder: true,
    focus: "Vision & Leadership",
    photo: "/directors/umar-baqavi.jpg",
    vision:
      "I founded Noon to make authentic Islamic education simple, structured, and reachable for every child — so that distance, schedules, or resources never stand between a family and quality moral learning.",
  },
  {
    name: "Ali Hudawi",
    role: "Co-Founder & Academic Head",
    focus: "Academics & Pedagogy",
    photo: "/directors/ali-hudawi.jpg",
    vision:
      "Our academics are built level by level — from Arabic foundations to advanced Islamic sciences — so every learner progresses with clarity, confidence, and depth.",
  },
  {
    name: "Haris Hudawi",
    role: "Director & Syllabus Head",
    focus: "Curriculum & Syllabus",
    photo: "/directors/haris-hudawi.jpg",
    vision:
      "A great syllabus balances Qur'an, belief, fiqh, and character. I design ours to be progressive, practical, and rooted in authentic sources.",
  },
  {
    name: "Shameer Anwari",
    role: "Director & Resource Person",
    focus: "Mentorship & Resources",
    photo: "/directors/shameer-anwari.jpg",
    vision:
      "Behind every confident student is a devoted mentor. I focus on equipping our teachers and learners with the best resources and guidance.",
  },
  {
    name: "Ajmal Hussain",
    role: "Director & Social Media Head",
    focus: "Outreach & Community",
    photo: "/directors/ajmal-hussain.jpg",
    vision:
      "Knowledge should reach far and wide. I work to connect families to Noon and build a warm, engaged community around moral learning.",
  },
];
