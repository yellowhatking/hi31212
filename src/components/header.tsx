import Link from 'next/link';
import Image from 'next/image';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2 mr-6">
          <Image
            src="https://framerusercontent.com/images/mPp7v9Q6gKdP1bjZXLNzlQwv4c.svg"
            alt="Reward Reveal Logo"
            width={180}
            height={40}
            className="h-7 w-auto"
          />
        </Link>
        <nav className="flex items-center gap-4 text-sm lg:gap-6">
          <Link
            href="/#rewards"
            className="transition-colors hover:text-foreground text-foreground/60 uppercase font-medium"
          >
            Rewards
          </Link>
          <Link
            href="/#how-it-works"
            className="transition-colors hover:text-foreground text-foreground/60 uppercase font-medium"
          >
            How It Works
          </Link>
          <Link
            href="/#winners"
            className="transition-colors hover:text-foreground text-foreground/60 uppercase font-medium"
          >
            Winners
          </Link>
          <Link
            href="/reward-analyzer"
            className="transition-colors hover:text-foreground text-foreground/60 uppercase font-medium"
          >
            Analyzer
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
