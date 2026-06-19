/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Waves, Sparkles, Utensils, Anchor, Shield, Navigation } from 'lucide-react';

interface AmenitiesProps {
  language: 'AZ' | 'EN';
}

export default function Amenities({ language }: AmenitiesProps) {
  const list = [
    {
      id: "beach-club",
      className: "md:col-span-2 md:row-span-2",
      icon: <Waves className="h-6 w-6 text-amber-500" />,
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800",
      titleAz: "Şəxsi Qumlu Çimərlik və Kabanalar",
      descAz: "Otelin qonaqlarına məxsus 500 metrlik təmiz xüsusi çimərlik. Səs-küydən uzaq, gün boyu təmiz sərinləşdirici içkilər xidmət edilən komfortlu kabanalar.",
      titleEn: "Bespoke Beach Club",
      descEn: "Over 500 meters of pristine private sandy beach reserved exclusively for guests, coupled with luxury serviced private cabanas."
    },
    {
      id: "spa-wellness",
      className: "md:col-span-1 md:row-span-2",
      icon: <Sparkles className="h-6 w-6 text-amber-500" />,
      image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800",
      titleAz: "Tibbi SPA & Terapiya",
      descAz: "Mütəxəssis həkimlər və Avropadan bədən ritmlərini canlandıran professional masaj proqramları.",
      titleEn: "Medical Spa & Thermals",
      descEn: "European bio-therapy wellness treatments, hot stone steam houses, and customized anti-aging programs."
    },
    {
      id: "gourmet-dining",
      className: "md:col-span-1 md:row-span-1",
      icon: <Utensils className="h-6 w-6 text-amber-500" />,
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800",
      titleAz: "Gourmet Michelin Restoranı",
      descAz: "Xəzərin qoynunda yerli kürü və daxili mövsümi nemətlərlə fərqli gurme şam seansları.",
      titleEn: "Culinary Gastronomy",
      descEn: "Exquisite taste pairings combining rich local sturgeon caviar with organic local reserve wines."
    },
    {
      id: "yacht-helipad",
      className: "md:col-span-2 md:row-span-1",
      icon: <Anchor className="h-6 w-6 text-amber-500" />,
      image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&q=80&w=800",
      titleAz: "Şəxsi Yaxta və Helikopter meydançası",
      descAz: "Bakı dəniz buxtası boyunca xüsusi yaxta turları və birbaşa otelin öz ərazisinə eniş edə bilən VIP helikopter meydançası xidmətləri.",
      titleEn: "Yacht Charters & Helipad",
      descEn: "Bespoke private yacht excursions along the Baku coastline, alongside our dedicated private beachfront helipad."
    }
  ];

  return (
    <section id="amenities" className="py-24 bg-[#0a0a0a] text-zinc-100 scroll-mt-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 uppercase text-xs font-bold tracking-[0.25em] block mb-3 animate-pulse">
            {language === 'AZ' ? 'EKSKLÜZİV RAHATLIKLAR' : 'SOPHISTICATED LUXURIES'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            {language === 'AZ' ? 'Görülməmiş Xidmət Səviyyəsi' : 'First-Class Amenities'}
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto rounded mb-6" />
          <p className="font-sans text-zinc-400 font-light text-base leading-relaxed">
            {language === 'AZ' 
              ? 'Yorucu şəhər ritmindən uzaq, ruhunuzun və bədəninizin tam dincələcəyi fərqli əyləncə və wellness komplekslərimiz.'
              : 'Our dynamic world-class facilities satisfy even the most demanding expectations of premium leisure.'}
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
          {list.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className={`${item.className} relative rounded-3xl overflow-hidden group border border-white/5 shadow-2xl p-6 sm:p-8 flex flex-col justify-end text-white`}
            >
              
              {/* Background cover image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={item.image}
                  alt={item.titleAz}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.4]"
                  referrerPolicy="no-referrer"
                />
                {/* Dark gradient mapping inside image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              </div>

              {/* Floating icon */}
              <div className="absolute top-6 left-6 z-10 bg-[#0a0a0a]/80 backdrop-blur-md p-3 rounded-2xl border border-white/10 group-hover:bg-amber-600 group-hover:text-neutral-950 transition-colors duration-300">
                {item.icon}
              </div>

              <div className="relative z-10">
                <h3 className="font-serif text-xl sm:text-2xl font-bold mb-2 text-amber-100 group-hover:text-amber-400 transition-colors duration-300">
                  {language === 'AZ' ? item.titleAz : item.titleEn}
                </h3>
                <p className="font-sans text-neutral-300 text-xs sm:text-sm font-light leading-relaxed max-w-xl">
                  {language === 'AZ' ? item.descAz : item.descEn}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
