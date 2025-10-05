import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Bot, X, Menu } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'AI Insight', path: '/ai-insight' },
  { name: 'Kredit', path: '/kredit' },
  { name: 'Chatbot', path: '/chatbot' },
  { name: 'Blog', path: '/blog' },
  { name: 'Tentang', path: '/tentang' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isLoggedIn, login, logout } = useAuthStore();

  const activeLinkClass = "text-primary font-semibold";
  const inactiveLinkClass = "text-gray-600 hover:text-primary transition-colors";

  return (
    <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-40 w-full border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <Bot className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-gray-800">AI Finance UMKM</span>
          </Link>
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => (isActive ? activeLinkClass : inactiveLinkClass)}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
          <div className="hidden lg:flex items-center">
            {isLoggedIn ? (
              <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors">
                Logout
              </button>
            ) : (
              <button onClick={login} className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-600 transition-colors">
                Login
              </button>
            )}
          </div>
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} aria-label="Open menu">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-0 inset-x-0 p-2 transition transform origin-top-right z-50"
          >
            <div className="rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 bg-white divide-y-2 divide-gray-50">
              <div className="pt-5 pb-6 px-5">
                <div className="flex items-center justify-between">
                  <Link to="/" className="flex items-center gap-2">
                    <Bot className="h-8 w-8 text-primary" />
                    <span className="text-xl font-bold text-gray-800">AI Finance UMKM</span>
                  </Link>
                  <div className="-mr-2">
                    <button
                      onClick={() => setIsOpen(false)}
                      className="bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                    >
                      <span className="sr-only">Close menu</span>
                      <X className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div className="mt-6">
                  <nav className="grid gap-y-8">
                    {navLinks.map((link) => (
                      <NavLink
                        key={link.name}
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className="-m-3 p-3 flex items-center rounded-md hover:bg-gray-50 text-base font-medium text-gray-900"
                      >
                        {link.name}
                      </NavLink>
                    ))}
                  </nav>
                </div>
              </div>
              <div className="py-6 px-5 space-y-6">
                {isLoggedIn ? (
                    <button onClick={() => { logout(); setIsOpen(false); }} className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-red-500 hover:bg-red-600">
                      Logout
                    </button>
                ) : (
                    <button onClick={() => { login(); setIsOpen(false); }} className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary hover:bg-primary-600">
                      Login
                    </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
