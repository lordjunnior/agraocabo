import { useEffect } from 'react';

export function useSeo(title: string, description: string, image: string, structuredData?: string, noIndex = false) {
  useEffect(() => {
    document.title = title;
    const entries = [
      ['name', 'description', description], ['property', 'og:title', title], ['property', 'og:description', description], ['property', 'og:image', new URL(image, window.location.origin).href], ['name', 'robots', noIndex ? 'noindex, follow' : 'index, follow'],
    ];
    for (const [attr, key, value] of entries) {
      const element = document.head.querySelector(`meta[${attr}="${key}"]`) ?? document.head.appendChild(document.createElement('meta'));
      element.setAttribute(attr, key);
      element.setAttribute('content', value);
    }
    if (!structuredData) return;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = structuredData;
    document.head.append(script);
    return () => { script.remove(); };
  }, [title, description, image, structuredData, noIndex]);
}
