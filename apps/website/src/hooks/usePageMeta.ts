import { useEffect } from 'react';

const SITE_URL = 'https://beccacademy.com';
const SITE_NAME = 'Becc Academy';

interface IPageMeta {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

const setMeta = (attribute: 'name' | 'property', key: string, content: string): void => {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const setCanonical = (href: string): void => {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
};

/**
 * Sets the page title, meta description, canonical URL and social (Open Graph / Twitter)
 * tags for the current route.
 */
export const usePageMeta = ({ title, description, path, noIndex = false }: IPageMeta): void => {
  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    const url = `${SITE_URL}${path === '/' ? '/' : path.replace(/\/+$/, '')}`;

    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noIndex ? 'noindex, follow' : 'index, follow');
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'twitter:title', fullTitle);
    setMeta('property', 'twitter:description', description);
    setMeta('property', 'twitter:url', url);
    setCanonical(url);
  }, [title, description, path, noIndex]);
};
