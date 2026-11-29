import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | RKYIOMS Admin" },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#f6f4ed]">{children}</div>;
}
