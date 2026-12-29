"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { toast } from "sonner";
import { kirimPesan } from "@/app/actions";
import TombolKirim from "@/components/TombolKirim";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function FormBukuTamu() {
  const [token, setToken] = useState("");
  const recaptchaContainerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  function renderRecaptcha() {
    if (
      !siteKey ||
      !recaptchaContainerRef.current ||
      widgetIdRef.current !== null ||
      !window.grecaptcha?.render
    ) {
      return;
    }

    widgetIdRef.current = window.grecaptcha.render(recaptchaContainerRef.current, {
      sitekey: siteKey,
      callback: (res) => setToken(res),
      "expired-callback": () => setToken(""),
      "error-callback": () => setToken(""),
    });
  }

  useEffect(() => {
    if (window.grecaptcha?.ready) {
      window.grecaptcha.ready(renderRecaptcha);
    }
  });

  async function kirimDanBeriTahu(stateSebelum, formData) {
    const hasil = await kirimPesan(stateSebelum, formData);
    if (hasil.berhasil) {
      toast.success(hasil.berhasil);
    }
    setToken("");
    if (widgetIdRef.current !== null && window.grecaptcha?.reset) {
      window.grecaptcha.reset(widgetIdRef.current);
    }
    return hasil;
  }

  const [state, formAction] = useActionState(kirimDanBeriTahu, {});

  return (
    <>
      <Script
        src="https://www.google.com/recaptcha/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={() => window.grecaptcha?.ready(renderRecaptcha)}
      />
      <form action={formAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="nama">Nama</Label>
          <Input id="nama" name="nama" defaultValue={state.nama} placeholder="Contoh: Budi Santoso" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pesan">Pesan</Label>
          <Textarea id="pesan" name="pesan" defaultValue={state.pesan} rows={4} maxLength={300} placeholder="Tulis kesan atau sapaanmu" />
        </div>
        {siteKey && (
          <div className="overflow-x-auto">
            <div ref={recaptchaContainerRef} />
          </div>
        )}
        <input type="hidden" name="recaptchaToken" value={token} />
        <TombolKirim teks="Kirim Pesan" />
        {state.error && <p className="text-sm text-aksen">{state.error}</p>}
        {state.berhasil && <p className="text-sm font-medium text-primary">{state.berhasil}</p>}
      </form>
    </>
  );
}