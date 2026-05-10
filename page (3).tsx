import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { SEED_SIGNALS } from '@/lib/seed'

export async function GET() {
  const { data, error } = await supabase
    .from('signals')
    .select('*')
    .order('date', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  if (!data || data.length === 0) {
    const { data: seeded, error: seedError } = await supabase
      .from('signals')
      .insert(SEED_SIGNALS)
      .select()
    if (seedError) return NextResponse.json({ error: seedError.message }, { status: 500 })
    return NextResponse.json(seeded)
  }

  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const body = await req.json()
  const { data, error } = await supabase
    .from('signals')
    .insert([{ ...body, read: false }])
    .select()
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function PATCH(req: Request) {
  const { id, ...updates } = await req.json()
  const { data, error } = await supabase
    .from('signals')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
