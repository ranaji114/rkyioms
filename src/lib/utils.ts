import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.rkyioms.in"
).replace(/\/$/, "");

export function formatDate(value: string, style: "long" | "short" = "long") {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: style === "long" ? "long" : "short",
    year: "numeric",
  });
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(-10);
  if (digits.length !== 10) return value;
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export function telHref(value: string) {
  const digits = value.replace(/\D/g, "");
  return `tel:+91${digits.slice(-10)}`;
}

export function whatsappHref(number: string, message: string) {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function addressLine(address: {
  line1: string;
  line2: string;
  district: string;
  state: string;
  pincode: string;
}) {
  return [address.line1, address.line2, address.district, address.state, address.pincode]
    .filter(Boolean)
    .join(", ");
}

export function fullAddress(address: {
  line1: string;
  line2: string;
  district: string;
  state: string;
  pincode: string;
}) {
  const parts = [address.line1, address.line2, address.district, `${address.state} – ${address.pincode}`];
  return parts.filter(Boolean).join(", ");
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}
