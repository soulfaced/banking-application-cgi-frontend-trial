import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { nominees, accounts } from '@/lib/data';
import { MoreHorizontal, Pencil } from 'lucide-react';

export default function NomineesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Nominees</h1>
        <p className="text-muted-foreground">
          Manage nominee details for your accounts.
        </p>
      </div>

      <div className="space-y-4">
        {accounts.map((account) => {
          const accountNominees = nominees.filter(
            (n) => n.accountId === account.id
          );
          return (
            <Card key={account.id}>
              <CardHeader>
                <CardTitle>
                  {account.type} Account - {account.accountNumber}
                </CardTitle>
                <CardDescription>
                  Nominee(s) assigned to this account.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {accountNominees.length > 0 ? (
                  <ul className="divide-y">
                    {accountNominees.map((nominee) => (
                      <li
                        key={nominee.id}
                        className="flex items-center justify-between py-3"
                      >
                        <div>
                          <p className="font-medium">{nominee.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {nominee.relationship} - {nominee.share}% Share
                          </p>
                        </div>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Pencil className="mr-2 h-4 w-4" /> Edit
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                              <DialogTitle>Edit Nominee</DialogTitle>
                              <DialogDescription>
                                Update the details for your nominee.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="space-y-2">
                                <Label htmlFor="nom-name">Nominee Name</Label>
                                <Input
                                  id="nom-name"
                                  defaultValue={nominee.name}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="nom-rel">Relationship</Label>
                                <Input
                                  id="nom-rel"
                                  defaultValue={nominee.relationship}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="nom-share">Share (%)</Label>
                                <Input
                                  id="nom-share"
                                  type="number"
                                  defaultValue={nominee.share}
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button type="submit">Save Changes</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-center text-sm text-muted-foreground p-4 border-dashed border-2 rounded-lg">
                    <p>No nominee assigned to this account.</p>
                    <Button variant="link" className="mt-2">
                      Add Nominee
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
