
import type { NextApiRequest, NextApiResponse } from 'next'
import nodemailer from 'nodemailer'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  try {
    const { clinic_id, name, email, phone, message } = req.body || {}
    const host = process.env.SMTP_HOST
    const port = Number(process.env.SMTP_PORT || 587)
    const user = process.env.SMTP_USER
    const pass = process.env.SMTP_PASS
    const to = process.env.CLAIM_TO_EMAIL || user

    if (!host || !user || !pass || !to) {
      return res.status(200).json({ ok: true, note: 'Email disabled. Configure SMTP env to enable.' })
    }

    const transporter = nodemailer.createTransport({ host, port, secure: false, auth: { user, pass } })
    await transporter.sendMail({
      from: user,
      to,
      subject: `AestheticsHub claim: ${clinic_id || 'unknown'}`,
      text: `Clinic: ${clinic_id}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`
    })
    res.status(200).json({ ok: true })
  } catch (e: any) {
    console.error(e)
    res.status(500).json({ error: 'Email failed' })
  }
}
