import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import "./globals.css";

config.autoAddCss = false;

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Najam Saeed",
    template: "%s | Najam Saeed",
  },
  description:
    "I'm Najam Saeed, an agentic AI and voice AI engineer. I have founded four startups, and one was acquired.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolageGrotesque.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans">
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
