/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react"

type Props = {
  data: any
}

export default function WakaDashboard({ data }: Props) {
  if (!data) {
    return (
      <section id="coding" className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-6 text-2xl font-semibold">Coding Activity</h2>
        <div className="rounded bg-card/50 p-6 text-sm text-muted-foreground">
          No WakaTime key configured. Add WAKATIME_API_KEY to env.
        </div>
      </section>
    )
  }

  return (
    <section id="coding" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="mb-6 text-2xl font-semibold">Coding Activity</h2>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded bg-card/60 p-4">
          <div className="text-xs text-muted-foreground">Total Coding Time</div>
          <div className="mt-2 text-lg font-medium">
            {data.total_seconds ? formatHours(data.total_seconds) : "—"}
          </div>
        </div>

        <div className="rounded bg-card/60 p-4 md:col-span-2">
          <div className="text-xs text-muted-foreground">Top Languages</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {data.languages?.slice(0, 5).map((l: any) => (
              <div key={l.name} className="w-full md:w-1/3">
                <div className="text-sm font-medium">{l.name}</div>
                <div className="mt-2 h-2 w-full rounded bg-muted/20">
                  <div
                    className="h-2 rounded bg-primary"
                    style={{ width: `${l.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function formatHours(totalSeconds: number) {
  const h = Math.round((totalSeconds / 3600) * 10) / 10
  return `${h} hrs`
}
