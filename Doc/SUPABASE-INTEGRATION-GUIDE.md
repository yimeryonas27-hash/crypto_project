# Supabase Integration Guide for Crypto Exchange

## Table of Contents
1. [Introduction](#introduction)
2. [Setup Supabase Project](#setup-supabase-project)
3. [Install Dependencies](#install-dependencies)
4. [Configure Supabase Client](#configure-supabase-client)
5. [Database Schema](#database-schema)
6. [Authentication Setup](#authentication-setup)
7. [Database Operations](#database-operations)
8. [Real-time Features](#real-time-features)
9. [Security & Row Level Security](#security--row-level-security)
10. [Best Practices](#best-practices)

---

## Introduction

Supabase is an open-source Firebase alternative that provides:
- PostgreSQL database
- Authentication
- Real-time subscriptions
- Storage
- Edge Functions

This guide will help you integrate Supabase into your crypto exchange frontend.

---

## Setup Supabase Project

### Step 1: Create a Supabase Account
1. Go to [https://supabase.com](https://supabase.com)
2. Sign up for a free account
3. Click "New Project"
4. Fill in project details:
   - **Name**: crypto-exchange
   - **Database Password**: (save this securely)
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Free tier is sufficient for development

### Step 2: Get API Keys
1. Go to Project Settings → API
2. Copy these values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbGc...` (safe to use in frontend)
   - **service_role key**: `eyJhbGc...` (keep secret, backend only)

---

## Install Dependencies

Navigate to your frontend directory and install Supabase client:

```bash
cd crypto-exchange-frontend
npm install @supabase/supabase-js
```

---

## Configure Supabase Client

### Step 1: Create Environment File

Create `.env` file in `crypto-exchange-frontend/` root:

```env
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key-here
```

**Important**: Add `.env` to your `.gitignore` to keep keys secure!

### Step 2: Create Supabase Client

Create `src/config/supabaseClient.js`:

```javascript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

---

## Database Schema

### Recommended Tables for Crypto Exchange

Go to Supabase Dashboard → SQL Editor and run these queries:

#### 1. Users Profile Table
```sql
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own profile
CREATE POLICY "Users can view own profile" 
  ON profiles FOR SELECT 
  USING (auth.uid() = id);

-- Policy: Users can update their own profile
CREATE POLICY "Users can update own profile" 
  ON profiles FOR UPDATE 
  USING (auth.uid() = id);
```

#### 2. User Wallets Table
```sql
CREATE TABLE wallets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  currency TEXT NOT NULL,
  balance DECIMAL(20, 8) DEFAULT 0,
  locked_balance DECIMAL(20, 8) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, currency)
);

ALTER TABLE wallets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own wallets" 
  ON wallets FOR SELECT 
  USING (auth.uid() = user_id);
```

#### 3. Transactions Table
```sql
CREATE TABLE transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('deposit', 'withdrawal', 'trade', 'transfer')),
  currency TEXT NOT NULL,
  amount DECIMAL(20, 8) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'cancelled')),
  transaction_hash TEXT,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own transactions" 
  ON transactions FOR SELECT 
  USING (auth.uid() = user_id);
```

#### 4. Orders Table
```sql
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  pair TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('market', 'limit', 'stop-loss', 'stop-limit')),
  side TEXT NOT NULL CHECK (side IN ('buy', 'sell')),
  price DECIMAL(20, 8),
  amount DECIMAL(20, 8) NOT NULL,
  filled DECIMAL(20, 8) DEFAULT 0,
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'filled', 'partially_filled', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders" 
  ON orders FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own orders" 
  ON orders FOR INSERT 
  WITH CHECK (auth.uid() = user_id);
```

#### 5. Watchlist Table
```sql
CREATE TABLE watchlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  symbol TEXT NOT NULL,
  added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, symbol)
);

ALTER TABLE watchlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own watchlist" 
  ON watchlist FOR ALL 
  USING (auth.uid() = user_id);
```

---

## Authentication Setup

### Create Auth Context

Create `src/context/AuthContext.js`:

```javascript
import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../config/supabaseClient';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email, password, metadata = {}) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata
      }
    });
    return { data, error };
  };

  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    return { data, error };
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  const resetPassword = async (email) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email);
    return { data, error };
  };

  const value = {
    user,
    signUp,
    signIn,
    signOut,
    resetPassword,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
```

### Wrap App with Auth Provider

Update `src/index.js`:

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { AuthProvider } from './context/AuthContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
```

---

## Database Operations

### Create Database Service

Create `src/services/database.js`:

```javascript
import { supabase } from '../config/supabaseClient';

// Wallet Operations
export const walletService = {
  // Get user wallets
  async getUserWallets(userId) {
    const { data, error } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', userId);
    
    if (error) throw error;
    return data;
  },

  // Get specific wallet
  async getWallet(userId, currency) {
    const { data, error } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', userId)
      .eq('currency', currency)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Create wallet
  async createWallet(userId, currency) {
    const { data, error } = await supabase
      .from('wallets')
      .insert([{ user_id: userId, currency, balance: 0 }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

// Transaction Operations
export const transactionService = {
  // Get user transactions
  async getUserTransactions(userId, limit = 50) {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data;
  },

  // Create transaction
  async createTransaction(transaction) {
    const { data, error } = await supabase
      .from('transactions')
      .insert([transaction])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

// Order Operations
export const orderService = {
  // Get user orders
  async getUserOrders(userId, status = null) {
    let query = supabase
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (status) {
      query = query.eq('status', status);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  // Create order
  async createOrder(order) {
    const { data, error } = await supabase
      .from('orders')
      .insert([order])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Cancel order
  async cancelOrder(orderId, userId) {
    const { data, error } = await supabase
      .from('orders')
      .update({ status: 'cancelled' })
      .eq('id', orderId)
      .eq('user_id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

// Watchlist Operations
export const watchlistService = {
  // Get user watchlist
  async getUserWatchlist(userId) {
    const { data, error } = await supabase
      .from('watchlist')
      .select('*')
      .eq('user_id', userId)
      .order('added_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Add to watchlist
  async addToWatchlist(userId, symbol) {
    const { data, error } = await supabase
      .from('watchlist')
      .insert([{ user_id: userId, symbol }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Remove from watchlist
  async removeFromWatchlist(userId, symbol) {
    const { error } = await supabase
      .from('watchlist')
      .delete()
      .eq('user_id', userId)
      .eq('symbol', symbol);
    
    if (error) throw error;
  }
};

// Profile Operations
export const profileService = {
  // Get user profile
  async getProfile(userId) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update profile
  async updateProfile(userId, updates) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};
```

---

## Real-time Features

### Subscribe to Real-time Updates

Create `src/hooks/useRealtimeOrders.js`:

```javascript
import { useEffect, useState } from 'react';
import { supabase } from '../config/supabaseClient';
import { useAuth } from '../context/AuthContext';

export const useRealtimeOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;

    // Fetch initial orders
    const fetchOrders = async () => {
      const { data } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      
      if (data) setOrders(data);
    };

    fetchOrders();

    // Subscribe to changes
    const subscription = supabase
      .channel('orders')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'orders',
          filter: `user_id=eq.${user.id}`
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setOrders(prev => [payload.new, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setOrders(prev => prev.map(order => 
              order.id === payload.new.id ? payload.new : order
            ));
          } else if (payload.eventType === 'DELETE') {
            setOrders(prev => prev.filter(order => order.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [user]);

  return orders;
};
```

---

## Security & Row Level Security

### Enable RLS on All Tables

Always enable Row Level Security (RLS) to protect user data:

```sql
-- Enable RLS
ALTER TABLE table_name ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "policy_name" 
  ON table_name 
  FOR SELECT 
  USING (auth.uid() = user_id);
```

### Best Security Practices

1. **Never expose service_role key** in frontend
2. **Always use RLS** for data protection
3. **Validate data** on both client and server
4. **Use prepared statements** (Supabase does this automatically)
5. **Implement rate limiting** for sensitive operations

---

## Best Practices

### 1. Error Handling

```javascript
const handleDatabaseOperation = async () => {
  try {
    const { data, error } = await supabase
      .from('table')
      .select('*');
    
    if (error) throw error;
    
    return data;
  } catch (error) {
    console.error('Database error:', error.message);
    // Show user-friendly error message
    return null;
  }
};
```

### 2. Loading States

```javascript
const [loading, setLoading] = useState(false);

const fetchData = async () => {
  setLoading(true);
  try {
    const data = await walletService.getUserWallets(user.id);
    setWallets(data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};
```

### 3. Optimistic Updates

```javascript
const addToWatchlist = async (symbol) => {
  // Optimistically update UI
  setWatchlist(prev => [...prev, { symbol, added_at: new Date() }]);
  
  try {
    await watchlistService.addToWatchlist(user.id, symbol);
  } catch (error) {
    // Revert on error
    setWatchlist(prev => prev.filter(item => item.symbol !== symbol));
    console.error(error);
  }
};
```

### 4. Pagination

```javascript
const fetchOrdersWithPagination = async (page = 0, pageSize = 20) => {
  const from = page * pageSize;
  const to = from + pageSize - 1;
  
  const { data, error, count } = await supabase
    .from('orders')
    .select('*', { count: 'exact' })
    .eq('user_id', user.id)
    .range(from, to)
    .order('created_at', { ascending: false });
  
  return { data, count };
};
```

### 5. Environment Variables

Always use environment variables for sensitive data:

```javascript
// ✅ Good
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;

// ❌ Bad
const supabaseUrl = 'https://xxxxx.supabase.co';
```

---

## Quick Start Checklist

- [ ] Create Supabase project
- [ ] Copy API keys to `.env` file
- [ ] Install `@supabase/supabase-js`
- [ ] Create `supabaseClient.js`
- [ ] Set up database schema (run SQL queries)
- [ ] Create `AuthContext.js`
- [ ] Create `database.js` service
- [ ] Implement authentication in your app
- [ ] Test database operations
- [ ] Enable Row Level Security
- [ ] Set up real-time subscriptions (optional)

---

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Real-time Subscriptions](https://supabase.com/docs/guides/realtime)

---

## Support

If you encounter issues:
1. Check Supabase Dashboard → Logs
2. Verify RLS policies are correct
3. Check browser console for errors
4. Review Supabase documentation
5. Check environment variables are loaded

---

**Last Updated**: March 2026
**Version**: 1.0.0
