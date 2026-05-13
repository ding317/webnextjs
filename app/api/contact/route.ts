import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Simple in-memory rate limiting
const rateLimit = new Map<string, number>();
const WINDOW_MS = 60 * 1000; // 1 menit

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') || 'unknown';
  const now = Date.now();

  // Cek rate limit
  if (rateLimit.has(ip)) {
    const lastRequest = rateLimit.get(ip)!;
    if (now - lastRequest < WINDOW_MS) {
      return NextResponse.json({ message: 'Terlalu banyak request. Coba lagi dalam 1 menit.' }, { status: 429 });
    }
  }

  // Update rate limit
  rateLimit.set(ip, now);

  try {
    const { nama, email, pesan } = await request.json();

    // Validasi input
    if (!nama || !email || !pesan) {
      return NextResponse.json({ message: 'Semua field harus diisi.' }, { status: 400 });
    }

    // Validasi panjang pesan
    if (pesan.length > 500) {
      return NextResponse.json({ message: 'Pesan terlalu panjang. Maksimal 500 karakter.' }, { status: 400 });
    }

    // Ambil dari environment variables
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    const emailTo = process.env.EMAIL_TO;

    if (!emailUser || !emailPass || !emailTo) {
      console.error('Email configuration is missing');
      return NextResponse.json({ message: 'Konfigurasi email tidak lengkap.' }, { status: 500 });
    }

    // Konfigurasi transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    // Opsi email
    const mailOptions = {
      from: emailUser,
      to: emailTo,
      subject: 'Pesan Baru dari Website',
      html: `<b>Nama:</b> ${nama} <br> <b>Email:</b> ${email} <br><br> <b>Pesan:</b><br> ${pesan}`,
    };

    // Kirim email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Email berhasil dikirim!' }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ message: 'Gagal mengirim email.' }, { status: 500 });
  }
}