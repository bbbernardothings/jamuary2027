// Keeps visitors' remixes as a day and a seed. The player turns a seed back into sound, so nothing else is stored.
import { getStore } from "@netlify/blobs"
import type { Config } from "@netlify/functions"

const MOST = 200 // per day
const CORS = {
  "Access-Control-Allow-Origin": "https://bbbernardothings.github.io",
  "Access-Control-Allow-Methods": "GET, POST",
}

export default async (req: Request) => {
  const store = getStore({ name: "remixes", consistency: "strong" })
  // Keys are day/time-seed, so a list comes back in the order remixes were added.
  const list = async (prefix?: string) =>
    (await store.list({ prefix })).blobs.map((b) => b.key.match(/^(\d+)\/(\d+)-(\d+)$/)).filter((m) => m !== null)
      .sort((a, b) => +a[2] - +b[2])

  if (req.method === "GET") {
    const days: Record<string, number[]> = {}
    for (const [, day, , seed] of await list()) (days[day] ??= []).push(+seed)
    return Response.json(days, { headers: { ...CORS, "Cache-Control": "no-store" } })
  }

  const { day, seed } = await req.json().catch(() => ({})) ?? {}
  if (!Number.isInteger(day) || day < 1 || day > 31 || !Number.isInteger(seed) || seed < 0 || seed >= 1e6)
    return new Response("Needs a day and a seed", { status: 400, headers: CORS })
  const have = await list(`${day}/`)
  if (!have.some((m) => +m[3] === seed)) {
    if (have.length >= MOST) return new Response("That day is full", { status: 409, headers: CORS })
    await store.set(`${day}/${Date.now()}-${seed}`, "")
  }
  return Response.json({ day, seed }, { headers: CORS })
}

export const config: Config = {
  path: "/remixes",
  method: ["GET", "POST"],
  rateLimit: { windowSize: 60, windowLimit: 60, aggregateBy: ["ip", "domain"] },
}
