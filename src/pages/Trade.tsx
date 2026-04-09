import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ArrowUp, ArrowDown, History } from 'lucide-react';

const Trade = () => {
  const { user, currentPrice, tradeState, setTradeState, updateBalance } = useAuth();
  
  const [localTradeAmount, setLocalTradeAmount] = useState<string>('50000');
  const [pnl, setPnl] = useState<number>(0);

  // Calculate dynamic PNL perfectly in sync with the global price
  useEffect(() => {
    if (tradeState.position) {
      const diff = currentPrice - tradeState.entryPrice;
      const amountInvested = tradeState.tradeAmount;
      const points = diff / tradeState.entryPrice; 
      const profitLoss = tradeState.position === 'BUY' ? amountInvested * points * 10 : -(amountInvested * points * 10);
      setPnl(profitLoss);
    } else {
      setPnl(0);
    }
  }, [currentPrice, tradeState]);

  const handleTrade = (type: 'BUY' | 'SELL') => {
    const amount = parseInt(localTradeAmount);
    if (!amount || amount <= 0 || amount > (user?.balance || 0)) return;

    if (tradeState.position) {
      // shouldn't happen via UI normally if buttons are hidden
      closePosition();
    } else {
      // Deduct from balance directly when placing trade (or just simulate margin? let's simulate margin by freezing it if you want. 
      // For simplicity, we just use it as position sizing and resolve on close.)
      setTradeState(prev => ({
        ...prev,
        position: type,
        entryPrice: currentPrice,
        tradeAmount: amount
      }));
    }
  };

  const closePosition = () => {
    if (!tradeState.position || !user) return;
    
    // Add PNL to user balance
    const finalPnl = pnl;
    const newBalance = user.balance + finalPnl;
    updateBalance(newBalance);
    
    setTradeState(prev => ({
      ...prev,
      position: null,
      entryPrice: 0,
      tradeAmount: 0,
      history: [{
        type: prev.position,
        amount: prev.tradeAmount,
        pnl: finalPnl,
        time: new Date().toLocaleTimeString()
      }, ...prev.history]
    }));
  };

  return (
    <div className="animate-fade-in h-[calc(100vh-100px)] flex flex-col">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl mb-1">Trading Terminal</h1>
          <p className="text-muted">Execute your strategy</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted">Available Balance</p>
          <p className="text-2xl text-gold font-bold">Rp {user?.balance.toLocaleString('id-ID')}</p>
        </div>
      </div>

      <div className="flex gap-6 flex-1 responsive-grid">
        {/* Trading Controls area */}
        <div className="w-80 flex flex-col gap-6 w-full-mobile">
          <div className="card text-center relative overflow-hidden">
            {tradeState.position && <div className="absolute inset-0 z-0 bg-opacity-10 pointer-events-none" style={{ backgroundColor: tradeState.position === 'BUY' ? 'var(--accent-green)' : 'var(--accent-red)' }}></div>}
            
            <p className="text-muted mb-2 relative z-10">Current Gold Price</p>
            <h2 className="text-3xl font-bold mb-4 relative z-10">
              Rp {currentPrice.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
            </h2>
            
            <div className="input-group text-left mb-6 relative z-10">
              <label className="input-label">Investment Amount</label>
              <input 
                type="number" 
                className="input-field text-xl font-bold" 
                value={localTradeAmount}
                onChange={(e) => setLocalTradeAmount(e.target.value)}
                disabled={tradeState.position !== null}
              />
            </div>

            {tradeState.position ? (
               <div className="mb-6 border border-[var(--border-light)] p-4 rounded-lg relative z-10 bg-[var(--bg-card)]">
                 <p className="text-sm text-muted mb-2 animate-pulse">Active {tradeState.position} Position Running</p>
                 <p className={`text-3xl font-bold ${pnl >= 0 ? 'text-green' : 'text-red'}`}>
                   {pnl >= 0 ? '+' : ''}Rp {pnl.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
                 </p>
                 <p className="text-xs text-muted mt-2">Entry: Rp {tradeState.entryPrice.toLocaleString('id-ID', { maximumFractionDigits: 0 })}</p>
                 <button 
                  onClick={closePosition}
                  className="btn mt-4 w-full justify-center"
                  style={{ background: 'var(--accent-blue)', color: '#fff' }}
                 >
                   Close Position Now
                 </button>
               </div>
            ) : (
              <div className="flex gap-4 mb-2 relative z-10">
                <button 
                  onClick={() => handleTrade('BUY')}
                  className="btn w-full justify-center"
                  style={{ background: 'var(--accent-green)', color: '#fff' }}
                >
                  <ArrowUp size={18} /> BUY
                </button>
                <button 
                  onClick={() => handleTrade('SELL')}
                  className="btn w-full justify-center"
                  style={{ background: 'var(--accent-red)', color: '#fff' }}
                >
                  <ArrowDown size={18} /> SELL
                </button>
              </div>
            )}
          </div>

          <div className="card flex-1 overflow-hidden flex flex-col">
            <div className="flex items-center gap-2 mb-4 text-muted">
              <History size={18} />
              <h3 className="font-bold">Trade History</h3>
            </div>
            <div className="overflow-y-auto flex-1 text-sm">
              {tradeState.history.length === 0 ? (
                <p className="text-center text-muted mt-8">No trades yet</p>
              ) : (
                tradeState.history.map((trade, i) => (
                  <div key={i} className="flex justify-between p-3 border-b border-[var(--border-light)]">
                    <div>
                      <span className={trade.type === 'BUY' ? 'text-green font-bold' : 'text-red font-bold'}>{trade.type}</span>
                      <span className="text-muted ml-2">{trade.time}</span>
                    </div>
                    <span className={trade.pnl >= 0 ? 'text-green font-bold' : 'text-red font-bold'}>
                      {trade.pnl >= 0 ? '+' : ''}{trade.pnl.toLocaleString('id-ID', {maximumFractionDigits:0})}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Chart area */}
        <div className="flex-1 card flex items-center justify-center relative overflow-hidden" style={{ minHeight: '500px' }}>
             <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{
                backgroundImage: 'url(\'https://www.tradingview.com/images/widget-dark.png\')',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
             }} />
             
             {tradeState.position && (
                <div className="absolute top-0 left-0 right-0 h-1 z-20 overflow-hidden">
                  <div className={`h-full w-full ${tradeState.position === 'BUY' ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} style={{opacity: 0.5}} />
                </div>
             )}
             
             <div className="z-10 text-center glass-panel p-8">
                <h3 className="text-2xl text-gold mb-4">Live Trading Active</h3>
                <p className="text-muted max-w-md mx-auto">
                   Watch the price line on your Dashboard!
                   <br /><br />
                   Your trade uses global real-time market data across the platform. You can safely change pages; your {tradeState.position ? `active ${tradeState.position} ` : ''} position will keep running in the background.
                </p>
             </div>
        </div>
      </div>
    </div>
  );
};

export default Trade;
