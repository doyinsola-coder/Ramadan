import React from 'react';
import { motion } from 'framer-motion';
import { FaMosque, FaHeart, FaGithub, FaTwitter, FaInstagram, FaEnvelope } from 'react-icons/fa';

const RamadanFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-yellow-600/20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <FaMosque className="text-3xl text-yellow-600" />
              <div>
                <h3 className="text-xl font-bold text-yellow-600">Ramadan Companion</h3>
                <p className="text-xs text-gray-400">Your Spiritual Journey</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              A comprehensive platform to help Muslims track worship, build consistency, and make Ramadan meaningful.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-yellow-600 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Tracker', 'Analytics', 'Knowledge', 'Checklist'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-yellow-600 transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-bold text-yellow-600 mb-4">Resources</h4>
            <ul className="space-y-2">
              {['About Ramadan', 'Fasting Guide', 'Prayer Times', 'Quran', 'Duas'].map((resource) => (
                <li key={resource}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-yellow-600 transition-colors text-sm"
                  >
                    {resource}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-lg font-bold text-yellow-600 mb-4">Connect</h4>
            <p className="text-sm text-gray-400 mb-4">
              Stay connected with us on social media
            </p>
            <div className="flex gap-4">
              {[
                { icon: <FaTwitter />, label: 'Twitter' },
                { icon: <FaInstagram />, label: 'Instagram' },
                { icon: <FaGithub />, label: 'GitHub' },
                { icon: <FaEnvelope />, label: 'Email' }
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-neutral-900 rounded-full flex items-center justify-center text-gray-400 hover:text-yellow-600 hover:bg-yellow-600/10 transition-colors"
                  aria-label={social.label}
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-yellow-600/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            
            {/* Copyright */}
            <p className="text-sm text-gray-400 text-center md:text-left">
              {currentYear} Ramadan Companion. All rights reserved.
            </p>

            {/* Made by */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 text-sm"
            >
              <span className="text-gray-400">Made with</span>
              <FaHeart className="text-yellow-600 animate-pulse" />
              <span className="text-gray-400">by</span>
              <a
                href="#"
                className="text-yellow-600 font-bold hover:text-yellow-500 transition-colors"
              >
                MD CODES
              </a>
            </motion.div>

            {/* Legal Links */}
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-yellow-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-600 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        {/* Optional Islamic Message */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 italic">
            May Allah accept your efforts and grant you the best of this blessed month
          </p>
        </div>
      </div>
    </footer>
  );
};

export default RamadanFooter;