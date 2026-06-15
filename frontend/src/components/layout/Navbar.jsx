import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Menu, X, User as UserIcon, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navClass = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled || !isHomePage 
      ? 'bg-white shadow-sm py-3' 
      : 'bg-transparent py-5'
  }`;

  const textClass = isScrolled || !isHomePage ? 'text-gray-700 hover:text-brand-600' : 'text-white/90 hover:text-white';
  const logoTextClass = isScrolled || !isHomePage ? 'text-brand-600' : 'text-white';

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className={`font-heading font-bold text-2xl tracking-tight transition-colors ${logoTextClass}`}>
            Stay<span className={isScrolled || !isHomePage ? 'text-gray-900' : 'text-white/90'}>Find</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`font-medium transition-colors ${textClass}`}>Beranda</Link>
            <Link to="/kost" className={`font-medium transition-colors ${textClass}`}>Cari Kost</Link>
            
            <div className="flex items-center space-x-4 pl-4 border-l border-gray-200/30">
              {user ? (
                <div className="relative group">
                  <button className={`flex items-center space-x-2 font-medium ${textClass}`}>
                    <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                      {user.full_name?.charAt(0) || 'U'}
                    </div>
                    <span>{user.full_name?.split(' ')[0]}</span>
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform origin-top-right scale-95 group-hover:scale-100">
                    <div className="p-2 space-y-1">
                      <Link to="/profile" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
                        <UserIcon className="w-4 h-4 mr-2" /> Profil
                      </Link>
                      <button onClick={logout} className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg">
                        <LogOut className="w-4 h-4 mr-2" /> Keluar
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <Link to="/login" className={`font-medium transition-colors ${textClass}`}>Masuk</Link>
                  <Link to="/register" className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2 rounded-full font-medium transition-colors shadow-sm hover:shadow">
                    Daftar
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={isScrolled || !isHomePage ? 'text-gray-900' : 'text-white'}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-4 flex flex-col space-y-4">
          <Link to="/" className="text-gray-800 font-medium py-2">Beranda</Link>
          <Link to="/kost" className="text-gray-800 font-medium py-2">Cari Kost</Link>
          <hr className="border-gray-100" />
          {user ? (
            <>
              <Link to="/profile" className="flex items-center text-gray-800 font-medium py-2">
                <UserIcon className="w-5 h-5 mr-3 text-gray-400" /> Profil Saya
              </Link>
              <button onClick={logout} className="flex items-center text-red-600 font-medium py-2 text-left">
                <LogOut className="w-5 h-5 mr-3" /> Keluar
              </button>
            </>
          ) : (
            <div className="flex flex-col space-y-3 pt-2">
              <Link to="/login" className="btn-outline py-2">Masuk</Link>
              <Link to="/register" className="btn-primary py-2">Daftar</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
