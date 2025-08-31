import type { User, Account, Transaction, Beneficiary, Nominee } from './types';

export const users: User[] = [
  {
    id: '1',
    userId: 'user123',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
  },
];

export const accounts: Account[] = [
  {
    id: 'acc1',
    userId: '1',
    type: 'Savings',
    accountNumber: '**** **** **** 1234',
    balance: 15340.75,
  },
  {
    id: 'acc2',
    userId: '1',
    type: 'Term',
    accountNumber: '**** **** **** 5678',
    balance: 50000.0,
  },
];

export const transactions: Transaction[] = [
  {
    id: 'txn1',
    accountId: 'acc1',
    type: 'Deposit',
    amount: 2500,
    date: '2024-07-20',
    description: 'Monthly Salary',
  },
  {
    id: 'txn2',
    accountId: 'acc1',
    type: 'Withdrawal',
    amount: 150.0,
    date: '2024-07-18',
    description: 'Grocery Shopping',
  },
  {
    id: 'txn3',
    accountId: 'acc1',
    type: 'Transfer',
    amount: 500.0,
    date: '2024-07-15',
    description: 'Rent Payment',
    to: 'Landlord',
  },
  {
    id: 'txn4',
    accountId: 'acc1',
    type: 'Deposit',
    amount: 75.0,
    date: '2024-07-12',
    description: 'Refund from Amazon',
  },
  {
    id: 'txn5',
    accountId: 'acc1',
    type: 'Withdrawal',
    amount: 45.5,
    date: '2024-07-10',
    description: 'Starbucks Coffee',
  },
  {
    id: 'txn6',
    accountId: 'acc2',
    type: 'Deposit',
    amount: 50000,
    date: '2024-01-01',
    description: 'Initial Deposit',
  },
];

export const beneficiaries: Beneficiary[] = [
  {
    id: 'ben1',
    userId: '1',
    name: 'John Smith',
    accountNumber: '**** **** **** 1122',
    bankName: 'City Bank',
  },
  {
    id: 'ben2',
    userId: '1',
    name: 'Maria Garcia',
    accountNumber: '**** **** **** 3344',
    bankName: 'National Bank',
  },
];

export const nominees: Nominee[] = [
  {
    id: 'nom1',
    accountId: 'acc1',
    name: 'John Doe',
    relationship: 'Spouse',
    share: 100,
  },
   {
    id: 'nom2',
    accountId: 'acc2',
    name: 'John Doe',
    relationship: 'Spouse',
    share: 100,
  },
];
