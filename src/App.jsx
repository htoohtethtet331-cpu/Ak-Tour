import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import ParticleCanvas from './components/ParticleCanvas';
import HeroSection from './components/HeroSection';
import VisaSection from './components/VisaSection';
import PassportAndAirTicketSections from './components/PassportAndAirTicketSections';
import VisaFeesProcessSection from './components/VisaFeesProcessSection';
import ServicesSection from './components/ServicesSection';
import TelegramFeedSection from './components/TelegramFeedSection';
import OfficesSection from './components/OfficesSection';
import Footer from './components/Footer';
import { INITIAL_TELEGRAM_POSTS } from './data/akTourData';
import { fetchTelegramChannelPosts } from './services/telegramService';

gsap.registerPlugin(ScrollTrigger);

const LANG_STORAGE_KEY = 'ak_tour_lang';

export default function App() {
  const logoSlotRef = useRef(null);
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(LANG_STORAGE_KEY) || 'my';
    } catch (_) {
      return 'my';
    }
  });
  const [selectedVisaId, setSelectedVisaId] = useState('dubai');
  const [activePage, setActivePage] = useState(() =>
    window.location.hash === '#news' || window.location.pathname === '/news'
      ? 'news'
      : 'home'
  );
  const [posts, setPosts] = useState(INITIAL_TELEGRAM_POSTS);
  const [isNewsTransitionLoading, setIsNewsTransitionLoading] = useState(false);

  const handleToggleLang = useCallback((nextLang) => {
    setLang(nextLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch (_) {
      // ignore
    }
  }, []);

  const syncTelegramChannel = useCallback(async () => {
    try {
      const result = await fetchTelegramChannelPosts();
      if (result && Array.isArray(result.posts) && result.posts.length > 0) {
        setPosts(result.posts);
      }
    } catch (_) {
      // Keep existing posts silently
    }
  }, []);

  useEffect(() => {
    syncTelegramChannel();
    const timer = setInterval(() => {
      syncTelegramChannel();
    }, 10000);
    return () => clearInterval(timer);
  }, [syncTelegramChannel]);

  const triggerNewsLoaderTransition = useCallback(() => {
    setIsNewsTransitionLoading(true);
    const timer = setTimeout(() => {
      setIsNewsTransitionLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleLocationChange = () => {
      if (
        window.location.hash === '#news' ||
        (window.location.pathname === '/news' && !window.location.hash)
      ) {
        setActivePage('news');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        triggerNewsLoaderTransition();
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, [triggerNewsLoaderTransition]);

  const handleNavigateNews = useCallback(() => {
    setActivePage('news');
    window.history.pushState(null, '', '/#news');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    triggerNewsLoaderTransition();
    syncTelegramChannel();
  }, [syncTelegramChannel, triggerNewsLoaderTransition]);

  const handleNavigateHomeSection = useCallback((sectionId = 'home') => {
    setActivePage('home');
    window.history.pushState(null, '', `/#${sectionId}`);
    setTimeout(() => {
      ScrollTrigger.refresh();
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  }, []);

  return (
    <>
      <Navbar
        slotRef={logoSlotRef}
        lang={lang}
        onToggleLang={handleToggleLang}
        activePage={activePage}
        onNavigateHomeSection={handleNavigateHomeSection}
        onNavigateNews={handleNavigateNews}
      />

      <ParticleCanvas
        slotRef={logoSlotRef}
        visible={activePage === 'home'}
        selectedVisaId={selectedVisaId}
      />

      <main>
        {activePage === 'home' ? (
          <>
            <HeroSection
              lang={lang}
              selectedVisaId={selectedVisaId}
              onSelectVisa={setSelectedVisaId}
              onNavigateNews={handleNavigateNews}
            />
            <VisaSection
              lang={lang}
              selectedVisaId={selectedVisaId}
              onSelectVisa={setSelectedVisaId}
            />
            <PassportAndAirTicketSections lang={lang} />
            <VisaFeesProcessSection lang={lang} />
            <ServicesSection lang={lang} />
            <OfficesSection lang={lang} />
          </>
        ) : (
          <TelegramFeedSection
            lang={lang}
            posts={posts}
            isTransitionLoading={isNewsTransitionLoading}
            onBackHome={() => handleNavigateHomeSection('home')}
            onNavigateOffices={() => handleNavigateHomeSection('offices')}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onNavigateHomeSection={handleNavigateHomeSection}
        onNavigateNews={handleNavigateNews}
      />
    </>
  );
}
