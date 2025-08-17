import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from './ui/badge';

interface GiftCardProps {
  name: string;
  value: string;
  image: string;
  hint: string;
  isUpcoming?: boolean;
}

const GiftCard = ({ name, value, image, hint, isUpcoming = false }: GiftCardProps) => {
  return (
    <Card className="group relative overflow-hidden bg-card border-primary/20 hover:border-accent transition-all duration-300 transform hover:-translate-y-2">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
      <div className="absolute -inset-2 blur-3xl bg-primary/20 opacity-0 group-hover:opacity-50 transition-opacity duration-500 animate-pulse group-hover:animate-none"></div>

      <CardHeader className="relative z-10">
        <div className="w-full aspect-[16/9] rounded-md overflow-hidden mb-4 border border-white/10">
          <Image
            src={image}
            alt={`${name} Gift Card`}
            width={600}
            height={400}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={hint}
          />
        </div>
        <CardTitle className="font-headline text-2xl text-foreground group-hover:text-accent drop-shadow-[0_0_5px_rgba(125,249,255,0.7)] transition-colors">
          {name}
        </CardTitle>
      </CardHeader>
      <CardContent className="relative z-10">
        <p className="text-4xl font-bold text-primary-foreground drop-shadow-[0_0_5px_rgba(160,32,240,0.8)]">
          {value}
        </p>
      </CardContent>
      {isUpcoming && 
        <CardFooter className="relative z-10">
          <Badge variant="secondary" className="bg-accent/20 text-accent-foreground border-accent/30">Coming Soon</Badge>
        </CardFooter>
      }
    </Card>
  );
};

export default GiftCard;
