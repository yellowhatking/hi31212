import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CountdownTimer from '@/components/countdown-timer';
import GiftCard from '@/components/gift-card';
import { Mail, Gift, Trophy, Star, Users, Calendar } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32 text-center bg-background">
        <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(to_bottom,white_5%,transparent_90%)]"></div>
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-primary/20 blur-[150px] rounded-full animate-pulse"
          style={{ animationDuration: '5s' }}
        ></div>
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/4 w-[30rem] h-[30rem] bg-accent/20 blur-[150px] rounded-full animate-pulse"
          style={{ animationDuration: '6s', animationDelay: '2s' }}
        ></div>

        <div className="container relative z-10">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 mb-6 drop-shadow-[0_0_10px_rgba(160,32,240,0.6)]">
            Unlock Your Chance to Win Premium Rewards!
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
            Enter our exclusive giveaway for a chance to win amazing gift cards from your favorite brands. Don't miss out!
          </p>

          <CountdownTimer targetDate={giveawayEndDate.toISOString()} />

          <form className="mt-8 max-w-md mx-auto flex gap-2">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 text-base bg-white/5 border-primary/50 focus:ring-accent focus:border-accent"
              aria-label="Email for giveaway"
            />
            <Button type="submit" size="lg" className="font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_15px_rgba(160,32,240,0.8)] transition-all hover:shadow-[0_0_25px_rgba(160,32,240,1)]">
              Enter the Giveaway
            </Button>
          </form>
        </div>
      </section>

      {/* Gift Cards Section */}
      <section id="rewards" className="py-20 md:py-28 bg-background/80 backdrop-blur-sm">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Today's Premium Gift Cards</h2>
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
      <section id="how-it-works" className="py-20 md:py-28">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">How It Works</h2>
            <p className="text-lg text-muted-foreground mt-2">Simple steps to get your reward.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-5xl mx-auto">
            <Card className="bg-card border-primary/20">
              <CardHeader>
                <div className="mx-auto bg-primary/20 rounded-full p-3 w-fit mb-4">
                  <Mail className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline">1. Sign Up</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Enter your email address to join the giveaway. It's free and takes less than a minute.</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-primary/20">
              <CardHeader>
                <div className="mx-auto bg-primary/20 rounded-full p-3 w-fit mb-4">
                  <Gift className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline">2. Stay Tuned</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Winners are announced when the countdown ends. We'll notify you via email if you've won.</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-primary/20">
              <CardHeader>
                <div className="mx-auto bg-primary/20 rounded-full p-3 w-fit mb-4">
                  <Trophy className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline">3. Claim Your Prize</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Follow the instructions in the winner's email to claim your premium gift card instantly.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Previous Winners Section */}
      <section id="winners" className="py-20 md:py-28 bg-background/80 backdrop-blur-sm">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Previous Winners</h2>
            <p className="text-lg text-muted-foreground mt-2">Real people, real prizes. You could be next!</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {winners.map((winner, index) => (
              <Card key={index} className="p-4 bg-card border-accent/20 flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={winner.avatar} alt={winner.name} data-ai-hint={winner.hint} />
                  <AvatarFallback>{winner.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-bold text-lg">{winner.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Star className="w-4 h-4 text-accent" /> Won: {winner.prize}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Rewards Section */}
      <section id="upcoming" className="py-20 md:py-28">
         <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Upcoming Rewards</h2>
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
