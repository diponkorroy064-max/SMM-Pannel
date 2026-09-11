import "./globals.css";

export const metadata = {
  title: "SMM Panel Bangladesh",
  description:
    "Bangladesh's most reliable and affordable SMM panel.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

