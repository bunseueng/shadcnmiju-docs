import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import { source } from "@/lib/source";
import Image from "next/image";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.pageTree}
      nav={{
        title: (
          <div className="flex items-center gap-2">
            <Image
              src="/favicon.svg"
              alt="shadcnmiju"
              width={24}
              height={24}
              className="dark:invert"
            />
            <span className="font-semibold">shadcnmiju</span>
          </div>
        ),
      }}
      sidebar={{
        defaultOpenLevel: 1,
      }}
      links={[
        {
          text: "GitHub",
          url: "https://github.com/bunseueng/shadcnmiju",
          external: true,
        },
      ]}
    >
      {children}
    </DocsLayout>
  );
}
