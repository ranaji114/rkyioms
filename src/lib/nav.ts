export type NavLink = { label: string; href: string; description?: string };

export type NavItem = {
  label: string;
  href?: string;
  children?: NavLink[];
};

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Academics",
    children: [
      { label: "Courses", href: "/courses", description: "Programmes offered at the institute" },
      { label: "D.Pharm details", href: "/courses/d-pharm", description: "Eligibility, curriculum and careers" },
      { label: "Faculty", href: "/faculty", description: "Teaching and non-teaching staff" },
      { label: "Fee structure", href: "/fees", description: "Published programme fees" },
      { label: "Results", href: "/results", description: "BTE Uttar Pradesh result portals" },
    ],
  },
  {
    label: "Campus",
    children: [
      { label: "Facilities", href: "/facilities", description: "Laboratories, library and campus" },
      { label: "Photo gallery", href: "/gallery", description: "Campus and laboratory photographs" },
      { label: "Management", href: "/management", description: "Governing body of the institute" },
    ],
  },
  { label: "Admissions", href: "/admissions" },
  { label: "Notices", href: "/notices" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks: { title: string; links: NavLink[] }[] = [
  {
    title: "Institute",
    links: [
      { label: "About the institute", href: "/about" },
      { label: "Management", href: "/management" },
      { label: "Faculty", href: "/faculty" },
      { label: "Facilities", href: "/facilities" },
      { label: "Photo gallery", href: "/gallery" },
    ],
  },
  {
    title: "Academics",
    links: [
      { label: "Courses", href: "/courses" },
      { label: "D.Pharm course details", href: "/courses/d-pharm" },
      { label: "Fee structure", href: "/fees" },
      { label: "Results", href: "/results" },
      { label: "Latest notices", href: "/notices" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { label: "Admission information", href: "/admissions" },
      { label: "Apply / enquire", href: "/admissions#enquiry" },
      { label: "Contact the office", href: "/contact" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
];
