/**
 * Everything shown on the website comes from this file (plus the interface
 * wording in `ui.ts`). Each text has a Bangla (`bn`) and an English (`en`) value.
 */
import type { Profile } from "./types";

/** Set NEXT_PUBLIC_SITE_URL for a custom domain; Vercel's production URL is used automatically. */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const profile: Profile = {
  siteUrl,

  name: { bn: "মোঃ রবিউল ইসলাম", en: "Md. Robiul Islam" },
  monogram: { bn: "রই", en: "RI" },
  designation: {
    bn: "নিবন্ধিত মেডিকেল প্র্যাকটিশনার (আর.এম.পি.) ও ফার্মাসিস্ট",
    en: "Registered Medical Practitioner (R.M.P.) & Pharmacist",
  },
  tagline: {
    bn: "আপনার সুস্থতার প্রত্যাশায়.....",
    en: "Wishing You Good Health.",
  },

  portrait: {
    src: "/robiul.jpg",
    alt: {
      bn: "মোঃ রবিউল ইসলাম, নিবন্ধিত মেডিকেল প্র্যাকটিশনার ও ফার্মাসিস্ট",
      en: "Md. Robiul Islam, Registered Medical Practitioner and Pharmacist",
    },
    /** CSS object-position: which part of the photo stays visible when cropped. */
    position: "50% 30%",
  },

  experienceYears: 26,
  careerStartYear: 2000,

  introduction: {
    bn: "২৬ বছরেরও বেশি সময় ধরে কমিউনিটি স্বাস্থ্যসেবায় নিয়োজিত একজন সাধারণ চিকিৎসক। সাধারণ স্বাস্থ্যসেবা, শিশুদের স্বাস্থ্যসেবা সহায়তা এবং ফার্মাসিস্ট হিসেবে ওষুধ-সংক্রান্ত দিকনির্দেশনা।",
    en: "A general practitioner with over 26 years in community-based healthcare, offering general healthcare, children's healthcare support and pharmacist-led guidance on medicines.",
  },

  biography: [
    {
      bn: "মোঃ রবিউল ইসলাম একজন অভিজ্ঞ রেজিস্টার্ড মেডিকেল প্র্যাকটিশনার (আর.এম.পি.) ও ফার্মাসিস্ট। ২৬ বছরেরও বেশি সময়ের পেশাগত অভিজ্ঞতার মাধ্যমে তিনি কমিউনিটি পর্যায়ে স্বাস্থ্যসেবা প্রদান করে আসছেন।",
      en: "Md. Robiul Islam is a Registered Medical Practitioner (R.M.P.) and Pharmacist with over 26 years of experience in community-based healthcare.",
    },
    {
      bn: "বিশেষ করে শিশুদের স্বাস্থ্যসেবা ও চিকিৎসা-সংক্রান্ত বিষয়ে তাঁর বিশেষ অভিজ্ঞতা রয়েছে। পাশাপাশি তিনি সাধারণ স্বাস্থ্যসেবা প্রদানেও কাজ করে থাকেন।",
      en: "He has particular experience in providing healthcare support and treatment for children, along with general healthcare services.",
    },
    {
      bn: "বগুড়ার মাটিডালী বাজারে অবস্থিত রাবেয়া মেডিক্যাল স্টোরের মাধ্যমে তিনি স্থানীয় মানুষের স্বাস্থ্যসেবায় যত্ন, আন্তরিকতা ও দায়িত্বশীলতার সঙ্গে কাজ করে যাচ্ছেন।",
      en: "Through his practice at Rabeya Medical Store in Matidali Bazar, Bogura, he is committed to serving the local community with care, attention and dedication.",
    },
  ],
  commitments: [
    { bn: "সহজলভ্য স্বাস্থ্যসেবা নিশ্চিত করা", en: "Making healthcare accessible" },
    { bn: "রোগীর সুস্থতাকে অগ্রাধিকার দেওয়া", en: "Putting patient well-being first" },
    { bn: "পরিবারকে সঠিক স্বাস্থ্যসিদ্ধান্তে সহায়তা করা", en: "Supporting families in making informed healthcare decisions" },
  ],

  registrations: [
    {
      title: { bn: "আর.এম.পি. নিবন্ধন", en: "R.M.P. registration" },
      number: "A-101949",
    },
    {
      title: { bn: "ফার্মাসিস্ট নিবন্ধন", en: "Pharmacist registration" },
      number: "C-163069",
    },
  ],

  /** Newest first. Use `end: null` for the current position. */
  experience: [
    {
      role: { bn: "সাধারণ চিকিৎসক (আর.এম.পি.)", en: "General Practitioner (R.M.P.)" },
      workplace: { bn: "রাবেয়া মেডিক্যাল স্টোর, মাটিডালী বাজার, বগুড়া", en: "Rabeya Medical Store, Matidali Bazar, Bogura" },
      start: 2000,
      end: null,
      summary: {
        bn: "২৬ বছরেরও বেশি সময় ধরে কমিউনিটি স্বাস্থ্যসেবা, শিশুদের স্বাস্থ্যসেবা সহায়তা ও সাধারণ চিকিৎসা-সংক্রান্ত পরামর্শ। পাশাপাশি ফার্মাসিস্ট হিসেবে ওষুধের নিরাপদ ব্যবহার নিয়ে দিকনির্দেশনা।",
        en: "Over 26 years of community healthcare, children's healthcare support and general medical guidance, along with pharmacist-led advice on the safe use of medicines.",
      },
    },
  ],

  expertise: [
    {
      icon: "consultation",
      title: { bn: "সাধারণ স্বাস্থ্যসেবা", en: "General healthcare" },
      description: {
        bn: "দৈনন্দিন স্বাস্থ্যসমস্যা, সাধারণ অসুস্থতা ও প্রাথমিক স্বাস্থ্যসেবায় পরামর্শ ও সহায়তা।",
        en: "Consultation and support for everyday health concerns, common illnesses and primary healthcare.",
      },
    },
    {
      icon: "children",
      title: { bn: "শিশুদের স্বাস্থ্যসেবা সহায়তা", en: "Children's healthcare support" },
      description: {
        bn: "শিশুদের সাধারণ স্বাস্থ্যসমস্যা ও চিকিৎসা-সংক্রান্ত বিষয়ে যত্নসহকারে স্বাস্থ্যসেবা সহায়তা।",
        en: "Careful healthcare support for children's common health concerns and treatment-related guidance.",
      },
    },
    {
      icon: "medicines",
      title: { bn: "ফার্মেসি ও ওষুধ-সংক্রান্ত দিকনির্দেশনা", en: "Pharmacy and medication guidance" },
      description: {
        bn: "ফার্মাসিস্ট হিসেবে ওষুধের ব্যবহারবিধি, নিরাপদ ব্যবহার ও প্রয়োজনে সঠিক পরামর্শের বিষয়ে দিকনির্দেশনা।",
        en: "As a pharmacist, guidance on how medicines should be used, their safe use and when further advice is needed.",
      },
    },
    {
      icon: "education",
      title: { bn: "কমিউনিটি-ভিত্তিক স্বাস্থ্যসেবা", en: "Community-based healthcare" },
      description: {
        bn: "স্থানীয় পরিবারের জন্য সহজলভ্য স্বাস্থ্যসেবা ও দৈনন্দিন স্বাস্থ্য বিষয়ে পরামর্শ।",
        en: "Accessible healthcare and everyday health guidance for local families.",
      },
    },
  ],

  visitingHours: [
    {
      label: { bn: "সকাল", en: "Morning" },
      time: { bn: "১০:০০টা – দুপুর ১:০০টা", en: "10:00 AM – 1:00 PM" },
    },
    {
      label: { bn: "বিকাল", en: "Evening" },
      time: { bn: "৫:০০টা – রাত ১১:০০টা", en: "5:00 PM – 11:00 PM" },
    },
  ],

  contact: {
    phone: "+8801715233988",
    /** Digits only, with country code. */
    whatsapp: "8801715233988",
    whatsappMessage: {
      bn: "আসসালামু আলাইকুম, আমি যোগাযোগ করতে চাই।",
      en: "Hello, I would like to get in touch.",
    },
    email: "robulislam233988@gmail.com",
    location: {
      bn: "রাবেয়া মেডিক্যাল স্টোর, মাটিডালী বাজার, বগুড়া সদর, বগুড়া, বাংলাদেশ।",
      en: "Rabeya Medical Store, Matidali Bazar, Bogura Sadar, Bogura, Bangladesh.",
    },
  },
};
