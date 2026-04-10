// ─── Instagram Graph API Helper ────────────────────────────────────────────
// HOW TO GET YOUR INSTAGRAM ACCESS TOKEN:
// 1. Go to https://developers.facebook.com and create an app
// 2. Add Instagram Graph API product
// 3. Generate a long-lived access token
// 4. Full guide: https://developers.facebook.com/docs/instagram-api/getting-started
// 5. Paste values in your .env file

const ACCESS_TOKEN = import.meta.env.VITE_INSTAGRAM_ACCESS_TOKEN
const USER_ID      = import.meta.env.VITE_INSTAGRAM_USER_ID

// Fetch latest posts from your Instagram Business account
// Returns an array of media objects with image URLs and captions
export const getInstagramPosts = async (limit = 12) => {
  const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp'
  const url = `https://graph.instagram.com/${USER_ID}/media?fields=${fields}&limit=${limit}&access_token=${ACCESS_TOKEN}`

  const response = await fetch(url)
  const data     = await response.json()

  // Filter only IMAGE and CAROUSEL_ALBUM types (skip REELS if needed)
  return data.data?.filter(
    (post) => post.media_type === 'IMAGE' || post.media_type === 'CAROUSEL_ALBUM'
  ) ?? []
}
