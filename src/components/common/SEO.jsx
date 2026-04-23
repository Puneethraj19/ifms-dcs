import { useEffect } from 'react';

const SEO = ({ title, description }) => {
  useEffect(() => {
    const faviconPath = '/favicon.svg';
    const logoPath = '/logo.png';
    document.title = title ? `${title} | IFMS` : 'IFMS | Professional Services';

    const favicon = document.querySelector('link[rel="icon"]') || document.createElement('link');
    favicon.setAttribute('rel', 'icon');
    favicon.setAttribute('type', 'image/svg+xml');
    favicon.setAttribute('href', faviconPath);
    if (!favicon.parentNode) {
      document.head.appendChild(favicon);
    }
    
    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      } else {
        metaDescription = document.createElement('meta');
        metaDescription.name = 'description';
        metaDescription.content = description;
        document.head.appendChild(metaDescription);
      }
    }

    const setMetaTag = (selector, attributes) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
        document.head.appendChild(element);
      }
      Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    };

    setMetaTag('meta[property="og:image"]', {
      property: 'og:image',
      content: logoPath,
    });
    setMetaTag('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: logoPath,
    });
  }, [title, description]);

  return null;
};

export default SEO;
