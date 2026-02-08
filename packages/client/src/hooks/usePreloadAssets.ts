import { useState, useEffect } from 'react';

/** Preloads image URLs and returns loading state */
export function usePreloadAssets(urls: string[]) {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (urls.length === 0) {
      setLoaded(true);
      setProgress(1);
      return;
    }

    let count = 0;

    const promises = urls.map(
      (url) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => {
            count++;
            setProgress(count / urls.length);
            resolve();
          };
          img.onerror = () => {
            count++;
            setProgress(count / urls.length);
            resolve(); // Don't block on failed loads
          };
          img.src = url;
        }),
    );

    Promise.all(promises).then(() => setLoaded(true));
  }, [urls]);

  return { loaded, progress };
}
