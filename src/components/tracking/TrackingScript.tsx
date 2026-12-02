import { isIndexable } from '@/lib/site'
import type { Setting } from '@/payload-types'

/**
 * Google Consent Mode v2 defaults, Google Tag Manager, GA4 (gtag.js) and the Meta Pixel, as on the
 * old site (all three were loaded inline there). Runs inline before the page hydrates:
 *
 * - Consent defaults are "denied" until the visitor chooses; a stored choice (bd_consent cookie,
 *   "a1m0" = analytics on, marketing off) is applied as the default on later visits.
 * - The tags load only when the site is live (SITE_INDEXABLE=true). On staging/previews they load only
 *   after visiting any page with ?debug-tracking=1 (remembered for the browser session;
 *   ?debug-tracking=0 turns it off), so reviewers' visits never reach the real analytics.
 * - The Meta Pixel loads only once marketing consent is given (window.__bdLoadPixel()).
 */
export function TrackingScript({ settings }: { settings: Setting }) {
  const cfg = {
    live: isIndexable(),
    gtm: (settings.gtmId || '').trim(),
    ga4: (settings.ga4Id || '').trim(),
    pixel: (settings.metaPixelId || '').trim(),
  }
  const js = `(function(){var c=${JSON.stringify(cfg)};var w=window,d=document;
w.dataLayer=w.dataLayer||[];function gtag(){w.dataLayer.push(arguments)}w.gtag=w.gtag||gtag;
var m=d.cookie.match(/(?:^|; )bd_consent=([^;]*)/),v=m?decodeURIComponent(m[1]):'',an=/a1/.test(v),mk=/m1/.test(v);
gtag('consent','default',{ad_storage:mk?'granted':'denied',ad_user_data:mk?'granted':'denied',ad_personalization:mk?'granted':'denied',analytics_storage:an?'granted':'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',!mk);
var q=location.search,dbg=/[?&]debug-tracking=1(&|$)/.test(q);
if(/[?&]debug-tracking=0(&|$)/.test(q)){d.cookie='bd_debug_tracking=; path=/; max-age=0'}
else if(dbg){d.cookie='bd_debug_tracking=1; path=/; SameSite=Lax'}
var on=c.live||dbg||/(?:^|; )bd_debug_tracking=1/.test(d.cookie);
w.__bdTracking={on:on,live:c.live};
function load(src){var s=d.createElement('script');s.async=true;s.src=src;d.head.appendChild(s)}
w.__bdLoadPixel=function(){if(!on||!c.pixel||w.fbq)return;
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(w,d,'script','https://connect.facebook.net/en_US/fbevents.js');
w.fbq('init',c.pixel);w.fbq('track','PageView')};
if(!on)return;
if(c.gtm){w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});load('https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(c.gtm))}
if(c.ga4){load('https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(c.ga4));gtag('js',new Date());gtag('config',c.ga4)}
if(mk)w.__bdLoadPixel();})();`
  return <script id="bd-tracking" dangerouslySetInnerHTML={{ __html: js }} />
}
