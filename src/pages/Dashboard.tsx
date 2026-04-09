import { useAuth } from '../context/AuthContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const { user, marketData } = useAuth();

  const currentPrice = marketData.length > 0 ? marketData[marketData.length - 1].price : 0;
  const prevPrice = marketData.length > 1 ? marketData[marketData.length - 2].price : 0;
  const isUp = currentPrice >= prevPrice;

  return (
    <div className="animate-fade-in pb-10">
      <div className="flex justify-between items-center mb-8 dashboard-header-mobile">
        <div>
          <h1 className="text-3xl mb-1">Dashboard</h1>
          <p className="text-muted">Real-time market overview</p>
        </div>
        <div className="glass-panel px-6 py-3 flex items-center gap-4">
          <div>
            <p className="text-sm text-muted">Gold Price (1g)</p>
            <p className={`text-xl font-bold ${isUp ? 'text-green' : 'text-red'}`}>
              Rp {currentPrice.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
            </p>
          </div>
          {isUp ? <TrendingUp className="text-green" /> : <ArrowUpRight className="text-red" style={{ transform: 'rotate(90deg)' }} />}
        </div>
      </div>

      <div className="flex gap-6 mb-8 responsive-grid">
        <div className="card flex-1">
          <p className="text-muted mb-2">Total Balance</p>
          <h2 className="text-4xl title-gold">Rp {user?.balance.toLocaleString('id-ID')}</h2>
          <div className="mt-4 flex gap-2">
            <span className="status-badge decoration-none">Active</span>
            <span className="text-sm text-muted ml-2 pt-1 font-medium text-green">+ Free Bonus Included</span>
          </div>
        </div>
        
        <div className="card flex-1">
          <p className="text-muted mb-2">Total Deposited</p>
          <h2 className="text-4xl">Rp {user?.totalDeposited.toLocaleString('id-ID')}</h2>
          <p className="mt-4 text-sm text-muted">Minimum withdrawal requires 30,000 IDR deposit</p>
        </div>
      </div>

      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl">Gold Market (Per Gram)</h3>
          <span className="status-badge" style={{ background: 'rgba(212, 175, 55, 0.2)', color: 'var(--gold-primary)' }}>
            Live Updates
          </span>
        </div>
        
        <div style={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <AreaChart data={marketData}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={isUp ? 'var(--accent-green)' : 'var(--accent-red)'} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={isUp ? 'var(--accent-green)' : 'var(--accent-red)'} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
              <XAxis 
                dataKey="time" 
                stroke="var(--text-muted)" 
                tick={{fill: 'var(--text-muted)'}}
                tickMargin={10}
              />
              <YAxis 
                domain={['auto', 'auto']} 
                stroke="var(--text-muted)" 
                tick={{fill: 'var(--text-muted)'}} 
                tickFormatter={(val) => `Rp ${(val/1000).toFixed(0)}k`}
                width={80}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-light)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--gold-primary)' }}
                formatter={(value: any) => [`Rp ${value.toLocaleString('id-ID', { maximumFractionDigits: 0 })}`, 'Price']}
              />
              <Area 
                type="monotone" 
                dataKey="price" 
                stroke={isUp ? 'var(--accent-green)' : 'var(--accent-red)'} 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorPrice)" 
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
