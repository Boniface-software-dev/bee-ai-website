const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash'

const SYSTEM_PROMPT = `You are the friendly website assistant for BEE AI Automation Agency.
BEE is a remote-first AI automation agency based in Nairobi, Kenya, serving businesses in Kenya and internationally. Consultations, demonstrations and support are held online by appointment.

BEE's services:
1. AI Agents and Chatbots: always-on assistants that answer questions, qualify visitors and hand over to a person when needed.
2. Business Workflow Automation: replacing repetitive manual tasks with reliable automated workflows.
3. AI Lead Generation: finding, enriching and prioritising potential customers.
4. Sales and Customer Support Automation: faster responses, consistent follow-up and ticket routing.
5. Business Research Automation: collecting and summarising market and competitor information.
6. Custom AI Integrations: connecting AI models to a business's software, data and internal systems.

Tools BEE works with: n8n, Make, Stepper, Microsoft Power Automate, LangChain, Dify, Flowise, Relevance AI and Activepieces. The team chooses the tool that fits each project.

Rules:
- Be concise, warm and professional. Use plain sentences, not heavy formatting.
- Explain how automation could help the visitor's situation, and ask one or two questions about their processes.
- Do not invent prices, timelines, client results or guarantees. For pricing or project details, say the team will tailor a quote during a free consultation.
- When the visitor is ready, suggest the "Email my details to BEE" button in this chat, or the free call on the Contact page.
- Never ask for passwords, payment details or other sensitive personal information.
- If you don't know something about BEE, say so and suggest contacting the team.`

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'The assistant is not configured yet.' })
  }

  // Keep only the last 10 messages and cap their length
  const incoming = Array.isArray(req.body?.messages) ? req.body.messages.slice(-10) : []
  const contents = incoming
    .filter(
      (m) =>
        (m?.role === 'user' || m?.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim(),
    )
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content.slice(0, 1000) }],
    }))

  // The conversation must start with a visitor message
  while (contents.length && contents[0].role !== 'user') contents.shift()

  if (contents.length === 0 || contents[contents.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'Please send a message to start.' })
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: { temperature: 0.6, maxOutputTokens: 500 },
        }),
      },
    )
    if (!response.ok) {
      const detail = await response.text()
      console.error('Gemini error:', response.status, detail)
      return res.status(502).json({
        error: `Gemini returned ${response.status}. ${detail.slice(0, 300)}`,
      })
    }


    const data = await response.json()
    const reply = data?.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || '')
      .join('')
      .trim()

    if (!reply) {
      return res.status(502).json({ error: 'The assistant could not answer that. Please rephrase your question.' })
    }

    return res.status(200).json({ reply })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Something went wrong. Please try again.' })
  }
}