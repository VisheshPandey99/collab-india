import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// Fires Meta Pixel PageView on client-side React Router navigation.
// Skips the initial mount because index.html already sends the first PageView.
export default function MetaPixelTracker() {
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
  }, [pathname]);

  return null;
}
