import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { AlertCircle, ArrowUpFromLine, CheckCircle2 } from 'lucide-react';

const Withdraw = () => {
  const { user, withdraw } = useAuth();
  const [amount, setAmount] = useState<string>('');
  const [method, setMethod] = useState<string>('bank');
  const [accountNumber, setAccountNumber] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const MINIMUM_DEPOSIT_REQUIRED = 30000;
  const isEligible = (user?.totalDeposited || 0) >= MINIMUM_DEPOSIT_REQUIRED;

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isEligible) {
      setError(`You must deposit at least Rp ${MINIMUM_DEPOSIT_REQUIRED.toLocaleString('id-ID')} to unlock withdrawals.`);
      return;
    }

    const numAmount = parseInt(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    if (numAmount > (user?.balance || 0)) {
      setError("Insufficient balance");
      return;
    }

    const success = withdraw(numAmount);
    if (success) {
      setIsSuccess(true);
      setAmount('');
      setAccountNumber('');
      setTimeout(() => setIsSuccess(false), 4000);
    } else {
      setError("Withdrawal failed");
    }
  };

  return (
    <div className="animate-fade-in pb-10">
      <div className="mb-8">
        <h1 className="text-3xl mb-1">Withdraw Funds</h1>
        <p className="text-muted">Transfer your profits to your bank or e-wallet</p>
      </div>

      <div className="flex gap-8 max-w-4xl responsive-grid">
        <div className="card flex-1">
          <div className="mb-8">
            <p className="text-muted mb-2">Available Balance</p>
            <h2 className="text-4xl text-gold pb-4 border-b" style={{ borderColor: 'var(--border-light)' }}>
              Rp {user?.balance.toLocaleString('id-ID')}
            </h2>
          </div>

          {!isEligible && (
            <div className="p-4 mb-6 rounded-lg flex items-start gap-3" style={{ background: 'rgba(231, 76, 60, 0.1)', border: '1px solid var(--accent-red)' }}>
              <AlertCircle className="text-red flex-shrink-0" size={24} />
              <div>
                <h4 className="text-red font-bold mb-1">Withdrawal Locked</h4>
                <p className="text-sm text-red opacity-90">
                  To prevent bonus abuse, you need to deposit a minimum of Rp 30,000 before you can withdraw. 
                  <br />Your total deposit: <strong>Rp {user?.totalDeposited.toLocaleString('id-ID')}</strong>
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="p-4 mb-6 rounded-lg text-red text-sm" style={{ background: 'rgba(231, 76, 60, 0.1)' }}>
              {error}
            </div>
          )}

          {isSuccess ? (
             <div className="flex flex-col items-center justify-center p-6 text-center">
               <CheckCircle2 size={48} className="text-green mb-4" />
               <h3 className="text-xl text-green mb-2">Withdrawal Request Sent!</h3>
               <p className="text-muted text-sm">Your funds are being processed and will arrive in 1-2 business days.</p>
             </div>
          ) : (
            <form onSubmit={handleWithdraw}>
              <div className="input-group mb-4">
                <label className="input-label">Withdrawal Method</label>
                <select 
                  className="input-field cursor-pointer"
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                >
                  <option value="bank" style={{color: 'black'}}>Bank Transfer</option>
                  <option value="dana" style={{color: 'black'}}>DANA</option>
                  <option value="ovo" style={{color: 'black'}}>OVO</option>
                  <option value="gopay" style={{color: 'black'}}>GoPay</option>
                </select>
              </div>

              <div className="input-group mb-4">
                <label className="input-label">Account Number / Phone</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="e.g. 08123456789"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  required
                />
              </div>

              <div className="input-group mb-8">
                <label className="input-label">Amount (IDR)</label>
                <div className="flex items-center">
                  <span className="absolute ml-3 text-muted">Rp</span>
                  <input 
                    type="number" 
                    className="input-field" 
                    style={{ paddingLeft: '2.5rem' }}
                    placeholder="Enter amount to withdraw"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                    max={user?.balance}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="btn w-full flex items-center justify-center gap-2"
                style={{ 
                  background: isEligible ? 'var(--gold-primary)' : 'rgba(255,255,255,0.1)', 
                  color: isEligible ? '#000' : 'var(--text-muted)' 
                }}
                disabled={!isEligible}
              >
                <ArrowUpFromLine size={18} />
                Submit Withdrawal
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Withdraw;
