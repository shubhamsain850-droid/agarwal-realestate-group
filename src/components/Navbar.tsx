import React, { useState, useMemo } from 'react';
import { Menu, X, ChevronDown, MapPin, Calculator } from 'lucide-react';
import { PROJECT_CITIES, type ProjectCity, type PropertyCategory } from '../types/property';
import { PROPERTIES_DATA } from '../data/properties';

const CITY_OPTIONS = PROJECT_CITIES.filter(
  (city): city is { id: ProjectCity; label: string } => city.id !== 'all'
);

interface NavbarProps {
  activeCity: ProjectCity;
  onSelectCity: (city: ProjectCity) => void;
  activeCategory: PropertyCategory | 'all';
  activeSubCategory: string;
  onSelectCategory: (cat: PropertyCategory | 'all', subCategory?: string, shouldScroll?: boolean) => void;
  onOpenPartnerModal: () => void;
  onOpenCalculator: () => void;
  onOpenInsights: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeCity,
  onSelectCity,
  activeCategory,
  activeSubCategory,
  onSelectCategory,
  onOpenPartnerModal,
  onOpenCalculator,
  onOpenInsights
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cityMenuOpen, setCityMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<PropertyCategory | 'all' | null>(null);

  const navCategories: { id: PropertyCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Properties' },
    { id: 'plot', label: 'Plots' },
    { id: 'villa', label: 'Luxury Villas' },
    { id: 'farmhouse', label: 'Farmhouses' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'land', label: '90A' },
    { id: 'hotel-resort', label: 'Hotel & Resort' },
    { id: 'apartment', label: 'Apartments' }
  ];

  // Dynamically map area subcategories per category from real properties
  const categorySubMap = useMemo(() => {
    const map: Record<string, { name: string; count: number }[]> = {};
    navCategories.forEach((cat) => {
      if (cat.id === 'all') return;
      const counts = new Map<string, number>();
      PROPERTIES_DATA.filter((p) => p.city === activeCity && p.category === cat.id).forEach((p) => {
        if (p.subCategory) {
          counts.set(p.subCategory, (counts.get(p.subCategory) || 0) + 1);
        }
      });
      map[cat.id] = Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
    });
    return map;
  }, [activeCity]);

  const cityProjectCounts = useMemo(() => {
    return Object.fromEntries(
      CITY_OPTIONS.map((city) => [
        city.id,
        PROPERTIES_DATA.filter((property) => property.city === city.id).length
      ])
    ) as Record<ProjectCity, number>;
  }, []);

  const cityDropdown = (
    <div
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setCityMenuOpen(false);
        }
      }}
    >
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={cityMenuOpen}
        onClick={() => setCityMenuOpen((prev) => !prev)}
        className="inline-flex min-w-[112px] sm:min-w-[150px] items-center justify-between gap-2 rounded-full border border-amber-400/45 bg-slate-900/80 px-3 sm:px-4 py-2 text-xs sm:text-sm font-extrabold text-slate-900 shadow-sm transition hover:border-amber-300 hover:bg-slate-900"
      >
        <span className="flex items-center gap-1.5 sm:gap-2">
          <span>{activeCity}</span>
          <MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />
        </span>
        <ChevronDown
          className={`h-4 w-4 text-amber-300 transition-transform ${cityMenuOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {cityMenuOpen && (
        <div
          role="listbox"
          aria-label="Choose property city"
          className="absolute left-1/2 top-full z-50 mt-2 w-56 -translate-x-1/2 overflow-hidden rounded-2xl border border-amber-400/30 bg-slate-950 p-1.5 shadow-2xl"
        >
          {CITY_OPTIONS.map((city) => {
            const isActive = activeCity === city.id;
            const projectCount = cityProjectCounts[city.id];
            return (
              <button
                key={city.id}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => {
                  onSelectCity(city.id);
                  setCityMenuOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                  isActive
                    ? 'bg-amber-400/15 text-slate-900'
                    : 'text-slate-200 hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2 font-bold">
                  <MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  {city.label}
                </span>
                <span
                  className={`text-[10px] font-semibold ${
                    isActive ? 'text-amber-300' : 'text-slate-400'
                  }`}
                >
                  {projectCount ? `${projectCount} live` : 'Coming soon'}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
      {/* Main Logo & Actions Row */}
      <div className="header-brand-row w-full transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
          {/* Logo & Brand Identity */}
          <a href="/" aria-label="Ajarwal Real Estate Group home" className="flex items-center gap-2.5 sm:gap-3.5 shrink-0 cursor-pointer">
            <div className="relative shrink-0">
              <img
                src="/logo-emblem-sandstone.jpg"
                alt="Ajarwal Real Estate Group Emblem"
                className="w-8 h-8 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-amber-400/90 shadow-[0_0_15px_rgba(223,155,88,0.35)]"
              />
            </div>
            <div className="flex flex-col justify-center shrink-0">
              <span className="font-serif font-black text-base sm:text-2xl tracking-[0.06em] text-white leading-none">
                AJARWAL
              </span>
              <span className="text-[7px] sm:text-[11px] font-bold uppercase tracking-[0.13em] sm:tracking-[0.24em] text-amber-400 mt-0.5 sm:mt-1 whitespace-nowrap">
                REAL ESTATE GROUP
              </span>
            </div>
          </a>

          {/* Desktop Action Buttons & Utility Links */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {cityDropdown}
            <button
              onClick={onOpenInsights}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-amber-400 hover:bg-slate-900/60 transition cursor-pointer"
            >
              Guides
            </button>
            <button
              onClick={onOpenCalculator}
              className="header-emi-btn flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold text-amber-300 bg-amber-500/15 border border-amber-400/50 hover:bg-amber-500/25 shadow-sm transition cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>EMI Calc</span>
            </button>

            <button
              onClick={onOpenPartnerModal}
              className="px-3 py-2 rounded-xl text-xs font-bold text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 transition cursor-pointer"
            >
              Partner Desk
            </button>
          </div>

          {/* Mobile Actions (City Selector + Menu) */}
          <div className="lg:hidden flex items-center gap-1.5 shrink-0">
            {cityDropdown}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        </div>
      </div>

      {/* Full-Width Edge-to-Edge Category Navigation Bar Below Logo */}
      <div className="category-bar-wrapper category-mobile-strip w-full border-t border-slate-800/80 bg-slate-950/95">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <nav className="category-bar flex items-center justify-start lg:justify-center gap-2 overflow-x-auto lg:overflow-visible no-scrollbar py-1.5 px-1.5 sm:px-1">
            {navCategories.map((item) => {
              const subs = categorySubMap[item.id] || [];
              const hasSubs = subs.length > 0;
              const isDropdownOpen = openDropdown === item.id;
              const isActive = activeCategory === item.id;

              return (
                <div
                  key={item.id}
                  className="relative shrink-0"
                  onMouseEnter={() => hasSubs && setOpenDropdown(item.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    onClick={(e) => {
                      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                        e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                      }
                      onSelectCategory(item.id, 'all', subs.length === 0);
                      if (hasSubs) {
                        setOpenDropdown(isDropdownOpen ? null : item.id);
                      } else {
                        setOpenDropdown(null);
                      }
                    }}
                    className={`category-btn px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold whitespace-nowrap transition-all duration-150 active:scale-95 active:bg-[#d4a13e] active:text-slate-950 active:border-[#8f6315] cursor-pointer flex items-center gap-1 border ${
                      isActive
                        ? 'category-btn-active bg-gradient-to-r from-[#e2b456] via-[#c89432] to-[#aa761d] text-slate-950 border-[#8f6315] font-extrabold shadow-lg shadow-amber-900/25 ring-2 ring-[#c89432]/45'
                        : 'bg-slate-900/80 text-slate-200 border-slate-800 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasSubs && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isDropdownOpen
                            ? isActive
                              ? 'rotate-180'
                              : 'rotate-180 text-amber-400'
                            : 'opacity-80'
                        }`}
                      />
                    )}
                  </button>

                  {/* Area Subcategory Dropdown (Desktop) */}
                  {hasSubs && isDropdownOpen && (
                    <div className="hidden lg:block absolute left-0 top-full pt-1.5 w-64 z-50">
                      <div className="bg-[#180e09] border border-amber-500/35 rounded-2xl shadow-2xl p-2 space-y-1 backdrop-blur-xl">
                        <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-400/80 border-b border-amber-500/15 mb-1">
                          Select {item.label} Area
                        </div>
                        <button
                          onClick={() => {
                            onSelectCategory(item.id, 'all', true);
                            setOpenDropdown(null);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center justify-between cursor-pointer ${
                            activeCategory === item.id && activeSubCategory === 'all'
                              ? 'bg-amber-500 text-slate-950 font-bold'
                              : 'text-slate-200 hover:bg-amber-500/15 hover:text-amber-300'
                          }`}
                        >
                          <span>All {item.label}</span>
                          <span className="text-[10px] opacity-75">
                            {subs.reduce((acc, s) => acc + s.count, 0)}
                          </span>
                        </button>
                        {subs.map((sub) => (
                          <button
                            key={sub.name}
                            onClick={() => {
                              onSelectCategory(item.id, sub.name, true);
                              setOpenDropdown(null);
                            }}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center justify-between gap-2 cursor-pointer ${
                              activeCategory === item.id && activeSubCategory === sub.name
                                ? 'bg-amber-500 text-slate-950 font-bold'
                                : 'text-slate-200 hover:bg-amber-500/15 hover:text-amber-300'
                            }`}
                          >
                            <span className="flex items-center gap-1.5 truncate">
                              <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                              <span className="truncate">{sub.name}</span>
                            </span>
                            <span
                              className={`text-[10px] px-1.5 py-0.5 rounded-full shrink-0 ${
                                activeCategory === item.id && activeSubCategory === sub.name
                                  ? 'bg-slate-950/20 text-slate-950'
                                  : 'bg-slate-900 text-amber-400'
                              }`}
                            >
                              {sub.count}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Show Area Subcategory chips directly on mobile when a category with areas (like Farmhouses) is tapped */}
        {activeCategory !== 'all' && (categorySubMap[activeCategory] || []).length > 0 && (
          <div className="lg:hidden px-3 pb-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-bold uppercase text-amber-400 shrink-0 mr-1">Area:</span>
            <button
              onClick={() => onSelectCategory(activeCategory, 'all', true)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap cursor-pointer shrink-0 ${
                activeSubCategory === 'all'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-slate-900 text-slate-400 border border-slate-800'
              }`}
            >
              All
            </button>
            {(categorySubMap[activeCategory] || []).map((sub) => (
              <button
                key={sub.name}
                onClick={() => onSelectCategory(activeCategory, sub.name, true)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap cursor-pointer shrink-0 flex items-center gap-1 ${
                  activeSubCategory === sub.name
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-900 text-slate-200 border border-slate-800'
                }`}
              >
                <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                <span>{sub.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-2 animate-in slide-in-from-top duration-200">
          <div className="category-drawer-grid grid grid-cols-2 gap-2 mb-3">
            {navCategories.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onSelectCategory(item.id, 'all', true);
                  setMobileMenuOpen(false);
                }}
                className={`category-btn p-2.5 rounded-xl text-xs font-semibold text-left transition active:scale-95 active:bg-[#d4a13e] active:text-slate-950 cursor-pointer ${
                  activeCategory === item.id
                    ? 'category-btn-active bg-gradient-to-r from-[#e2b456] via-[#c89432] to-[#aa761d] text-slate-950 font-extrabold ring-2 ring-[#c89432]/45'
                    : 'bg-slate-800/80 text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {activeCategory !== 'all' && (categorySubMap[activeCategory] || []).length > 0 && (
            <div className="pb-3 border-b border-slate-800 space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 px-1">
                Filter by Area Subcategory:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(categorySubMap[activeCategory] || []).map((sub) => (
                  <button
                    key={sub.name}
                    onClick={() => {
                      onSelectCategory(activeCategory, sub.name, true);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                      activeSubCategory === sub.name
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-300 border border-slate-700'
                    }`}
                  >
                    {sub.name} ({sub.count})
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenInsights();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 text-center text-xs font-semibold bg-slate-800 rounded-xl text-amber-300 cursor-pointer"
            >
              Area Research Guides & Blogs
            </button>
            <button
              onClick={() => {
                onOpenCalculator();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 text-center text-xs font-semibold bg-slate-800 rounded-xl text-sky-400 cursor-pointer"
            >
              Loan / EMI Calculator
            </button>
            <button
              onClick={() => {
                onOpenPartnerModal();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 text-center text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-xl cursor-pointer"
            >
              List Land / Colonizer Partner Desk
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
