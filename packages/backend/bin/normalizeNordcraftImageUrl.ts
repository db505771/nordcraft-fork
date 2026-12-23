const relativeImagePrefix = '/cdn-cgi/imagedelivery/'

// Nordcraft exports image paths relative to its own Cloudflare account.
// Use the account-independent delivery hostname when self-hosting.
export const normalizeNordcraftImageUrl = (
  _key: string,
  value: unknown,
): unknown =>
  typeof value === 'string' && value.startsWith(relativeImagePrefix)
    ? `https://imagedelivery.net/${value.slice(relativeImagePrefix.length)}`
    : value
