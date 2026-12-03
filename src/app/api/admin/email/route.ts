import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import nodemailer from 'nodemailer'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'

// GET /api/admin/email - Récupérer l'historique et journal des e-mails envoyés
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const logs = await prisma.emailLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100 // Les 100 derniers emails
    })

    return NextResponse.json({ logs })
  } catch (error: any) {
    console.error("Erreur GET email logs:", error)
    return NextResponse.json({ error: error.message || "Erreur serveur" }, { status: 500 })
  }
}

// POST /api/admin/email - Envoyer un e-mail à un ou plusieurs membres / candidats
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const user = session.user as any
    const body = await req.json()
    const { recipients, subject, body: emailBody } = body

    if (!recipients || !subject || !emailBody) {
      return NextResponse.json({ error: 'Destinataire(s), sujet et message requis' }, { status: 400 })
    }

    // Uniformiser les destinataires sous forme de tableau d'emails
    const recipientArray: string[] = Array.isArray(recipients) 
      ? recipients 
      : typeof recipients === 'string' 
        ? recipients.split(/[\s,]+/).map((e: string) => e.trim()).filter(Boolean)
        : []

    if (recipientArray.length === 0) {
      return NextResponse.json({ error: 'Aucune adresse email valide trouvée.' }, { status: 400 })
    }

    const smtpHost = process.env.SMTP_HOST || 'mail.bittonik.com'
    const smtpPort = Number(process.env.SMTP_PORT || 465)
    const smtpUser = process.env.SMTP_USER || 'contact@bittonik.com'
    const smtpPass = process.env.SMTP_PASS || ''
    const smtpFrom = process.env.SMTP_FROM || `"BWA - Blessed Wing Association" <${smtpUser}>`

    let sendStatus = 'envoyé'
    let errorMessage = null

    const escapeHtml = (text: string) =>
      text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')

    const htmlBody = `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="utf-8" /></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #1e293b; line-height: 1.6; max-width: 640px; margin: 0 auto; padding: 20px;">
  <div style="border-bottom: 3px solid #065f46; padding-bottom: 12px; margin-bottom: 20px;">
    <strong style="color: #065f46; font-size: 16px;">Blessed Wing Association (BWA)</strong>
  </div>
  <div style="font-size: 14px; white-space: pre-line;">${escapeHtml(emailBody).replace(/\n/g, '<br/>')}</div>
  <div style="margin-top: 28px; padding-top: 12px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b;">
    Message envoyé depuis le portail BWA &bull; <a href="https://bwta.bittonik.com" style="color: #065f46;">bwta.bittonik.com</a>
  </div>
</body>
</html>`

    // Envoi réel via Nodemailer si le mot de passe SMTP est renseigné
    if (smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465, // true pour 465 (SSL/TLS direct), false pour 587 (STARTTLS)
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
          tls: {
            // Tolère le certificat Mailcow local en attendant le renouvellement SSL SMTP
            rejectUnauthorized: process.env.SMTP_TLS_REJECT_UNAUTHORIZED === 'true',
          },
        })

        // Envoi individuel par destinataire (évite le To: soi-même + BCC qui déclenche les filtres anti-spam Gmail)
        for (const recipient of recipientArray) {
          await transporter.sendMail({
            from: smtpFrom,
            replyTo: smtpUser,
            to: recipient,
            subject: subject.trim(),
            html: htmlBody,
            text: emailBody,
          })
        }
      } catch (err: any) {
        console.error("Erreur SMTP Nodemailer:", err)
        sendStatus = 'échec'
        errorMessage = err.message || 'Erreur SMTP'
      }
    } else {
      // Si pas encore de SMTP_PASS, on consigne l'email dans l'historique et en simulation réussie
      console.log(`[SMTP SIMULATION] E-mail destiné à (${recipientArray.join(', ')}) via ${smtpHost} (${smtpUser}) - Sujet: ${subject}`)
      if (!errorMessage) {
        errorMessage = "Mode simulation (Configurez SMTP_PASS dans le fichier .env sur votre serveur pour activer l'envoi réel via mail.bittonik.com)."
      }
    }

    // Exécution et sauvegarde dans le journal de l'association (Base de Données)
    const logEntry = await prisma.emailLog.create({
      data: {
        senderEmail: smtpUser,
        senderName: user.name || user.email,
        recipientCount: recipientArray.length,
        recipients: JSON.stringify(recipientArray),
        subject: subject.trim(),
        body: emailBody,
        status: sendStatus,
        errorMessage: errorMessage || null,
      }
    })

    if (sendStatus === 'échec') {
      return NextResponse.json({ 
        error: `Échec d'envoi SMTP : ${errorMessage}. La tentative a toutefois été journalisée.`, 
        log: logEntry 
      }, { status: 502 })
    }

    return NextResponse.json({ 
      message: smtpPass 
        ? `E-mail envoyé avec succès à ${recipientArray.length} membre(s).`
        : `E-mail journalisé (Mode simulation actif en attente du SMTP_PASS dans .env).`,
      log: logEntry 
    }, { status: 200 })

  } catch (error: any) {
    console.error("Erreur POST email:", error)
    return NextResponse.json({ error: error.message || "Erreur serveur" }, { status: 500 })
  }
}
