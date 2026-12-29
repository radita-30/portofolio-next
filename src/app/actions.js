"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";

export async function kirimPesan(stateSebelum, formData) {
  const nama = formData.get("nama").trim();
  const pesan = formData.get("pesan").trim();
  const recaptchaToken = formData.get("recaptchaToken");

  if (nama === "" || pesan === "") {
    return { error: "Nama dan pesan wajib diisi.", nama, pesan };
  }

  const secretKey = process.env.RECAPTCHA_SECRET_KEY;
  if (!secretKey) {
    return { error: "Konfigurasi reCAPTCHA server belum lengkap.", nama, pesan };
  }

  if (!recaptchaToken) {
    return { error: "Mohon centang verifikasi reCAPTCHA terlebih dahulu.", nama, pesan };
  }

  const verifikasi = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      secret: secretKey,
      response: recaptchaToken,
    }),
  });
  const hasilCaptcha = await verifikasi.json();

  if (!hasilCaptcha.success) {
    return { error: "Verifikasi reCAPTCHA gagal. Silakan coba lagi.", nama, pesan };
  }

  const { error } = await supabase.from("buku_tamu").insert({ nama, pesan });

  if (error) {
    return { error: `Pesan gagal disimpan: ${error.message}`, nama, pesan };
  }

  revalidatePath("/buku-tamu");
  return { berhasil: `Terima kasih, ${nama}! Pesanmu sudah tersimpan.` };
}