import { getDB } from "../lib/mongo"

export default async function handler(req, res) {
  const { code } = req.query

  const db = await getDB()
  const links = db.collection("links")
  const link = await links.findOne({ code })

  if (!link) return res.send("Invalid URL")

  await links.updateOne({ code }, { $inc: { clicks: 1 } })

  res.writeHead(302, { Location: link.url })
  res.end()
}