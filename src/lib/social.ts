import { YOUTUBE_CHANNEL } from './videos';
/** KUHAK Studio's own accounts: the icon links (components/SocialLinks.astro) and the Organization data (sameAs). */
export const FACEBOOK = 'https://www.facebook.com/kuhakstudio';
export const INSTAGRAM = 'https://www.instagram.com/kuhakstudio';
export const TIKTOK = 'https://www.tiktok.com/@kuhak.studio';
export const SOCIALS = [
  { name: 'Facebook', href: FACEBOOK, path: 'M14 21v-7.5h2.6l.4-3H14V8.6c0-.9.3-1.6 1.6-1.6H17V4.2A19 19 0 0 0 14.8 4C12.6 4 11 5.4 11 8v2.5H8.5v3H11V21Z' },
  { name: 'YouTube', href: YOUTUBE_CHANNEL, path: 'M21.6 7.7a2.5 2.5 0 0 0-1.8-1.8C18.2 5.5 12 5.5 12 5.5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.3 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.3ZM10 15V9l5.2 3Z' },
  { name: 'Instagram', href: INSTAGRAM, path: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3Zm4 2.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm4.7-3.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z' },
  { name: 'TikTok', href: TIKTOK, path: 'M13 3h3a4.8 4.8 0 0 0 4 4.3v3.1a8 8 0 0 1-4-1.3V15a6 6 0 1 1-6-6l.8.1v3.2a2.9 2.9 0 1 0 2.2 2.7Z' },
] as const;
