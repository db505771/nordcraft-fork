import { describe, expect, test } from 'bun:test'
import { normalizeNordcraftImageUrl } from './normalizeNordcraftImageUrl'

describe('normalizeNordcraftImageUrl', () => {
  test('resolves uploaded media without changing other URLs or data', () => {
    const original = {
      project: {
        thumbnail: { path: '/cdn-cgi/imagedelivery/account/thumbnail' },
      },
      files: {
        photo: { src: '/cdn-cgi/imagedelivery/account/image/public?x=1' },
        image: ['/cdn-cgi/imagedelivery/account/other/128', null, 4],
        external: 'https://example.com/cdn-cgi/imagedelivery/account/image/public',
        local: '/apple-touch-icon.png',
        data: 'data:image/jpeg;base64,example',
        route: '/sign-in-with-pin',
      },
    }
    expect(JSON.parse(JSON.stringify(original), normalizeNordcraftImageUrl)).toEqual({
      project: {
        thumbnail: { path: 'https://imagedelivery.net/account/thumbnail' },
      },
      files: {
        photo: { src: 'https://imagedelivery.net/account/image/public?x=1' },
        image: ['https://imagedelivery.net/account/other/128', null, 4],
        external: 'https://example.com/cdn-cgi/imagedelivery/account/image/public',
        local: '/apple-touch-icon.png',
        data: 'data:image/jpeg;base64,example',
        route: '/sign-in-with-pin',
      },
    })
  })
})
