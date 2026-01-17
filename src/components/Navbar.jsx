import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMosque, FaHome, FaBook, FaChartLine, FaListUl, FaStar, FaUser, FaSignInAlt, FaUserPlus } from 'react-icons/fa';

const RamadanNavbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home', icon: <FaHome />, href: '#home' },
    { id: 'tracker', label: 'Tracker', icon: <FaBook />, href: '#tracker' },
    { id: 'analytics', label: 'Analytics', icon: <FaChartLine />, href: '#analytics' },
    { id: 'knowledge', label: 'Knowledge', icon: <FaStar />, href: '#knowledge' },
    { id: 'checklist', label: 'Checklist', icon: <FaListUl />, href: '#checklist' }
  ];

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileDropdownOpen && !event.target.closest('.profile-dropdown-container')) {
        setProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [profileDropdownOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-lg border-b border-yellow-600/20">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
            
            {/* Logo */}
            <motion.a
              href="#home"
              className="flex items-center gap-1.5 sm:gap-2 md:gap-3 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={() => {
                setActiveLink('home');
                setMobileMenuOpen(false);
              }}
            >
              <FaMosque className="text-xl sm:text-2xl md:text-3xl text-yellow-600" />
              <div>
                <h1 className="text-base sm:text-lg md:text-xl font-bold text-yellow-600">
                  Ramadan Companion
                </h1>
                <p className="text-[10px] sm:text-xs text-gray-400 hidden sm:block">Your Spiritual Journey</p>
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1 lg:gap-2 xl:gap-4">
              {navLinks.map((link) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveLink(link.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-1 lg:gap-2 px-2 lg:px-3 xl:px-4 py-2 rounded-md font-medium transition-colors text-sm lg:text-base ${
                    activeLink === link.id
                      ? 'bg-yellow-600 text-black'
                      : 'text-gray-300 hover:text-yellow-600'
                  }`}
                >
                  <span className="text-base lg:text-lg">{link.icon}</span>
                  <span className="hidden lg:inline">{link.label}</span>
                </motion.a>
              ))}
            </div>

            {/* Desktop Profile Dropdown */}
            <div className="hidden md:block relative profile-dropdown-container">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-1 lg:gap-2 px-3 lg:px-4 py-2 bg-yellow-600 text-black rounded-md font-semibold text-sm lg:text-base"
              >
                <FaUser className="text-sm lg:text-base" />
                <span className="hidden lg:inline">Profile</span>
                <svg 
                  className={`w-3 h-3 lg:w-4 lg:h-4 transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </motion.button>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {profileDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-44 lg:w-48 bg-neutral-900 rounded-md shadow-xl border border-yellow-600/20 overflow-hidden z-50"
                  >
                    <a
                      href="/login"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 text-sm lg:text-base text-gray-300 hover:bg-yellow-600 hover:text-black transition-colors"
                    >
                      <FaSignInAlt />
                      <span>Login</span>
                    </a>
                    <a
                      href="/register"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 text-sm lg:text-base text-gray-300 hover:bg-yellow-600 hover:text-black transition-colors border-t border-yellow-600/20"
                    >
                      <FaUserPlus />
                      <span>Register</span>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 sm:p-2.5 text-yellow-600 hover:bg-yellow-600/10 rounded-md transition-colors active:scale-95"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="md:hidden absolute top-full left-0 right-0 bg-black border-t border-yellow-600/20 shadow-2xl max-h-[calc(100vh-3.5rem)] sm:max-h-[calc(100vh-4rem)] overflow-y-auto"
            >
              <div className="px-3 sm:px-4 py-4 sm:py-6 space-y-2 sm:space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      setActiveLink(link.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 sm:gap-4 px-3 sm:px-4 py-3 sm:py-3.5 rounded-lg font-medium transition-all text-sm sm:text-base active:scale-98 ${
                      activeLink === link.id
                        ? 'bg-yellow-600 text-black shadow-lg'
                        : 'text-gray-300 hover:bg-neutral-900 active:bg-neutral-800'
                    }`}
                  >
                    <span className="text-lg sm:text-xl">{link.icon}</span>
                    <span className="font-semibold">{link.label}</span>
                  </a>
                ))}
                
                {/* Mobile Profile Section */}
                <div className="pt-2 sm:pt-3 border-t border-yellow-600/20 space-y-2 sm:space-y-3">
                  <a
                    href="#login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center gap-3 sm:gap-4 px-3 sm:px-4 py-3 sm:py-3.5 text-gray-300 hover:bg-neutral-900 active:bg-neutral-800 rounded-lg font-medium transition-all text-sm sm:text-base active:scale-98"
                  >
                    <FaSignInAlt className="text-lg sm:text-xl" />
                    <span className="font-semibold">Login</span>
                  </a>
                  <a
                    href="#register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-3 sm:py-3.5 bg-yellow-600 text-black rounded-lg font-bold shadow-lg transition-all text-sm sm:text-base active:scale-98 hover:bg-yellow-500"
                  >
                    <FaUserPlus className="text-base sm:text-lg" />
                    <span>Register Now</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default RamadanNavbar;