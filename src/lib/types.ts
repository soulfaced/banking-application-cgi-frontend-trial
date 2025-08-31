export interface User {
  id: string;
  userId: string;
  name: string;
  email: string;
}

export interface Account {
  id: string;
  userId: string;
  type: 'Savings' | 'Term';
  accountNumber: string;
  balance: number;
}

export type TransactionType = 'Deposit' | 'Withdrawal' | 'Transfer';

export interface Transaction {
  id: string;
  accountId: string;
  type: TransactionType;
  amount: number;
  date: string;
  description: string;
  from?: string;
  to?: string;
}

export interface Beneficiary {
  id: string;
  userId: string;
  name: string;
  accountNumber: string;
  bankName: string;
}

export interface Nominee {
  id: string;
  accountId: string;
  name: string;
  relationship: string;
  share: number; // Percentage
}
