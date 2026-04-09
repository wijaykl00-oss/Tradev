import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, ArrowDownToLine, ArrowUpFromLine, LineChart, LogOut, Hexagon } from 'lucide-react';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { to: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/trade', icon: <LineChart size={20} />, label: 'Trading Area' },
    { to: '/deposit', icon: <ArrowDownToLine size={20} />, label: 'Deposit' },
    { to: '/withdraw', icon: <ArrowUpFromLine size={20} />, label: 'Withdraw' },
  ];

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <Hexagon className="text-gold" size={32} />
          <h2 className="title-gold text-2xl font-bold">Tradev</h2>
        </div>
        
        <div className="flex-col px-4 mb-6 sidebar-user-info">
          <p className="text-muted text-sm">Welcome back,</p>
          <p className="font-bold">{user?.name}</p>
        </div>

        <nav className="sidebar-nav flex-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              {link.icon}
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t sidebar-logout" style={{ borderColor: 'var(--border-light)' }}>
          <div className="glass-panel p-4 mb-4 text-center">
            <p className="text-muted text-sm mb-1">Your Balance</p>
            <h3 className="text-gold text-xl font-bold">
              Rp {user?.balance.toLocaleString('id-ID')}
            </h3>
          </div>
          <button 
            onClick={handleLogout}
            className="btn btn-secondary w-full justify-center"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
