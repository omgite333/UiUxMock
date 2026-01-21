import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const appFont = DM_Sans({
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: "UIUX Mockup generator App",
  description: "Generated High quality free UIUX mobile and web Mockup designs"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
       className={appFont.className}
      >
        {children}
      </body>
    </html>
  );
}
