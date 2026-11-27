import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { ContactReason } from './data/churchData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ChurchStoryGallerySection } from './components/ChurchStoryGallerySection';
import { FirstVisitGuideSection } from './components/FirstVisitGuideSection';
import { FourfoldGospelSection } from './components/FourfoldGospelSection';
import { PastoralQuotesSection } from './components/PastoralQuotesSection';
import { MinistriesSection } from './components/MinistriesSection';
import { EventsSection } from './components/EventsSection';
import { MediaBannerSection } from './components/MediaBannerSection';
import { DiscipleshipMaterialsSection } from './components/DiscipleshipMaterialsSection';
import { GenerositySection } from './components/GenerositySection';
import {
  LocationAndContactSection,
  type ContactPrefill,
} from './components/LocationAndContactSection';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { Footer } from './components/Footer';
import { WhatsAppFloatButton } from './components/WhatsAppFloatButton';
import { OverlayScrollbar } from './components/OverlayScrollbar';

export default function App() {
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const privacyTriggerRef = useRef<HTMLElement | null>(null);
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);

  useEffect(() => {
    const rawHash = window.location.hash.slice(1);
    if (!rawHash) return;

    let targetId = rawHash;
    try {
      targetId = decodeURIComponent(rawHash);
    } catch {
      targetId = rawHash;
    }

    let cancelled = false;
    const cancelAutoScroll = () => {
      cancelled = true;
    };

    const scrollToHash = () => {
      if (cancelled) return;
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    };

    window.addEventListener('wheel', cancelAutoScroll, { passive: true, once: true });
    window.addEventListener('touchstart', cancelAutoScroll, { passive: true, once: true });
    window.addEventListener('keydown', cancelAutoScroll, { passive: true, once: true });

    const rafId = window.requestAnimationFrame(scrollToHash);

    const onLoad = () => {
      scrollToHash();
    };
    if (document.readyState !== 'complete') {
      window.addEventListener('load', onLoad, { once: true });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('load', onLoad);
      window.removeEventListener('wheel', cancelAutoScroll);
      window.removeEventListener('touchstart', cancelAutoScroll);
      window.removeEventListener('keydown', cancelAutoScroll);
    };
  }, []);

  const handleOpenPrivacyPolicy = useCallback((triggerEl: HTMLElement | null) => {
    privacyTriggerRef.current = triggerEl;
    setPrivacyModalOpen(true);
  }, []);

  const handleClosePrivacyPolicy = useCallback(() => {
    setPrivacyModalOpen(false);
    window.requestAnimationFrame(() => {
      privacyTriggerRef.current?.focus();
    });
  }, []);

  const handleSelectContactPrefill = useCallback(
    (reason: ContactReason, message: string) => {
      setContactPrefill({
        reason,
        message,
        nonce: Date.now(),
      });
    },
    [],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF7F2] text-[#1C1917]">
        <Navbar />

        <main id="contenido-principal" tabIndex={-1} className="outline-none">
          <HeroSection />
          <ChurchStoryGallerySection />
          <FirstVisitGuideSection onOpenPrivacyPolicy={handleOpenPrivacyPolicy} />
          <FourfoldGospelSection />
          <PastoralQuotesSection />
          <MinistriesSection onSelectContactPrefill={handleSelectContactPrefill} />
          <EventsSection onSelectContactPrefill={handleSelectContactPrefill} />
          <MediaBannerSection />
          <DiscipleshipMaterialsSection
            onSelectContactPrefill={handleSelectContactPrefill}
          />
          <GenerositySection />
          <LocationAndContactSection
            prefill={contactPrefill}
            onOpenPrivacyPolicy={handleOpenPrivacyPolicy}
          />
        </main>

        <Footer onOpenPrivacyPolicy={handleOpenPrivacyPolicy} />
        <WhatsAppFloatButton />
        <OverlayScrollbar />

        <PrivacyPolicyModal
          isOpen={privacyModalOpen}
          onClose={handleClosePrivacyPolicy}
        />
      </div>
    </MotionConfig>
  );
}
