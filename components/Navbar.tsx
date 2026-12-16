import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-[10px] backdrop-saturate-[140%]">
      <div className="mx-auto flex max-w-[1400px] items-center gap-4 px-6 py-3 sm:px-10">
        <Link href="/brand-guide" className="flex flex-shrink-0 items-center gap-[10px]">
          <Image
            src="/orchid/orchid-symbol.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 object-contain"
          />
          <span className="font-display text-[19px] font-semibold tracking-[-0.02em] text-foreground">
            Orchid AI
          </span>
          <span className="hidden font-sans text-[13px] font-medium tracking-[0.02em] text-muted sm:inline">
            · Brand Guide
          </span>
        </Link>

        <div className="ml-auto flex flex-shrink-0 items-center gap-3">
          <ThemeToggle />
          <Link
            href="/app"
            className="link-draw hidden font-sans text-sm font-semibold text-foreground sm:inline"
          >
            See the app
          </Link>
          <Button
            href="/proposal"
            variant="gold"
            size="md"
            className="pulse-cta flex-shrink-0"
          >
            The Proposal
            <span aria-hidden>&rarr;</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
