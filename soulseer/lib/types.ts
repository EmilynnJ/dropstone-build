export type UserRole = 'client' | 'reader' | 'admin';
export type ReaderStatus = 'online' | 'offline' | 'busy';

export interface User {
  id: string;
  clerk_id: string;
  email: string;
  full_name?: string;
  role: UserRole;
  avatar_url?: string;
  balance: number;
  created_at: Date;
}

export interface Reader extends User {
  user_id: string;
  bio?: string;
  slug?: string;
  status: ReaderStatus;
  rating: number;
  review_count: number;
  pricing_chat_per_minute: number;
  pricing_call_per_minute: number;
  pricing_video_per_minute: number;
  verified: boolean;
  stripe_account_id?: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  amount: number;
  type: 'credit_purchase' | 'reading_payment' | 'gift' | 'payout';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  reference_id?: string;
  created_at: Date;
}
