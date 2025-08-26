// src/components/code-display.tsx
'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface CodeDisplayProps {
  finalCode: string;
  isAnimating: boolean;
}

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

const CodeCharacter = ({ finalChar, startDelay }: { finalChar: string; startDelay: number }) => {
  const [currentChar, setCurrentChar] = useState('');
  const [isSettled, setIsSettled] = useState(false);

  useEffect(() => {
    if (finalChar === '-') {
      setIsSettled(true);
      setCurrentChar('-');
      return;
    }

    if (finalChar === '*') {
        setIsSettled(true);
        setCurrentChar('*');
        return;
    }


    const flipInterval = 80; // ms per flip
    const settleTime = startDelay + Math.random() * 400 + 400; // Randomize settle time slightly
    
    let intervalId: NodeJS.Timeout;
    const startTime = Date.now();

    const updateChar = () => {
      const elapsedTime = Date.now() - startTime;
      if (elapsedTime >= settleTime) {
        setIsSettled(true);
        setCurrentChar(finalChar);
        clearInterval(intervalId);
      } else {
        const randomIndex = Math.floor(Math.random() * characters.length);
        setCurrentChar(characters[randomIndex]);
      }
    };
    
    intervalId = setInterval(updateChar, flipInterval);

    return () => clearInterval(intervalId);
  }, [finalChar, startDelay]);


  if (finalChar === '-') {
    return <span className="text-3xl font-bold text-accent tracking-widest">{finalChar}</span>;
  }
  
  if (finalChar === '*') {
    return (
        <span className={cn(
            "text-3xl font-bold text-accent tracking-widest",
            "relative inline-block animate-pulse",
            "before:content-['*'] before:absolute before:inset-0 before:opacity-50 before:animate-ping"
        )}>
            {finalChar}
        </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-block transition-all duration-300 ease-out',
        isSettled ? 'text-accent' : 'text-muted-foreground/50',
        'transform', isSettled ? 'scale(1)' : 'scale(0.95)'
      )}
      style={{ textShadow: isSettled ? '0 0 15px hsl(var(--accent))' : 'none' }}
    >
      {currentChar}
    </span>
  );
};


const CodeDisplay: React.FC<CodeDisplayProps> = ({ finalCode, isAnimating }) => {
  if (!isAnimating) {
    return null;
  }

  const codeChars = finalCode.split('');

  return (
    <div className="text-center font-mono">
       <p className="text-muted-foreground mb-2">Your unique entry code:</p>
       <div className="flex items-center justify-center gap-1">
        {codeChars.map((char, index) => (
          <CodeCharacter
            key={index}
            finalChar={char}
            startDelay={index * 80} // Stagger the animation start
          />
        ))}
      </div>
    </div>
  );
};

export default CodeDisplay;
