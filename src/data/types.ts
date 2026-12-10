export type Locale = "bn" | "en";
export const locales: Locale[] = ["bn", "en"];
export const defaultLocale: Locale = "bn";

/** A text that exists in both languages. */
export type L = Record<Locale, string>;

export type ExpertiseIcon = "consultation" | "children" | "medicines" | "longTerm" | "education";

export interface Registration {
  title: L;
  /** Not translated: copy exactly as issued. */
  number: string;
}

export interface Position {
  role: L;
  workplace: L;
  start: number;
  /** `null` means the position is current. */
  end: number | null;
  summary: L;
}

export interface Expertise {
  icon: ExpertiseIcon;
  title: L;
  description: L;
}

export interface Profile {
  siteUrl: string;
  name: L;
  monogram: string;
  designation: L;
  tagline: L;
  portrait: { src: string; alt: L; position: string };
  experienceYears: number;
  careerStartYear: number;
  introduction: L;
  biography: L[];
  commitments: L[];
  registrations: Registration[];
  experience: Position[];
  expertise: Expertise[];
  visitingHours: { label: L; time: L }[];
  contact: {
    phone: string;
    whatsapp: string;
    whatsappMessage: L;
    email: string;
    location: L;
  };
}

/** The profile with every `L` replaced by the text of one language. */
export type Resolve<T> = T extends L
  ? string
  : T extends readonly (infer U)[]
    ? Resolve<U>[]
    : T extends object
      ? { [K in keyof T]: Resolve<T[K]> }
      : T;

export type ResolvedProfile = Resolve<Profile>;
