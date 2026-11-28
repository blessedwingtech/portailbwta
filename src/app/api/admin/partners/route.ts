import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'

// GET /api/admin/partners - Récupérer tous les partenaires
export async function GET() {
  try {
    const partners = await prisma.partner.findMany({
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }]
    })
    return NextResponse.json(partners)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// POST /api/admin/partners - Ajouter un nouveau partenaire
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const body = await req.json()
    const { name, category, description, website, logoUrl, active, order } = body

    if (!name || !category) {
      return NextResponse.json({ error: 'Le nom et la catégorie sont obligatoires.' }, { status: 400 })
    }

    const partner = await prisma.partner.create({
      data: {
        name,
        category,
        description: description || null,
        website: website || null,
        logoUrl: logoUrl || null,
        active: active !== undefined ? Boolean(active) : true,
        order: order ? Number(order) : 0,
      }
    })

    return NextResponse.json(partner)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// DELETE /api/admin/partners?id=xxx - Supprimer un partenaire
export async function DELETE(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: 'ID requis' }, { status: 400 })
    }

    await prisma.partner.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
