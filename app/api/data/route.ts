import { NextResponse } from 'next/server'
import { siteData } from '@/lib/data'


export async function GET() {
    return NextResponse.json(siteData)
}
