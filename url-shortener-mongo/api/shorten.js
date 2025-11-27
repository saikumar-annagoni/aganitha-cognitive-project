import { getDB } from "../lib/mongo"

export default async function handler(req, res) {
  const { url } = req.body
  const code = Math.random().toString(36).substr(2,5)

  const db = await getDB()
  const links = db.collection("links")

  await links.insertOne({ code, url, clicks: 0 })

  res.json({ short: `https://${req.headers.host}/api/redirect?code=${code}` })
}