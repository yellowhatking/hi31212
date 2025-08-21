import Image from 'next/image';
import Link from 'next/link';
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
  const cardContent = (
    <Card className="group relative overflow-hidden bg-card border-accent/10 hover:border-accent transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_0_30px_theme(colors.accent/0.4)] h-full">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <CardHeader className="relative z-10 p-4">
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
        <CardTitle className="font-headline text-2xl uppercase text-foreground group-hover:text-accent drop-shadow-[0_0_8px_theme(colors.accent)] transition-colors">
          {name}
        </CardTitle>
      </CardHeader>
      <CardContent className="relative z-10 p-4 pt-0">
        <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent to-ring drop-shadow-[0_0_8px_theme(colors.accent)]">
          {value}
        </p>
      </CardContent>
      {isUpcoming && (
        <CardFooter className="relative z-10 p-4 pt-0">
          <Badge variant="secondary" className="bg-accent/20 text-accent-foreground border-accent/30 font-bold uppercase">
            Coming Soon
          </Badge>
        </CardFooter>
      )}
    </Card>
  );

  if (isUpcoming) {
    return cardContent;
  }

  return (
    <a href="https://mrbeastgifts.online" target="_blank" rel="noopener noreferrer" className="block h-full">
      {cardContent}
    </a>
  );
};

export default GiftCard;
