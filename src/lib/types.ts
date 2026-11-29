/** Shared content model. Every field here is editable from the admin dashboard. */

export type ContentKey =
  | "settings"
  | "home"
  | "courses"
  | "faculty"
  | "notices"
  | "gallery"
  | "testimonials"
  | "fees"
  | "documents"
  | "management"
  | "admissions";

export interface ContactAddress {
  line1: string;
  line2: string;
  district: string;
  state: string;
  pincode: string;
}

export interface AdmissionAnnouncement {
  enabled: boolean;
  session: string;
  headline: string;
  note: string;
  deadline: string;
}

export interface SiteSettings {
  name: string;
  shortName: string;
  tagline: string;
  established: string;
  affiliation: string;
  approval: string;
  pciCode: string;
  bteCode: string;
  address: ContactAddress;
  phones: string[];
  whatsapp: string;
  email: string;
  officeHours: string;
  admission: AdmissionAnnouncement;
  mapQuery: string;
  social: {
    facebook: string;
    instagram: string;
    youtube: string;
  };
}

export interface StatItem {
  label: string;
  value: string;
}

export interface HomeContent {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
  };
  stats: StatItem[];
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    points: string[];
  };
  highlights: { title: string; description: string }[];
  whyChoose: {
    title: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  facilities: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  admissionSteps: { title: string; description: string }[];
  cta: {
    title: string;
    body: string;
  };
}

export interface Course {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  duration: string;
  seats: number;
  feePerYear: number;
  eligibility: string;
  affiliation: string;
  approval: string;
  overview: string[];
  curriculum: { year: string; subjects: string[] }[];
  admissionProcess: string[];
  careers: string[];
  published: boolean;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  department: string;
  experience: string;
  email: string;
}

export type NoticeCategory = "Admission" | "Examination" | "Academic" | "General";

export interface Notice {
  id: string;
  title: string;
  date: string;
  category: NoticeCategory;
  body: string;
  fileUrl: string;
  pinned: boolean;
}

export type GalleryCategory = "Campus" | "Laboratory" | "Library" | "Classroom" | "Events";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
}

export interface Testimonial {
  id: string;
  name: string;
  program: string;
  year: string;
  quote: string;
}

export interface FeeRow {
  id: string;
  particular: string;
  amount: number;
  note: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  description: string;
  fileUrl: string;
  uploadedAt: string;
}

export interface AdmissionsContent {
  eyebrow: string;
  title: string;
  intro: string;
  session: string;
  process: { title: string; description: string }[];
  documents: string[];
  instructions: string[];
}

export interface ManagementMember {
  id: string;
  name: string;
  designation: string;
  address: string;
}

export interface ManagementContent {
  intro: string;
  messageQuote: string;
  messageBody: string[];
  messageName: string;
  messageRole: string;
  members: ManagementMember[];
}

export interface ContentData {
  settings: SiteSettings;
  home: HomeContent;
  courses: Course[];
  faculty: FacultyMember[];
  notices: Notice[];
  gallery: GalleryImage[];
  testimonials: Testimonial[];
  fees: FeeRow[];
  documents: DocumentItem[];
  management: ManagementContent;
  admissions: AdmissionsContent;
}

export type EnquiryStatus = "new" | "contacted" | "closed";

export interface Enquiry {
  id: string;
  name: string;
  fatherName: string;
  mobile: string;
  email: string;
  qualification: string;
  course: string;
  address: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
  adminNote: string;
}
