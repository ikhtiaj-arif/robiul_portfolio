/**
 * Everything shown on the website comes from this file (plus the interface
 * wording in `ui.ts`). Each text has a Bangla (`bn`) and an English (`en`) value.
 *
 * ALL VALUES BELOW ARE FICTIONAL SAMPLE DATA. Replace them with the client's
 * verified details, then set `isSampleData` to `false`.
 */
import type { Profile } from "./types";

export const profile: Profile = {
  /** While true: sample notices are shown and search engines are asked not to index. */
  isSampleData: true,
  /** The live address of the site, used for social sharing links. */
  siteUrl: "https://example.com",

  name: { bn: "ডা. পেশাজীবীর নাম", en: "Dr. Professional Name" },
  monogram: { bn: "পন", en: "PN" },
  designation: {
    bn: "নিবন্ধিত চিকিৎসক ও ফার্মাসিস্ট",
    en: "Registered Medical Practitioner & Pharmacist",
  },

  portrait: {
    // To use the client's photo: put it in /public (e.g. /portrait.jpg) and set src to that path.
    src: "https://images.pexels.com/photos/32254658/pexels-photo-32254658.jpeg",
    alt: {
      bn: "ধূসর পটভূমিতে সাদা অ্যাপ্রন পরা একজন স্বাস্থ্যসেবা পেশাজীবী",
      en: "Healthcare practitioner in a white coat against a grey background",
    },
    /** CSS object-position: which part of the photo stays visible when cropped. */
    position: "50% 20%",
    /** Shown under the photo while sample data is on. */
    credit: "Daniil Kondrashin / Pexels",
  },

  experienceYears: 26,
  careerStartYear: 2000,

  introduction: {
    bn: "চিকিৎসা ও ফার্মেসি একসঙ্গে। যত্নসহকারে পরামর্শ, ওষুধ নিয়ে সহজ ভাষায় নির্দেশনা এবং দুই দশকেরও বেশি সময়ের ধারাবাহিক সেবা।",
    en: "Medical practice and pharmacy, brought together. Careful consultation, clear advice on medicines, and continuity of care built over more than two decades.",
  },

  biography: [
    {
      bn: "আমি চিকিৎসাশাস্ত্র পড়ার আগে ফার্মেসি পড়েছি, আর সেই ক্রমই আমার কাজের ধরন গড়ে দিয়েছে। রোগী যতক্ষণ না বোঝেন কোন ওষুধ কী কাজে লাগে, কীভাবে খেতে হবে এবং কী লক্ষ রাখতে হবে, ততক্ষণ আমার কাছে পরামর্শ শেষ হয় না।",
      en: "I trained in pharmacy before qualifying in medicine, and that order still shapes how I work. A consultation is not finished until the patient understands what each medicine is for, how to take it and what to watch out for.",
    },
    {
      bn: "২৬ বছরে আমি হাসপাতাল ফার্মেসি, কমিউনিটি ক্লিনিক ও সাধারণ চিকিৎসায় কাজ করেছি। পথে জুনিয়র সহকর্মীদের তত্ত্বাবধান করেছি, ওষুধ নিরাপত্তার নিয়ম চালু করেছি এবং স্থানীয় পরিবারগুলোর জন্য স্বাস্থ্যশিক্ষার আসর পরিচালনা করেছি।",
      en: "Over 26 years I have worked in hospital pharmacy, community clinics and general practice. Along the way I have supervised junior staff, set up medicine safety routines and run health education sessions for local families.",
    },
  ],
  commitments: [
    { bn: "সিদ্ধান্তগুলো সহজ ভাষায় ব্যাখ্যা করা", en: "Explaining decisions in plain language" },
    { bn: "রোগীর সব ওষুধ একসঙ্গে পর্যালোচনা করা", en: "Reviewing every patient’s medicines as a whole" },
    { bn: "বিশেষজ্ঞের প্রয়োজন হলে দ্রুত রেফার করা", en: "Referring promptly when specialist care is needed" },
  ],

  registrations: [
    {
      title: { bn: "চিকিৎসক নিবন্ধন", en: "Medical practitioner registration" },
      number: "SAMPLE-RMP-000000",
      authority: { bn: "নমুনা মেডিকেল কাউন্সিল", en: "Sample Medical Council" },
    },
    {
      title: { bn: "ফার্মাসিস্ট নিবন্ধন", en: "Pharmacist registration" },
      number: "SAMPLE-PHR-000000",
      authority: { bn: "নমুনা ফার্মেসি কাউন্সিল", en: "Sample Pharmacy Council" },
    },
  ],

  qualifications: [
    {
      title: {
        bn: "ব্যাচেলর অব মেডিসিন অ্যান্ড ব্যাচেলর অব সার্জারি (এমবিবিএস)",
        en: "Bachelor of Medicine and Bachelor of Surgery (MBBS)",
      },
      institution: { bn: "নমুনা মেডিকেল সায়েন্সেস বিশ্ববিদ্যালয়", en: "Sample University of Medical Sciences" },
      year: 2005,
    },
    {
      title: { bn: "ব্যাচেলর অব ফার্মেসি (বি.ফার্ম)", en: "Bachelor of Pharmacy (BPharm)" },
      institution: { bn: "নমুনা ফার্মেসি কলেজ", en: "Sample College of Pharmacy" },
      year: 2000,
    },
  ],

  certifications: [
    {
      title: { bn: "ডায়াবেটিস কেয়ারে পোস্টগ্র্যাজুয়েট সার্টিফিকেট", en: "Postgraduate certificate in diabetes care" },
      institution: { bn: "নমুনা ইনস্টিটিউট অব ক্লিনিক্যাল এডুকেশন", en: "Sample Institute of Clinical Education" },
      year: 2014,
    },
    {
      title: { bn: "ওষুধ নিরাপত্তা ও ফার্মাকোভিজিল্যান্স", en: "Medication safety and pharmacovigilance" },
      institution: { bn: "নমুনা ফার্মেসি প্রশিক্ষণ কেন্দ্র", en: "Sample Pharmacy Training Centre" },
      year: 2018,
    },
    {
      title: { bn: "বেসিক লাইফ সাপোর্ট (নবায়ন)", en: "Basic life support (renewal)" },
      institution: { bn: "নমুনা রিসাসিটেশন একাডেমি", en: "Sample Resuscitation Academy" },
      year: 2025,
    },
  ],

  /** Newest first. Use `end: null` for the current position. */
  experience: [
    {
      role: { bn: "সিনিয়র চিকিৎসক", en: "Senior Medical Practitioner" },
      workplace: { bn: "নমুনা ফ্যামিলি হেলথ প্র্যাকটিস", en: "Sample Family Health Practice" },
      start: 2017,
      end: null,
      summary: {
        bn: "সাধারণ পরামর্শ, দীর্ঘমেয়াদি রোগের ফলোআপ এবং জুনিয়র সহকর্মীদের পরামর্শদান।",
        en: "General consultations, long-term condition follow-up and mentoring of junior colleagues.",
      },
    },
    {
      role: { bn: "মেডিকেল অফিসার", en: "Medical Officer" },
      workplace: { bn: "নমুনা কমিউনিটি ক্লিনিক", en: "Sample Community Clinic" },
      start: 2010,
      end: 2017,
      summary: { bn: "বহির্বিভাগে চিকিৎসা ও কমিউনিটি স্বাস্থ্যশিক্ষা।", en: "Outpatient care and community health education." },
    },
    {
      role: { bn: "রেসিডেন্ট মেডিকেল অফিসার", en: "Resident Medical Officer" },
      workplace: { bn: "নমুনা জেলা হাসপাতাল", en: "Sample District Hospital" },
      start: 2005,
      end: 2010,
      summary: {
        bn: "সাধারণ মেডিসিনে অন্তর্বিভাগ ও জরুরি বিভাগের দায়িত্ব।",
        en: "Inpatient and emergency duties across general medicine.",
      },
    },
    {
      role: { bn: "হাসপাতাল ফার্মাসিস্ট", en: "Hospital Pharmacist" },
      workplace: { bn: "নমুনা জেনারেল হাসপাতাল", en: "Sample General Hospital" },
      start: 2000,
      end: 2005,
      summary: {
        bn: "ওষুধ বিতরণ, প্রেসক্রিপশন পর্যালোচনা ও রোগীকে পরামর্শ।",
        en: "Dispensing, prescription review and patient counselling.",
      },
    },
  ],

  expertise: [
    {
      icon: "consultation",
      title: { bn: "সাধারণ চিকিৎসা পরামর্শ", en: "General medical consultation" },
      description: {
        bn: "প্রাপ্তবয়স্ক ও পরিবারের দৈনন্দিন স্বাস্থ্যসমস্যার মূল্যায়ন ও চিকিৎসা।",
        en: "Assessment and treatment of everyday health concerns for adults and families.",
      },
    },
    {
      icon: "medicines",
      title: { bn: "ওষুধ পর্যালোচনা", en: "Medication review" },
      description: {
        bn: "প্রেসক্রিপশন একসঙ্গে দেখে ওষুধের পারস্পরিক প্রতিক্রিয়া, পুনরাবৃত্তি ও সহজ ব্যবহার যাচাই।",
        en: "Checking prescriptions together for interactions, duplication and ease of use.",
      },
    },
    {
      icon: "longTerm",
      title: { bn: "দীর্ঘমেয়াদি রোগের সেবা", en: "Long-term condition care" },
      description: {
        bn: "ডায়াবেটিস ও উচ্চ রক্তচাপের মতো রোগে নিয়মিত ফলোআপ।",
        en: "Regular follow-up for conditions such as diabetes and high blood pressure.",
      },
    },
    {
      icon: "education",
      title: { bn: "প্রতিরোধমূলক স্বাস্থ্যপরামর্শ", en: "Preventive health advice" },
      description: {
        bn: "স্ক্রিনিং, টিকা ও সুস্থ দৈনন্দিন অভ্যাস নিয়ে বাস্তব নির্দেশনা।",
        en: "Practical guidance on screening, vaccination and healthy daily habits.",
      },
    },
  ],

  contact: {
    phone: "+1 (202) 555-0143",
    /** Digits only, with country code. */
    whatsapp: "12025550143",
    whatsappMessage: { bn: "হ্যালো, আমি যোগাযোগ করতে চাই।", en: "Hello, I would like to get in touch." },
    email: "contact@example.com",
    location: { bn: "নমুনা মেডিকেল সেন্টার, শহর, দেশ", en: "Sample Medical Centre, City, Country" },
  },
};
