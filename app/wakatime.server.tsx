import WakaDashboard from "@/components/wakatime-dashboard"

export default async function WakaServer() {
  const key = process.env.WAKATIME_API_KEY
  if (!key) return null

  try {
    const res = await fetch(
      `https://wakatime.com/api/v1/users/current/stats/last_7_days?api_key=${key}`,
      { next: { revalidate: 60 * 30 } }
    )
    if (!res.ok) return null
    const data = await res.json()

    // Massage data into shape expected by dashboard
    const out = {
      total_seconds: data.data.total_seconds || 0,
      languages: (data.data.languages || []).map((l: any) => ({
        name: l.name,
        percent: Math.round((l.percent || 0) * 100),
      })),
    }
    return out
  } catch (e) {
    return null
  }
}
