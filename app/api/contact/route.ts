import { NextResponse } from "next/server";

export const runtime = "nodejs";

function clean(input: unknown, limit = 2500) {
  return typeof input === "string" ? input.trim().slice(0, limit) : "";
}

function escapeHtml(input: string) {
  const replacements: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return input.replace(/[&<>"']/g, (char) => replacements[char] || char);
}

const interests: Record<string, string> = {
  jornada: "A Jornada em Busca da Cura",
  longevidade: "A Ciência da Longevidade",
  futuro: "O Futuro da Saúde",
  imersao: "Imersão Corporativa Esphera",
  outros: "Outros assuntos e parcerias",
};

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  const recipient = process.env.LEAD_TO_EMAIL;
  const sender = process.env.SITE_FROM_EMAIL;
  if (!key || !recipient || !sender) {
    return NextResponse.json(
      {
        message:
          "O canal de propostas está em configuração. Entre em contato diretamente com a organização.",
      },
      { status: 503 },
    );
  }
  let body: Record<string, unknown>;
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json"))
      throw new Error("Invalid content type");
    body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body))
      throw new Error("Invalid body");
  } catch {
    return NextResponse.json({ message: "Dados inválidos." }, { status: 400 });
  }

  if (clean(body.website))
    return NextResponse.json({ message: "Solicitação recebida." });
  const name = clean(body.name, 120);
  const company = clean(body.company, 150);
  const email = clean(body.email, 180);
  const phone = clean(body.phone, 25);
  const interest = clean(body.interest, 32);
  const participants = clean(body.participants, 10);
  const eventDate = clean(body.eventDate, 100);
  const message = clean(body.message);
  if (
    name.length < 2 ||
    company.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone.replace(/\D/g, "").length < 8 ||
    !interests[interest] ||
    body.consent !== true
  ) {
    return NextResponse.json(
      { message: "Confira os campos obrigatórios e o consentimento." },
      { status: 400 },
    );
  }

  const details = [
    ["Nome", name],
    ["Empresa", company],
    ["E-mail", email],
    ["WhatsApp", phone],
    ["Interesse", interests[interest]],
    ["Participantes", participants || "Não informado"],
    ["Período", eventDate || "Não informado"],
    ["Campanha", clean(body.campaign, 450) || "Sem identificação"],
    ["Mensagem", message || "Não informada"],
  ];
  const html = [
    "<div style='font-family:Arial,sans-serif;max-width:680px;margin:auto;line-height:1.7;color:#213b31'>",
    "<h2>Nova solicitação — André Brunetto</h2>",
    ...details.map(
      ([label, value]) =>
        "<p><strong>" +
        escapeHtml(label) +
        ":</strong> " +
        escapeHtml(value).replace(/\n/g, "<br>") +
        "</p>",
    ),
    "<hr><small>Recebido pelo formulário do site. Tratar os dados apenas para este contato.</small></div>",
  ].join("");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: "Nova proposta — " + interests[interest] + " | " + company,
        html,
      }),
    });
    if (!response.ok) throw new Error("delivery error");
    return NextResponse.json({ message: "Solicitação enviada com sucesso." });
  } catch {
    return NextResponse.json(
      {
        message:
          "Não foi possível concluir o envio. Tente novamente mais tarde.",
      },
      { status: 502 },
    );
  }
}
