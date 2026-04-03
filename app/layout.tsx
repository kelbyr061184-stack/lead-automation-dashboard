import "./globals.css";

export const metadata = {
  title: "Lead Automation Platform",
  description: "AI Lead Automation",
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