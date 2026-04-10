// ─── Medium RSS Feed Helper ────────────────────────────────────────────────
// Medium provides a public RSS feed for every account.
// Your feed URL format: https://medium.com/feed/@yourusername
//
// NOTE: Because of browser CORS restrictions, we use rss2json.com as a
// free proxy to convert the RSS XML into JSON. No signup needed.
// Docs: https://rss2json.com

const MEDIUM_RSS_URL = import.meta.env.VITE_MEDIUM_RSS_URL

export const getMediumPosts = async (limit = 6) => {
  const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(MEDIUM_RSS_URL)}`

  const response = await fetch(apiUrl)
  const data     = await response.json()

  if (data.status !== 'ok') {
    console.error('Medium RSS fetch failed:', data)
    return []
  }

  // Each item has: title, pubDate, link, author, thumbnail, description, categories
  return data.items.slice(0, limit)
}
