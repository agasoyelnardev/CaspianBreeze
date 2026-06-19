/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';

interface FAQAndContactProps {
  language: 'AZ' | 'EN';
}

interface FAQItem {
  qAz: string;
  aAz: string;
  qEn: string;
  aEn: string;
}

export default function FAQAndContact({ language }: FAQAndContactProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  // Contact Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const faqs: FAQItem[] = [
    {
      qAz: "Otelə qeydiyyat (Check-in) və çıxış (Check-out) saatları hansılardır?",
      aAz: "Otelə giriş (Check-in) saatı 14:00-dan etibarımdır. Çıxış (Check-out) saatı isə növbəti gün saat 12:00-a qədərdir. Vaxtından tez giriş və ya gec çıxış qonaqlardan asılı olaraq əvvəlcədən razılaşdırıla bilər.",
      qEn: "What are the standard Check-in and Check-out hours?",
      aEn: "Our standard check-in window opens starting at 14:00. Room key departures (Check-out) are estimated before 12:00. Early check-in or late check-out is subject to availability and prior confirmation."
    },
    {
      qAz: "Ödəniş şərtləri necədir? Depozit tələb olunur?",
      aAz: "Bütün əsas kredit kartları (Visa, Mastercard, Amex) və nağd ödənişlər qəbul edilir. Ehtimal olunan əlavə xidmət xərcləri (mini-bar, otaq sifarişi) üçün qeydiyyat zamanı bir gecəlik qiymət həcmində depozit bloklaşdırılır.",
      qEn: "What are the booking payment options? Is a deposit required?",
      aEn: "We accept all major credit/charge credentials (Visa, MasterCard, Amex) as well as direct cash. Upon check-in, a minor standard incidental deposit equivalent to one night is pre-authorized on your card."
    },
    {
      qAz: "Yaxta turları və Helikopter sürət keçidi üçün necə bilet ala bilərik?",
      aAz: "VIP Yaxta turlarını və Helikopter meydançasından istifadəni otelə gəlməzdən 48 saat əvvəl şəxsi Butler (konsyerj) komandamızla əlaqə quraraq və ya qeydiyyat masasında dərhal rezerv edə bilərsiniz.",
      qEn: "How do we charter the private Yacht or Helipad?",
      aEn: "Private yachts and beachfront helipad departures should be coordinated with our elite Butler/Concierge desks at least 48 hours prior to arrival, or managed directly at our registration counter."
    },
    {
      qAz: "Ləğv etmə qaydaları hansılardır?",
      aAz: "Giriş tarixinə ən gec 3 gün (72 saat) qalmışa qədər edilən bütün ləğvetmələr tamamilə pulsuzdür. 72 saatdan az müddətdə edilən ləğvetmələr zamanı isə 1 gecəlik tarif həcmində cərimə tətbiq olunur.",
      qEn: "What is your reservation cancellation policy?",
      aEn: "Cancellations performed up to 3 days (72 hours) prior to your estimated check-in date are entirely fee-free. Cancellations within the 72-hour window incur a penalty fee of one-night rate."
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !msg.trim()) return;

    setSubmitting(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMsg('');
      setSuccess(true);
      setSubmitting(false);

      setTimeout(() => setSuccess(false), 3500);
    }, 700);
  };

  return (
    <section id="faq-contact" className="py-24 bg-[#0a0a0a] text-white scroll-mt-12 relative overflow-hidden border-t border-white/10">
      
      {/* Decorative Blur lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-500 uppercase text-xs font-bold tracking-[0.25em] block mb-3 animate-pulse">
            {language === 'AZ' ? 'DƏSTƏK VƏ KOMMUNİKASİYA' : 'GET IN TOUCH'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            {language === 'AZ' ? 'Tez-Tez Soruşulanlar & Əlaqə' : 'FAQ & Concierge Desk'}
          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mb-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT SIDE: FAQ ACCORDION PANEL */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-serif text-2xl font-bold mb-6 text-zinc-100 flex items-center space-x-2">
              <HelpCircle className="h-6 w-6 text-amber-500" />
              <span>{language === 'AZ' ? 'Yardımçı Suallar' : 'Frequently Asked'}</span>
            </h3>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-zinc-950/40 backdrop-blur-sm border hover:border-amber-600/20 border-white/5 rounded-2xl overflow-hidden transition-all duration-300"
                  >
                    {/* Accordion header button */}
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full text-left p-5 flex items-center justify-between text-zinc-200 hover:text-white transition-colors cursor-pointer outline-none font-serif text-sm sm:text-base font-semibold"
                    >
                      <span>{language === 'AZ' ? faq.qAz : faq.qEn}</span>
                      <ChevronDown
                        className={`h-5 w-5 text-amber-500 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Collapsible details area */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="p-5 pt-0 text-xs sm:text-sm text-zinc-400 leading-relaxed font-light border-t border-white/5">
                            {language === 'AZ' ? faq.aAz : faq.aEn}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE: CUSTOMER SUPPORT DIGITAL MAIL PORTAL & DETAILS */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Hotel Coordinates contacts info card */}
              <div className="bg-zinc-950/40 backdrop-blur-sm p-6 rounded-2xl border border-white/10 space-y-4">
                <h4 className="text-[10px] uppercase font-bold tracking-wider text-amber-500">
                  {language === 'AZ' ? 'KONS YERJ XƏTTİ' : 'DIRECT HOTLINE'}
                </h4>
                
                <div className="flex items-center space-x-3 text-sm text-zinc-300">
                  <Phone className="h-5 w-5 text-amber-500 shrink-0" />
                  <span className="font-mono text-xs text-zinc-100">+994 12 400 90 00</span>
                </div>

                <div className="flex items-center space-x-3 text-sm text-zinc-300">
                  <Mail className="h-5 w-5 text-amber-500 shrink-0" />
                  <span className="font-mono text-xs text-zinc-100 truncate">luxury@caspianbreeze.az</span>
                </div>
              </div>

              {/* Physical location info card */}
              <div className="bg-zinc-950/40 backdrop-blur-sm p-6 rounded-2xl border border-white/10 space-y-4">
                <h4 className="text-[10px] uppercase font-bold tracking-wider text-amber-500">
                  {language === 'AZ' ? 'OTELİN ÜNVANI' : 'RESORT LAYOUT'}
                </h4>
                
                <div className="flex items-start space-x-3 text-xs text-zinc-350">
                  <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                  <span className="leading-relaxed text-zinc-200">
                    {language === 'AZ'
                      ? 'Nardaran qəsəbəsi, Ləhiş bağları sahili, Bilgəh-Şüvəlan magistralı, Bakı'
                      : 'Lahiş Gardens Beach, Nardaran sector, Bilgah Freeway, Baku, Azerbaijan'}
                  </span>
                </div>
              </div>

            </div>

            {/* Direct support email form panel */}
            <div className="bg-zinc-950/40 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-white/10">
              <h3 className="font-serif text-lg font-bold text-zinc-100 mb-2">
                {language === 'AZ' ? 'Bilmək istədiklərinizi yazın' : 'Bespoke Inquiry'}
              </h3>
              
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-start space-x-3 text-emerald-300 mt-4"
                  >
                    <CheckCircle className="h-5 w-5 shrink-0 mt-0.5 text-emerald-400" />
                    <div>
                      <p className="font-bold text-sm mb-1">{language === 'AZ' ? 'Məktubunuz Göndərildi!' : 'Inquiry Submitted!'}</p>
                      <p className="text-xs font-light">
                        {language === 'AZ'
                          ? 'Göstərdiyiniz e-poçt ünvanına 1 saat ərzində fərdi Butler tərəfindən cavab yazılacaq.'
                          : 'Our concierge desk will respond to your specified address within 60 minutes.'}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form key="contact-form" onSubmit={handleContactSubmit} className="space-y-4 mt-4">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="space-y-1">
                        <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                          {language === 'AZ' ? 'Adınız Soyadınız' : 'Your Name'}
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Məsələn: Orxan Bağırov"
                          className="w-full bg-[#121212]/85 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 text-xs sm:text-sm rounded-lg p-3 outline-none focus:bg-zinc-900 text-white transition-all duration-300"
                          required
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                          {language === 'AZ' ? 'E-poçtunuz' : 'E-mail'}
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="orxan@mail.ru"
                          className="w-full bg-[#121212]/85 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 text-xs sm:text-sm rounded-lg p-3 outline-none focus:bg-zinc-900 text-white transition-all duration-300"
                          required
                        />
                      </div>

                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                        {language === 'AZ' ? 'Məktubun məzmunu' : 'Inquiry Context'}
                      </label>
                      <textarea
                        value={msg}
                        onChange={(e) => setMsg(e.target.value)}
                        rows={3}
                        placeholder={language === 'AZ' ? 'Sual və ya təklifləriniz haqqında yazın...' : 'Enter your details...'}
                        className="w-full bg-[#121212]/85 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 text-xs sm:text-sm rounded-lg p-3 outline-none focus:bg-zinc-900 text-white resize-none transition-all duration-300"
                        required
                      />
                    </div>

                    {/* Send Button */}
                    <button
                      type="submit"
                      id="submit-contact-inquiry"
                      disabled={submitting}
                      className="w-full bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-neutral-950 font-extrabold p-3 rounded-lg text-xs uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer transition-all duration-300 hover:scale-[1.01]"
                    >
                      <Send className="h-4 w-4 text-neutral-950" />
                      <span>{submitting ? (language === 'AZ' ? 'Göndərilir...' : 'Sending...') : (language === 'AZ' ? 'Mesajı Göndər' : 'Post Message')}</span>
                    </button>

                  </form>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
