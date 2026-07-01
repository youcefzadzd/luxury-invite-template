import { Great_Vibes, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import invitationData from "@/data/invitationData";
import { buildThemeCssVariables } from "@/lib/theme";
import "./globals.css";

const scriptFont = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const serifFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const bodyFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: invitationData.seo.title,
  description: invitationData.seo.description,
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: invitationData.theme.colors.beige,
};

export default function RootLayout({ children }) {
  const themeCssVariables = buildThemeCssVariables(invitationData.theme.colors);

  return (
    <html lang="en">
      <head>
        <style
          dangerouslySetInnerHTML={{ __html: `:root { ${themeCssVariables} }` }}
        />
      </head>
      <body
        className={`${scriptFont.variable} ${serifFont.variable} ${bodyFont.variable} bg-ivory text-charcoal antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
