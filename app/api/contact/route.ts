import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export const runtime = "nodejs"

type ContactPayload = {
  name?: string
  email?: string
  message?: string
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload

    const name = body.name?.trim() ?? ""
    const email = body.email?.trim().toLowerCase() ?? ""
    const message = body.message?.trim() ?? ""

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Nama, email, dan pesan wajib diisi." },
        { status: 400 }
      )
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { message: "Format email tidak valid." },
        { status: 400 }
      )
    }

    if (name.length > 120 || message.length > 5000) {
      return NextResponse.json(
        { message: "Panjang nama atau pesan melebihi batas yang diizinkan." },
        { status: 400 }
      )
    }

    const smtpHost = process.env.SMTP_HOST
    const smtpPort = Number(process.env.SMTP_PORT ?? "587")
    const smtpSecure = (process.env.SMTP_SECURE ?? "false") === "true"
    const smtpUser = process.env.SMTP_USER
    const smtpPass = process.env.SMTP_PASS
    const toEmail = smtpUser

    if (!smtpHost || !smtpUser || !smtpPass || !toEmail) {
      return NextResponse.json(
        { message: "Konfigurasi SMTP belum lengkap di environment variables." },
        { status: 500 }
      )
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    await transporter.sendMail({
      from: `Portfolio Contact - ${name} <${email}>`,
      sender: smtpUser,
      to: toEmail,
      replyTo: email,
      subject: `Pesan Baru Portfolio dari ${name}`,
      text: [`Nama: ${name}`, `Email: ${email}`, "", "Pesan:", message].join(
        "\n"
      ),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Pesan Baru dari Form Portfolio</h2>
          <p><strong>Nama:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Pesan:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
        </div>
      `,
    })

    return NextResponse.json({ message: "Pesan berhasil dikirim." })
  } catch {
    return NextResponse.json(
      { message: "Terjadi kesalahan pada server saat mengirim email." },
      { status: 500 }
    )
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;")
}
