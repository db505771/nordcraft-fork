import { describe, expect, test } from 'bun:test'
import { configurePwaHead } from './pwa'

describe('The Fatty Family PWA', () => {
  test('replaces the default branding without touching page styling', () => {
    const items: Parameters<typeof configurePwaHead>[0] = new Map([
      ['title', '<title>Home</title>'],
      ['link:page', '<link rel="stylesheet" href="/home.css" />'],
      ['link:icon:16', 'old'],
      ['link:icon:32', 'old'],
      ['link:mask-icon', 'old'],
      ['link:manifest', 'old'],
      ['link:apple-touch-icon', 'old'],
    ])
    configurePwaHead(items)
    expect(Object.fromEntries(items)).toEqual({
      title: '<title>Home</title>',
      'link:page': '<link rel="stylesheet" href="/home.css" />',
      'link:manifest': '<link rel="manifest" href="/manifest.webmanifest" />',
      'link:apple-touch-icon': '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />',
      'link:icon': '<link rel="icon" type="image/x-icon" href="/favicon.ico" />',
      'meta:application-name': '<meta name="application-name" content="The Fatty Family" />',
      'meta:apple-mobile-web-app-title': '<meta name="apple-mobile-web-app-title" content="The Fatty Family" />',
      'meta:apple-mobile-web-app-capable': '<meta name="apple-mobile-web-app-capable" content="yes" />',
    })
  })
  test('declares the app identity, standalone mode and icon sizes', async () => {
    const manifest = await Bun.file(new URL('../pwa/manifest.webmanifest', import.meta.url)).json()
    expect(manifest).toEqual({
      id: '/',
      name: 'The Fatty Family',
      short_name: 'The Fatty Family',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: '#171717',
      theme_color: '#171717',
      icons: [
        { src: '/icons/fatty-family-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: '/icons/fatty-family-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      ],
    })
  })
  test('ships PNGs with the advertised dimensions', async () => {
    const sizes = await Promise.all([
      'icons/fatty-family-192.png',
      'icons/fatty-family-512.png',
      'apple-touch-icon.png',
    ].map(async (file) => {
      const bytes = await Bun.file(new URL('../pwa/' + file, import.meta.url)).arrayBuffer()
      const view = new DataView(bytes)
      return [view.getUint32(16), view.getUint32(20)]
    }))
    expect(sizes).toEqual([[192, 192], [512, 512], [180, 180]])
  })
})
