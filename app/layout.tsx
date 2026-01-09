import { RootProvider } from "fumadocs-ui/provider";
import "fumadocs-ui/style.css";
import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: {
    default: "shadcnmiju",
    template: "%s - shadcnmiju",
  },
  description: "Beautiful shadcn/ui component variants",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
