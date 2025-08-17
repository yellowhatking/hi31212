import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from './ui/button';
import { useState, useEffect } from 'react';

interface GiftCardProps {
  name: string;
  value: string;
  image: string;
  hint: string;
  isUpcoming?: boolean;
}

const GiftCard = ({ name, value, image, hint, isUpcoming = false }: GiftCardProps) => {
  const [isCodeGenerated, setIsCodeGenerated] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [revealedCode, setRevealedCode] = useState('');

  const handleGenerateCode = () => {
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    const code = `RZEW-NSNT-NZIJ-${randomPart}`;
    setGeneratedCode(code);
    setIsCodeGenerated(true);
    setRevealedCode(`RZEW-NSNT-NZIJ-****`);
  };
  
  useEffect(() => {
    if (isCodeGenerated) {
      const timer = setTimeout(() => {
        setRevealedCode(generatedCode);
      }, 500); // Delay before revealing the full code
      return () => clearTimeout(timer);
    }
  }, [isCodeGenerated, generatedCode]);

  const handleModalOpenChange = (open: boolean) => {
    if (!open) {
      // Reset state when modal is closed
      setIsCodeGenerated(false);
      setGeneratedCode('');
      setRevealedCode('');
    }
  };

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
        {isUpcoming && 
          <CardFooter className="relative z-10 p-4 pt-0">
            <Badge variant="secondary" className="bg-accent/20 text-accent-foreground border-accent/30 font-bold uppercase">Coming Soon</Badge>
          </CardFooter>
        }
      </Card>
  );

  if (isUpcoming) {
    return cardContent;
  }
  
  return (
    <Dialog onOpenChange={handleModalOpenChange}>
      <DialogTrigger asChild>
        <div className="cursor-pointer h-full">
          {cardContent}
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-card/70 border-accent/20">
        <DialogHeader>
            <div className="w-full aspect-[16/9] rounded-md overflow-hidden mb-4 border border-white/10">
                <Image
                src={image}
                alt={`${name} Gift Card`}
                width={600}
                height={400}
                className="w-full h-full object-cover"
                data-ai-hint={hint}
                />
            </div>
          <DialogTitle className="font-headline text-3xl uppercase text-accent">{name} Giveaway</DialogTitle>
          <DialogDescription>
            You're one step away from claiming your {value} {name} gift card.
          </DialogDescription>
        </DialogHeader>
        <div className="py-8 flex items-center justify-center min-h-[120px]">
          {!isCodeGenerated ? (
            <Button size="lg" onClick={handleGenerateCode} className="font-bold uppercase bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_theme(colors.primary)] transition-all hover:shadow-[0_0_30px_theme(colors.primary)] hover:scale-105 px-12 py-8 text-xl">
              Generate Code
            </Button>
          ) : (
            <div className="text-center">
              <p className="text-muted-foreground mb-2">Your unique code:</p>
              <p className="text-3xl font-bold text-accent tracking-widest transition-all duration-500" style={{ textShadow: '0 0 15px hsl(var(--accent))' }}>
                {revealedCode.split('').map((char, index) => (
                    <span key={index} className="inline-block transition-opacity duration-300" style={{ transitionDelay: `${index * 50}ms`, opacity: revealedCode === generatedCode ? 1 : (index < 15 ? 1 : 0)}}>{char}</span>
                ))}
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GiftCard;
