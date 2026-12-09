import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    message: 'Widget test route active',
    timestamp: new Date().toISOString(),
  })
}