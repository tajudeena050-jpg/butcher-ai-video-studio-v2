import "./globals.css";

export const metadata = {
  title: "BUTCHER AI VIDEO STUDIO",
  description: "AI-powered video editing studio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
