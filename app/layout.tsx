import "./globals.css";
import { getContent } from "../lib/content";

export async function generateMetadata() {
  const c = getContent();
  return {
    title: `${c.name} — ${c.city}, ${c.state}`,
    description: c.tagline,
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const c = getContent();
  return (
    <html lang="en">
      <head>
        <style>{`:root { --primary: ${c.colors.primary}; --accent: ${c.colors.accent}; }`}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
