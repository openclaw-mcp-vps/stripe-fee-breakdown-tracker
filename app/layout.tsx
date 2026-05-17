import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Fee Breakdown Tracker — Know Where Your Money Goes",
  description: "Analyze Stripe fees by product, customer, region, and payment method. Get actionable optimization suggestions to reduce costs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="40ae3500-6bc1-4078-87fd-1f979a19814c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
