import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { accounts, beneficiaries } from '@/lib/data';

export default function TransferPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Fund Transfer</h1>
        <p className="text-muted-foreground">
          Move money between your accounts or send to others.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New Transfer</CardTitle>
          <CardDescription>
            Please fill out the form to initiate a transfer.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="from-account">From Account</Label>
                <Select>
                  <SelectTrigger id="from-account">
                    <SelectValue placeholder="Select an account" />
                  </SelectTrigger>
                  <SelectContent>
                    {accounts.map((acc) => (
                      <SelectItem key={acc.id} value={acc.id}>
                        {acc.type} ({acc.accountNumber}) - $
                        {acc.balance.toLocaleString()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="to-account">To Account</Label>
                <Select>
                  <SelectTrigger id="to-account">
                    <SelectValue placeholder="Select a destination" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>My Accounts</SelectLabel>
                      {accounts.map((acc) => (
                        <SelectItem key={acc.id} value={`self-${acc.id}`}>
                          {acc.type} ({acc.accountNumber})
                        </SelectItem>
                      ))}
                    </SelectGroup>
                    <SelectGroup>
                      <SelectLabel>Beneficiaries</SelectLabel>
                      {beneficiaries.map((ben) => (
                        <SelectItem key={ben.id} value={ben.id}>
                          {ben.name} ({ben.accountNumber})
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" type="number" placeholder="0.00" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="remarks">Remarks</Label>
              <Textarea id="remarks" placeholder="Optional notes for the transfer" />
            </div>
          </form>
        </CardContent>
        <CardFooter>
          <Button>Proceed to Confirmation</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
