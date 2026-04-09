import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Upload, CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react';

const Deposit = () => {
  const { deposit } = useAuth();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [amount, setAmount] = useState<string>('');
  
  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseInt(amount);
    if (isNaN(numAmount) || numAmount < 10000) return;
    setStep(2);
  };

  const handleDeposit = () => {
    // Simulate upload delay and verification
    const numAmount = parseInt(amount) || 0;
    setTimeout(() => {
      deposit(numAmount);
      setStep(3);
      setTimeout(() => {
        setStep(1);
        setAmount('');
      }, 5000); // give them time to read success
    }, 1500);
  };

  return (
    <div className="animate-fade-in pb-10 max-w-2xl mx-auto">
      <div className="mb-8 text-center mt-10">
        <h1 className="text-3xl mb-1">Deposit Funds</h1>
        <p className="text-muted">Safe, Instant, and Secure Top-Up</p>
      </div>

      <div className="card">
        {step === 1 && (
          <div className="animate-fade-in">
            <h3 className="text-xl mb-6 text-center">Step 1: Enter Amount</h3>
            <form onSubmit={handleNextStep}>
              <div className="input-group mb-6">
                <label className="input-label text-center mb-4">How much would you like to deposit?</label>
                <div className="flex items-center justify-center relative w-2/3 mx-auto">
                  <span className="absolute left-4 text-muted font-bold">Rp</span>
                  <input 
                    type="number" 
                    className="input-field text-center text-2xl font-bold" 
                    style={{ paddingLeft: '2.5rem', paddingRight: '1rem', height: '60px' }}
                    placeholder="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                    min="10000"
                  />
                </div>
                <p className="text-center text-xs text-muted mt-3">Minimum deposit: Rp 10,000</p>
              </div>

              <div className="flex justify-center mt-8">
                <button type="submit" className="btn btn-primary px-10 py-3">
                  Next Step <ChevronRight size={18} />
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
             <div className="flex items-center mb-6">
               <button onClick={() => setStep(1)} className="text-muted hover:text-white transition">
                 <ArrowLeft size={24} />
               </button>
               <h3 className="text-xl flex-1 text-center pr-6">Step 2: Scan & Pay</h3>
             </div>
             
             <div className="text-center mb-6">
                <p className="text-muted mb-2">Please transfer exactly:</p>
                <h2 className="text-3xl text-gold font-bold mb-4">Rp {parseInt(amount).toLocaleString('id-ID')}</h2>
             </div>

             <div className="flex justify-center mb-6">
               <div className="bg-white p-4 rounded-xl inline-block">
                 <img 
                   src="/qris.png" 
                   alt="QRIS Deposit Scanner" 
                   className="max-w-[250px] w-full h-auto object-contain"
                   onError={(e) => {
                     e.currentTarget.src = 'https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg'; // fallback
                   }}
                 />
               </div>
             </div>
             <p className="text-center text-sm text-muted mb-8">Scan the QR code above using your E-Wallet or Mobile Banking App.</p>

             <div className="border border-dashed border-[var(--border-light)] rounded-xl p-6 text-center cursor-pointer hover:border-gold transition mb-6 bg-[rgba(0,0,0,0.2)]">
                <Upload className="text-muted mx-auto mb-2" size={32} />
                <p className="text-sm">Click here to upload your transfer receipt</p>
                <p className="text-xs text-muted mt-1">(Required for verification)</p>
             </div>

             <button onClick={handleDeposit} className="btn btn-primary w-full py-3">
               I Have Transferred via QRIS
             </button>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in flex flex-col items-center justify-center p-10 text-center">
            <CheckCircle2 size={64} className="text-green mb-6" />
            <h3 className="text-2xl text-green mb-3">Deposit Verified!</h3>
            <p className="text-muted text-lg mb-2">Rp {parseInt(amount).toLocaleString('id-ID')} has been added.</p>
            <p className="text-sm text-gold mt-6">Redirecting you to dashboard...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Deposit;
