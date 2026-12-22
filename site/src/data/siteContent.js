/**
 * Centralized MUGIZH content file (Phase 1 CMS-ready structure).
 * Update text, confirmed experts, upcoming programme batches, or resources here
 * without changing page layouts.
 *
 * Publishing rules (from MUGIZH Website Design & Development Brief, Dec 2026):
 * - Do NOT label developmental enrichment as therapy.
 * - Only publish a therapy pathway as "Available" after provider credentials,
 *   eligibility, delivery mode, scope and referral process are confirmed.
 * - Do NOT add placeholder specialist profiles, unverified partner logos,
 *   or unconfirmed prices, dates, venues or impact claims.
 */

export const SITE = {
  brand: 'MUGIZH',
  brandTamil: 'முகிழ்',
  subtitle: 'Child & Family Development',
  tagline: 'Understand. Nurture. Flourish.',
  location: 'Chennai, Tamil Nadu',
  serviceArea: 'Primarily Chennai & Tamil Nadu, with online access where services are confirmed.',
  phoneDisplay: '+91 89250 80208',
  phoneHref: 'tel:+918925080208',
  whatsappHref:
    'https://wa.me/918925080208?text=Hello%20MUGIZH%2C%20I%20would%20like%20to%20enquire%20about%20a%20consultation%20or%20programme.',
  email: 'mugizhwellness@gmail.com',
  emailHref: 'mailto:mugizhwellness@gmail.com',
  communityName: 'Parenting with Sri',
  founder: {
    name: 'Srividya Manoharan',
    role: 'Founder, MUGIZH | Child & Family Development Coach',
    shortBio:
      'With a background in child psychology, learning and development, and organisational development, Srividya focuses on enabling children, parents and schools to build the skills and environments that support growth.',
    note: 'Exact qualification titles and profile wording are kept intentionally concise pending final founder verification.',
  },
  // Add confirmed specialists here once credentials and profiles are verified.
  confirmedExperts: [
    {
      id: 'srividya-manoharan',
      name: 'Srividya Manoharan',
      role: 'Founder · Child & Family Development Coach',
      focus: 'Parenting guidance, child & adolescent development, and school partnerships',
      bio: 'With a background in child psychology, learning and development, and organisational development, she brings practical, strengths-based support to children, parents and educators.',
      initials: 'SM',
      accent: 'green',
      verified: true,
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Child Development & Therapy', to: '/child-development-therapy' },
  { label: 'For Schools', to: '/for-schools' },
  { label: 'Programmes', to: '/programmes' },
  { label: 'Resources & Community', to: '/resources' },
];

export const WHO_WE_SUPPORT = [
  {
    id: 'children-teens',
    title: 'Children & Adolescents',
    description:
      'Age-appropriate developmental programmes and guidance to build emotional, social, learning and everyday life skills.',
    to: '/services#child-adolescent-development',
    accent: 'green',
    icon: 'Sprout',
  },
  {
    id: 'parents-families',
    title: 'Parents & Families',
    description:
      'Warm, practical parenting guidance and family consultations to navigate everyday challenges and strengthen relationships.',
    to: '/services#parenting-support',
    accent: 'orange',
    icon: 'HeartHandshake',
  },
  {
    id: 'individuals',
    title: 'Individuals & Young Adults',
    description:
      'Support for personal wellbeing, strengths exploration, career clarity and navigating education or life transitions.',
    to: '/services#career-future-readiness',
    accent: 'purple',
    icon: 'Compass',
  },
  {
    id: 'schools',
    title: 'Schools & Educators',
    description:
      'Whole-school developmental initiatives, educator enablement, parent partnerships and customised institutional programmes.',
    to: '/for-schools',
    accent: 'green',
    icon: 'School',
  },
];

export const SERVICES = [
  {
    id: 'parenting-support',
    title: 'Parenting Support',
    short:
      'Support parents in understanding children’s behaviour, emotions and developmental needs, and building practical, positive parenting strategies.',
    examples: ['Parent consultations', 'Parenting guidance', 'Workshops', 'Home strategies'],
    audience: 'Parents and caregivers of young children, school-age children and adolescents.',
    needs: 'Behaviour concerns, emotional regulation at home, communication patterns, routines and everyday parenting transitions.',
    delivery: 'Individual parent consultations, small-group workshops and guided home strategies (availability confirmed upon enquiry).',
    ctaLabel: 'Book a Consultation',
    ctaTo: '/book-consultation?type=parent-child-consultation',
    accent: 'green',
    icon: 'HeartHandshake',
  },
  {
    id: 'child-adolescent-development',
    title: 'Child & Adolescent Development',
    short:
      'Help children and teens strengthen emotional, social, learning and life skills through age-appropriate guidance and developmental programmes.',
    examples: ['Confidence & self-management', 'Attention & working habits', 'Communication & friendships', 'Adolescent adjustment'],
    audience: 'Children and adolescents seeking structured, strengths-based skill building.',
    needs: 'Confidence, emotional awareness, social interactions, attention habits, communication and teen adjustment.',
    delivery: 'Small-group developmental enrichment programmes and age-appropriate guidance sessions (not therapy).',
    ctaLabel: 'Explore Programmes',
    ctaTo: '/programmes',
    accent: 'orange',
    icon: 'Sprout',
  },
  {
    id: 'school-development-programmes',
    title: 'School Development Programmes',
    short:
      'Partner with schools to strengthen student development, educator capabilities, parent engagement and supportive school culture.',
    examples: ['Whole-school initiatives', 'Student sessions', 'Educator training', 'Customised programmes'],
    audience: 'School leadership, management teams, educators and parent communities.',
    needs: 'Student wellbeing, supportive classroom practice, home–school collaboration and structured institutional growth.',
    delivery: 'On-campus or blended partnerships tailored to each school’s context and calendar.',
    ctaLabel: 'Partner with MUGIZH',
    ctaTo: '/for-schools',
    accent: 'purple',
    icon: 'School',
  },
  {
    id: 'family-wellness-relationships',
    title: 'Family Wellness & Relationships',
    short:
      'Support families and individuals in navigating everyday challenges, improving communication and building healthier family environments.',
    examples: ['Communication support', 'Family harmony', 'Everyday challenges', 'Appropriate referrals'],
    audience: 'Families, caregivers and individuals seeking calm, practical guidance.',
    needs: 'Everyday stress, interpersonal communication, family transitions and deciding on next steps for support.',
    delivery: 'Exploratory consultations and structured guidance sessions, with onward referral where specialist care is needed.',
    ctaLabel: 'Book a Consultation',
    ctaTo: '/book-consultation?type=parent-child-consultation',
    accent: 'green',
    icon: 'Users',
  },
  {
    id: 'career-future-readiness',
    title: 'Career & Future Readiness',
    short:
      'Help adolescents and individuals explore strengths, interests and future options, and make informed choices for education and life transitions.',
    examples: ['Career guidance', 'Strengths exploration', 'Decision-making', 'Future readiness skills'],
    audience: 'Adolescents, students and individuals planning academic, career or life transitions.',
    needs: 'Stream and course choices, self-awareness, goal-setting, study/life transitions and future readiness.',
    delivery: 'One-to-one guidance conversations and structured readiness workshops.',
    ctaLabel: 'Book a Consultation',
    ctaTo: '/book-consultation?type=general-enquiry',
    accent: 'orange',
    icon: 'Compass',
  },
  {
    id: 'community-learning-engagement',
    title: 'Community Learning & Engagement',
    short:
      'Make practical learning and reliable resources accessible to families through Parenting with Sri, workshops, discussions and home-learning ideas.',
    examples: ['Parenting with Sri', 'Workshops & discussions', 'Community events', 'Simple home-learning ideas'],
    audience: 'Parents, caregivers, educators and families looking for ongoing learning and shared perspective.',
    needs: 'Practical everyday tips, trusted discussions, relatable resources and supportive peer learning.',
    delivery: 'Community sessions, articles, resource curation and interactive family learning spaces.',
    ctaLabel: 'Join the Community',
    ctaTo: '/resources',
    accent: 'purple',
    icon: 'BookOpen',
  },
];

export const THERAPY_PATHWAYS = [
  {
    id: 'developmental-guidance',
    title: 'Developmental Guidance, Screening & Assessment',
    scope: 'Understand concerns and identify suitable professional screening, assessment or referral pathways.',
    status: 'Planned Pathway',
    icon: 'ClipboardList',
  },
  {
    id: 'child-psychological-support',
    title: 'Child Psychological Support',
    scope: 'Support emotional, behavioural and adjustment-related concerns within the qualified professional’s scope.',
    status: 'Planned Pathway',
    icon: 'Brain',
  },
  {
    id: 'speech-language-therapy',
    title: 'Speech & Language Therapy',
    scope: 'Support children with speech, language and communication needs.',
    status: 'Planned Pathway',
    icon: 'MessageCircle',
  },
  {
    id: 'occupational-therapy',
    title: 'Occupational Therapy',
    scope: 'Support everyday participation, sensory and motor-related needs.',
    status: 'Planned Pathway',
    icon: 'Puzzle',
  },
  {
    id: 'play-based-therapeutic-support',
    title: 'Play-Based Therapeutic Support',
    scope: 'Developmentally appropriate therapeutic approaches delivered by trained professionals.',
    status: 'Planned Pathway',
    icon: 'Sparkles',
  },
  {
    id: 'behavioural-intervention',
    title: 'Behavioural Intervention',
    scope: 'Individualised strategies for behavioural and adaptive-skill needs.',
    status: 'Planned Pathway',
    icon: 'Target',
  },
  {
    id: 'learning-support',
    title: 'Learning Support',
    scope: 'Support learning-related needs and effective learning approaches.',
    status: 'Planned Pathway',
    icon: 'GraduationCap',
  },
];

export const SCHOOL_COMPONENTS = [
  {
    number: '01',
    title: 'Student Development',
    description:
      'Age-appropriate emotional, social, thinking, learning, safety and digital-life competencies.',
    icon: 'Sprout',
  },
  {
    number: '02',
    title: 'Educator Enablement',
    description:
      'Professional learning to strengthen supportive classroom practice and student development.',
    icon: 'Presentation',
  },
  {
    number: '03',
    title: 'Parent Partnership',
    description:
      'Parent awareness, guidance and collaborative home–school engagement.',
    icon: 'HeartHandshake',
  },
  {
    number: '04',
    title: 'Individual Guidance',
    description:
      'Appropriate individual support pathways for students and families when closer guidance is helpful.',
    icon: 'UserCheck',
  },
  {
    number: '05',
    title: 'School Development & Recognition',
    description:
      'School-level development support and thoughtful recognition of progress across the institution.',
    icon: 'Award',
  },
];

export const PROGRAMMES = [
  {
    id: 'growing-skills-for-growing-children',
    badge: 'Flagship Launch Offering · Developmental Enrichment',
    title: 'Growing Skills for Growing Children',
    subtitle: 'Inclusive activity-based development programme for ages 5–10',
    description:
      'Designed to help young children strengthen everyday developmental skills through warm, structured, activity-based sessions. This is a developmental enrichment programme — not therapy.',
    details: [
      { label: 'Age Groups', value: 'Separate batches for 5–7 and 8–10 years' },
      { label: 'Structure', value: 'Two progressive 8-week levels' },
      { label: 'Curriculum', value: '4 modules per level · 2 sessions per module' },
      { label: 'Session Length', value: '90 minutes per session' },
      { label: 'Batch Size', value: 'Ideally 6–8 children per batch' },
      { label: 'Availability', value: 'Batch dates, venue/mode & fees confirmed on enquiry' },
    ],
    focusAreas: [
      'Emotional regulation',
      'Social skills & friendships',
      'Independence & confidence',
      'Attention & working habits',
    ],
    isFlagship: true,
    note: 'Not a therapy or clinical intervention programme. Enrolment details, venues and fees are shared only once a batch is confirmed.',
  },
  {
    id: 'parenting-workshops',
    badge: 'For Parents & Caregivers',
    title: 'Parenting Programmes & Workshops',
    subtitle: 'Practical, non-judgemental sessions for everyday parenting',
    description:
      'Focused workshops and guided discussions helping parents understand child behaviour, communication, emotional wellbeing and supportive routines at home.',
    focusAreas: ['Positive discipline', 'Emotional coaching', 'Everyday routines', 'Home–school connection'],
    isFlagship: false,
    ctaTo: '/book-consultation?type=programme-enquiry',
  },
  {
    id: 'adolescent-career-programmes',
    badge: 'For Teens & Young Adults',
    title: 'Adolescent & Career Programmes',
    subtitle: 'Skill-building and future readiness for growing minds',
    description:
      'Structured group offerings exploring strengths, decision-making, self-management, friendships and academic or career transitions.',
    focusAreas: ['Self-awareness', 'Decision-making', 'Communication', 'Future readiness'],
    isFlagship: false,
    ctaTo: '/book-consultation?type=programme-enquiry',
  },
  {
    id: 'school-programmes-card',
    badge: 'For Institutions',
    title: 'School Partnerships & Initiatives',
    subtitle: 'The Whole School Programme and customised modules',
    description:
      'Developmental programmes designed with school teams to support students, educators and parent communities together.',
    focusAreas: ['Student sessions', 'Educator enablement', 'Parent sessions', 'Customised initiatives'],
    isFlagship: false,
    ctaTo: '/for-schools',
    ctaLabel: 'Explore For Schools',
  },
];

export const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Connect',
    description: 'Listen with empathy and understand the child, family or school context.',
    accent: 'green',
  },
  {
    step: '02',
    title: 'Explore',
    description: 'Identify strengths, needs and suitable support pathways.',
    accent: 'orange',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Build skills and practical strategies through appropriate guidance and programmes.',
    accent: 'purple',
  },
  {
    step: '04',
    title: 'Grow',
    description: 'Encourage progress, confidence and ongoing development in everyday life.',
    accent: 'green',
  },
];

export const WHY_CHOOSE_MUGIZH = [
  {
    title: 'Strengths-Based & Family-Centred',
    description:
      'We look beyond labels and focus on each child’s potential, nurturing the family, school and community around them.',
    icon: 'Sun',
  },
  {
    title: 'Coordinated Ecosystem',
    description:
      'One warm, organised place connecting developmental programmes, parenting guidance, specialist pathways and school partnerships.',
    icon: 'Layers',
  },
  {
    title: 'Practical, Everyday Strategies',
    description:
      'Guidance grounded in child development and psychology — translated into simple, doable steps for real homes and classrooms.',
    icon: 'Lightbulb',
  },
  {
    title: 'Transparent & Ethical Scope',
    description:
      'Clear distinction between enrichment, guidance and specialist therapy, with honest communication on availability and referrals.',
    icon: 'ShieldCheck',
  },
];

export const RESOURCES = [
  {
    id: 'everyday-emotional-regulation',
    category: 'Parenting Tip',
    title: 'Helping children name big feelings before fixing behaviour',
    summary:
      'Simple, everyday language parents can use to acknowledge frustration, calm the moment and build emotional awareness over time.',
    body: [
      'When a child feels overwhelmed, instructions and lectures rarely land. Starting with calm presence and a simple name for the feeling ("That looked really frustrating") helps shift the moment from reactivity toward connection.',
      'Once the wave settles, you can gently explore what happened and practise one small alternative for next time. Over time, children borrow that calm language for themselves.',
      'Note: This launch resource is part of the editable Parenting with Sri template. Additional founder-authored articles and bilingual Tamil–English resources can be added as Phase 2 grows.',
    ],
    readTime: '3 min read',
    accent: 'green',
  },
  {
    id: 'home-learning-routines',
    category: 'Home Activity',
    title: 'Small daily routines that build independence (ages 5–10)',
    summary:
      'Practical ideas like visual checklists, choice-giving and tidy-up cues that encourage confidence without turning evenings into battles.',
    body: [
      'Independence grows in small, predictable steps. Choosing tomorrow’s uniform, packing a water bottle, or laying out study materials for 15 minutes teaches planning and ownership naturally.',
      'Try pairing a short checklist with warm encouragement rather than perfection. Notice the effort ("You remembered to set up your desk on your own") to reinforce working habits.',
      'Note: Starter community resource template ready for expansion with printable sheets and curated recommendations.',
    ],
    readTime: '4 min read',
    accent: 'orange',
  },
  {
    id: 'choosing-right-support',
    category: 'Guidance Guide',
    title: 'Developmental enrichment, parenting guidance, or specialist therapy?',
    summary:
      'A clear, reassuring overview of how families can think about different forms of support without self-diagnosing or feeling overwhelmed.',
    body: [
      'Every child grows at their own pace. Sometimes parents simply want practical strategies for everyday routines or communication; other times, a child benefits from a structured skill-building group like Growing Skills for Growing Children.',
      'Where persistent developmental, communication, sensory, emotional or learning concerns arise, consulting an appropriately qualified specialist helps clarify the right next step. An initial enquiry conversation at MUGIZH can help point you toward a suitable pathway.',
    ],
    readTime: '4 min read',
    accent: 'purple',
  },
];

export const ENQUIRY_TYPES = [
  { value: 'parent-child-consultation', label: 'Parent / Child Consultation' },
  { value: 'developmental-therapy', label: 'Developmental / Therapy Pathway Enquiry' },
  { value: 'programme-enquiry', label: 'Programme Enquiry (e.g., Growing Skills)' },
  { value: 'school-partnership', label: 'School Partnership Enquiry' },
  { value: 'general-enquiry', label: 'General Enquiry' },
];
