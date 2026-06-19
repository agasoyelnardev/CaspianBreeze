/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Crown, Heart, Shield, Anchor, CircleArrowUp } from 'lucide-react';

interface FooterProps {
  language: 'AZ' | 'EN';
  setActiveTab: (tab: string) => void;
}

export default function Footer({ language, setActiveTab }: FooterProps) {
  
  const handleLogoClick = () => {
    setActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 text-zinc-400 font-light border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Logo Column */}
          <div className="space-y-4">
            <div 
              onClick={handleLogoClick}
              className="flex items-center space-x-2 cursor-pointer group"
            >
              <div className="h-9 w-9 flex items-center justify-center bg-gradient-to-tr from-amber-600 to-amber-500 rounded-lg">
                <Crown className="h-4 w-4 text-neutral-950" />
              </div>
              <span className="font-serif text-base sm:text-lg font-bold tracking-widest text-zinc-100 group-hover:text-amber-500 transition-colors">
                CASPIAN BREEZE
                <span className="block text-[7px] tracking-[5px] text-amber-600 font-sans">Resort & Spa</span>
              </span>
            </div>
            
            <p className="text-zinc-500 text-xs leading-relaxed max-w-xs">
              {language === 'AZ'
                ? 'Xəzərin sahilində unudulmaz tətil, premium sarsılmaz lüks rahatlıq və hər bir xırda təfərrüatın ucalığı.'
                : 'Pristine relaxation directly on the shorelines of the Caspian, curated with premium service layers.'}
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {language === 'AZ' ? 'SƏRİŞTƏLİ KEÇİDLƏR' : 'CATEGORIES'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => {
                    const e = document.getElementById('home');
                    if (e) e.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-amber-500 transition-colors cursor-pointer"
                >
                  {language === 'AZ' ? 'Ana Səhifə' : 'Home'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const e = document.getElementById('rooms');
                    if (e) e.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-amber-500 transition-colors cursor-pointer"
                >
                  {language === 'AZ' ? 'Otaqlar & Süitlər' : 'Rooms & Suites'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const e = document.getElementById('amenities');
                    if (e) e.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-amber-500 transition-colors cursor-pointer"
                >
                  {language === 'AZ' ? 'Xidmətlər & Bento' : 'Our Amenities'}
                </button>
              </li>
            </ul>
          </div>

          {/* Luxury services Links Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {language === 'AZ' ? 'DÜZƏNLƏMƏ VƏ DƏSTƏK' : 'RECREATION'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="text-zinc-500">
                  {language === 'AZ' ? 'Premium Sahil Klubu' : 'Private Beach Club'}
                </span>
              </li>
              <li>
                <span className="text-zinc-500">
                  {language === 'AZ' ? 'Qızdırılan Hovuz' : 'Thermal Pools'}
                </span>
              </li>
              <li>
                <span className="text-zinc-500">
                  {language === 'AZ' ? 'BMT Şef Michelin Masası' : 'Michelin Gastronomy'}
                </span>
              </li>
            </ul>
          </div>

          {/* Safe Travel Badging Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {language === 'AZ' ? 'TƏHLÜKƏSİZLİK VƏ ZƏMANƏT' : 'TRUST & SECURITY'}
            </h4>

            <div className="flex items-center space-x-2 bg-zinc-900/40 border border-white/5 p-3 rounded-xl max-w-fit">
              <Shield className="h-5 w-5 text-amber-500" />
              <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider font-sans">
                {language === 'AZ' ? 'Zəmanətli Rezerv' : '100% Secured'}
              </span>
            </div>

            <p className="text-[10px] text-zinc-500 leading-relaxed font-light font-sans">
              {language === 'AZ'
                ? 'İnternet üzərindən edilən hər bir ön-rezervasiya ödənişsizdir və oteldə sərbəst dəyişdirilə bilər.'
                : 'All reservations performed online are completely flexible and can be cancelled or altered directly with your personal butler.'}
            </p>
          </div>

        </div>

        {/* Divider bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <span className="text-xs text-zinc-500">
            © {new Date().getFullYear()} Caspian Breeze Resort. All rights reserved. Baku, Azerbaijan.
          </span>

          <div className="flex items-center space-x-4">
            {/* Scroll back to top arrow indicator */}
            <button
              onClick={handleScrollTop}
              className="bg-zinc-905 p-2 text-amber-600 rounded-lg hover:bg-amber-600 hover:text-neutral-950 border border-white/5 transition-colors cursor-pointer"
            >
              <CircleArrowUp className="h-4.5 w-4.5" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
