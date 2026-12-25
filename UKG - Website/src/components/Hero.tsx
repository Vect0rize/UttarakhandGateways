import React from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { isNativeAndroidApp } from '../config/apiConfig';
import { UKGSurakshaIcon } from './UKGSurakshaIcon';
import { HeroSantaHat, HeroTextSnowCap, InteractiveChristmasTree } from './ChristmasTheme';

interface HeroProps {
  onSellClick: () => void;
  onRentalClick?: () => void;
  isRentActive?: boolean;
  onBuyClick?: () => void;
  onRentClick?: () => void;
  onExploreClick?: () => void;
  onContactClick?: () => void;
  onPostRequirementClick?: () => void;
  onAssuranceClick?: () => void;
  searchBarSlot?: React.ReactNode;
}

export const Hero: React.FC<HeroProps> = ({
  onSellClick,
  onBuyClick,
  onRentClick,
  onExploreClick,
  onContactClick,
  onAssuranceClick,
  searchBarSlot,
}) => {
  const { isHindi } = useLanguage();

  return (
    <section 
      id="hero" 
      className="relative flex flex-col justify-center items-center text-center pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-visible transition-colors"
    >
      {/* Solid Color Backdrop: Oaken Chalk Ivory in Light Mode & Deep Forest Evergreen in Dark Mode */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#eaece8] via-[#f2f3f0] to-[#f1f2ef] dark:from-[#0E3A2B] dark:via-[#082F21] dark:to-[#032D1F] z-0 overflow-hidden" />

      {/* Main Hero Content Container */}
      <div className="relative z-30 max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center w-full">
        
        {/* Hero Title: Festive Decorated Wordmark + Interactive Twinkling Christmas Tree */}
        <div className="relative w-full flex flex-col items-center pt-5 sm:pt-7">
          <h1 className="font-serif-luxury text-[24px] min-[375px]:text-[28px] sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-[0.025em] text-[#0E3A2B] dark:text-[#F4F3EF] drop-shadow-md leading-tight text-center flex items-center justify-center gap-1.5 sm:gap-3 whitespace-nowrap">
            <span className="relative inline-block">
              <HeroSantaHat />
              <HeroTextSnowCap variant="left" />
              Uttarakhand
            </span>
            <span className="relative inline-block italic text-[#AA8F7C] dark:text-[#C2A691]">
              <HeroTextSnowCap variant="right" />
              Gateways
            </span>
            <InteractiveChristmasTree />
          </h1>
        </div>

        {/* Text "REAL ESTATE" with circles on both sides */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 my-2.5 sm:my-3 mx-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0E3A2B] dark:bg-[#AA8F7C] shrink-0 shadow-xs" />
          
          <span className="font-cinzel tracking-[0.3em] sm:tracking-[0.4em] text-[11px] sm:text-xs md:text-sm font-extrabold text-[#0E3A2B] dark:text-[#D4B9A6] uppercase whitespace-nowrap px-1">
            {isHindi ? 'रियल एस्टेट' : 'REAL ESTATE'}
          </span>

          <span className="w-1.5 h-1.5 rounded-full bg-[#0E3A2B] dark:bg-[#AA8F7C] shrink-0 shadow-xs" />
        </div>

        {/* Subtitle Tagline (Semantic H2 for SEO hierarchy) */}
        <div className="w-full max-w-3xl mx-auto mb-4 sm:mb-5 px-3 sm:px-4 relative z-20">
          <h2 className="font-serif-luxury italic text-base sm:text-xl md:text-2xl lg:text-[26px] text-[#0E3A2B] dark:text-[#F4F3EF] font-medium leading-tight tracking-wide text-center drop-shadow-xs">
            {isHindi ? 'पहाड़ों में आपके सपनों का आशियाना' : 'Your Gateway To Mountains'}
          </h2>
        </div>

        {/* CTA Buttons Sequence: Buy, Rent, Post Ad (with SELL pill & hanging FREE sign) */}
        <div className="flex flex-row items-center justify-center gap-2.5 sm:gap-3 w-full max-w-md mb-9 sm:mb-10 relative z-30">
          {/* 1. Buy */}
          <a
            id="hero-buy-btn"
            href="/buy"
            onClick={(e) => {
              if (!e.ctrlKey && !e.metaKey && e.button === 0) {
                e.preventDefault();
                const action = onBuyClick || onExploreClick || onContactClick;
                if (action) action();
              }
            }}
            className="flex-1 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#0E3A2B] via-[#134232] to-[#0C3628] hover:from-[#0C3628] hover:to-[#032D1F] text-[#F4F3EF] font-extrabold text-sm sm:text-base shadow-lg shadow-[#032D1F]/30 border border-[#AA8F7C]/40 hover:scale-[1.03] active:scale-95 transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#AA8F7C] whitespace-nowrap"
          >
            <span>{isHindi ? 'खरीदें' : 'Buy'}</span>
            <span className="hidden md:inline">{isHindi ? ' प्रॉपर्टी' : ' Property'}</span>
          </a>

          {/* 2. Rent */}
          <a
            id="hero-rent-btn"
            href="/rent"
            onClick={(e) => {
              if (!e.ctrlKey && !e.metaKey && e.button === 0 && onRentClick) {
                e.preventDefault();
                onRentClick();
              }
            }}
            className="flex-1 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#32463D] via-[#2A382B] to-[#1D2C22] hover:from-[#2A382B] hover:to-[#122018] text-[#F4F3EF] font-extrabold text-sm sm:text-base border border-[#AA8F7C]/35 hover:border-[#C2A691]/60 shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#AA8F7C] whitespace-nowrap"
          >
            <span>{isHindi ? 'किराया' : 'Rent'}</span>
            <span className="hidden md:inline">{isHindi ? ' प्रॉपर्टी' : ' Property'}</span>
          </a>

          {/* 3. Post Ad (with small FREE mark) */}
          <a
            id="hero-post-ad-btn"
            href="/list"
            onClick={(e) => {
              if (!e.ctrlKey && !e.metaKey && e.button === 0 && onSellClick) {
                e.preventDefault();
                onSellClick();
              }
            }}
            className="relative flex-1 px-3 sm:px-6 py-3 sm:py-3.5 rounded-full font-extrabold text-xs sm:text-base border shadow-md backdrop-blur-md hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 focus:outline-none focus:ring-2 bg-[#F4F4F1]/95 dark:bg-[#0C3628] hover:bg-white dark:hover:bg-[#134433] text-[#0E3A2B] dark:text-[#F4F3EF] border-[#CDD6D0] dark:border-[#AA8F7C]/40 hover:border-[#AA8F7C] focus:ring-[#AA8F7C] whitespace-nowrap"
            title={isHindi ? 'विज्ञापन पोस्ट करें' : 'Post Ad'}
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.8] shrink-0 text-[#0E3A2B] dark:text-[#C2A691]" aria-hidden="true" />
            <span className="leading-none">{isHindi ? 'विज्ञापन दें' : 'Post Ad'}</span>
            <span
              className="inline-flex items-center justify-center h-[19px] px-2 rounded-full bg-[#C2A691] text-[#032D1F] text-[9.5px] sm:text-[10px] font-black leading-none uppercase tracking-[0.08em] shadow-xs whitespace-nowrap"
              style={{ textIndent: isHindi ? '0' : '0.08em' }}
            >
              {isHindi ? 'बेचें' : 'SELL'}
            </span>

            {/* Hanging FREE Signboard */}
            <span
              aria-hidden="true"
              className="ukg-hanging-sign pointer-events-none absolute top-[calc(100%-1px)] right-4 sm:right-5 flex flex-col items-center z-20"
            >
              <svg width="34" height="9" viewBox="0 0 34 9" fill="none" className="block -mb-[1px]">
                <circle cx="8" cy="1.5" r="1.3" fill="#E5C158" />
                <circle cx="26" cy="1.5" r="1.3" fill="#E5C158" />
                <line x1="8" y1="2.2" x2="7" y2="9" stroke="#C2A691" strokeWidth="1.15" strokeLinecap="round" />
                <line x1="26" y1="2.2" x2="27" y2="9" stroke="#C2A691" strokeWidth="1.15" strokeLinecap="round" />
              </svg>
              <span
                className="relative inline-flex items-center justify-center h-[17px] px-2.5 rounded-[4px] bg-gradient-to-b from-[#F8E496] via-[#E5C158] to-[#C2A691] border border-[#7E603A]/60 shadow-[0_5px_12px_rgba(0,0,0,0.38)] text-[#032D1F] text-[8.5px] sm:text-[9px] font-black uppercase tracking-[0.14em] leading-none whitespace-nowrap"
                style={{ textIndent: isHindi ? '0' : '0.14em' }}
              >
                <span className="absolute top-[1.5px] left-[3.5px] w-[2.5px] h-[2.5px] rounded-full bg-[#4A3519]/70" />
                <span className="absolute top-[1.5px] right-[3.5px] w-[2.5px] h-[2.5px] rounded-full bg-[#4A3519]/70" />
                {isHindi ? 'फ्री' : 'FREE'}
              </span>
            </span>
          </a>
        </div>

        {/* Small Menu (Locations & Property Type dropboxes) & Search Bar below */}
        {searchBarSlot && (
          <div className="w-full mb-2.5 sm:mb-3 relative z-40">
            {searchBarSlot}
          </div>
        )}

        {/* UKG Suraksha Info Button Below Search Bar */}
        <div className="w-full max-w-2xl mx-auto flex justify-center mt-3.5 sm:mt-4 mb-2 relative z-30">
          <a
            id="hero-ukg-assurance-btn"
            href="/ukg-assurance"
            onClick={(e) => {
              if (!e.ctrlKey && !e.metaKey && e.button === 0 && onAssuranceClick) {
                e.preventDefault();
                onAssuranceClick();
              }
            }}
            className="group w-full sm:w-auto sm:min-w-[460px] flex items-center justify-between gap-2.5 sm:gap-3 px-3 sm:px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#082A1E] via-[#0E3A2B] to-[#0A3123] dark:from-[#062117] dark:via-[#0D3829] dark:to-[#08291D] hover:from-[#0B3325] hover:via-[#124534] hover:to-[#0E3A2B] text-[#FAF9F6] border border-[#E5C158]/60 hover:border-[#F5DC7E] shadow-lg shadow-[#032D1F]/20 hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-300 cursor-pointer no-underline text-left"
            title={
              isHindi
                ? 'यूकेजी सुरक्षा: खरीदने से पहले प्रॉपर्टी दस्तावेज़ और साइट की जांच'
                : 'UKG Suraksha: Verify Property Documents & Site Before You Buy'
            }
          >
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#061D15] border border-[#E5C158]/45 flex items-center justify-center shadow-xs shrink-0">
                <UKGSurakshaIcon className="w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]" title="UKG Suraksha" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="text-[13.5px] sm:text-[15px] leading-none font-black tracking-wide text-white whitespace-nowrap">
                    {isHindi ? 'यूकेजी सुरक्षा' : 'UKG Suraksha'}
                  </span>
                  <span className="inline-flex items-center justify-center h-[18px] pl-[calc(0.45rem+0.08em)] pr-[0.45rem] rounded-full bg-[#E5C158]/20 border border-[#E5C158]/55 text-[8.5px] sm:text-[9px] font-extrabold uppercase tracking-[0.08em] leading-none text-[#F5DC7E] shrink-0 whitespace-nowrap">
                    {isHindi ? 'वेरीफाइड' : 'Verified'}
                  </span>
                </div>
                <p className="text-[10.5px] sm:text-[11px] text-emerald-100/90 font-medium leading-snug truncate mt-1">
                  {isHindi
                    ? 'खरीदने से पहले दस्तावेज़ व साइट जांच कराएं'
                    : 'Verify Documents & Site Before You Buy'}
                </p>
              </div>
            </div>

            <span className="shrink-0 inline-flex items-center justify-center gap-1 h-[30px] sm:h-[32px] px-2.5 sm:px-3 rounded-xl bg-gradient-to-r from-[#F5DC7E] to-[#C2A691] group-hover:brightness-105 text-[#032D1F] text-[10.5px] sm:text-[11px] font-extrabold leading-none shadow-xs transition-all whitespace-nowrap">
              <span>{isHindi ? 'जानें' : 'Explore'}</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </a>
        </div>

      </div>

      {/* Stylized Mountain Geometric Bottom Divider - positioned behind dropdowns */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none overflow-hidden leading-none">
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="relative block w-full h-8 sm:h-12 text-[#f1f2ef] dark:text-[#032D1F] fill-current"
        >
          <path d="M0,0 L150,60 L300,10 L450,75 L600,20 L750,80 L900,15 L1050,65 L1200,5 L1200,120 L0,120 Z" />
        </svg>
      </div>

    </section>
  );
};
