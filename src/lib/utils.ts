import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
/** Shakchunnir Badhon on Google Play (live since 2026-11-25). */
export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.kuhakstudio.shakchunnirbadhon';
/** PLAY_URL for a button on this site: tags the install in Play Console (Store performance > traffic sources)
 *  with utm_source=kuhakstudio, utm_medium=website and utm_campaign=<where the button is>. */
export const sitePlayUrl = (where: string) =>
  PLAY_URL + '&referrer=' + encodeURIComponent(`utm_source=kuhakstudio&utm_medium=website&utm_campaign=${where}`);
/** Pagla Taan on Google Play. Not public yet (closed test, production pending): while PAGLA_LIVE is false the site
 *  shows "Coming soon" with no store button. Flip it to true on launch day. */
export const PAGLA_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.kuhakstudio.paglataan';
export const PAGLA_LIVE = false;
export const paglaPlayUrl = (where: string) =>
  PAGLA_PLAY_URL + '&referrer=' + encodeURIComponent(`utm_source=kuhakstudio&utm_medium=website&utm_campaign=${where}`);
/** Cloudflare Web Analytics site token (Cloudflare > Analytics & Logs > Web Analytics > kuhakstudio.com).
 *  Cookieless visit stats on every SiteLayout page; empty = no beacon. Not on /<game>/play/ (it jumps to Play at once). */
export const CF_ANALYTICS_TOKEN = 'fadbfb8c80fa4d62a13ccfdeefa87e8f';
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
