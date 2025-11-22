export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export interface User {
  id: string;
  username: string;
  password?: string; // In a real app, this would be hashed
  role: UserRole;
  balance: number;
  isBlocked?: boolean;
}

export interface Match {
  id: string;
  teamA: string;
  teamB: string;
  matchTime: string; // ISO string
  photoUrl?: string;
}

export enum BetStatus {
  PENDING = 'PENDING',
  WON = 'WON',
  LOST = 'LOST',
}

export interface Bet {
  id: string;
  userId: string;
  matchId: string;
  teamName: string; // The team selected for the toss
  matchTeamA: string;
  matchTeamB: string;
  amount: number;
  potentialWin: number; // amount + (amount * 0.95)
  status: BetStatus;
  timestamp: number;
}

export enum TransactionType {
  DEPOSIT = 'DEPOSIT',
  WITHDRAWAL = 'WITHDRAWAL',
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export interface Transaction {
  id: string;
  userId: string;
  username: string; // Denormalized for easier display
  type: TransactionType;
  amount: number;
  status: TransactionStatus;
  timestamp: number;
  // Withdrawal specific
  accountName?: string;
  upiId?: string;
  // Deposit specific
  screenshotUrl?: string;
}

export interface Prediction {
  id: string;
  channelName: string;
  telegramLink: string;
  matchId: string;
  teamName: string;
  description?: string;
}

export interface AdminSettings {
  depositUpiId: string;
  depositQrUrl: string; // URL to QR image
  depositInstructions: string;
}