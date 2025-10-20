export const metadata = {
  title: "Skool-like CCU Harness",
  description: "Minimal Next.js app for 10k user load testing",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0, padding: 24 }}>
        {children}
      </body>
    </html>
  );
}
