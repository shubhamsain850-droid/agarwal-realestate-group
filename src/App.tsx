import { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PropertyCard } from './components/PropertyCard';
import { PropertyDetailPage } from './components/PropertyDetailPage';
import { AiAssistant } from './components/AiAssistant';
import { EmiCalculator } from './components/EmiCalculator';
import { MarketGuide } from './components/MarketGuide';
import { BlogSection } from './components/BlogSection';
import { BlogReaderPage } from './components/BlogReaderPage';
import { PartnerSection } from './components/PartnerSection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { ThemeSelectorModal } from './components/ThemeSelectorModal';
import { InfoPage, type InfoPageKind } from './components/InfoPage';
import { PROPERTIES_DATA } from './data/properties';
import type { ProjectCity, Property, PropertyCategory } from './types/property';
import { FLAGSHIP_BLOGS, type BlogArticle } from './data/blogs';
import { Building, MapPin } from 'lucide-react';

const PROPERTY_SLUG_MAP: Record<string, string> = {
  'ds-enclave': 'prop-plot-balawala-ds-enclave',
  'weekend-farms': 'prop-farmhouse-hirapura-weekend-farms'
};

const getPropertySlug = (prop: Property): string => {
  const entry = Object.entries(PROPERTY_SLUG_MAP).find(([, id]) => id === prop.id);
  return entry ? entry[0] : prop.id;
};

const getInitialRouteState = () => {
  if (typeof window === 'undefined') {
    return { city: 'Jaipur' as ProjectCity, category: 'all' as PropertyCategory | 'all', property: null as Property | null, blog: null as BlogArticle | null };
  }
  const params = new URLSearchParams(window.location.search);
  const propParam = params.get('property');
  const blogParam = params.get('blog');
  const catParam = params.get('category') as PropertyCategory | 'all' | null;
  const cityParam = params.get('city')?.toLowerCase();

  const matchedProp = propParam
    ? PROPERTIES_DATA.find((p) => p.id === propParam || p.id === PROPERTY_SLUG_MAP[propParam]) || null
    : null;
  const matchedBlog = blogParam
    ? FLAGSHIP_BLOGS.find((b) => b.slug === blogParam || b.id === blogParam) || null
    : null;
  const validCategories: (PropertyCategory | 'all')[] = ['all', 'plot', 'villa', 'farmhouse', 'commercial', 'land', 'hotel-resort', 'apartment'];
  const matchedCat = catParam && validCategories.includes(catParam) ? catParam : 'all';
  const requestedCity: ProjectCity = cityParam === 'mumbai' ? 'Mumbai' : 'Jaipur';

  return { city: matchedProp?.city || requestedCity, category: matchedCat, property: matchedProp, blog: matchedBlog };
};

export function App() {
  const pageForPath: Record<string, InfoPageKind> = {
    '/about': 'about',
    '/privacy-policy': 'privacy-policy',
    '/contact': 'contact'
  };
  const infoPage = typeof window !== 'undefined' ? pageForPath[window.location.pathname.replace(/\/$/, '')] : undefined;
  const initialRoute = useMemo(getInitialRouteState, []);
  const [activeCity, setActiveCity] = useState<ProjectCity>(initialRoute.city);
  const [activeCategory, setActiveCategory] = useState<PropertyCategory | 'all'>(initialRoute.category);
  const [activeSubCategory, setActiveSubCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(initialRoute.property);
  const [selectedBlog, setSelectedBlog] = useState<BlogArticle | null>(initialRoute.blog);
  const [showCalculator, setShowCalculator] = useState(false);
  const [showPartnerModal, setShowPartnerModal] = useState(false);

  const syncUrlParams = (updates: { property?: Property | null; blog?: BlogArticle | null; category?: PropertyCategory | 'all'; city?: ProjectCity }) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.delete('property');
    url.searchParams.delete('blog');
    url.searchParams.delete('category');
    url.searchParams.delete('city');
    const city = updates.property?.city || updates.city || activeCity;
    if (city !== 'Jaipur') url.searchParams.set('city', city.toLowerCase());
    if (updates.property) {
      url.searchParams.set('property', getPropertySlug(updates.property));
    } else if (updates.blog) {
      url.searchParams.set('blog', updates.blog.slug);
    } else if (updates.category && updates.category !== 'all') {
      url.searchParams.set('category', updates.category);
    }
    window.history.replaceState({}, '', url.toString());
  };

  const handleCategoryChange = (
    cat: PropertyCategory | 'all',
    subCategory: string = 'all',
    shouldScroll: boolean = false
  ) => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      const params = new URLSearchParams();
      if (activeCity !== 'Jaipur') params.set('city', activeCity.toLowerCase());
      if (cat !== 'all') params.set('category', cat);
      const query = params.toString();
      const destination = query ? `/?${query}` : '/';
      window.location.assign(destination);
      return;
    }
    setSelectedProperty(null);
    setSelectedBlog(null);
    setActiveCategory(cat);
    setActiveSubCategory(subCategory);
    syncUrlParams({ category: cat });
    if (shouldScroll) {
      setTimeout(() => scrollToSection('properties'), 60);
    }
  };

  const handleCityChange = (city: ProjectCity) => {
    if (city === activeCity) return;
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.location.assign(city === 'Jaipur' ? '/' : `/?city=${city.toLowerCase()}`);
      return;
    }
    setActiveCity(city);
    setActiveCategory('all');
    setActiveSubCategory('all');
    setSelectedLocation('all');
    setSearchQuery('');
    setSelectedProperty(null);
    setSelectedBlog(null);
    syncUrlParams({ city, category: 'all' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPropertyFullPage = (prop: Property, jumpToVisit: boolean = false) => {
    setSelectedBlog(null);
    setSelectedProperty(prop);
    syncUrlParams({ property: prop });
    if (jumpToVisit) {
      setTimeout(() => scrollToSection('book-visit-section'), 120);
    }
  };

  const openBlogReader = (article: BlogArticle) => {
    setSelectedProperty(null);
    setSelectedBlog(article);
    syncUrlParams({ blog: article });
  };

  const closeDetailView = () => {
    setSelectedProperty(null);
    setSelectedBlog(null);
    syncUrlParams({ category: activeCategory });
  };

  const openInsightsSection = () => {
    setSelectedProperty(null);
    setSelectedBlog(null);
    syncUrlParams({ category: activeCategory });
    setTimeout(() => scrollToSection('insights'), 60);
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveSubCategory('all');
    setSelectedLocation('all');
    setSearchQuery('');
    syncUrlParams({ category: 'all' });
  };

  // Location / Area Subcategories for the active category
  const availableSubCategories = useMemo(() => {
    const matchingCategoryProps = PROPERTIES_DATA.filter(
      (prop) => prop.city === activeCity && (activeCategory === 'all' || prop.category === activeCategory)
    );
    const counts = new Map<string, number>();
    matchingCategoryProps.forEach((prop) => {
      if (prop.subCategory) {
        counts.set(prop.subCategory, (counts.get(prop.subCategory) || 0) + 1);
      }
    });
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [activeCity, activeCategory]);

  // Filtered properties
  const filteredProperties = useMemo(() => {
    return PROPERTIES_DATA.filter((prop) => {
      if (prop.city !== activeCity) return false;
      // Category match
      if (activeCategory !== 'all' && prop.category !== activeCategory) {
        return false;
      }
      // Subcategory (Area / Location) match
      if (activeSubCategory !== 'all' && prop.subCategory !== activeSubCategory) {
        return false;
      }
      // Location match
      if (selectedLocation !== 'all' && !prop.subLocation.toLowerCase().includes(selectedLocation.toLowerCase()) && !prop.location.toLowerCase().includes(selectedLocation.toLowerCase())) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = prop.title.toLowerCase().includes(query);
        const matchesLocation = prop.location.toLowerCase().includes(query);
        const matchesSub = prop.subLocation.toLowerCase().includes(query);
        const matchesSubCat = (prop.subCategory || '').toLowerCase().includes(query);
        const matchesApproval = prop.approvalStatus.toLowerCase().includes(query);
        const matchesDesc = prop.description.toLowerCase().includes(query);
        const matchesHighlights = prop.highlights.some((h) => h.toLowerCase().includes(query));
        const matchesAmenities = prop.amenities.some((a) => a.toLowerCase().includes(query));
        const matchesEcosystem = prop.nearbyEcosystem
          ? [
              ...prop.nearbyEcosystem.localityAndCivic,
              ...prop.nearbyEcosystem.healthcare,
              ...prop.nearbyEcosystem.hospitalityAndLeisure,
              ...prop.nearbyEcosystem.educationAndConveniences
            ].some((item) => item.toLowerCase().includes(query))
          : false;
        if (
          !matchesTitle &&
          !matchesLocation &&
          !matchesSub &&
          !matchesSubCat &&
          !matchesApproval &&
          !matchesDesc &&
          !matchesHighlights &&
          !matchesAmenities &&
          !matchesEcosystem
        ) {
          return false;
        }
      }
      return true;
    });
  }, [activeCity, activeCategory, activeSubCategory, selectedLocation, searchQuery]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const triggerAiCall = () => {
    const trigger = document.querySelector('button[title="Start Call"]') as HTMLButtonElement;
    if (trigger) {
      trigger.click();
    } else {
      const floatBtn = document.querySelector('.group.relative') as HTMLButtonElement;
      if (floatBtn) floatBtn.click();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-slate-950 pb-16 lg:pb-0 transition-colors duration-300">
      {/* Navigation */}
      <Navbar
        activeCity={activeCity}
        onSelectCity={handleCityChange}
        activeCategory={activeCategory}
        activeSubCategory={activeSubCategory}
        onSelectCategory={handleCategoryChange}
        onOpenPartnerModal={() => setShowPartnerModal(true)}
        onOpenCalculator={() => setShowCalculator(true)}
        onOpenInsights={openInsightsSection}
      />

      {/* FULL-SCREEN BLOG READER, FULL-SCREEN PROPERTY DETAIL VIEW, OR MAIN HOME VIEW */}
      {infoPage ? (
        <InfoPage page={infoPage} />
      ) : selectedBlog ? (
        <BlogReaderPage
          article={selectedBlog}
          onBack={closeDetailView}
          onOpenProperty={(p) => openPropertyFullPage(p)}
        />
      ) : selectedProperty ? (
        <PropertyDetailPage
          property={selectedProperty}
          onBack={closeDetailView}
        />
      ) : (
        <>
          {/* Hero Section */}
          <Hero
            activeCity={activeCity}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={activeCategory}
            selectedSubCategory={activeSubCategory}
            onSubCategoryChange={(sub) => {
              setActiveSubCategory(sub);
              if (sub !== 'all') {
                scrollToSection('properties');
              }
            }}
            availableSubCategories={availableSubCategories}
            selectedLocation={selectedLocation}
            onLocationChange={setSelectedLocation}
            onResetFilters={handleResetFilters}
            onSelectProperty={(p) => openPropertyFullPage(p)}
          />

          {/* Main Property Listings Section */}
          <main id="properties" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
            {/* Listings Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-slate-800/80 gap-3">
              <div>
                <h2 className="text-xl sm:text-3xl font-black text-white">
                  {activeCity} Properties
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Showing {filteredProperties.length} verified {filteredProperties.length === 1 ? 'property' : 'properties'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleResetFilters}
                  className="px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-semibold bg-slate-900 active:bg-slate-800 text-slate-300 border border-slate-800 transition cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            </div>

            {/* Location / Area Subcategory Filter Bar */}
            {availableSubCategories.length > 0 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  Area Subcategory:
                </span>
                <button
                  onClick={() => setActiveSubCategory('all')}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer border ${
                    activeSubCategory === 'all'
                      ? 'bg-gradient-to-r from-amber-500 to-[#df9b58] text-slate-950 border-amber-400 shadow-sm'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-amber-500/40 hover:text-white'
                  }`}
                >
                  All Areas
                </button>
                {availableSubCategories.map((sub) => (
                  <button
                    key={sub.name}
                    onClick={() => setActiveSubCategory(sub.name)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer border flex items-center gap-1.5 ${
                      activeSubCategory === sub.name
                        ? 'bg-gradient-to-r from-amber-500 to-[#df9b58] text-slate-950 border-amber-400 shadow-sm'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-amber-500/40 hover:text-white'
                    }`}
                  >
                    <span>{sub.name}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        activeSubCategory === sub.name
                          ? 'bg-slate-950/20 text-slate-950 font-extrabold'
                          : 'bg-slate-800 text-amber-400'
                      }`}
                    >
                      {sub.count}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Properties Grid */}
            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {filteredProperties.map((prop) => (
                  <PropertyCard
                    key={prop.id}
                    property={prop}
                    onSelect={(p) => openPropertyFullPage(p, false)}
                    onBookVisit={(p) => openPropertyFullPage(p, true)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-center border border-amber-500/20 max-w-xl mx-auto">
                <Building className="w-10 h-10 text-amber-400 mx-auto mb-3" />
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {PROPERTIES_DATA.some((property) => property.city === activeCity)
                    ? 'New Verified Projects Coming Soon'
                    : `${activeCity} Portfolio Coming Soon`}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 mb-5 leading-relaxed">
                  {PROPERTIES_DATA.some((property) => property.city === activeCity)
                    ? `Verified ${activeCategory === 'all' ? 'properties' : 'projects in this category'} in ${activeCity} are currently being onboarded. List your property with us to feature it here.`
                    : `Our ${activeCity} property portfolio is being prepared. Verified projects and their local areas will appear here as they go live.`}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {PROPERTIES_DATA.some((property) => property.city === activeCity) && (
                    <button
                      onClick={handleResetFilters}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#df9b58] text-slate-950 font-extrabold text-xs transition cursor-pointer"
                    >
                      View Live Projects
                    </button>
                  )}
                  <button
                    onClick={() => setShowPartnerModal(true)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs border border-amber-500/30 transition cursor-pointer"
                  >
                    List Your Property
                  </button>
                </div>
              </div>
            )}

          </main>

          {/* Local Area Growth & Investment Guide */}
          {activeCity === 'Jaipur' && <MarketGuide />}

          {/* Flagship SEO Research Blogs */}
          {activeCity === 'Jaipur' && <BlogSection onSelectBlog={openBlogReader} />}
        </>
      )}

      {/* Footer */}
      <Footer activeCity={activeCity} onSelectCategory={handleCategoryChange} />

      {/* Dedicated Partner Modal */}
      {showPartnerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="w-full max-w-4xl my-auto">
            <PartnerSection onClose={() => setShowPartnerModal(false)} />
          </div>
        </div>
      )}

      {/* Dedicated Calculator Modal */}
      {showCalculator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="w-full max-w-3xl my-auto">
            <EmiCalculator onClose={() => setShowCalculator(false)} />
          </div>
        </div>
      )}

      {/* Floating AI Voice & Chat Assistant (Pooja) */}
      <AiAssistant />

      {/* Real Estate Theme Selector Modal */}
      <ThemeSelectorModal />

      {/* Mobile Sticky Quick Action Bar */}
      <MobileBottomBar
        activeCity={activeCity}
        onOpenAiCall={triggerAiCall}
        onOpenCalculator={() => setShowCalculator(true)}
        onScrollToProperties={() => scrollToSection('properties')}
      />
    </div>
  );
}

export default App;
