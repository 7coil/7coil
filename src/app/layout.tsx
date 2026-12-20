import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: {
    template: "%s | leondrolio.com",
    default: "leondrolio.com",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
