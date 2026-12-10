export type Locale = "bn" | "en";
export const locales: Locale[] = ["bn", "en"];
export const defaultLocale: Locale = "bn";

/** A text that exists in both languages. */
export type L = Record<Locale, string>;

export type ExpertiseIcon = "consultation" | "medicines" | "longTerm" | "education";

export interface Registration {
  title: L;
  /** Not translated: copy exactly as issued. */
  number: string;
  authority: L;
}

export interface Credential {
  title: L;
  institution: L;
  year: number;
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
  isSampleData: boolean;
  siteUrl: string;
  name: L;
  monogram: L;
  designation: L;
  portrait: { src: string; alt: L; position: string; credit: string };
  experienceYears: number;
  careerStartYear: number;
  introduction: L;
  biography: L[];
  commitments: L[];
  registrations: Registration[];
  qualifications: Credential[];
  certifications: Credential[];
  experience: Position[];
  expertise: Expertise[];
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
