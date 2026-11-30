import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowUpRight
} from 'lucide-react';
import type { ProjectCity, Property, PropertyCategory } from '../types/property';
import { PROPERTIES_DATA } from '../data/properties';

interface HeroProps {
  activeCity: ProjectCity;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: PropertyCategory | 'all';
  selectedSubCategory: string;
  onSubCategoryChange: (sub: string) => void;
  availableSubCategories: { name: string; count: number }[];
  selectedLocation: string;
  onLocationChange: (loc: string) => void;
  onResetFilters: () => void;
  onSelectProperty: (property: Property) => void;
}

export const Hero: React.FC<HeroProps> = ({
  activeCity,
  searchQuery,
  onSearchChange,
  selectedCategory,
  selectedSubCategory,
  onSubCategoryChange: _onSubCategoryChange,
  availableSubCategories,
  selectedLocation,
  onLocationChange,
  onResetFilters,
  onSelectProperty
}) => {
  const cityProperties = useMemo(
    () => PROPERTIES_DATA.filter((property) => property.city === activeCity),
    [activeCity]
  );

  // Keep the featured carousel and its fallback inside the selected city.
  const featuredList = useMemo(() => {
    const filtered = cityProperties.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedSubCategory !== 'all' && p.subCategory !== selectedSubCategory) return false;
      return true;
    });
    const list = filtered.length > 0 ? filtered : cityProperties.filter((p) => p.featured);
    return list.slice(0, 5);
  }, [activeCity, cityProperties, selectedCategory, selectedSubCategory]);

  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setSlideIndex(0);
  }, [activeCity, selectedCategory, selectedSubCategory]);

  useEffect(() => {
    if (featuredList.length <= 1 || isPaused) return;
    const timer = setTimeout(() => {
      setSlideIndex((prev) => (prev + 1) % featuredList.length);
    }, 10000);
    return () => clearTimeout(timer);
  }, [slideIndex, featuredList.length, isPaused]);

  const goToPrev = () => {
    setSlideIndex((prev) => (prev - 1 + featuredList.length) % featuredList.length);
  };

  const goToNext = () => {
    setSlideIndex((prev) => (prev + 1) % featuredList.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || featuredList.length <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) goToNext();
    if (diff < -45) goToPrev();
    touchStartX.current = null;
  };

  const scrollToListings = () => {
    const el = document.getElementById('properties');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-b from-slate-950 via-slate-900/95 to-slate-950 text-white pt-5 pb-6 sm:pt-6 sm:pb-8 overflow-hidden border-b border-amber-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-5">
        {/* Full-Width Balanced Search Property by Area Bar */}
        <div className="bg-slate-900/90 backdrop-blur-xl rounded-2xl p-4 sm:p-5 shadow-lg border border-amber-500/25 space-y-3">
          <div className="flex items-center justify-between">
            <h1 className="font-sans text-xs sm:text-sm font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Search {activeCity} Property by Area</span>
            </h1>
            {(selectedCategory !== 'all' || selectedSubCategory !== 'all' || selectedLocation !== 'all' || searchQuery) && (
              <button
                onClick={onResetFilters}
                className="text-[11px] font-semibold text-slate-400 hover:text-amber-300 underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3">
            <div className="sm:col-span-5 relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-amber-400/80" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={`Search ${activeCity} properties by area...`}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-10 pr-3 py-2.5 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500 transition"
              />
            </div>

            <div className="sm:col-span-4 relative">
              <MapPin className="absolute left-3.5 top-3 w-4 h-4 text-amber-400/80 pointer-events-none" />
              <select
                value={selectedLocation}
                onChange={(e) => onLocationChange(e.target.value)}
                disabled={availableSubCategories.length === 0}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-10 pr-9 py-2.5 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-amber-500 transition cursor-pointer appearance-none disabled:cursor-not-allowed disabled:opacity-60"
              >
                <option value="all">{availableSubCategories.length ? 'Select Area' : 'No active areas yet'}</option>
                {availableSubCategories.map((sub) => (
                  <option key={sub.name} value={sub.name.split(' ')[0]}>
                    {sub.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3.5 top-3 w-4 h-4 text-amber-400/80 pointer-events-none" />
            </div>

            <button
              onClick={scrollToListings}
              className="sm:col-span-3 py-2.5 px-5 rounded-xl bg-gradient-to-r from-amber-500 via-[#df9b58] to-[#c86446] hover:brightness-110 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg transition cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>Search</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Top 5 Locations Horizontal Sliding Showcase Card (Desktop & Mobile, 10s Auto-Slide) */}
        {featuredList.length > 0 ? <div
          className="relative rounded-3xl overflow-hidden bg-slate-900 border border-amber-500/30 shadow-xl group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Sliding Flex Track */}
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${slideIndex * 100}%)` }}
          >
            {featuredList.map((item) => (
              <div
                key={item.id}
                className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Left: Clean Un-obstructed Fixed-Height Showcase Photo */}
                <div
                  onClick={() => onSelectProperty(item)}
                  className="lg:col-span-7 relative h-[210px] sm:h-[270px] lg:h-[320px] overflow-hidden cursor-pointer bg-slate-950"
                >
                  <img
                    src={item.heroPoster || item.images[0]}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute top-3.5 left-3.5 z-10 rounded-full border border-amber-300/70 bg-slate-950/80 p-1 shadow-lg shadow-slate-950/30 backdrop-blur-md">
                    <img src="/logo-emblem-sandstone.jpg" alt="Ajarwal emblem" className="h-9 w-9 rounded-full border border-amber-300/70 object-cover" />
                  </div>

                  {featuredList.length > 1 && (
                    <div className="media-overlay-dark absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          goToPrev();
                        }}
                        aria-label="Previous Featured Location"
                        className="p-1.5 rounded-full bg-[#140c09]/85 hover:bg-amber-500 text-white hover:text-slate-950 border border-amber-500/35 shadow-md transition cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          goToNext();
                        }}
                        aria-label="Next Featured Location"
                        className="p-1.5 rounded-full bg-[#140c09]/85 hover:bg-amber-500 text-white hover:text-slate-950 border border-amber-500/35 shadow-md transition cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Right: Structured Property Details Panel */}
                <div className="lg:col-span-5 p-4 sm:p-5 lg:h-[320px] flex flex-col justify-between gap-3 bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 uppercase tracking-wider">
                        {item.approvalStatus}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-200 border border-slate-700">
                        {item.areaSize} {item.areaSizeUnit}
                      </span>
                    </div>

                    <h2
                      onClick={() => onSelectProperty(item)}
                      className="font-serif text-lg sm:text-xl font-bold text-white leading-snug cursor-pointer hover:text-amber-300 transition line-clamp-2"
                    >
                      {item.title}
                    </h2>

                    <p className="text-xs text-slate-400 flex items-start gap-1.5 line-clamp-2">
                      <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{item.subLocation}</span>
                    </p>

                    <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-300 pt-0.5">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 font-semibold">
                        {item.roadWidth}
                      </span>
                      {item.bankLoanAvailable && (
                        <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 font-semibold">
                          Up to {item.bankLoanPercentage}% Loan
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2.5 border-t border-slate-800">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xl sm:text-2xl font-black text-amber-400 leading-none">
                          {item.priceDisplay}
                        </span>
                        <span className="block text-[11px] text-slate-400 mt-1 font-medium">
                          {item.pricePerUnit}
                        </span>
                      </div>

                      <button
                        onClick={() => onSelectProperty(item)}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-[#df9b58] to-[#c86446] hover:brightness-110 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg transition cursor-pointer flex items-center gap-1.5 shrink-0"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    {featuredList.length > 1 && (
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[10px] text-slate-400 font-medium">
                          Top Locations ({slideIndex + 1}/{featuredList.length}) • Auto 10s
                        </span>
                        <div className="flex items-center gap-1.5">
                          {featuredList.map((dotItem, idx) => (
                            <button
                              key={dotItem.id}
                              onClick={() => setSlideIndex(idx)}
                              aria-label={`Show ${dotItem.title}`}
                              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                idx === slideIndex ? 'w-6 bg-amber-400' : 'w-2 bg-slate-700 hover:bg-slate-500'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 10-Second Slide Countdown Progress Bar */}
          {featuredList.length > 1 && !isPaused && (
            <div className="h-[3px] w-full bg-slate-800/60 overflow-hidden">
              <div
                key={`progress-${slideIndex}-${featuredList.length}`}
                className="h-full bg-gradient-to-r from-[#e2b456] via-[#c89432] to-[#aa761d] animate-hero-progress"
              />
            </div>
          )}
        </div> : (
          <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 px-6 py-10 sm:px-10 sm:py-14 text-center shadow-xl">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-500/10 text-amber-300 shadow-inner">
              <MapPin className="h-7 w-7" />
            </div>
            <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-amber-400">Ajarwal city portfolio</p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-white">{activeCity} properties are coming soon</h2>
            <p className="mx-auto mt-3 max-w-xl text-xs sm:text-sm leading-6 text-slate-300">
              We are preparing verified {activeCity} projects. Live properties and their local areas will appear here as soon as they are added.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
