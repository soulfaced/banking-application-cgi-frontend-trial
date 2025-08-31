import Link from 'next/link';
import { Landmark } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
}

const Logo = ({ className }: LogoProps) => {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 text-xl font-bold text-foreground',
        className
      )}
    >
      <Landmark className="h-6 w-6 text-primary" />
      <span>Web Bank</span>
    </Link>
  );
};

export default Logo;
