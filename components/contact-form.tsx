"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, LoaderCircle, AlertCircle } from "lucide-react";

const options = [
  { value: "jornada", label: "Palestra — A Jornada em Busca da Cura" },
  { value: "longevidade", label: "Palestra — A Ciência da Longevidade" },
  { value: "futuro", label: "Palestra — O Futuro da Saúde" },
  { value: "imersao", label: "Imersão Corporativa Esphera" },
  { value: "outros", label: "Outros assuntos e parcerias" },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [interest, setInterest] = useState("jornada");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("interesse");
    if (requested && options.some((option) => option.value === requested)) setInterest(requested);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload: Record<string, unknown> = Object.fromEntries(formData.entries());
    payload.interest = interest;
    payload.consent = formData.get("consent") === "on";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data: { message?: string } = await response.json();
      if (!response.ok) throw new Error(data.message || "Não foi possível enviar agora.");
      setStatus("sent");
      setMessage("Sua solicitação foi enviada. Nossa equipe entrará em contato.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Ocorreu um erro. Tente novamente.");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate={false}>
      <div className="form-row">
        <label>Seu nome <span>*</span><input name="name" autoComplete="name" required minLength={2} maxLength={120} placeholder="Como podemos chamar você?" /></label>
        <label>Empresa / instituição <span>*</span><input name="company" required maxLength={150} placeholder="Nome da organização" /></label>
      </div>
      <div className="form-row">
        <label>E-mail profissional <span>*</span><input type="email" name="email" autoComplete="email" required maxLength={180} placeholder="voce@empresa.com.br" /></label>
        <label>WhatsApp <span>*</span><input type="tel" name="phone" autoComplete="tel" required minLength={8} maxLength={25} placeholder="(51) 99999-9999" /></label>
      </div>
      <label>Qual experiência te interessa? <span>*</span>
        <select name="interest" value={interest} onChange={(event) => setInterest(event.target.value)} required>
          {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </label>
      {interest === "imersao" && <div className="form-row">
        <label>Participantes estimados<input type="number" name="participants" min={1} max={2000} placeholder="Ex.: 30" /></label>
        <label>Data ou período desejado<input type="text" name="eventDate" maxLength={100} placeholder="Ex.: março de 2027" /></label>
      </div>}
      <label>Conte um pouco sobre o evento<textarea name="message" rows={4} maxLength={2500} placeholder="Conte o formato, público e o que sua empresa está buscando..." /></label>
      <div className="hidden-field" aria-hidden="true"><label>Seu website <input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="privacy-check"><input name="consent" type="checkbox" required /> <span>Concordo com o uso dos meus dados exclusivamente para o retorno desta solicitação de contato. <b>*</b></span></label>
      <button type="submit" className="button button-dark form-submit" disabled={status === "sending"}>
        {status === "sending" ? <>Enviando <LoaderCircle size={18} className="spin" /></> : <>Enviar solicitação <ArrowUpRight size={18} /></>}
      </button>
      {message && <p role="status" className={"form-message " + status}>
        {status === "sent" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}{message}
      </p>}
      <p className="form-legal">Seus dados não serão utilizados para campanhas sem seu consentimento.</p>
    </form>
  );
}
