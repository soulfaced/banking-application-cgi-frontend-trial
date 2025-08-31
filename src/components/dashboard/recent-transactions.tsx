import {
  ArrowDownCircle,
  ArrowUpCircle,
  ArrowRightCircle,
} from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { transactions } from '@/lib/data';
import type { Transaction, TransactionType } from '@/lib/types';
import { ScrollArea } from '../ui/scroll-area';

const transactionIcons: Record<TransactionType, React.ReactNode> = {
  Deposit: <ArrowDownCircle className="h-5 w-5 text-green-500" />,
  Withdrawal: <ArrowUpCircle className="h-5 w-5 text-red-500" />,
  Transfer: <ArrowRightCircle className="h-5 w-5 text-blue-500" />,
};

const transactionBadges: Record<TransactionType, React.ReactNode> = {
  Deposit: <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">Deposit</Badge>,
  Withdrawal: <Badge variant="outline" className="bg-red-100 text-red-800 border-red-200">Withdrawal</Badge>,
  Transfer: <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-200">Transfer</Badge>,
};

export function RecentTransactions() {
  const recentTransactions = transactions
    .filter((t) => t.accountId === 'acc1')
    .slice(0, 5);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>
          A log of recent activity on your primary savings account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentTransactions.map((transaction: Transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="hidden sm:block">
                        {transactionIcons[transaction.type]}
                      </div>
                      <div>
                        <div className="font-medium">{transaction.description}</div>
                        {transaction.to && <div className="text-xs text-muted-foreground">To: {transaction.to}</div>}
                      </div>
                    </div>
                  </TableCell>
                   <TableCell>
                    {transactionBadges[transaction.type]}
                  </TableCell>
                  <TableCell>
                    {new Date(transaction.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {transaction.type === 'Deposit' ? '+' : '-'}$
                    {transaction.amount.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
