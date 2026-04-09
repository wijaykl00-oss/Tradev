import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Hexagon, Mail, Lock, X } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleEmail, setGoogleEmail] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const name = email.split('@')[0] || 'Trader';
    login(name, email);
    navigate('/dashboard');
  };

  const handleGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!googleEmail) return;
    const name = googleEmail.split('@')[0] || 'Google User';
    
    // Simulate loading for realistic UX
    setTimeout(() => {
      login(name, googleEmail);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="app-container items-center justify-center relative shadow-[inset_0_0_100px_rgba(212,175,55,0.05)]" style={{ backgroundImage: 'radial-gradient(circle at top right, rgba(212, 175, 55, 0.1), transparent 40%)' }}>
      <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem', position: 'relative', zIndex: 10 }}>
        <div className="text-center mb-8">
          <Hexagon className="text-gold mx-auto mb-2" size={48} />
          <h1 className="title-gold text-3xl mb-2">Tradev</h1>
          <p className="text-muted">The Future of Gold Trading</p>
        </div>

        <form onSubmit={handleCustomLogin}>
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <div className="flex items-center">
              <Mail className="text-muted absolute ml-3" size={18} />
              <input 
                type="email" 
                className="input-field" 
                style={{ paddingLeft: '2.5rem' }} 
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="input-group mb-6">
            <label className="input-label">Password</label>
            <div className="flex items-center">
              <Lock className="text-muted absolute ml-3" size={18} />
              <input 
                type="password" 
                className="input-field" 
                style={{ paddingLeft: '2.5rem' }} 
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary w-full mb-4">
            Sign In / Create Account
          </button>
        </form>

        <div className="flex items-center my-6 gap-2">
          <div className="flex-1" style={{ height: '1px', background: 'var(--border-light)' }}></div>
          <span className="text-muted text-sm px-2">OR</span>
          <div className="flex-1" style={{ height: '1px', background: 'var(--border-light)' }}></div>
        </div>

        <button onClick={() => setShowGoogleModal(true)} className="btn btn-secondary w-full flex items-center justify-center gap-2">
          <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
            <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
              <path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"/>
              <path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.369 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"/>
              <path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z"/>
              <path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.109 -17.884 43.989 -14.754 43.989 Z"/>
            </g>
          </svg>
          <span style={{ color: 'white' }}>Sign in with Google</span>
        </button>

        <p className="text-muted text-center mt-6 text-sm">
          Get <span className="text-gold font-bold">100,000 IDR</span> Free Bonus on registration!
        </p>
      </div>

      {/* Fake Google Sign In Modal */}
      {showGoogleModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm animate-fade-in">
           <div className="bg-white rounded-2xl w-full max-w-sm p-8 shadow-2xl relative">
              <button 
                onClick={() => setShowGoogleModal(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-black"
              >
                <X size={20} />
              </button>
              
              <div className="text-center mb-6">
                 {/* Fake Google Logo */}
                 <div className="flex justify-center gap-1 mb-2">
                    <span className="text-blue-500 font-bold text-2xl font-sans">G</span>
                    <span className="text-red-500 font-bold text-2xl font-sans">o</span>
                    <span className="text-yellow-500 font-bold text-2xl font-sans">o</span>
                    <span className="text-blue-500 font-bold text-2xl font-sans">g</span>
                    <span className="text-green-500 font-bold text-2xl font-sans">l</span>
                    <span className="text-red-500 font-bold text-2xl font-sans">e</span>
                 </div>
                 <h2 className="text-xl font-medium text-black">Sign in</h2>
                 <p className="text-sm text-gray-600 mt-1">to continue to Tradev</p>
              </div>

              <form onSubmit={handleGoogleSubmit}>
                <input 
                  type="email" 
                  autoFocus
                  placeholder="Email or phone"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-black mb-6 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  value={googleEmail}
                  onChange={e => setGoogleEmail(e.target.value)}
                  required
                />
                
                <div className="flex justify-between items-center mt-6">
                  <button type="button" className="text-blue-600 font-medium text-sm hover:bg-blue-50 px-3 py-2 rounded-md transition">
                    Create account
                  </button>
                  <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition">
                    Next
                  </button>
                </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default Login;
