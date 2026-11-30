import React from 'react';
import { Phone, MapPin, Mail, ShieldCheck, Clock, ArrowUpRight } from 'lucide-react';
import type { ProjectCity, PropertyCategory } from '../types/property';
import { PROPERTIES_DATA } from '../data/properties';
import { GoogleMapsButton } from './GoogleMapsButton';
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_E164 } from '../data/contact';

interface FooterProps {
  activeCity: ProjectCity;
  onSelectCategory: (cat: PropertyCategory | 'all') => void;
}

export const Footer: React.FC<FooterProps> = ({ activeCity, onSelectCategory }) => {
  const cityProperties = PROPERTIES_DATA.filter((property) => property.city === activeCity);
  const categories = Array.from(
    new Map(cityProperties.map((property) => [property.category, property.categoryLabel])).entries()
  );
  const coverageAreas = Array.from(new Set(cityProperties.map((property) => property.subCategory || property.location)));

  return (
    <footer className="bg-slate-950 text-slate-300 border-t-2 border-amber-500/30 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          {/* Brand Info with Official Logo */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo-emblem-sandstone.jpg"
                alt="Ajarwal Real Estate Group Emblem"
                className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shadow-md"
              />
              <div>
                <span className="font-black text-lg text-white font-serif">AJARWAL</span>
                <span className="text-amber-400 text-xs font-bold block">REAL ESTATE GROUP</span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs">
              Ajarwal Real Estate Group — Property advisory for Jaipur and Mumbai. Active projects and area details are shown city by city.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-400 font-semibold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Verified Documentation & Transparent Deals</span>
            </div>
          </div>

          {/* Core Categories */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-white text-sm mb-3 uppercase tracking-wider">Property Categories</h4>
            <ul className="space-y-2">
              {categories.length > 0 ? categories.map(([category, label]) => (
                <li key={category}>
                  <button onClick={() => onSelectCategory(category)} className="text-left block w-full hover:text-amber-400 transition cursor-pointer">
                    {label}
                  </button>
                </li>
              )) : (
                <li className="text-slate-500 leading-5">No live {activeCity} categories yet.</li>
              )}
            </ul>
          </div>

          {/* Key Locations */}
          <div className="lg:col-span-3">
            <h4 className="font-bold text-white text-sm mb-3 uppercase tracking-wider">Coverage Areas</h4>
            <ul className="space-y-2 text-slate-400">
              {coverageAreas.length > 0 ? coverageAreas.map((area) => (
                <li key={area} className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{area}</span>
                </li>
              )) : (
                <li className="text-slate-500 leading-5">{activeCity} project areas will appear here as listings go live.</li>
              )}
            </ul>
          </div>

          {/* Highlighted Head Office & Contact Card */}
          <div className="lg:col-span-4">
            <div className="footer-office-card bg-slate-900 border border-amber-500/35 rounded-2xl p-5 shadow-xl space-y-3.5">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
                <h4 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Head Office & Contact</span>
                </h4>
                <span className="footer-office-badge px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                  Open Daily
                </span>
              </div>

              <div className="flex items-start gap-2.5 text-slate-200 font-medium">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Ajarwal Real Estate Group, Jaipur, Rajasthan</span>
              </div>

              <GoogleMapsButton
                url="https://maps.app.goo.gl/it2rKAKRhp2kzAx29?g_st=awb"
                label="Head Office Pin"
                className="w-full footer-maps-btn"
              />

              <div className="grid grid-cols-1 gap-2 pt-1">
                <div className="footer-contact-row flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-300">
                  <span className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Helpline: <strong className="text-white"><a href={`tel:${CONTACT_PHONE_E164}`} className="hover:text-amber-200 transition">{CONTACT_PHONE_DISPLAY}</a></strong></span>
                  </span>
                </div>

                <a
                  href="mailto:ajarwalrealestategroup@gmail.com"
                  className="footer-contact-row flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-300 hover:border-amber-400/50 transition"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">ajarwalrealestategroup@gmail.com</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                </a>

                <div className="footer-contact-row flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-400 text-[11px]">
                  <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Office Hours: Monday – Sunday (9:00 AM – 8:00 PM)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <nav aria-label="Company information" className="mt-8 pt-5 border-t border-slate-800 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-400">
          <a href="/about" className="hover:text-amber-300 transition">About Us</a>
          <a href="/privacy-policy" className="hover:text-amber-300 transition">Privacy Policy</a>
          <a href="/contact" className="hover:text-amber-300 transition">Contact Us</a>
        </nav>

        {/* Bottom Disclaimer */}
        <div className="mt-10 pt-6 border-t border-slate-800 text-center text-slate-500 space-y-2 text-[11px] max-w-4xl mx-auto px-2 sm:px-28">
          <p>
            Disclaimer: All property dimensions, rates, and legal details on this portal are shared transparently based on project records. Buyers are advised to inspect physical title documents prior to final registration.
          </p>
          <p className="font-semibold">
            © {new Date().getFullYear()} Ajarwal Real Estate Group. All Rights Reserved. Serving Jaipur Real Estate Growth.
          </p>
        </div>
      </div>
    </footer>
  );
};
