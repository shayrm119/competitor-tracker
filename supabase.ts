import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { supabase } from '@/lib/supabase'
import { Signal, Competitor } from '@/lib/types'

const resend = new Resend(process.env.RESEND_API_KEY)

function priorityEmoji(p: string) {
  return p === 'high' ? '🔴' : p === 'medium' ? '🟡' : '⚪'
}

function buildEmailHtml(signals: Signal[], competitors: Competitor[]): string {
  const focusNames = new Set(competitors.filter(c => c.focus).map(c => c.name))
  const unread = signals.filter(s => !s.read)
  const highPriority = unread.filter(s => s.priority === 'high')
  const focusSignals = unread.filter(s => focusNames.has(s.competitor))

  const top = [...new Map([...highPriority, ...focusSignals].map(s => [s.id, s])).values()]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 10)

  const rows = top.map(s => `
    <tr style="border-bottom:1px solid #e2e8f0;">
      <td style="padding:12px 8px;font-weight:600;font-size:13px;white-space:nowrap;">${priorityEmoji(s.priority)} ${s.competitor}</td>
      <td style="padding:12px 8px;">
        <strong>${s.headline}</strong><br>
        <span style="color:#64748b;font-size:13px;">${s.summary}</span>
      </td>
      <td style="padding:12px 8px;font-size:12px;color:#94a3b8;white-space:nowrap;">${s.date}</td>
    </tr>
  `).join('')

  const focusPills = competitors
    .filter(c => c.focus)
    .map(c => `<span style="background:#dbeafe;color:#1e40af;padding:4px 10px;border-radius:4px;font-size:12px;margin:2px;display:inline-block;">${c.name}</span>`)
    .join(' ')

  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  return `<!DOCTYPE html><html><body style="margin:0;padding:0;font-family:-apple-system,sans-serif;background:#f8fafc;">
  <div style="max-width:680px;margin:0 auto;padding:32px 16px;">
    <div style="background:#1e3a5f;border-radius:12px;padding:24px 32px;margin-bottom:24px;">
      <h1 style="color:#fff;margin:0 0 4px;font-size:22px;">Competitor Intelligence</h1>
      <p style="color:#93c5fd;margin:0;font-size:14px;">CyberproAI Group · Weekly Digest · ${today}</p>
    </div>
    <div style="display:flex;gap:12px;margin-bottom:24px;">
      <div style="flex:1;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:16px;text-align:center;">
        <div style="font-size:28px;font-weight:600;color:#dc2626;">${highPriority.length}</div>
        <div style="font-size:12px;color:#64748b;">High priority</div>
      </div>
      <div style="flex:1;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:16px;text-align:center;">
        <div style="font-size:28px;font-weight:600;color:#1e3a5f;">${unread.length}</div>
        <div style="font-size:12px;color:#64748b;">Unread signals</div>
      </div>
      <div style="flex:1;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:16px;text-align:center;">
        <div style="font-size:28px;font-weight:600;color:#2563eb;">${competitors.filter(c=>c.focus).length}</div>
        <div style="font-size:12px;color:#64748b;">In focus</div>
      </div>
    </div>
    ${focusPills ? `<div style="background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin-bottom:16px;"><p style="margin:0 0 8px;font-size:13px;font-weight:600;">⭐ Focus competitors</p>${focusPills}</div>` : ''}
    <div style="background:#fff;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;margin-bottom:24px;">
      <div style="padding:16px 20px;border-bottom:1px solid #e2e8f0;">
        <h2 style="margin:0;font-size:15px;color:#1e3a5f;">Top signals</h2>
      </div>
      <table style="width:100%;border-collapse:collapse;">
        <tbody>${rows || '<tr><td colspan="3" style="padding:16px;color:#94a3b8;text-align:center;">No new signals this week.</td></tr>'}</tbody>
      </table>
    </div>
    <div style="text-align:center;">
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard"
         style="background:#1e3a5f;color:#fff;padding:12px 28px;border-radius:8px;text-decoration:none;font-size:14px;font-weight:600;display:inline-block;">
        Open Dashboard →
      </a>
    </div>
    <p style="text-align:center;color:#94a3b8;font-size:12px;margin-top:24px;">Sent every Sunday · CyberproAI Group</p>
  </div>
  </body></html>`
}

export async function GET(req: Request) {
  const authHeader = req.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const [{ data: signals }, { data: competitors }] = await Promise.all([
    supabase.from('signals').select('*').order('date', { ascending: false }),
    supabase.from('competitors').select('*'),
  ])

  if (!signals || !competitors) {
    return NextResponse.json({ error: 'Could not fetch data' }, { status: 500 })
  }

  const recipients = (process.env.DIGEST_EMAILS || '')
    .split(',').map(e => e.trim()).filter(Boolean)

  if (recipients.length === 0) {
    return NextResponse.json({ error: 'No DIGEST_EMAILS configured' }, { status: 400 })
  }

  const html = buildEmailHtml(signals, competitors)

  const { error } = await resend.emails.send({
    from: 'CyberproAI Intelligence <onboarding@resend.dev>',
    to: recipients,
    subject: `🛡️ Competitor Intelligence Digest — ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}`,
    html,
  })

  if (error) return NextResponse.json({ error }, { status: 500 })
  return NextResponse.json({ ok: true, sent_to: recipients.length })
}
