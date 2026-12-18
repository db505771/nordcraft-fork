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
  // Apply the app shell styling independently of the exported page layout.
  for (const [key, value] of headItems) {
    if (typeof value === 'string' && /<meta\b[^>]*\bname=["']viewport["']/i.test(value)) {
      headItems.delete(key)
    }
  }
  headItems.set('meta:viewport', '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />')
  headItems.set('meta:theme-color', '<meta name="theme-color" content="#000000" />')
  headItems.set('style:app-shell', '<style>html,body{background:#000000!important;min-height:100%;touch-action:pan-x pan-y;}body{margin:0;}</style>')
}
