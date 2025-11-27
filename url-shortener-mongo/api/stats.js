import { getDB } from "../lib/mongo"

export default async function handler(req, res) {
  const { slug } = req.query

  const db = await getDB()
  const links = db.collection("links")
  const link = await links.findOne({ code: slug })

  if (!link) return res.json({ error: "Invalid code" })

  res.json({ clicks: link.clicks })
}