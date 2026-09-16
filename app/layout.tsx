import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "မြန်မာ ရိုးရာ သူရိယသိဒ္ဓန္တ ဇာတာတော် (Myanmar Horoscope)",
  description: "Modern Myanmar Traditional Astronomy & Surya Siddhanta Horoscope Calculator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="my">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar:wght@400;500;600;700&family=Padauk:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-amber-500/20 selection:text-amber-900">
        {children}
      </body>
    </html>
  );
}
