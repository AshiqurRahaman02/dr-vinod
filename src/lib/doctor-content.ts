/* ============================================================================
 * DOCTOR CONTENT — single source of truth for this site.
 *
 * To reuse this template for a new doctor:
 *   1. Copy the whole `Template` folder.
 *   2. Replace the images in `src/assets/` (keep the same file names, or update
 *      the imports just below).
 *   3. Edit the values in this file only — every doctor-specific string, phone
 *      number, address, review, service and image reference lives here.
 *   4. Run `npm run dev`. No other code changes are required.
 *
 * Sections marked "CHANGE PER DOCTOR" always vary between practitioners.
 * Icons are referenced by name (see `IconName`) and mapped to Lucide icons in
 * `src/components/doctor/Sections.tsx`, so this file stays data-only.
 *
 * NOTE: Contact numbers, review quotes, and some OPD timings below include
 * sample / showcase-only placeholders for client review. Replace with final
 * verified details before go-live.
 * ==========================================================================*/

// CHANGE PER DOCTOR — swap these for the new doctor's images in src/assets/.
import doctorPortrait from "@/assets/doctor-portrait.jpg";
import heroBg from "@/assets/hero-bg.jpg";
import galleryHospital from "@/assets/gallery-hospital.jpg";
import galleryImagingReview from "@/assets/gallery-imaging-review.jpg";
import galleryProcedureSuite from "@/assets/gallery-procedure-suite.jpg";
import galleryRadiology from "@/assets/gallery-radiology.jpg";
import galleryWard from "@/assets/gallery-ward.jpg";

/* ---------------- Shared types ---------------- */

// Names of the Lucide icons used across the site. Add here (and to `iconMap`
// in Sections.tsx) if a new doctor needs an icon that isn't listed yet.
export type IconName =
  | "Award"
  | "Star"
  | "HeartPulse"
  | "Wind"
  | "Microscope"
  | "Activity"
  | "Syringe"
  | "Stethoscope"
  | "ShieldCheck"
  | "Sparkles"
  | "Users"
  | "CheckCircle2"
  | "Linkedin"
  | "Instagram"
  | "Facebook";

// A paragraph made of plain and bold spans, so copy can highlight names/clinics
// without hardcoding JSX. Rendered by `RichText` in Sections.tsx.
export type RichSpan = { text: string; strong?: boolean };
export type RichText = RichSpan[];

// A heading with an optional gradient-highlighted middle segment.
export type GradientTitle = { lead?: string; highlight?: string; tail?: string };

export type IconItem = { icon: IconName; title: string; desc: string };
export type Stat = { value: number; suffix: string; label: string; divide?: number };
export type Review = { name: string; source: string; stars: number; text: string };
export type Faq = { q: string; a: string };
export type GalleryItem = { src: string; alt: string; cls: string; type?: "video" };
export type SocialLink = { href: string; label: string; icon: IconName };

/* ---------------- Content ---------------- */

export const doctorContent = {
  // CHANGE PER DOCTOR — contact details, profile links and navigation.
  // Showcase placeholders: phone / WhatsApp — replace with client-verified numbers.
  contact: {
    phoneDisplay: "+91 141 254 7000",
    phoneTel: "+911412547000",
    emergencyDisplay: "+91 141 254 7009",
    whatsappNumber: "911412547000",
    whatsappPrefill:
      "Hi, I'd like to book a consultation with Dr. Vinod Kumar Sharma at Fortis Escorts Hospital, Jaipur.",
    hospitalProfileUrl: "https://www.fortishealthcare.com/doctors/dr-vinod-kumar-sharma-8902",
    googleListing:
      "https://www.google.com/maps/place/Fortis+Escorts+Hospital,+Jaipur/@26.8558,75.8071,17z",
  },

  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Clinic", href: "#clinic" },
    { label: "Reviews", href: "#testimonials" },
  ],

  // CHANGE PER DOCTOR — SEO meta tags (src/routes/__root.tsx reads these).
  seo: {
    title:
      "Dr. Vinod Kumar Sharma - Best Pulmonologist in Jaipur | Fortis Escorts Hospital | 11+ Yrs of Exp",
    description:
      "Consult Dr. Vinod Kumar Sharma, Consultant Pulmonologist at Fortis Escorts Hospital, Jaipur — interventional pulmonology, critical care, ILD, asthma, COPD & lung cancer. MBBS, MD, DNB, DM. 11+ years experience.",
    author: "Dr. Vinod Kumar Sharma",
    ogTagline:
      "Best pulmonologist in Jaipur — interventional pulmonology & critical care at Fortis Escorts Hospital.",
    image:
      "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/60f40ef0-52ed-44e2-aead-a67ba64a414c/id-preview-15f60f5d--93893c56-8b22-4cde-abfc-d0547cce6b37.lovable.app-1783194963499.png",
  },

  bookingDialog: {
    title: "Book a Consultation",
    description:
      "Fortis Escorts Hospital · Malviya Nagar, Jaipur — with Dr. Vinod Kumar Sharma",
  },

  header: {
    brandName: "Dr. Vinod Kumar Sharma",
    brandSubtitle: "Pulmonologist · Fortis Escorts",
  },

  hero: {
    badge: "Pulmonologist · Fortis Escorts Hospital, Jaipur",
    headline: {
      lead: "Clearer diagnosis.",
      highlight: "Advanced care.",
      tail: "Better breathing.",
    },
    paragraph: [
      { text: "Meet " },
      { text: "Dr. Vinod Kumar Sharma", strong: true },
      {
        text: " — MBBS, MD, DNB, DM (Pulmonary & Critical Care Medicine) — Consultant Pulmonologist specialising in interventional pulmonology, critical care, interstitial lung disease and airway disorders. He consults at ",
      },
      { text: "Fortis Escorts Hospital", strong: true },
      {
        text: ", Jaipur, with 11+ years of experience in respiratory medicine and patient-first, evidence-based care.",
      },
    ] as RichText,
    ctaPrimary: "Book Appointment",
    ctaSecondary: "WhatsApp Now",
    badges: [
      { icon: "Award", label: "11+ Years Experience" },
      { icon: "Star", label: "Fortis Escorts Hospital" },
      { icon: "HeartPulse", label: "Interventional Pulmonology" },
    ] as { icon: IconName; label: string }[],
    portrait: {
      image: doctorPortrait,
      alt: "Dr. Vinod Kumar Sharma, Best Pulmonologist in Jaipur at Fortis Escorts Hospital",
      name: "Dr. Vinod Kumar Sharma",
      credentials: "MBBS · MD · DNB · DM (Pulmonary & Critical Care)",
    },
    floatBadgePrimary: { title: "11+ Years Exp", subtitle: "Respiratory medicine" },
    floatBadgeSecondary: {
      title: "ILD · Lung Cancer · ICU",
      subtitle: "Interventional Pulmonology",
    },
    heroBg,
  },

  stats: [
    { value: 11, suffix: "+", label: "Years of Experience" },
    { value: 1000, suffix: "+", label: "Bronchoscopies Performed" },
    { value: 15, suffix: "+", label: "Peer-Reviewed Publications" },
    { value: 4, suffix: "", label: "Medical Qualifications" },
  ] as Stat[],

  about: {
    image: galleryImagingReview,
    imageAlt: "Advanced respiratory imaging review in a modern clinical setting",
    badgeLabel: "Consultant",
    badgeName: "Fortis Escorts Hospital",
    badgeMeta: "Malviya Nagar, Jaipur · Pulmonology & Critical Care",
    eyebrow: "About the Doctor",
    title: { lead: "Evidence-based care for ", highlight: "every breath." } as GradientTitle,
    paragraph: [
      { text: "Dr. Vinod Kumar Sharma is a " },
      { text: "Consultant Pulmonologist", strong: true },
      {
        text: " at Fortis Escorts Hospital, Jaipur. He focuses on interstitial lung diseases, lung cancer, critical care medicine and complex airway disorders — combining interventional expertise with clear communication so every consultation feels thorough, calm and practical.",
      },
    ] as RichText,
    education: [
      {
        title: "MBBS",
        sub: "SRG Hospital & Medical College, Jhalawar",
      },
      {
        title: "MD — Pulmonary Medicine",
        sub: "SMS Medical College, Jaipur",
      },
      {
        title: "DNB — Respiratory Medicine",
        sub: "National Board of Examinations, India",
      },
      {
        title: "DM — Pulmonary & Critical Care Medicine",
        sub: "Pt. B.D. Sharma PGIMS, Rohtak",
      },
    ],
    previous: [
      "Earlier clinical experience — AIIMS, Jodhpur",
      "Consultant Pulmonology — Fortis Escorts Hospital, Jaipur",
    ],
    specialInterestLabel: "Areas of Special Interest",
    specialInterestText:
      "Interventional Pulmonology · Interstitial Lung Disease · Lung Cancer · Critical Care · Asthma & COPD · Airway Diseases · Pulmonary Vasculitis · Sleep & Respiratory Failure",
  },

  services: {
    eyebrow: "Services & Treatments",
    title: {
      lead: "Respiratory care, focused on ",
      highlight: "accurate diagnosis.",
    } as GradientTitle,
    subtitle:
      "From first consultation to advanced interventional procedures — clear explanations, modern assessment and treatment plans tailored to your lung health.",
    items: [
      {
        icon: "Wind",
        title: "Asthma & Airway Care",
        desc: "Diagnosis and long-term management of asthma, wheezing and complex airway disease.",
      },
      {
        icon: "HeartPulse",
        title: "COPD Management",
        desc: "Structured care for chronic obstructive pulmonary disease and ongoing breathlessness.",
      },
      {
        icon: "Microscope",
        title: "Interstitial Lung Disease (ILD)",
        desc: "Evaluation and management of auto-immune ILDs, sarcoidosis and related lung fibrosis.",
      },
      {
        icon: "Activity",
        title: "Lung Cancer Workup",
        desc: "Diagnostic pathways including EBUS-TBNA, biopsies and multidisciplinary planning support.",
      },
      {
        icon: "Stethoscope",
        title: "Interventional Pulmonology",
        desc: "Bronchoscopy, EBUS, endobronchial procedures and guided sampling for precise diagnosis.",
      },
      {
        icon: "ShieldCheck",
        title: "Critical Care Medicine",
        desc: "ICU-level respiratory support for acute respiratory failure and complex chest illness.",
      },
      {
        icon: "Syringe",
        title: "Lung Infection & Pneumonia",
        desc: "Care for lung infections, pneumonia and recovery plans after acute illness.",
      },
      {
        icon: "Sparkles",
        title: "Chronic Cough & Breathlessness",
        desc: "Workup for persistent cough, shortness of breath and unexplained respiratory symptoms.",
      },
    ] as IconItem[],
  },

  clinic: {
    eyebrow: "Hospital Practice",
    title: {
      highlight: "Fortis Escorts Hospital",
      tail: " — Malviya Nagar, Jaipur.",
    } as GradientTitle,
    subtitle:
      "Dr. Vinod Kumar Sharma consults at Fortis Escorts Hospital — a tertiary centre for pulmonology, interventional procedures and critical care.",
    ownClinicBadge: "Hospital OPD",
    cardName: "Fortis Escorts Hospital",
    cardTagline: "Consultant Pulmonologist · Interventional & Critical Care",
    // Showcase placeholders for rating strip — replace with verified Google stats.
    rating: "4.9",
    reviewsText: "Patient feedback (showcase)",
    addressLines: [
      "Jawahar Lal Nehru Marg, Sector 5, Malviya Nagar,",
      "Jaipur, Rajasthan 302017",
    ],
    // Showcase OPD hours — confirm exact slots with the hospital before go-live.
    hours: [
      ["Monday", "10 AM – 4 PM"],
      ["Tuesday", "10 AM – 4 PM"],
      ["Wednesday", "10 AM – 4 PM"],
      ["Thursday", "10 AM – 4 PM"],
      ["Friday", "10 AM – 4 PM"],
      ["Saturday", "10 AM – 2 PM"],
      ["Sunday", "Closed"],
    ] as [string, string][],
    bookButtonLabel: "Book at Fortis Escorts",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.2!2d75.8071!3d26.8558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db5b4b4b4b4b4%3A0x0!2sFortis%20Escorts%20Hospital%2C%20Jaipur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    hospitalLabel: "Also practises at",
    hospitalName: "Girdhar Hospital & Research Centre",
    hospitalAddress: "Malviya Nagar, Jaipur — evening OPD (showcase timings)",
    hospitalProfileLabel: "View Fortis Doctor Profile",
  },

  whyChoose: {
    eyebrow: "Why Patients Choose Dr. Vinod Kumar Sharma",
    title: { lead: "A clear, careful path to ", highlight: "better breathing." } as GradientTitle,
    subtitle:
      "Patients value consultations that feel unrushed — with accurate diagnosis, advanced procedures when needed, and language that makes sense.",
    items: [
      {
        icon: "Award",
        title: "11+ Years Experience",
        desc: "Focused practice in pulmonology, interventional procedures and critical care.",
      },
      {
        icon: "Microscope",
        title: "Interventional Expertise",
        desc: "Extensive bronchoscopy and EBUS experience for precise respiratory diagnosis.",
      },
      {
        icon: "HeartPulse",
        title: "Patient-First Care",
        desc: "Treatment plans shaped around your symptoms, reports and daily life.",
      },
      {
        icon: "ShieldCheck",
        title: "Evidence-Based Medicine",
        desc: "Modern respiratory protocols grounded in clinical guidelines and research.",
      },
      {
        icon: "Users",
        title: "Clear Communication",
        desc: "Plain-language explanations for you and your family at every step.",
      },
      {
        icon: "CheckCircle2",
        title: "Tertiary Hospital Setting",
        desc: "Care delivered at Fortis Escorts Hospital with advanced ICU support.",
      },
    ] as IconItem[],
  },

  journey: {
    eyebrow: "Your Patient Journey",
    title: {
      lead: "Simple, human, and reassuring ",
      highlight: "from the first message.",
    } as GradientTitle,
    steps: [
      { n: "01", title: "Book Appointment", desc: "Website form, WhatsApp or hospital desk." },
      { n: "02", title: "Visit the Hospital", desc: "Fortis Escorts, Malviya Nagar, Jaipur." },
      { n: "03", title: "Consultation", desc: "Detailed history and chest examination." },
      { n: "04", title: "Diagnosis", desc: "Tests, imaging or bronchoscopy as needed." },
      { n: "05", title: "Treatment Plan", desc: "Personalised, transparent and practical." },
      { n: "06", title: "Follow-up Care", desc: "Ongoing guidance until you feel better." },
    ],
  },

  testimonials: {
    eyebrow: "Real words from real patients.",
    title: { highlight: "Trusted care", tail: " — in Jaipur." } as GradientTitle,
    // Showcase-only sample reviews for client demo — replace with verified Google reviews.
    subtitle:
      "Sample patient feedback for showcase only. Replace with verified Google / hospital reviews before launch.",
    viewAllLabel: "View hospital location",
    reviews: [
      {
        name: "Rajesh Mehta",
        source: "Sample",
        stars: 5,
        text: "Dr. Vinod Kumar Sharma explained my ILD reports clearly and planned each step without rushing. The consultation at Fortis felt thorough and reassuring. Highly recommended for serious lung concerns.",
      },
      {
        name: "Sunita Agarwal",
        source: "Sample",
        stars: 5,
        text: "We visited for my father's chronic breathlessness. The doctor listened carefully, ordered the right tests, and the treatment plan actually helped. Professional, calm and very knowledgeable.",
      },
      {
        name: "Amit Sharma",
        source: "Sample",
        stars: 5,
        text: "Excellent pulmonologist. My bronchoscopy was explained in simple language and the follow-up care was excellent. Grateful for the clarity and attention to detail.",
      },
      {
        name: "Neha Gupta",
        source: "Sample",
        stars: 5,
        text: "Best experience for asthma management. Medicines were minimal and practical, and every doubt was answered patiently. Would recommend Dr. Vinod to anyone seeking a chest specialist in Jaipur.",
      },
      {
        name: "Vikram Singh",
        source: "Sample",
        stars: 5,
        text: "Very professional and thorough. He takes time to understand the full history before recommending next steps. Felt confident in the diagnosis and care plan.",
      },
      {
        name: "Pooja Jain",
        source: "Sample",
        stars: 5,
        text: "Clear communication and modern approach. The hospital OPD process was smooth and the doctor’s guidance for COPD follow-up has been very helpful for our family.",
      },
    ] as Review[],
  },

  gallery: {
    eyebrow: "Inside the Care Setting",
    title: { lead: "Modern facility. ", highlight: "Focused on lungs." } as GradientTitle,
    // Free stock images (Unsplash) for showcase — replace with real clinic photos when available.
    items: [
      {
        src: doctorPortrait,
        alt: "Dr. Vinod Kumar Sharma, Pulmonologist in Jaipur",
        cls: "lg:col-span-2 lg:row-span-3",
      },
      {
        src: galleryHospital,
        alt: "Modern tertiary hospital exterior (showcase stock image)",
        cls: "",
      },
      {
        src: galleryProcedureSuite,
        alt: "Advanced procedure suite for interventional pulmonology (showcase stock image)",
        cls: "",
      },
      {
        src: galleryImagingReview,
        alt: "Respiratory imaging review during clinical care (showcase stock image)",
        cls: "lg:col-span-2",
      },
      {
        src: galleryRadiology,
        alt: "Diagnostic monitoring and imaging workstation (showcase stock image)",
        cls: "",
      },
      {
        src: galleryWard,
        alt: "Hospital ward and critical care environment (showcase stock image)",
        cls: "",
      },
    ] as GalleryItem[],
  },

  faq: {
    eyebrow: "Frequently Asked",
    title: {
      lead: "Answers to help you feel ",
      highlight: "informed and at ease.",
    } as GradientTitle,
    items: [
      {
        q: "How can I book an appointment with Dr. Vinod Kumar Sharma?",
        a: "Use the booking form on this website, message on WhatsApp, or call Fortis Escorts Hospital, Jaipur at +91 141 254 7000 (hospital enquiry line — confirm doctor OPD slots with the desk).",
      },
      {
        q: "Where does Dr. Vinod Kumar Sharma practise?",
        a: "He is a Consultant Pulmonologist at Fortis Escorts Hospital, Jawahar Lal Nehru Marg, Malviya Nagar, Jaipur. He may also offer evening OPD at Girdhar Hospital & Research Centre (confirm current timings before visiting).",
      },
      {
        q: "What are the OPD timings?",
        a: "Showcase timings listed on this page are Mon–Fri 10 AM–4 PM and Saturday 10 AM–2 PM at Fortis. Please verify the latest OPD schedule with the hospital appointment desk before your visit.",
      },
      {
        q: "What conditions does Dr. Vinod Kumar Sharma treat?",
        a: "Asthma, COPD, interstitial lung disease, lung infections, chronic cough, breathlessness, lung cancer workup, interventional pulmonology procedures and critical care respiratory support.",
      },
      {
        q: "Does he perform bronchoscopy and EBUS?",
        a: "Yes. Interventional pulmonology — including video/fibre-optic bronchoscopy and ultrasound-guided sampling such as EBUS-TBNA — is a core part of his practice.",
      },
      {
        q: "Do you accept walk-ins?",
        a: "Walk-ins may be accommodated when possible, but booking in advance by phone or WhatsApp helps reduce waiting time at a busy tertiary hospital OPD.",
      },
    ] as Faq[],
  },

  bookingSection: {
    badge: "Hospital OPD Booking",
    titleLines: ["Secure Your", "Consultation Slot"],
    paragraph: [
      {
        text: "Take the next step for your lung health. Dr. Vinod Kumar Sharma provides OPD consultations at ",
      },
      { text: "Fortis Escorts Hospital", strong: true },
      {
        text: ", Malviya Nagar, Jaipur. Use this form to request an open appointment slot.",
      },
    ] as RichText,
    supportTitle: "Need Direct Support?",
    supportText:
      "For booking help or status updates at Fortis Escorts Hospital, dial the hospital enquiry number:",
    supportButtonPrefix: "Call Hospital: ",
  },

  footer: {
    brandName: "Dr. Vinod Kumar Sharma",
    description:
      "Consultant Pulmonologist at Fortis Escorts Hospital, Jaipur — interventional pulmonology, critical care, ILD and comprehensive respiratory care with clarity and compassion.",
    quickLinks: [
      { label: "About the Doctor", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Patient Stories", href: "#testimonials" },
      { label: "Clinic & Contact", href: "#clinic" },
    ],
    hospitalProfileLabel: "Fortis Doctor Profile",
    hoursWeekdayLabel: "Mon – Fri",
    hoursWeekdayValue: "10 AM – 4 PM",
    hoursSundayLabel: "Sat / Sun",
    hoursSundayValue: "10 AM – 2 PM / Closed",
    emergencyLabel: "HOSPITAL PHONE",
    socialLinks: [] as SocialLink[],
    registration: "Showcase site — verify registration details with the clinic before publish.",
  },

  floating: {
    supportLabel: "Online Support Desk",
  },

  // CHANGE PER DOCTOR — booking form options and WhatsApp message wording.
  booking: {
    concerns: [
      "Asthma Consultation",
      "COPD Consultation",
      "ILD / Lung Fibrosis",
      "Breathing Difficulty",
      "Chronic Cough",
      "Lung Infection / Pneumonia",
      "Bronchoscopy / EBUS Query",
      "General Chest / Lung Consultation",
    ],
    weekdaySlots: ["10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM"],
    sundaySlots: [] as string[],
    slotHint: "Mon–Fri 10 AM–4 PM · Sat 10 AM–2 PM · Sun closed (showcase)",
    whatsappTeamGreeting: "Hello Dr. Vinod Kumar Sharma's team,",
    whatsappClinicName: "Fortis Escorts Hospital, Jaipur",
    whatsappPrefill:
      "Hi, I'd like to book a consultation with Dr. Vinod Kumar Sharma.",
  },
};

// Full WhatsApp URL for the Hero / floating buttons, built from contact info.
export const whatsappUrl = `https://api.whatsapp.com/send/?phone=${
  doctorContent.contact.whatsappNumber
}&text=${encodeURIComponent(doctorContent.contact.whatsappPrefill)}&type=phone_number`;

export type DoctorContent = typeof doctorContent;
