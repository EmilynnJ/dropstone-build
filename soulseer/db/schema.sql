-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_id TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT CHECK (role IN ('client', 'reader', 'admin')) DEFAULT 'client',
  avatar_url TEXT,
  balance DECIMAL(10, 2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Readers Profile Table (Extends Users)
CREATE TABLE readers (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  bio TEXT,
  slug TEXT UNIQUE, -- for profile url
  status TEXT CHECK (status IN ('online', 'offline', 'busy')) DEFAULT 'offline',
  rating DECIMAL(3, 2) DEFAULT 0.00,
  review_count INTEGER DEFAULT 0,
  pricing_chat_per_minute DECIMAL(10, 2) DEFAULT 0.00,
  pricing_call_per_minute DECIMAL(10, 2) DEFAULT 0.00,
  pricing_video_per_minute DECIMAL(10, 2) DEFAULT 0.00,
  verified BOOLEAN DEFAULT FALSE,
  stripe_account_id TEXT -- for payouts
);

-- Services / Products Table (Marketplace)
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reader_id UUID REFERENCES readers(user_id),
  title TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  type TEXT CHECK (type IN ('service', 'digital', 'physical')),
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews Table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reader_id UUID REFERENCES readers(user_id),
  client_id UUID REFERENCES users(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Transactions Table
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  amount DECIMAL(10, 2) NOT NULL,
  type TEXT CHECK (type IN ('credit_purchase', 'reading_payment', 'gift', 'payout')),
  status TEXT CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  reference_id TEXT, -- Stripe charge ID or session ID
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Live Streams
CREATE TABLE streams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reader_id UUID REFERENCES readers(user_id),
  title TEXT NOT NULL,
  status TEXT CHECK (status IN ('scheduled', 'live', 'ended')),
  scheduled_start TIMESTAMP WITH TIME ZONE,
  started_at TIMESTAMP WITH TIME ZONE,
  ended_at TIMESTAMP WITH TIME ZONE,
  viewer_count INTEGER DEFAULT 0
);
