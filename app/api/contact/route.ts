import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Simple in-memory rate limiting (untuk production, gunakan Redis atau database)
const rateLimit = new Map<string, number>();
const LIMIT = 1; // maksimal 1 request
const WINDOW_MS = 60 * 5000; // 5 menit

export async function POST(request: NextRequest) {
  const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
  const now = Date.now();

  // Cek rate limit
  if (rateLimit.has(ip)) {
    const lastRequest = rateLimit.get(ip)!;
    if (now - lastRequest < WINDOW_MS) {
      return NextResponse.json({ message: 'Terlalu banyak request. Coba lagi dalam 5 menit.' }, { status: 429 });
    }
  }

  // Update rate limit
  rateLimit.set(ip, now);

  try {
    const { nama, email, pesan } = await request.json();

    // Validasi panjang pesan
    if (pesan.length > 500) {
      return NextResponse.json({ message: 'Pesan terlalu panjang. Maksimal 500 karakter.' }, { status: 400 });
    }

    // Validasi input lainnya
    if (!nama || !email || !pesan) {
      return NextResponse.json({ message: 'Semua field harus diisi.' }, { status: 400 });
    }

    // Validasi panjang pesan
    if (pesan.length > 500) {
      return NextResponse.json({ message: 'Pesan terlalu panjang. Maksimal 500 karakter.' }, { status: 400 });
    }

    // Validasi input lainnya
    if (!nama || !email || !pesan) {
      return NextResponse.json({ message: 'Semua field harus diisi.' }, { status: 400 });
    }

    // Konfigurasi transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'janwardlumbantoruan566@gmail.com',
        pass: 'orzpyecpzzuuhcip', // App password
      },
    });

    // Opsi email
    const mailOptions = {
      from: 'janwardlumbantoruan566@gmail.com',
      to: 'janwardlumbantoruan566@gmail.com',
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