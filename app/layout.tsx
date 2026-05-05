import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormFiller Templates — Smart form templates for repetitive web tasks",
  description: "Reusable form templates with conditional logic that auto-fill common web forms across sites. Built for consultants, sales teams, HR professionals, and freelancers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5e8434a4-a43f-4c68-82c4-cd068efb91c0"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
