// ─── Strava API Helper ─────────────────────────────────────────────────────
// HOW TO GET YOUR STRAVA TOKENS:
// 1. Go to https://www.strava.com/settings/api and create an app
// 2. Get your Client ID and Client Secret
// 3. Follow this guide to get a Refresh Token with club:read scope:
//    https://developers.strava.com/docs/getting-started/
// 4. Paste all values in your .env file

const CLIENT_ID     = import.meta.env.VITE_STRAVA_CLIENT_ID
const CLIENT_SECRET = import.meta.env.VITE_STRAVA_CLIENT_SECRET
const REFRESH_TOKEN = import.meta.env.VITE_STRAVA_REFRESH_TOKEN
const CLUB_ID       = import.meta.env.VITE_STRAVA_CLUB_ID

// Step 1: Get a fresh access token using your refresh token
export const getStravaAccessToken = async () => {
  const response = await fetch('https://www.strava.com/oauth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id:     CLIENT_ID,
      client_secret: CLIENT_SECRET,
      refresh_token: REFRESH_TOKEN,
      grant_type:    'refresh_token',
    }),
  })
  const data = await response.json()
  return data.access_token
}

// Step 2: Fetch club members (used for Leaderboard)
export const getClubMembers = async () => {
  const token = await getStravaAccessToken()
  const response = await fetch(
    `https://www.strava.com/api/v3/clubs/${CLUB_ID}/members`,
    { headers: { Authorization: `Bearer ${token}` } }
  )
  return response.json()
}

// Step 3: Fetch club activities (used for Events / recent rides)
export const getClubActivities = async () => {
  const token = await getStravaAccessToken()
  const response = await fetch(
    `https://www.strava.com/api/v3/clubs/${CLUB_ID}/activities?per_page=20`,
    { headers: { Authorization: `Bearer ${token}` } }
  )
  return response.json()
}

// Step 4: Fetch club group events
// Note: Strava's group events API requires club admin access
// Docs: https://developers.strava.com/docs/reference/#api-ClubGroups
export const getClubEvents = async () => {
  const token = await getStravaAccessToken()
  const response = await fetch(
    `https://www.strava.com/api/v3/clubs/${CLUB_ID}/group_events`,
    { headers: { Authorization: `Bearer ${token}` } }
  )
  return response.json()
}
