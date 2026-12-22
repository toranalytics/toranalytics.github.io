// Highlighting for code blocks
import 'prismjs/themes/prism.css';

export const onClientEntry = () => {
  document.addEventListener('click', (event) => {
    if (!/(^|\/)pado-focus-timer-buoy\/?$/.test(location.pathname)) return;
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!(link instanceof HTMLAnchorElement)) return;
    const url = new URL(link.href);
    const ios = url.origin === 'https://apps.apple.com' && url.pathname.endsWith('/id6761519194');
    const android = url.origin === 'https://play.google.com' && url.searchParams.get('id') === 'com.toranalytics.pado';
    if (!ios && !android) return;
    const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
    gtag?.('event', 'pado_store_click', {
      store: ios ? 'app_store' : 'google_play',
      campaign_id: url.searchParams.get(ios ? 'ct' : 'utm_campaign'),
      transport_type: 'beacon',
    });
  });
};
