import type { ContentData } from "@/lib/types";

/**
 * Seed content built only from information published on the institute's
 * official website (www.rkyioms.in). Nothing here claims an approval,
 * result, placement or person that the institute has not published.
 */
export const defaultContent: ContentData = {
  settings: {
    name: "Ram Kumar Yadav Institute of Medical Science",
    shortName: "RKYIOMS",
    tagline: "Pharmacy education rooted in service, built for rural Uttar Pradesh.",
    established: "2023",
    affiliation: "Board of Technical Education, Uttar Pradesh (BTE Lucknow)",
    approval: "AICTE approved",
    pciCode: "PCI-8105",
    bteCode: "2529",
    address: {
      line1: "Khairaha, Motigarpur",
      line2: "Jaisinghpur",
      district: "Sultanpur",
      state: "Uttar Pradesh",
      pincode: "228141",
    },
    phones: ["9451774735", "7309648150"],
    whatsapp: "919451774735",
    email: "directorrky007@gmail.com",
    officeHours: "Monday to Saturday, 9:00 AM – 4:00 PM",
    admission: {
      enabled: true,
      session: "2026–27",
      headline: "Admissions open for the 2026–27 academic session",
      note: "D.Pharm counselling is conducted through the JEECUP portal. Seats are limited to 60.",
      deadline: "",
    },
    mapQuery:
      "Ram Kumar Yadav Institute of Medical Science, Khairaha, Motigarpur, Jaisinghpur, Sultanpur, Uttar Pradesh 228141",
    social: {
      facebook: "",
      instagram: "",
      youtube: "",
    },
  },

  home: {
    hero: {
      eyebrow: "Diploma in Pharmacy · Est. 2023",
      title: "A pharmacy institute built for the students of Sultanpur.",
      subtitle:
        "Ram Kumar Yadav Institute of Medical Science offers a two-year Diploma in Pharmacy affiliated to the Board of Technical Education, Uttar Pradesh — with laboratory, library and classroom facilities designed for hands-on learning.",
      image: "/images/hero-campus.jpg",
      imageAlt: "The academic building and campus lawn of RKYIOMS",
    },
    stats: [
      { label: "Programme", value: "D.Pharm" },
      { label: "Duration", value: "2 Years" },
      { label: "Sanctioned seats", value: "60" },
      { label: "Published fee", value: "₹45,000 / yr" },
    ],
    about: {
      eyebrow: "About the institute",
      title: "Education that keeps rural students within reach of a pharmacy career.",
      paragraphs: [
        "Ram Kumar Yadav Institute of Medical Science, Khairaha, Motigarpur, Jaisinghpur, Sultanpur, was established in 2023 with a simple purpose: to bring quality pharmacy education to students of rural Uttar Pradesh, close to home, so that they can build a career in the right direction.",
        "The institute runs the Diploma in Pharmacy (D.Pharm) programme under the academic framework of the Board of Technical Education, Uttar Pradesh. Its campus is located at Khairaha, Motigarpur, on the Jaisinghpur road, and the institute is coded PCI-8105 by the Pharmacy Council of India and 2529 by the Board of Technical Education.",
      ],
      image: "/images/campus-walkway.jpg",
      imageAlt: "Students walking along the campus walkway at RKYIOMS",
      points: [
        "Affiliated to the Board of Technical Education, Uttar Pradesh",
        "AICTE approved D.Pharm programme",
        "PCI institute code 8105 · BTE college code 2529",
      ],
    },
    highlights: [
      {
        title: "60 sanctioned seats",
        description:
          "A deliberately small D.Pharm intake so that every student has bench space, supervision and access to the instruments they are learning on.",
      },
      {
        title: "Two-year professional diploma",
        description:
          "Four semesters of structured study covering pharmaceutics, pharmacology, pharmacognosy, pharmaceutical chemistry and hospital pharmacy practice.",
      },
      {
        title: "Counselling through JEECUP",
        description:
          "Admissions follow the Uttar Pradesh JEECUP counselling process, keeping the process transparent and merit-based for every candidate.",
      },
      {
        title: "Campus in Sultanpur district",
        description:
          "Located at Khairaha, Motigarpur, Jaisinghpur — reachable for students from Sultanpur, Ambedkar Nagar, Jaunpur and nearby districts.",
      },
    ],
    whyChoose: {
      title: "Why students choose RKYIOMS",
      intro:
        "The institute is young, and that is part of its advantage: small cohorts, accessible teachers and facilities built specifically around the D.Pharm curriculum.",
      items: [
        {
          title: "A focused, single-programme campus",
          description:
            "With one professional programme on campus, laboratory time and faculty attention are not shared with a dozen unrelated courses.",
        },
        {
          title: "Laboratory learning as the default",
          description:
            "The institute maintains a standard pharmacy laboratory and a computer laboratory so practical work is part of the weekly routine, not an occasional demonstration.",
        },
        {
          title: "A library on campus",
          description:
            "Over 700 subject books, along with periodicals and daily newspapers, support coursework and independent reading.",
        },
        {
          title: "Scholarship support",
          description:
            "The institute facilitates scholarship arrangements for eligible students, including Uttar Pradesh scholarship schemes.",
        },
        {
          title: "Fees published openly",
          description:
            "The D.Pharm fee is published at ₹45,000 per year, so families can plan without hidden costs.",
        },
        {
          title: "Close to home",
          description:
            "A rural campus in Sultanpur district means lower living costs and continued family support through the two-year programme.",
        },
      ],
    },
    facilities: {
      eyebrow: "Campus facilities",
      title: "The everyday infrastructure behind the diploma.",
      intro:
        "Teaching spaces, laboratory benches and reading material are provided on campus. Facilities listed below reflect what the institute currently publishes.",
      items: [
        {
          title: "Pharmacy laboratories",
          description:
            "Standard-equipped laboratories for practical work in pharmaceutics and pharmaceutical chemistry, along with a dedicated computer laboratory.",
        },
        {
          title: "Library & reading room",
          description:
            "More than 700 subject books, periodicals and daily newspapers available for reference and borrowing.",
        },
        {
          title: "Classrooms",
          description:
            "Classrooms furnished to standard, used for lectures, tutorials and internal assessments across all four semesters.",
        },
        {
          title: "Sports & cultural activity",
          description:
            "The college sports council supports athletics, hockey, football, volleyball, cricket, badminton and kabaddi; cultural programmes are held through the year.",
        },
        {
          title: "Power & safety",
          description:
            "Electricity, solar power and generator backup on campus, with separate toilet facilities for male and female students.",
        },
        {
          title: "Scholarship desk",
          description:
            "Assistance for students applying to Uttar Pradesh state scholarship schemes.",
        },
      ],
    },
    admissionSteps: [
      {
        title: "Check eligibility",
        description:
          "Confirm that you have passed 10+2 with Physics, Chemistry and Biology or Mathematics, as required for D.Pharm admission.",
      },
      {
        title: "Register on JEECUP",
        description:
          "Complete the JEECUP online registration and counselling for the current session on the official portal.",
      },
      {
        title: "Fill the institute enquiry",
        description:
          "Submit the admission enquiry on this website so the institute office can guide you through document checks and seat availability.",
      },
      {
        title: "Report to campus",
        description:
          "After seat allotment, report to Khairaha, Motigarpur with original documents and the prescribed fee for verification.",
      },
    ],
    cta: {
      title: "Admission enquiries for the current session are open.",
      body: "Talk to the institute office about eligibility, documents, fees and the JEECUP counselling steps — or send an enquiry and we will call you back.",
    },
  },

  courses: [
    {
      id: "course-dpharm",
      slug: "d-pharm",
      name: "Diploma in Pharmacy",
      shortName: "D.Pharm",
      duration: "2 Years",
      seats: 60,
      feePerYear: 45000,
      eligibility:
        "Passed 10+2 (Intermediate) with Physics, Chemistry and Biology or Mathematics from a recognised board, and admission through the JEECUP counselling process for the current session.",
      affiliation: "Board of Technical Education, Uttar Pradesh (BTE Lucknow)",
      approval: "AICTE approved",
      overview: [
        "The Diploma in Pharmacy is a two-year professional programme, delivered over four semesters, that prepares students for practice as a registered pharmacist and for a range of roles across retail and hospital pharmacy, pharmaceutical distribution and drug manufacturing support.",
        "At RKYIOMS the programme is taught under the Board of Technical Education, Uttar Pradesh, with laboratory work in pharmaceutics and pharmaceutical chemistry, computer laboratory sessions, and library reading supporting the theory syllabus.",
        "The institute admits 60 students to the programme each academic session, following the Uttar Pradesh JEECUP counselling process.",
      ],
      curriculum: [
        {
          year: "First year",
          subjects: [
            "Pharmaceutics I",
            "Pharmaceutical Chemistry I",
            "Pharmacognosy",
            "Biochemistry & Clinical Pathology",
            "Human Anatomy & Physiology",
            "Health Education & Community Pharmacy",
          ],
        },
        {
          year: "Second year",
          subjects: [
            "Pharmaceutics II",
            "Pharmaceutical Chemistry II",
            "Pharmacology & Toxicology",
            "Pharmaceutical Jurisprudence",
            "Drug Store & Business Management",
            "Hospital & Clinical Pharmacy",
          ],
        },
      ],
      admissionProcess: [
        "Register and appear for JEECUP counselling for the current academic session.",
        "Choose Ram Kumar Yadav Institute of Medical Science (BTE code 2529) during choice filling.",
        "Submit the admission enquiry on this website or call the institute office for seat availability.",
        "Report for document verification with originals and the prescribed first-year fee.",
      ],
      careers: [
        "Registered pharmacist in a retail or community pharmacy",
        "Hospital pharmacy assistant and drug dispensing roles",
        "Pharmaceutical distribution and medical representative roles",
        "Support roles in drug manufacturing and quality documentation",
        "Further study such as B.Pharm (through lateral entry where permitted)",
      ],
      published: true,
    },
  ],

  faculty: [],

  notices: [
    {
      id: "notice-admission-open",
      title: "Admissions open for the 2026–27 session — D.Pharm",
      date: "2026-11-20",
      category: "Admission",
      body: "Admissions to the two-year Diploma in Pharmacy programme are open for the 2026–27 academic session. The institute has 60 sanctioned seats and the published fee is ₹45,000 per year. Candidates must complete JEECUP registration and counselling. For guidance, submit an admission enquiry on this website or call the institute office on 9451774735 / 7309648150.",
      fileUrl: "",
      pinned: true,
    },
    {
      id: "notice-jeecup",
      title: "JEECUP portal open for online registration and choice filling",
      date: "2026-11-10",
      category: "Admission",
      body: "Candidates seeking D.Pharm admission should complete registration on the official JEECUP portal at jeecup.admissions.nic.in. Keep your login credentials confidential and never share OTPs with anyone. The institute code for choice filling is BTE 2529.",
      fileUrl: "",
      pinned: false,
    },
    {
      id: "notice-scholarship",
      title: "Scholarship applications: Uttar Pradesh scholarship portal",
      date: "2026-11-02",
      category: "General",
      body: "Eligible students may apply for state scholarship schemes through the Uttar Pradesh scholarship portal. The institute office assists students with form completion and document submission. Bring your income certificate, caste certificate (where applicable), bank details and previous marksheet.",
      fileUrl: "",
      pinned: false,
    },
    {
      id: "notice-results",
      title: "Semester examination results are published by BTE Uttar Pradesh",
      date: "2026-10-18",
      category: "Examination",
      body: "Diploma examination results are declared by the Board of Technical Education, Uttar Pradesh. Students can check results on the BTEUP results portal using their roll number. The institute does not publish results independently.",
      fileUrl: "",
      pinned: false,
    },
  ],

  gallery: [
    {
      id: "gallery-campus-1",
      src: "/images/hero-campus.jpg",
      alt: "Main academic building of RKYIOMS with the campus lawn",
      caption: "The main academic block, Khairaha campus",
      category: "Campus",
    },
    {
      id: "gallery-lab-1",
      src: "/images/pharmacy-lab.jpg",
      alt: "Students working at benches in the pharmacy laboratory",
      caption: "Pharmacy laboratory practical session",
      category: "Laboratory",
    },
    {
      id: "gallery-library-1",
      src: "/images/library.jpg",
      alt: "Library shelves and reading tables at the institute",
      caption: "Library and reading room",
      category: "Library",
    },
    {
      id: "gallery-class-1",
      src: "/images/classroom.jpg",
      alt: "Classroom with students attending a lecture",
      caption: "D.Pharm classroom teaching",
      category: "Classroom",
    },
    {
      id: "gallery-lab-2",
      src: "/images/chemistry-bench.jpg",
      alt: "Glassware and a mortar and pestle on a laboratory bench",
      caption: "Pharmaceutical chemistry bench",
      category: "Laboratory",
    },
    {
      id: "gallery-campus-2",
      src: "/images/campus-walkway.jpg",
      alt: "Students walking on the campus path between academic buildings",
      caption: "Campus walkway",
      category: "Campus",
    },
    {
      id: "gallery-comp-1",
      src: "/images/computer-lab.jpg",
      alt: "Computer laboratory with desktop systems",
      caption: "Computer laboratory",
      category: "Laboratory",
    },
    {
      id: "gallery-event-1",
      src: "/images/seminar-hall.jpg",
      alt: "Students seated in the institute seminar hall",
      caption: "Seminar and orientation sessions",
      category: "Events",
    },
  ],

  testimonials: [],

  fees: [
    {
      id: "fee-tuition",
      particular: "D.Pharm tuition fee (per year)",
      amount: 45000,
      note: "Published institute fee for the academic session.",
    },
    {
      id: "fee-total",
      particular: "Total programme fee (two years)",
      amount: 90000,
      note: "Calculated at the published annual fee for two academic years.",
    },
  ],

  documents: [],

  management: {
    intro:
      "The institute is governed by a managing committee that oversees academic standards, infrastructure and student welfare at the Khairaha campus.",
    messageQuote:
      "Success is the maximum utilisation of the ability that you have. Wishing you the very best.",
    messageBody: [
      "It is a premier pharmacy institution of the state of Uttar Pradesh, situated in district Sultanpur. The institution is affiliated to the Board of Technical Education, Lucknow, Uttar Pradesh for the Diploma in Pharmacy (D.Pharm) course.",
      "The main motto behind starting Ram Kumar Yadav Institute of Medical Science, Khairaha, Motigarpur, Jaisinghpur, Sultanpur, is to provide the best education around the rural areas, so that students can study close to home and make their career in the right direction.",
    ],
    messageName: "Phool Chand Yadav",
    messageRole: "Founder & Manager",
    members: [
      { id: "member-1", name: "Ram Surat Yadav", designation: "President", address: "Sultanpur" },
      {
        id: "member-2",
        name: "Phool Chand Yadav",
        designation: "Manager",
        address: "Bankeganv, Kadipur, Sultanpur",
      },
      { id: "member-3", name: "Geeta Yadav", designation: "Secretary", address: "Noorpur, Ambedkar Nagar" },
      { id: "member-4", name: "Suresh", designation: "Treasurer", address: "Khuthan, Jaunpur" },
      { id: "member-5", name: "Lalchand", designation: "Member", address: "Vivekanand, Sultanpur" },
      { id: "member-6", name: "Rakesh", designation: "Member", address: "Kadipur, Sultanpur" },
      { id: "member-7", name: "Anil Yadav", designation: "Member", address: "Sultanpur" },
    ],
  },

  admissions: {
    eyebrow: "Admission information",
    title: "D.Pharm admissions through JEECUP counselling.",
    intro:
      "Admission to the Diploma in Pharmacy programme at RKYIOMS follows the Uttar Pradesh JEECUP counselling process. The institute admits 60 students each session at a published fee of ₹45,000 per year.",
    session: "2026–27",
    process: [
      {
        title: "Eligibility check",
        description:
          "10+2 (Intermediate) with Physics, Chemistry and Biology or Mathematics from a recognised board. Candidates should confirm the current year's eligibility norms on the JEECUP portal.",
      },
      {
        title: "JEECUP registration",
        description:
          "Register online, pay the counselling fee and complete document upload on the official JEECUP portal.",
      },
      {
        title: "Choice filling",
        description:
          "Select Ram Kumar Yadav Institute of Medical Science during choice filling. The BTE college code is 2529 and the PCI institute code is 8105.",
      },
      {
        title: "Seat allotment & reporting",
        description:
          "After allotment, report to the institute with original documents for verification and pay the prescribed first-year fee to confirm your seat.",
      },
    ],
    documents: [
      "10+2 (Intermediate) marksheet and passing certificate",
      "High school marksheet and certificate",
      "JEECUP allotment letter and counselling receipt",
      "Transfer certificate and character certificate",
      "Caste / income certificate (if applying under a reserved category or for scholarship)",
      "Aadhaar card and six passport-size photographs",
    ],
    instructions: [
      "Fees once paid are governed by the institute's refund policy; confirm the current policy at the office before paying.",
      "Do not share your JEECUP password or OTP with anyone, including agents.",
      "The institute does not authorise any third-party agent to guarantee admission.",
      "For any clarification, contact the institute office directly on the published numbers.",
    ],
  },
};
