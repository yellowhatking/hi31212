import Link from 'next/link';
import { Facebook, Instagram, Youtube, Twitter, Send } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

const Footer = () => {
  return (
    <footer className="bg-card/50 border-t border-border/50 text-muted-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sign up section */}
          <div className="md:col-span-2">
            <h3 className="font-bold text-lg text-foreground mb-4 font-headline uppercase">Sign Up and Save</h3>
            <p className="mb-4">
              Be the first to know about our latest drops, discounts, offers, and more!
            </p>
            <form className="flex flex-col sm:flex-row gap-2">
              <Input type="email" placeholder="Enter your email" className="bg-background/50 border-accent/30 focus:border-accent" />
              <Button type="submit" className="font-bold uppercase bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_theme(colors.primary)] transition-all hover:shadow-[0_0_30px_theme(colors.primary)] hover:scale-105">
                Submit <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-bold text-lg text-foreground mb-4 font-headline uppercase">Support</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:text-primary transition-colors">FAQs</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Track Your Order</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Account Login</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold text-lg text-foreground mb-4 font-headline uppercase">Company</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:text-primary transition-colors">Reviews</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Accessibility</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Reward Reveal. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="#" aria-label="Facebook">
              <Facebook className="h-5 w-5 hover:text-primary transition-colors" />
            </Link>
            <Link href="#" aria-label="Instagram">
              <Instagram className="h-5 w-5 hover:text-primary transition-colors" />
            </Link>
            <Link href="#" aria-label="Youtube">
              <Youtube className="h-5 w-5 hover:text-primary transition-colors" />
            </Link>
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-5 w-5 hover:text-primary transition-colors" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
