import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Landmark, Wallet } from 'lucide-react';
import type { Account } from '@/lib/types';
import { cn } from '@/lib/utils';

interface AccountCardProps {
  account: Account;
  className?: string;
}

export function AccountCard({ account, className }: AccountCardProps) {
  const isSavings = account.type === 'Savings';

  return (
    <Card className={cn('flex flex-col', className)}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{account.type} Account</CardTitle>
          {isSavings ? (
            <Wallet className="h-6 w-6 text-muted-foreground" />
          ) : (
            <Landmark className="h-6 w-6 text-muted-foreground" />
          )}
        </div>
        <CardDescription>{account.accountNumber}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <div className="text-3xl font-bold text-foreground">
          ${account.balance.toLocaleString('en-US')}
        </div>
        <p className="text-xs text-muted-foreground">Available Balance</p>
      </CardContent>
    </Card>
  );
}
