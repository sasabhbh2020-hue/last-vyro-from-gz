import { Hono } from 'hono'
import type { AppEnv } from '../lib/types'
import { getContentBundle } from '../lib/content'

const publicApi = new Hono<AppEnv>()

// ---- Aggregated content for the public site (bilingual) ----
publicApi.get('/content', async (c) => {
  const bundle = await getContentBundle(c.env.DB)
  return c.json(bundle)
})

// ---- Feedback submission ----
publicApi.post('/feedback', async (c) => {
  const { DB } = c.env
  const body = await c.req.json().catch(() => null)
  if (!body) return c.json({ error: 'Invalid request body' }, 400)

  const message = typeof body.message === 'string' ? body.message.slice(0, 4000) : ''
  const emoji = typeof body.emoji === 'string' ? body.emoji.slice(0, 16) : ''
  const lang = body.lang === 'ar' ? 'ar' : 'en'
  const voiceR2Key = typeof body.voiceR2Key === 'string' ? body.voiceR2Key : null
  const voiceUrl = typeof body.voiceUrl === 'string' ? body.voiceUrl : null

  if (!message && !emoji && !voiceR2Key) {
    return c.json({ error: 'Feedback must include a message, emoji or voice note.' }, 400)
  }

  await DB.prepare(
    'INSERT INTO feedback (message, emoji, voice_r2_key, voice_url, lang) VALUES (?, ?, ?, ?, ?)'
  )
    .bind(message, emoji, voiceR2Key, voiceUrl, lang)
    .run()

  return c.json({ success: true })
})

// ---- Voice note upload (public, used by feedback widget) ----
publicApi.post('/feedback/voice', async (c) => {
  const { R2 } = c.env
  const contentType = c.req.header('content-type') || 'audio/webm'
  const buf = await c.req.arrayBuffer()

  if (buf.byteLength === 0) {
    return c.json({ error: 'Empty audio file' }, 400)
  }
  // 5MB safety cap for voice feedback notes
  if (buf.byteLength > 5 * 1024 * 1024) {
    return c.json({ error: 'Audio file too large (max 5MB)' }, 413)
  }

  const ext = contentType.includes('mp4') ? 'm4a' : contentType.includes('ogg') ? 'ogg' : 'webm'
  const key = `feedback-voice/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`

  await R2.put(key, buf, { httpMetadata: { contentType } })

  return c.json({ r2Key: key, url: `/media/${key}` })
})

export default publicApi
