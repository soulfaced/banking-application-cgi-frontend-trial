import { AccountCard } from '@/components/dashboard/account-card';
import { AiSummaryCard } from '@/components/dashboard/ai-summary-card';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { accounts, users } from '@/lib/data';

export default function DashboardPage() {
  const user = users[0];
  const userAccounts = accounts.filter((acc) => acc.userId === user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {user.name}!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s a summary of your financial activity.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {userAccounts.map((account) => (
          <AccountCard key={account.id} account={account} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <RecentTransactions />
        <AiSummaryCard />
      </div>
    </div>
  );
}
