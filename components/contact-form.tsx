"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

const options = [
  { value: "jornada", label: "Palestra — A Jornada em Busca da Cura" },
  { value: "longevidade", label: "Palestra — A Ciência da Longevidade" },
  { value: "futuro", label: "Palestra — O Futuro da Saúde" },
  { value: "imersao", label: "Imersão Corporativa Esphera" },
  { value: "outros", label: "Outros assuntos e parcerias" },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const sending = useRef(false);
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [interest, setInterest] = useState("jornada");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get(
      "interesse",
    );
    if (requested && options.some((option) => option.value === requested))
      setInterest(requested);
    function choose(event: MouseEvent) {
      if (sending.current) return;
      const value =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-interest]")?.dataset
              .interest
          : null;
      if (value && options.some((option) => option.value === value)) {
        setInterest(value);
        setStep(1);
        setMessage("");
        setStatus("idle");
      }
    }
    document.addEventListener("click", choose);
    return () => document.removeEventListener("click", choose);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    if (step === 1) {
      setStep(2);
      requestAnimationFrame(() =>
        document.querySelector<HTMLInputElement>('[name="email"]')?.focus(),
      );
      return;
    }
    sending.current = true;
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload: Record<string, unknown> = Object.fromEntries(
      formData.entries(),
    );
    const query = new URLSearchParams(window.location.search);
    payload.campaign = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
    ]
      .filter((k) => query.has(k))
      .map((k) => k + "=" + query.get(k))
      .join(" & ");
    payload.interest = interest;
    payload.consent = formData.get("consent") === "on";

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data: { message?: string } = await response
        .json()
        .catch(() => ({}));
      if (!response.ok)
        throw new Error(data.message || "Não foi possível enviar agora.");
      setStatus("sent");
      setMessage(
        "Sua solicitação foi enviada. Nossa equipe entrará em contato.",
      );
      form.reset();
      setStep(1);
      window.dispatchEvent(
        new CustomEvent("proposal-sent", { detail: interest }),
      );
    } catch (error) {
      setStatus("error");
      setMessage(
        controller.signal.aborted
          ? "O envio demorou mais que o previsto. Não conseguimos confirmar a entrega. Seus dados continuam aqui."
          : error instanceof Error && !(error instanceof TypeError)
            ? error.message
            : "Ocorreu um erro. Tente novamente.",
      );
    } finally {
      sending.current = false;
      window.clearTimeout(timer);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate={false}>
      <div className="progress" aria-live="polite">
        {step === 1 ? "1 de 2 · Seu encontro" : "2 de 2 · Como falar com você"}
      </div>
      <fieldset hidden={step !== 1}>
        <div className="form-row">
          <label>
            Seu nome <span>*</span>
            <input
              name="name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={120}
              placeholder="Como podemos chamar você?"
            />
          </label>
          <label>
            Empresa / instituição <span>*</span>
            <input
              name="company"
              minLength={2}
              required
              maxLength={150}
              placeholder="Nome da organização"
            />
          </label>
        </div>
        <label>
          Qual experiência te interessa? <span>*</span>
          <select
            name="interest"
            value={interest}
            onChange={(event) => setInterest(event.target.value)}
            required
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        {step === 1 && (
          <button className="button">
            Continuar <ArrowUpRight size={18} />
          </button>
        )}
      </fieldset>
      <fieldset hidden={step !== 2} disabled={step !== 2}>
        <div className="form-row">
          <label>
            E-mail profissional <span>*</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={180}
              placeholder="voce@empresa.com.br"
            />
          </label>
          <label>
            WhatsApp <span>*</span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              required
              minLength={8}
              maxLength={25}
              placeholder="(51) 99999-9999"
            />
          </label>
        </div>
        {interest === "imersao" && (
          <div className="form-row">
            <label>
              Participantes estimados
              <input
                type="number"
                name="participants"
                min={1}
                max={2000}
                placeholder="Ex.: 30"
              />
            </label>
            <label>
              Data ou período desejado
              <input
                type="text"
                name="eventDate"
                maxLength={100}
                placeholder="Ex.: março de 2027"
              />
            </label>
          </div>
        )}
        <label>
          {interest === "imersao"
            ? "Objetivo e necessidades específicas"
            : "Conte um pouco sobre o evento"}
          <textarea
            name="message"
            rows={4}
            maxLength={2500}
            placeholder="Conte o formato, público e o que sua empresa está buscando..."
          />
        </label>
        <div className="hidden-field" aria-hidden="true">
          <label>
            Seu website{" "}
            <input
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </div>
        <label className="privacy-check">
          <input name="consent" type="checkbox" required />{" "}
          <span>
            Concordo com o uso dos meus dados exclusivamente para o retorno
            desta solicitação de contato. <b>*</b>
          </span>
        </label>
        <div className="actions">
          <button
            type="button"
            className="link"
            disabled={status === "sending"}
            onClick={() => {
              setMessage("");
              setStep(1);
              requestAnimationFrame(() =>
                document
                  .querySelector<HTMLInputElement>('[name="name"]')
                  ?.focus(),
              );
            }}
          >
            Voltar
          </button>
          <button
            type="submit"
            className="button button-dark form-submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? (
              <>
                Enviando <LoaderCircle size={18} className="spin" />
              </>
            ) : (
              <>
                Enviar solicitação <ArrowUpRight size={18} />
              </>
            )}
          </button>
        </div>
      </fieldset>
      {message && (
        <p role="status" className={"form-message " + status}>
          {status === "sent" ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertCircle size={18} />
          )}
          {message}
        </p>
      )}
      <p className="form-legal">
        Seus dados não serão utilizados para campanhas sem seu consentimento.
      </p>
    </form>
  );
}
