import "./globals.css";

export const metadata = {
  title: "eBay Event Intelligence Platform",
  description: "Browse node event calendar and analytics dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
