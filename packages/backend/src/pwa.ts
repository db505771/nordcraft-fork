import type { getHeadItems } from '@nordcraft/ssr'

// Keep the installed app identity independent of future Nordcraft exports.
export const configurePwaHead = (headItems: ReturnType<typeof getHeadItems>) => {
  headItems.delete('link:icon:16')
  headItems.delete('link:icon:32')
  headItems.delete('link:mask-icon')
  headItems.set('link:manifest', '<link rel="manifest" href="/manifest.webmanifest" />')
  headItems.set('link:apple-touch-icon', '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />')
  headItems.set('link:icon', '<link rel="icon" type="image/x-icon" href="/favicon.ico" />')
  headItems.set('meta:application-name', '<meta name="application-name" content="The Fatty Family" />')
  headItems.set('meta:apple-mobile-web-app-title', '<meta name="apple-mobile-web-app-title" content="The Fatty Family" />')
  headItems.set('meta:apple-mobile-web-app-capable', '<meta name="apple-mobile-web-app-capable" content="yes" />')
}
