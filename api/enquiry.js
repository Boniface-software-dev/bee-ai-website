export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const endpoint = process.env.ENQUIRY_ENDPOINT
  if (!endpoint) {
    return res.status(500).json({ error: 'Enquiries are not configured yet.' })
  }

  const name = String(req.body?.name || '').trim().slice(0, 120)
  const email = String(req.body?.email || '').trim().slice(0, 200)
  const phone = String(req.body?.phone || '').trim().slice(0, 40)
  const transcript = String(req.body?.transcript || '').slice(0, 6000)

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please provide your name and a valid email address.' })
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        phone,
        source: 'AI assistant',
        conversation: transcript,
      }),
    })

    if (!response.ok) {
      console.error('Formspree error:', response.status)
      return res.status(502).json({ error: 'Could not send your details. Please email us directly.' })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Something went wrong. Please try again.' })
  }
}