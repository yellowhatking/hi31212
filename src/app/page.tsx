'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import GiftCard from '@/components/gift-card';
import { Mail, Gift, Trophy, Star, AlertTriangle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const giftCards = [
  { name: 'Amazon', value: '$500', image: 'https://cdn.shopify.com/s/files/1/0573/3207/2630/products/amazon-new-background-unsplash_390x@2x.progressive.jpg?v=1637795307', hint: 'amazon card' },
  { name: 'PlayStation', value: '$100', image: 'https://cdn.shopify.com/s/files/1/0573/3207/2630/files/Playstation-cardimage_2_478x@2x.progressive.jpg?v=1697519088', hint: 'playstation card' },
  { name: 'Xbox', value: '$100', image: 'https://cdn.shopify.com/s/files/1/0573/3207/2630/files/xbox-gamepass-core_cardimage_478x@2x.progressive.jpg?v=1710299545', hint: 'xbox card' },
  { name: 'Netflix', value: '1 Year', image: 'https://cdn.shopify.com/s/files/1/0573/3207/2630/files/Netflix-CR80-0921-1500x950-NoDenom_478x@2x.progressive.png?v=1702615790', hint: 'netflix card' },
  { name: 'Spotify', value: '1 Year', image: 'https://cdn.shopify.com/s/files/1/0573/3207/2630/products/spotify_cardimage-unsplash_478x@2x.progressive.jpg?v=1637794477', hint: 'spotify card' },
  { name: 'MrBeast Burger', value: 'Meal Combo', image: 'https://mms.businesswire.com/media/20221215005845/en/1666620/4/mrbeast.jpg?download=1', hint: 'burger meal' },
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
      <section className="relative overflow-hidden h-[80vh] md:h-[calc(100vh-4rem)]">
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
          <div className="pb-12 md:pb-32 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-headline font-bold uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-300 mb-6 drop-shadow-[0_0_15px_rgba(89,220,254,0.5)] mt-4 md:mt-0">
              Unlock Your Chance to Win Premium Rewards!
            </h1>
            <p className="max-w-xl mx-auto md:mx-0 text-base md:text-xl text-muted-foreground mb-8">
              Enter our exclusive giveaway for a chance to win amazing gift cards from your favorite brands. Don't miss out!
            </p>
            <div className="mt-8 max-w-md mx-auto md:mx-0">
              <a href="https://mrbeastgifts.online" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="w-full md:w-auto font-bold uppercase bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_theme(colors.primary)] transition-all hover:shadow-[0_0_30px_theme(colors.primary)] hover:scale-105 px-8 py-6 text-lg md:px-12 md:py-8 md:text-xl">
                  Enter Giveaway
                </Button>
              </a>
            </div>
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
            <p className="text-lg text-muted-foreground mt-2">Follow these simple steps to claim your reward.</p>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            <Card className="bg-card/70 border-accent/20">
              <CardHeader>
                <CardTitle className="font-headline uppercase flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent/20 text-accent font-bold">1</span>
                  Choose your Gift Card
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground pl-11">Select the type of gift card you want and decide the value (how much worth you need).</p>
              </CardContent>
            </Card>
            <Card className="bg-card/70 border-accent/20">
              <CardHeader>
                <CardTitle className="font-headline uppercase flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent/20 text-accent font-bold">2</span>
                  Complete a Simple Verification
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground pl-11">To unlock your gift card, you need to complete one quick verification task. Just click on any of the given tasks (survey, sign-up, or app login).</p>
              </CardContent>
            </Card>
            <Card className="bg-card/70 border-accent/20">
              <CardHeader>
                <CardTitle className="font-headline uppercase flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent/20 text-accent font-bold">3</span>
                  Finish the Task
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground pl-11">Once you complete the selected task (for example, filling a survey or signing up in an app), return back to the site.</p>
              </CardContent>
            </Card>
            <Card className="bg-card/70 border-accent/20">
              <CardHeader>
                <CardTitle className="font-headline uppercase flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent/20 text-accent font-bold">4</span>
                  Reveal Your Hidden Code
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground pl-11">After successful verification, a hidden code will appear on your screen.</p>
              </CardContent>
            </Card>
            <Card className="bg-card/70 border-accent/20">
              <CardHeader>
                <CardTitle className="font-headline uppercase flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent/20 text-accent font-bold">5</span>
                  Redeem Your Gift Card
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground pl-11">Copy the revealed code and redeem it successfully.</p>
              </CardContent>
            </Card>
          </div>
          <div className="max-w-4xl mx-auto mt-12">
            <Alert className="bg-primary/10 border-primary/30 text-primary-foreground">
              <AlertTriangle className="h-4 w-4 text-primary" />
              <AlertTitle className="font-bold uppercase text-primary">Important Note</AlertTitle>
              <AlertDescription>
                <p>Completing the verification task is mandatory because this giveaway is sponsored by those apps/sites.</p>
                <p className="mt-2">Claim your gift card as soon as possible this giveaway is available only for a limited time.</p>
              </AlertDescription>
            </Alert>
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
