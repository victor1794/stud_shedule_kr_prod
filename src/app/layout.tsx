import type { Metadata } from "next";
import { Comfortaa, Manrope } from "next/font/google";
import "./globals.css";

const display = Comfortaa({
  subsets: ["cyrillic", "latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const text = Manrope({
  subsets: ["cyrillic", "latin"],
  variable: "--font-text",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Учебный планер",
  description: "Сервис для планирования учебного расписания студента.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${display.variable} ${text.variable}`}>
        {children}
      </body>
    </html>
  );
}
