import { useState, useEffect } from 'react';
import { SmoothScrollProvider } from './components/layout/SmoothScrollProvider';
import { ScrollContainer } from './components/layout/ScrollContainer';
import { Hero } from './components/content/Hero';
import { AssemblyStage } from './components/assembly/AssemblyStage';
import { ArtistBio } from './components/content/ArtistBio';
import { Gallery } from './components/content/Gallery';
import { Contact } from './components/content/Contact';
import { Footer } from './components/content/Footer';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { usePreloadAssets } from './hooks/usePreloadAssets';

// No images to preload yet — asset URLs will go here when provided
const ASSET_URLS: string[] = [];

export default function App() {
  const { loaded, progress } = usePreloadAssets(ASSET_URLS);
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    if (loaded) {
      // Keep loading screen for a short fade-out
      const timer = setTimeout(() => setShowLoading(false), 600);
      return () => clearTimeout(timer);
    }
  }, [loaded]);

  return (
    <SmoothScrollProvider>
      <LoadingScreen progress={progress} visible={showLoading} />

      <ScrollContainer>
        {/* Hero section */}
        <Hero />

        {/* Main animation — pinned for 800vh of scroll */}
        <AssemblyStage />

        {/* Content sections after animation */}
        <ArtistBio />
        <Gallery />
        <Contact />
        <Footer />
      </ScrollContainer>
    </SmoothScrollProvider>
  );
}
