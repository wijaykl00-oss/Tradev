import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  balance: number;
  totalDeposited: number;
}

interface TradeState {
  position: 'BUY' | 'SELL' | null;
  entryPrice: number;
  tradeAmount: number;
  history: any[];
}

interface AuthContextType {
  user: User | null;
  login: (name: string, email: string) => void;
  logout: () => void;
  deposit: (amount: number) => void;
  withdraw: (amount: number) => boolean;
  updateBalance: (newBalance: number) => void;
  
  // Market & Trade state
  currentPrice: number;
  marketData: any[]; // For chart
  tradeState: TradeState;
  setTradeState: React.Dispatch<React.SetStateAction<TradeState>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('tradev_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Global Market State
  const [marketData, setMarketData] = useState<any[]>(() => {
    const now = new Date();
    return Array.from({ length: 20 }).map((_, i) => ({
      time: new Date(now.getTime() - (20 - i) * 2000).toLocaleTimeString(),
      price: 1250000 + (Math.random() - 0.5) * 5000,
    }));
  });
  
  // Global Trade State
  const [tradeState, setTradeState] = useState<TradeState>({
    position: null,
    entryPrice: 0,
    tradeAmount: 0,
    history: []
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('tradev_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('tradev_user');
    }
  }, [user]);

  // Global Price Simulation Engine
  useEffect(() => {
    if (!user) return; // Only simulate if logged in

    const interval = setInterval(() => {
      setMarketData((prev) => {
        const lastPrice = prev[prev.length - 1].price;
        const maxChange = 2500;
        const change = (Math.random() - 0.5) * maxChange;
        let newPrice = lastPrice + change;
        
        const newPoint = {
          time: new Date().toLocaleTimeString(),
          price: newPrice
        };
        return [...prev.slice(1), newPoint];
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [user]);

  const login = (name: string, email: string) => {
    setUser({
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      balance: 100000, 
      totalDeposited: 0,
    });
  };

  const logout = () => {
    setUser(null);
    setTradeState({ position: null, entryPrice: 0, tradeAmount: 0, history: [] }); // reset trade
  };

  const deposit = (amount: number) => {
    if (user) {
      setUser({
        ...user,
        balance: user.balance + amount,
        totalDeposited: user.totalDeposited + amount,
      });
    }
  };

  const withdraw = (amount: number) => {
    if (user && user.balance >= amount) {
      setUser({
        ...user,
        balance: user.balance - amount,
      });
      return true;
    }
    return false;
  };

  const updateBalance = (newBalance: number) => {
    if(user) {
      setUser({
         ...user,
         balance: newBalance
      });
    }
  };

  const currentPrice = marketData.length > 0 ? marketData[marketData.length - 1].price : 1250000;

  return (
    <AuthContext.Provider value={{ 
      user, login, logout, deposit, withdraw, updateBalance,
      currentPrice, marketData, tradeState, setTradeState
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
