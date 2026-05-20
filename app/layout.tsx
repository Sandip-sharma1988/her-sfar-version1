import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HerSfar — Hindi-first menopause companion",
  description: "Hindi-first AI-supported menopause journey companion for Indian women."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="hi"><body>{children}</body></html>;
}
