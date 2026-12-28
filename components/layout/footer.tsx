import Link from "next/link";

import { Container } from "@/components/common/container";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t">
      <Container className="flex flex-col gap-8 py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div className="flex max-w-sm flex-col gap-2">
            <p className="font-heading font-semibold">{siteConfig.name}</p>
            <p className="text-sm text-muted-foreground text-pretty">
              {siteConfig.description}
            </p>
          </div>
          <div className="flex gap-12">
            {siteConfig.footer.map((group) => (
              <nav
                key={group.title}
                aria-label={group.title}
                className="flex flex-col gap-2 text-sm"
              >
                <p className="font-medium">{group.title}</p>
                {group.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
        </div>
        <Separator />
        <p className="text-sm text-muted-foreground">
          Next.js · Tailwind CSS · shadcn/ui
        </p>
      </Container>
    </footer>
  );
}
