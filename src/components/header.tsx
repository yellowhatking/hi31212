import Link from 'next/link';
import { Gift } from 'lucide-react';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="flex items-center gap-2 mr-6">
          <Gift className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg">Reward Reveal</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm lg:gap-6">
          <Link
            href="#rewards"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Rewards
          </Link>
          <Link
            href="#how-it-works"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            How It Works
          </Link>
          <Link
            href="#winners"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Winners
          </Link>
          <Link
            href="/reward-analyzer"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Analyzer
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
