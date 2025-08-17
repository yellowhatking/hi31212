import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CountdownTimer from '@/components/countdown-timer';
import GiftCard from '@/components/gift-card';
import { Mail, Gift, Trophy, Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';

const giftCards = [
  { name: 'Amazon', value: '$500', image: 'https://placehold.co/600x400.png', hint: 'amazon card' },
  { name: 'PlayStation', value: '$100', image: 'https://placehold.co/600x400.png', hint: 'playstation card' },
  { name: 'Xbox', value: '$100', image: 'https://placehold.co/600x400.png', hint: 'xbox card' },
  { name: 'Netflix', value: '1 Year', image: 'https://placehold.co/600x400.png', hint: 'netflix card' },
  { name: 'Spotify', value: '1 Year', image: 'https://placehold.co/600x400.png', hint: 'spotify card' },
  { name: 'Starbucks', value: '$50', image: 'https://placehold.co/600x400.png', hint: 'starbucks card' },
];

const winners = [
  { name: 'Alex Johnson', prize: '$500 Amazon Gift Card', avatar: 'https://placehold.co/100x100.png', hint: 'man smiling' },
  { name: 'Maria Garcia', prize: '1 Year Netflix Subscription', avatar: 'https://placehold.co/100x100.png', hint: 'woman portrait' },
  { name: 'David Smith', prize: '$100 PlayStation Card', avatar: 'https://placehold.co/100x100.png', hint: 'person happy' },
];

const upcomingRewards = [
    { name: 'Apple Store', value: '$1000', image: 'https://placehold.co/600x400.png', hint: 'apple store' },
    { name: 'Steam', value: '$250', image: 'https://placehold.co/600x400.png', hint: 'gaming pc' },
    { name: 'Uber Eats', value: '$200', image: 'https://placehold.co/600x400.png', hint: 'food delivery' },
]

export default function Home() {
  const giveawayEndDate = new Date();
  giveawayEndDate.setDate(giveawayEndDate.getDate() + 7);

  return (
    <main className="flex-1 bg-gradient-to-b from-[#0d122e] via-background to-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden h-[calc(100vh-4rem)]">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-transparent to-accent/20 animate-pulse"></div>
        <div className="h-full container relative z-10 grid md:grid-cols-2 items-end gap-12">
          <div className="h-full relative hidden md:block">
             <Image 
                src="https://aus.feastables.com/cdn/shop/files/jimmy-point-right.png?v=1722625294&width=1920" 
                alt="Man pointing towards giveaway entry" 
                fill
                className="object-contain object-bottom"
                data-ai-hint="man pointing"
              />
          </div>
          <div className="pb-20 md:pb-32 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-headline font-bold uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-300 mb-6 drop-shadow-[0_0_15px_rgba(89,220,254,0.5)] mt-16">
              Unlock Your Chance to Win Premium Rewards!
            </h1>
            <p className="max-w-xl mx-auto md:mx-0 text-lg md:text-xl text-muted-foreground mb-8">
              Enter our exclusive giveaway for a chance to win amazing gift cards from your favorite brands. Don't miss out!
            </p>
            <form className="mt-8 max-w-md mx-auto md:mx-0 flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 text-base bg-white/5 border-accent/30 focus:ring-accent focus:border-accent"
                aria-label="Email for giveaway"
              />
              <Button type="submit" size="lg" className="font-bold uppercase bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_theme(colors.primary)] transition-all hover:shadow-[0_0_30px_theme(colors.primary)] hover:scale-105">
                Enter Giveaway
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Gift Cards Section */}
      <section id="rewards" className="py-20 md:py-28">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold uppercase">Today's Premium Gift Cards</h2>
            <p className="text-lg text-muted-foreground mt-2">Here are the rewards you can win right now.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {giftCards.map((card) => (
              <GiftCard key={card.name} {...card} />
            ))}
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 md:py-28 bg-card/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold uppercase">How It Works</h2>
            <p className="text-lg text-muted-foreground mt-2">Simple steps to get your reward.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-5xl mx-auto">
            <Card className="bg-card/70 border-accent/20">
              <CardHeader>
                <div className="mx-auto bg-accent/10 rounded-full p-3 w-fit mb-4">
                  <Mail className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="font-headline uppercase">1. Sign Up</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Enter your email to join the giveaway. It's free and takes less than a minute.</p>
              </CardContent>
            </Card>
            <Card className="bg-card/70 border-accent/20">
              <CardHeader>
                <div className="mx-auto bg-accent/10 rounded-full p-3 w-fit mb-4">
                  <Gift className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="font-headline uppercase">2. Stay Tuned</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Winners are announced when the countdown ends. We'll notify you via email if you've won.</p>
              </CardContent>
            </Card>
            <Card className="bg-card/70 border-accent/20">
              <CardHeader>
                <div className="mx-auto bg-accent/10 rounded-full p-3 w-fit mb-4">
                  <Trophy className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="font-headline uppercase">3. Claim Prize</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Follow instructions in the winner's email to claim your premium gift card instantly.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Previous Winners Section */}
      <section id="winners" className="py-20 md:py-28">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold uppercase">Our Previous Winners</h2>
            <p className="text-lg text-muted-foreground mt-2">Real people, real prizes. You could be next!</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {winners.map((winner, index) => (
              <Card key={index} className="p-4 bg-card/70 border-secondary/20 flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-secondary">
                  <AvatarImage src={winner.avatar} alt={winner.name} data-ai-hint={winner.hint} />
                  <AvatarFallback>{winner.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-bold text-lg">{winner.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Star className="w-4 h-4 text-secondary" /> Won: {winner.prize}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Rewards Section */}
      <section id="upcoming" className="py-20 md:py-28 bg-card/50">
         <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold uppercase">Upcoming Rewards</h2>
            <p className="text-lg text-muted-foreground mt-2">Get excited for what's coming next!</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingRewards.map((card) => (
              <GiftCard key={card.name} {...card} isUpcoming />
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
