import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const data = await req.json().catch(() => ({}))
  if (!data.name || !data.email || !data.message) {
    return NextResponse.json({ message: 'Missing fields' }, { status: 400 })
  }
  console.log('[Contact demo] Received message:', data)
  return NextResponse.json({ message: 'Demo mode: message captured.' })
}
