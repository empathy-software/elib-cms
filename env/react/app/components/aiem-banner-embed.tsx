import { useEffect, useRef } from 'react';

type Props = {
  url: string;
};

declare global {
  interface Window {
    renderAiEmBanner?: (mount: HTMLElement) => void;
  }
}

export default function AiEmBannerEmbed({ url }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = ref.current;
    if (!mount) return;

    const script = document.createElement('script');
    script.src = url;
    script.async = true;

    script.onload = () => {
      console.log('banner.js loaded');
      console.log('render function:', window.renderAiEmBanner);

      if (window.renderAiEmBanner) {
        window.renderAiEmBanner(mount);
      }
    };

    script.onerror = () => {
      console.error('banner.js failed to load');
    };

    document.body.appendChild(script);

    return () => {
      script.remove();
      mount.innerHTML = '';
    };
  }, [url]);

  return <div ref={ref} style={{ minHeight: '90px' }} />;
}
