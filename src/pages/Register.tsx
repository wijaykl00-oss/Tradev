import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';
import { useGoogleLogin } from '@react-oauth/google';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    login(name, email);
    navigate('/dashboard');
  };

  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        const userInfo = await res.json();
        const nName = userInfo.name || userInfo.email?.split('@')[0] || 'Trader';
        login(nName, userInfo.email || 'user@google.com');
        navigate('/dashboard');
      } catch (err) {
        console.error('Failed to fetch user info', err);
      }
    },
    onError: errorResponse => console.log(errorResponse),
  });

  return (
    <div className="app-container aurora-bg items-center justify-center relative">
      <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '440px', padding: '2.5rem', position: 'relative', zIndex: 10 }}>
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2 title-gold">Create Account</h1>
          <p className="text-muted text-sm">Join the Tradev Exchange today</p>
        </div>

        {/* Authentic Google Button */}
        <button 
          onClick={() => loginWithGoogle()} 
          type="button"
          className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-black font-semibold py-3 px-4 rounded-2xl transition duration-200 mb-6 shadow-md"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" xmlns="http://www.w3.org/2000/svg">
            <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
              <path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"/>
              <path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.369 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"/>
              <path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z"/>
              <path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.109 -17.884 43.989 -14.754 43.989 Z"/>
            </g>
          </svg>
          Sign up with Google
        </button>

        <div className="mt-8 mb-6 text-center">
          <h2 className="text-lg font-bold text-white tracking-wide">Buat akun tradev</h2>
        </div>

        <form onSubmit={handleRegister}>
          <div className="mb-5">
            <label className="block text-xs text-gold uppercase tracking-wider font-semibold mb-2" style={{ color: 'var(--gold-primary)' }}>Full Name</label>
            <input 
              type="text" 
              className="w-full bg-[rgba(0,0,0,0.3)] border border-[var(--border-light)] rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" 
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-5">
            <label className="block text-xs text-gold uppercase tracking-wider font-semibold mb-2" style={{ color: 'var(--gold-primary)' }}>Email Address</label>
            <input 
              type="email" 
              className="w-full bg-[rgba(0,0,0,0.3)] border border-[var(--border-light)] rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" 
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="mb-6">
            <label className="block text-xs text-gold uppercase tracking-wider font-semibold mb-2" style={{ color: 'var(--gold-primary)' }}>Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                className="w-full bg-[rgba(0,0,0,0.3)] border border-[var(--border-light)] rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          
          <button type="submit" className="w-full bg-gradient-to-r from-[var(--gold-primary)] to-[#b08d2b] hover:from-[#f1c40f] hover:to-[var(--gold-primary)] text-black font-bold py-3 px-4 rounded-2xl transition duration-200 transform hover:scale-[1.02] shadow-[0_4px_15px_var(--gold-glow)] mb-6">
            REGISTER
          </button>
        </form>

        <p className="text-center text-sm text-muted">
          Already have an account? <button type="button" onClick={() => navigate('/login')} className="font-bold hover:underline" style={{ color: 'var(--gold-primary)' }}>Log In</button>
        </p>
      </div>
    </div>
  );
};

export default Register;
