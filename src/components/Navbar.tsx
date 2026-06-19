/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, DollarSign, Crown, Anchor, User, Shield, LogOut, LogIn } from 'lucide-react';
import { Currency, CURRENCY_SYMBOLS } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedCurrency: Currency;
  setSelectedCurrency: (currency: Currency) => void;
  language: 'AZ' | 'EN';
  setLanguage: (lang: 'AZ' | 'EN') => void;
  user: { name: string; role: 'admin' | 'user' } | null;
  onLogout: () => void;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  selectedCurrency,
  setSelectedCurrency,
  language,
  setLanguage,
  user,
  onLogout,
  onOpenAuth,
  onOpenAdmin,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: language === 'AZ' ? 'Ana Səhifə' : 'Home' },
    { id: 'rooms', label: language === 'AZ' ? 'Otaqlar & Süitlər' : 'Rooms & Suites' },
    { id: 'amenities', label: language === 'AZ' ? 'Xidmətlər' : 'Amenities' },
    { id: 'testimonials', label: language === 'AZ' ? 'Rəylər' : 'Reviews' },
    { id: 'faq-contact', label: language === 'AZ' ? 'F.A.Q & Əlaqə' : 'FAQ & Contact' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);

    // Smooth scroll to element with tab ID
    const element = document.getElementById(tabId);
    if (element) {
      const offset = 80; // height of fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a0a0a]/90 backdrop-blur-md shadow-2xl border-b border-white/10 py-3'
          : 'bg-gradient-to-b from-black/90 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="h-10 w-10 flex items-center justify-center bg-gradient-to-tr from-amber-600 to-amber-400 rounded-lg shadow-inner group-hover:scale-105 transition-transform duration-300">
              <Crown className="h-5 w-5 text-white" />
            </div>
            <span className="font-serif text-lg sm:text-xl font-bold tracking-widest text-amber-100 group-hover:text-amber-400 transition-colors duration-300">
              CASPIAN BREEZE
              <span className="block text-[8px] tracking-[6px] text-amber-500/80 uppercase font-sans">Resort & Spa</span>
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-md text-sm font-medium tracking-wide transition-all duration-300 relative ${
                    isActive ? 'text-amber-400' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-amber-500/10 rounded-md border-b-2 border-amber-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Utility Dropdowns & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            
            {/* Currency Switcher */}
            <div className="relative">
              <button
                id="currency-dropdown-trigger"
                onClick={() => {
                  setShowCurrencyDropdown(!showCurrencyDropdown);
                  setShowLangDropdown(false);
                }}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-sm text-neutral-300 hover:text-white hover:bg-neutral-800/30 transition-all cursor-pointer"
              >
                <span className="bg-amber-600/20 text-amber-400 px-1 py-0.5 rounded text-xs font-bold mr-1">
                  {CURRENCY_SYMBOLS[selectedCurrency]}
                </span>
                <span>{selectedCurrency}</span>
              </button>

              <AnimatePresence>
                {showCurrencyDropdown && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowCurrencyDropdown(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-28 bg-neutral-900 border border-neutral-800 rounded-lg shadow-xl py-1 z-20 text-neutral-200"
                    >
                      {(['AZN', 'USD', 'EUR'] as Currency[]).map((cur) => (
                        <button
                          key={cur}
                          onClick={() => {
                            setSelectedCurrency(cur);
                            setShowCurrencyDropdown(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-xs hover:bg-amber-500 hover:text-neutral-950 transition-colors flex items-center justify-between ${
                            selectedCurrency === cur ? 'text-amber-400 font-semibold' : ''
                          }`}
                        >
                          <span>{cur}</span>
                          <span>{CURRENCY_SYMBOLS[cur]}</span>
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Language Switcher */}
            <div className="relative">
              <button
                id="lang-dropdown-trigger"
                onClick={() => {
                  setShowLangDropdown(!showLangDropdown);
                  setShowCurrencyDropdown(false);
                }}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-sm text-neutral-300 hover:text-white hover:bg-neutral-800/30 transition-all cursor-pointer"
              >
                <Globe className="h-4 w-4 text-amber-500" />
                <span>{language}</span>
              </button>

              <AnimatePresence>
                {showLangDropdown && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowLangDropdown(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-32 bg-neutral-900 border border-neutral-800 rounded-lg shadow-xl py-1 z-20 text-neutral-200"
                    >
                      <button
                        onClick={() => {
                          setLanguage('AZ');
                          setShowLangDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-xs hover:bg-amber-500 hover:text-neutral-950 transition-colors ${
                          language === 'AZ' ? 'text-amber-400 font-semibold' : ''
                        }`}
                      >
                        Azərbaycanca (AZ)
                      </button>
                      <button
                        onClick={() => {
                          setLanguage('EN');
                          setShowLangDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-xs hover:bg-amber-500 hover:text-neutral-950 transition-colors ${
                          language === 'EN' ? 'text-amber-400 font-semibold' : ''
                        }`}
                      >
                        English (EN)
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* User Session Auth / Admin panel buttons */}
            <div className="flex items-center space-x-2 border-l border-zinc-800/85 pl-4 h-8 mr-1">
              {user ? (
                <div className="flex items-center space-x-2.5">
                  {user.role === 'admin' && (
                    <button
                      id="nav-btn-admin-dashboard"
                      onClick={onOpenAdmin}
                      className="bg-red-950/40 text-red-300 border border-red-500/30 hover:bg-red-900/30 text-xs px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1 transition-all"
                    >
                      <Shield className="h-3 w-3 text-red-400 animate-pulse" />
                      <span>{language === 'AZ' ? 'Admin Panel' : 'Admin Panel'}</span>
                    </button>
                  )}
                  <div className="flex items-center space-x-1.5 text-xs text-zinc-300">
                    <User className="h-3.5 w-3.5 text-amber-500" />
                    <span className="font-medium max-w-[80px] truncate">{user.name}</span>
                  </div>
                  <button
                    id="nav-btn-logout"
                    onClick={onLogout}
                    title={language === 'AZ' ? 'Çıxış et' : 'Log Out'}
                    className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800/40 rounded-lg transition-colors cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  id="nav-btn-giri-login"
                  onClick={onOpenAuth}
                  className="bg-zinc-900/50 border border-zinc-800 text-amber-100 hover:border-amber-500/40 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer hover:bg-zinc-900"
                >
                  <LogIn className="h-3.5 w-3.5 text-amber-500" />
                  <span>{language === 'AZ' ? 'GİRİŞ' : 'LOGIN'}</span>
                </button>
              )}
            </div>

            {/* Rezerv Et Button */}
            <button
              id="cta-reserve-now"
              onClick={() => handleNavClick('booking-wizard')}
              className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-neutral-950 font-semibold px-5 py-2.5 rounded-md text-sm tracking-wide shadow-md transition-all duration-300 hover:scale-105"
            >
              {language === 'AZ' ? 'Rezerv Et' : 'Book Now'}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center space-x-3">
            {/* Quick Currency Selector */}
            <button
              onClick={() => {
                const arr: Currency[] = ['AZN', 'USD', 'EUR'];
                const nextIdx = (arr.indexOf(selectedCurrency) + 1) % arr.length;
                setSelectedCurrency(arr[nextIdx]);
              }}
              className="bg-zinc-900 border border-zinc-800 px-2 py-1 rounded text-xs font-bold text-amber-400 flex items-center shadow-sm"
            >
              {CURRENCY_SYMBOLS[selectedCurrency]} {selectedCurrency}
            </button>

            {/* Quick Lang Switch */}
            <button
              onClick={() => setLanguage(language === 'AZ' ? 'EN' : 'AZ')}
              className="bg-zinc-900 border border-zinc-800 p-1 rounded text-xs font-semibold text-neutral-200 shadow-sm"
            >
              {language === 'AZ' ? 'EN' : 'AZ'}
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-neutral-300 hover:text-white hover:bg-neutral-800/50 transition-colors focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-zinc-950 border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-2.5 rounded-md text-base font-medium transition-all ${
                      isActive
                        ? 'bg-amber-500/10 text-amber-400 border-l-4 border-amber-500 pl-3'
                        : 'text-neutral-300 hover:bg-neutral-800/40 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              
              <div className="pt-4 border-t border-white/10 space-y-2">
                {user ? (
                  <div className="space-y-2 px-1 py-1">
                    <div className="flex items-center justify-between text-xs text-zinc-300 mb-2">
                      <span className="flex items-center gap-1.5 font-medium text-amber-400">
                        <User className="h-4 w-4" />
                        {user.name}
                      </span>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-500">
                        {user.role}
                      </span>
                    </div>

                    {user.role === 'admin' && (
                      <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onOpenAdmin();
                        }}
                        className="w-full text-center bg-red-950/60 text-red-300 font-bold py-2.5 rounded-md text-xs uppercase tracking-wider border border-red-500/30 font-mono block"
                      >
                        {language === 'AZ' ? 'İDARƏETMƏ PANELİNƏ GİRİS' : 'ENTER ADMIN PANEL'}
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onLogout();
                      }}
                      className="w-full text-center bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium py-2.5 rounded-md text-xs uppercase tracking-wider border border-zinc-800 flex items-center justify-center gap-1.5"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      {language === 'AZ' ? 'ÇIXIŞ ET' : 'LOG OUT'}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAuth();
                    }}
                    className="w-full text-center bg-zinc-900 hover:bg-zinc-850 text-amber-300 font-semibold py-2.5 rounded-md text-xs uppercase tracking-wider border border-amber-500/20 flex items-center justify-center gap-1.5 mb-2 cursor-pointer"
                  >
                    <LogIn className="h-3.5 w-3.5 text-amber-500" />
                    {language === 'AZ' ? 'GİRİŞ / QEYDİYYAT' : 'LOGIN / REGISTER'}
                  </button>
                )}

                <button
                  id="mobile-cta-reserve"
                  onClick={() => handleNavClick('booking-wizard')}
                  className="w-full text-center bg-gradient-to-r from-amber-600 to-amber-500 text-neutral-950 font-bold py-3 rounded-md text-sm uppercase tracking-wider shadow-lg"
                >
                  {language === 'AZ' ? 'Rezervasiya Edin' : 'Reservations'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
