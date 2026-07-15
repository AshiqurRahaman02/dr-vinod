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
 * ==========================================================================*/

// CHANGE PER DOCTOR — swap these for the new doctor's images in src/assets/.
import doctorPortrait from "@/assets/doctor-portrait.png";
import consultation from "@/assets/consultation.png";
import reception from "@/assets/reception.png";
import waitingArea from "@/assets/waiting-area.webp";
import heroBg from "@/assets/hero-bg.jpg";
import galleryPortrait from "@/assets/gallery-portrait.webp";
import drAchievements from "@/assets/achievements.png";
import clinicBanner from "@/assets/clinic-banner.png";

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
  contact: {
    phoneDisplay: "+91 99308 09241",
    phoneTel: "+919930809241",
    emergencyDisplay: "+91 99308 09241",
    whatsappNumber: "917030067700",
    // Prefilled message used by the Hero / floating WhatsApp buttons.
    whatsappPrefill: "Hi, I'd like to book a consultation with Dr. Ambika Sharma.",
    hospitalProfileUrl: "https://medicaleducation.rajasthan.gov.in/smsjaipur/#/home/dptHome",
    googleListing:
      "https://www.google.com/maps/place/Dr.+Ambika+Sharma+-+Pulmonologist+in+Jaipur,+Asthma,+Allergy,+TB+%26+Chest+specialist+in+Sodala,+Jaipur/@26.8879246,75.7733633,17z/data=!4m6!3m5!1s0x396db548c9a23e0b:0xa823ad8f2c874afc!8m2!3d26.8879246!4d75.7733633!16s%2Fg%2F11y?entry=ttu",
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
    title: "Dr. Ambika Sharma – Pulmonologist in Jaipur | Asthma, Allergy, TB & Chest Specialist",
    description:
      "Consult Dr. Ambika Sharma, pulmonologist in Sodala, Jaipur — asthma, allergy, TB & chest care. MBBS, DTCD, DNB. Book at Dr. Ambika Sharma Clinic.",
    author: "Dr. Ambika Sharma",
    // Shorter tagline used only for the primary og:description tag.
    ogTagline: "Patient-first pulmonology for asthma, allergy, TB and chest disease in Jaipur.",
    image:
      "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/60f40ef0-52ed-44e2-aead-a67ba64a414c/id-preview-15f60f5d--93893c56-8b22-4cde-abfc-d0547cce6b37.lovable.app-1783194963499.png",
  },

  // Booking dialog (modal) header.
  bookingDialog: {
    title: "Book a Consultation",
    description: "Dr. Ambika Sharma Clinic · Sodala / Swage Farm, Jaipur — with Dr. Ambika Sharma",
  },

  header: {
    brandName: "Dr. Ambika Sharma Clinic",
    brandSubtitle: "Dr. Ambika Sharma",
  },

  hero: {
    badge: "Pulmonologist · Sodala, Jaipur",
    headline: {
      lead: "Clearer diagnosis.",
      highlight: "Gentler care.",
      tail: "Better breathing.",
    },
    paragraph: [
      { text: "Meet " },
      { text: "Dr. Ambika Sharma", strong: true },
      {
        text: " — MBBS, DTCD, DNB — Pulmonologist, Chest Physician and Asthma, Allergy & TB Specialist. She consults at ",
      },
      { text: "Dr. Ambika Sharma Clinic", strong: true },
      {
        text: ", Sodala / Swage Farm, Jaipur, with 10+ years of experience in respiratory medicine and patient-first, evidence-based care.",
      },
    ] as RichText,
    ctaPrimary: "Book Appointment",
    ctaSecondary: "WhatsApp Now",
    badges: [
      { icon: "Award", label: "10+ Years Experience" },
      { icon: "Star", label: "5.0 ★ · 95 Google Reviews" },
      { icon: "HeartPulse", label: "Trusted Chest Specialist" },
    ] as { icon: IconName; label: string }[],
    portrait: {
      image: doctorPortrait,
      alt: "Dr. Ambika Sharma, Pulmonologist in Jaipur",
      name: "Dr. Ambika Sharma",
      credentials: "MBBS · DTCD · DNB (Respiratory Medicine)",
    },
    floatBadgePrimary: { title: "5.0 ★ Rating", subtitle: "95 Google reviews" },
    floatBadgeSecondary: {
      title: "Asthma · Allergy · TB",
      subtitle: "Chest & Respiratory Care",
    },
    heroBg,
  },

  stats: [
    { value: 10, suffix: "+", label: "Years of Experience" },
    { value: 95, suffix: "+", label: "Verified Google Reviews" },
    { value: 50, suffix: "★", label: "5.0 Average Rating", divide: 10 },
    { value: 3, suffix: "", label: "Medical Qualifications" },
  ] as Stat[],

  about: {
    image: consultation,
    imageAlt: "Dr. Ambika Sharma in consultation",
    badgeLabel: "Own Clinic",
    badgeName: "Dr. Ambika Sharma Clinic",
    badgeMeta: "Sodala / Swage Farm, Jaipur · 5.0 ★ (95)",
    eyebrow: "About the Doctor",
    title: { lead: "Evidence-based care for ", highlight: "every breath." } as GradientTitle,
    paragraph: [
      { text: "Dr. Ambika Sharma is a " },
      { text: "Pulmonologist and Chest Physician", strong: true },
      {
        text: " practising at Dr. Ambika Sharma Clinic in Sodala / Swage Farm, Jaipur. She focuses on asthma, allergy, tuberculosis, COPD and other respiratory diseases — combining patient-first care with evidence-based treatment so every consultation feels clear, calm and thorough.",
      },
    ] as RichText,
    education: [
      { title: "MBBS", sub: "RNT Medical College, Udaipur, Rajasthan University" },
      {
        title: "DTCD — Diploma in Tuberculosis & Chest Diseases",
        sub: "Vallabhbhai Patel Chest Institute, Delhi University",
      },
      {
        title: "DNB — Respiratory Medicine",
        sub: "Jaslok Hospital & Research Centre, Mumbai",
      },
    ],
    previous: [
      "HOD, Respiratory Disease — ESIC Model Hospital, Jaipur",
      "Assistant Professor, Respiratory Medicine — SK Medical College, Sikar",
    ],
    specialInterestLabel: "Areas of Special Interest",
    specialInterestText:
      "Asthma · Allergy · Tuberculosis · COPD · Chronic Cough · Breathlessness · Lung Infections · Pneumonia · Smoking-related Lung Disease",
  },

  services: {
    eyebrow: "Services & Treatments",
    title: {
      lead: "Respiratory care, focused on ",
      highlight: "accurate diagnosis.",
    } as GradientTitle,
    subtitle:
      "From first consultation to long-term follow-up — clear explanations, modern assessment and treatment plans tailored to your lung health.",
    items: [
      {
        icon: "Wind",
        title: "Asthma Care",
        desc: "Diagnosis and long-term management of asthma and wheezing for steadier breathing.",
      },
      {
        icon: "Sparkles",
        title: "Allergy Evaluation",
        desc: "Assessment and care for respiratory allergies that trigger cough, sneezing or breathlessness.",
      },
      {
        icon: "Stethoscope",
        title: "Tuberculosis (TB)",
        desc: "Evidence-based evaluation and treatment of pulmonary tuberculosis and related chest disease.",
      },
      {
        icon: "HeartPulse",
        title: "COPD Management",
        desc: "Structured care for chronic obstructive pulmonary disease and ongoing breathlessness.",
      },
      {
        icon: "Activity",
        title: "Chronic Cough & Breathlessness",
        desc: "Workup for persistent cough, shortness of breath and unexplained respiratory symptoms.",
      },
      {
        icon: "Syringe",
        title: "Lung Infection & Pneumonia",
        desc: "Care for lung infections, pneumonia and recovery plans after acute illness.",
      },
      {
        icon: "ShieldCheck",
        title: "Smoking-Related Lung Disease",
        desc: "Assessment and counselling for smoking-related chest and lung conditions.",
      },
      {
        icon: "Microscope",
        title: "PFT & Bronchoscopy",
        desc: "Pulmonary function testing and bronchoscopy guidance as part of detailed respiratory workup.",
      },
    ] as IconItem[],
  },

  clinic: {
    eyebrow: "Personal Clinic",
    title: {
      highlight: "Dr. Ambika Sharma Clinic",
      tail: " — Sodala / Swage Farm, Jaipur.",
    } as GradientTitle,
    subtitle:
      "Dr. Ambika Sharma's own chest & respiratory clinic — a focused OPD for asthma, allergy, TB, COPD and related consultations.",
    ownClinicBadge: "Own Clinic",
    cardName: "Dr. Ambika Sharma Clinic",
    cardTagline: "Pulmonologist · Asthma, Allergy, TB & Chest Specialist",
    rating: "5.0",
    reviewsText: "95 Google reviews",
    // Each entry is one line of the address (rendered on separate lines).
    addressLines: [
      "Shop no 80, SV Vihar, New Sanganer Rd, Swage Farm, S.B. Vihar,",
      "Govindpuri, Jaipur, Rajasthan 302019",
    ],
    hours: [
      ["Monday", "4–8 PM"],
      ["Tuesday", "4–8 PM"],
      ["Wednesday", "4–8 PM"],
      ["Thursday", "4–8 PM"],
      ["Friday", "4–8 PM"],
      ["Saturday", "12–8 PM"],
      ["Sunday", "12–6 PM"],
    ] as [string, string][],
    bookButtonLabel: "Book at Dr. Ambika Sharma Clinic",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4406.412044849863!2d75.7733633!3d26.887924599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db548c9a23e0b%3A0xa823ad8f2c874afc!2sDr.%20Ambika%20Sharma%20-%20Pulmonologist%20in%20Jaipur%2C%20Asthma%2C%20Allergy%2C%20TB%20%26%20Chest%20specialist%20in%20Sodala%2C%20Jaipur!5e1!3m2!1sen!2sin!4v1784149494593!5m2!1sen!2sin",
    hospitalLabel: "Also affiliated with",
    hospitalName: "SMS Medical College & Hospital",
    hospitalAddress: "Assistant Professor, Institute of Respiratory Diseases (IRD), Jaipur",
    hospitalProfileLabel: "View SMS Medical College",
  },

  whyChoose: {
    eyebrow: "Why Patients Choose Dr. Ambika Sharma",
    title: { lead: "A clear, careful path to ", highlight: "better breathing." } as GradientTitle,
    subtitle:
      "Patients value consultations that feel unrushed — with accurate diagnosis, modern treatment and language that makes sense.",
    items: [
      {
        icon: "Award",
        title: "Experienced Pulmonologist",
        desc: "10+ years focused on chest and respiratory medicine.",
      },
      {
        icon: "HeartPulse",
        title: "Patient-First Care",
        desc: "Treatment plans shaped around your symptoms and daily life.",
      },
      {
        icon: "Microscope",
        title: "Accurate Diagnosis",
        desc: "Careful history and assessment before recommending next steps.",
      },
      {
        icon: "ShieldCheck",
        title: "Evidence-Based Medicine",
        desc: "Modern respiratory protocols grounded in clinical guidelines.",
      },
      {
        icon: "Users",
        title: "Clear Communication",
        desc: "Plain-language explanations for you and your family.",
      },
      {
        icon: "CheckCircle2",
        title: "Modern Treatment Approach",
        desc: "Up-to-date care for asthma, allergy, TB, COPD and more.",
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
      { n: "01", title: "Book Appointment", desc: "Website form, WhatsApp or a clinic call." },
      { n: "02", title: "Visit the Clinic", desc: "Easy to reach in Sodala / Swage Farm." },
      { n: "03", title: "Consultation", desc: "Detailed history and chest examination." },
      { n: "04", title: "Diagnosis", desc: "Clear, evidence-based respiratory workup." },
      { n: "05", title: "Treatment Plan", desc: "Personalised, transparent and practical." },
      { n: "06", title: "Follow-up Care", desc: "Ongoing guidance until you feel better." },
    ],
  },

  testimonials: {
    eyebrow: "Real words from real patients.",
    title: { highlight: "5.0 ★ on Google", tail: " — trusted in Jaipur." } as GradientTitle,
    subtitle: "All reviews are verified from Google Business (Dr. Ambika Sharma Clinic).",
    viewAllLabel: "View all 95 reviews",
    reviews: [
      {
        name: "Naveen Kumar",
        source: "Google",
        stars: 5,
        text: "I visited Dr. Ambika Sharma two years ago, and her expertise truly changed my life. Because of her thorough diagnosis and deep medical knowledge, my cancer was detected early. Thanks to her guidance and care, I am completely fine today. I am extremely grateful for her professionalism, compassion, and the time she takes to understand her patients. She is an exceptional pulmonologist and a doctor you can trust wholeheartedly. Highly recommended!",
      },
      {
        name: "chanchal hada",
        source: "Google",
        stars: 5,
        text: "Dr. Ambika sharma is a great doctor. She's very understanding and listens to our concerns. She takes time with the patient to help them with their health issues. She explained everything to me in very clear manner. she was also kind and friendly. I highly recommend her to anyone looking for a chest specialist. I am so glad I chose Dr. Ambika chest clinic.",
      },
      {
        name: "Pranshi Chulet",
        source: "Google",
        stars: 5,
        text: "Dr. Ambika is the best! Each time we have met, she has provided thorough examinations and has shown genuine concern. I've had nothing but great encounters with her. She is always friendly, thoughtful, and puts our concerns first. Such a great office and doctor. I would highly recommend Dr. Ambika to anyone seeking a kind, compassionate, and brilliant doctor!",
      },
      {
        name: "Yoga Nand Verma",
        source: "Google",
        stars: 5,
        text: "Dr Ambika Ma'am is so humble & highly qualified doctor. Last month, I came here for my wife's treatment & she cleared all our doubts within one watch & gave minimal medication. Thank you so much, Ma'am.",
      },
      {
        name: "NIKHIL SAINI",
        source: "Google",
        stars: 5,
        text: "Highly professional, very caring, and extremely thorough. Dr. Ambika helped me understand my condition and guided me at every step. I trust her completely.",
      },
      {
        name: "Ravi Mishra",
        source: "Google",
        stars: 5,
        text: "Dr. Ambica is best pulmonologist and have great attention to detail. She perform thorough diagnosis of the patient and share all the details of medicines ...how to take and what to eat in order to avoid any side effect. She is easy to approach and readily available by appointment.",
      },
    ] as Review[],
  },

  gallery: {
    eyebrow: "Inside the Clinic",
    title: { lead: "Modern facility. ", highlight: "Easy to reach." } as GradientTitle,
    // Set `type: "video"` on an item to render an autoplaying <video> instead of
    // an <img> (see dr-godara for an example).
    items: [
      {
        src: galleryPortrait,
        alt: "Dr. Ambika Sharma, Pulmonologist in Jaipur",
        cls: "lg:col-span-2 lg:row-span-3",
      },
      { src: clinicBanner, alt: "Dr. Ambika Sharma Clinic banner in Sodala, Jaipur", cls: "" },
      { src: drAchievements, alt: "Dr. Ambika Sharma's clinical achievements", cls: "" },
      {
        src: consultation,
        alt: "Consultation in progress with Dr. Ambika Sharma",
        cls: "lg:col-span-2",
      },
      {
        src: reception,
        alt: "Dr. Ambika Sharma Clinic consultation room in Jaipur",
        cls: "",
      },
      {
        src: waitingArea,
        alt: "Waiting area at Dr. Ambika Sharma Clinic, Sodala / Swage Farm",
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
        q: "How can I book an appointment with Dr. Ambika Sharma?",
        a: "Use the booking form on this website, message on WhatsApp (+91 70300 67700), or call the clinic at +91 99308 09241.",
      },
      {
        q: "What are the clinic timings?",
        a: "Monday to Friday, 4:00 PM to 8:00 PM; Saturday, 12:00 PM to 8:00 PM; Sunday, 12:00 PM to 6:00 PM (as listed on Google Business).",
      },
      {
        q: "Where is Dr. Ambika Sharma Clinic located?",
        a: "Shop no 80, SV Vihar, New Sanganer Rd, Swage Farm, S.B. Vihar, Govindpuri, Jaipur, Rajasthan 302019 — in the Sodala / Swage Farm area.",
      },
      {
        q: "Does Dr. Ambika Sharma treat asthma and allergy?",
        a: "Yes. She is a pulmonologist and chest physician specialising in asthma, allergy, tuberculosis and other respiratory conditions.",
      },
      {
        q: "Does Dr. Ambika Sharma treat tuberculosis (TB)?",
        a: "Yes. TB and chest medicine are core parts of her practice, alongside asthma, allergy and COPD care.",
      },
      {
        q: "Do you accept walk-ins?",
        a: "Walk-ins may be accommodated when possible, but booking in advance by WhatsApp or phone helps reduce waiting time.",
      },
    ] as Faq[],
  },

  bookingSection: {
    badge: "Clinic OPD Booking",
    // Rendered on two lines (split by <br/>).
    titleLines: ["Secure Your", "Consultation Slot"],
    paragraph: [
      {
        text: "Take the next step for your lung health. Dr. Ambika Sharma provides OPD consultations at ",
      },
      { text: "Dr. Ambika Sharma Clinic", strong: true },
      {
        text: ", Sodala / Swage Farm, Jaipur. Use this form to request an open appointment slot.",
      },
    ] as RichText,
    supportTitle: "Need Direct Support?",
    supportText:
      "For booking help or status updates at Dr. Ambika Sharma Clinic, dial the clinic number directly:",
    supportButtonPrefix: "Call Clinic: ",
  },

  footer: {
    brandName: "Dr. Ambika Sharma",
    description:
      "Pulmonologist and Chest Physician in Sodala / Swage Farm, Jaipur — asthma, allergy, TB and respiratory care with clarity and compassion.",
    quickLinks: [
      { label: "About the Doctor", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Patient Stories", href: "#testimonials" },
      { label: "Clinic & Contact", href: "#clinic" },
    ],
    hospitalProfileLabel: "SMS Medical College",
    hoursWeekdayLabel: "Mon – Fri",
    hoursWeekdayValue: "4–8 PM",
    hoursSundayLabel: "Sat / Sun",
    hoursSundayValue: "12–8 PM / 12–6 PM",
    emergencyLabel: "CLINIC PHONE",
    // Optional: add social links for doctors who have them (see dr-godara).
    socialLinks: [] as SocialLink[],
    // Optional: medical council registration line shown under the copyright.
    registration: "",
  },

  floating: {
    supportLabel: "Online Support Desk",
  },

  // CHANGE PER DOCTOR — booking form options and WhatsApp message wording.
  booking: {
    concerns: [
      "Asthma Consultation",
      "Allergy Consultation",
      "TB Consultation",
      "Breathing Difficulty",
      "Chronic Cough",
      "Chest Pain",
      "Pulmonary Function Test",
      "General Chest / Lung Consultation",
    ],
    weekdaySlots: ["12:00 PM", "02:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"],
    sundaySlots: ["12:00 PM", "02:00 PM", "04:00 PM", "05:00 PM"] as string[],
    slotHint: "Mon–Fri 4–8 PM · Sat 12–8 PM · Sun 12–6 PM",
    whatsappTeamGreeting: "Hello Dr. Ambika Sharma's team,",
    whatsappClinicName: "Dr. Ambika Sharma Clinic",
    whatsappPrefill: "Hi, I'd like to book a consultation with Dr. Ambika Sharma.",
  },
};

// Full WhatsApp URL for the Hero / floating buttons, built from contact info.
export const whatsappUrl = `https://api.whatsapp.com/send/?phone=${
  doctorContent.contact.whatsappNumber
}&text=${encodeURIComponent(doctorContent.contact.whatsappPrefill)}&type=phone_number`;

export type DoctorContent = typeof doctorContent;
