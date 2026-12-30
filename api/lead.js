// api/lead.js — função serverless da Vercel que recebe os formulários
// da landing do EdifiCore ("acesso" e "contato") e envia por e-mail via Resend.
//
// Variáveis de ambiente (Vercel > Settings > Environment Variables):
//   RESEND_API_KEY  chave da conta Resend (resend.com, plano grátis serve)
//   LEAD_TO_EMAIL   e-mail que recebe as solicitações (o seu)
//   LEAD_FROM_EMAIL remetente verificado no Resend.
//                   Sem domínio verificado, use onboarding@resend.dev —
//                   mas nesse modo o Resend só entrega para o e-mail dono
//                   da conta. Para produção, verifique o domínio.

const CAMPOS = {
  acesso: ["nome", "empresa", "email", "whatsapp", "cidade", "obras", "controle", "equipe", "mensagem"],
  contato: ["nome", "email", "empresa", "assunto", "mensagem"],
};

const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s || ""));

function validar(kind, data) {
  if (!CAMPOS[kind]) return "Tipo de formulário inválido.";
  if (!data || typeof data !== "object") return "Dados ausentes.";
  if (String(data.nome || "").trim().length < 3) return "Informe seu nome.";
  if (!isEmail(data.email)) return "E-mail inválido.";
  if (kind === "acesso") {
    if (String(data.empresa || "").trim().length < 2) return "Informe a empresa.";
    if (String(data.whatsapp || "").replace(/\D/g, "").length < 10) return "Informe DDD + número.";
  }
  if (kind === "contato" && String(data.mensagem || "").trim().length < 10) {
    return "Escreva ao menos algumas palavras.";
  }
  return null;
}

function montarTexto(kind, data) {
  const titulo = kind === "acesso" ? "Nova solicitação de acesso — EdifiCore" : "Nova mensagem de contato — EdifiCore";
  const linhas = CAMPOS[kind]
    .filter((c) => String(data[c] || "").trim() !== "")
    .map((c) => `${c}: ${String(data[c]).trim()}`);
  return { titulo, texto: [titulo, "", ...linhas, "", `Recebido em ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}`].join("\n") };
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Método não permitido." });

  const { kind, data } = req.body || {};

  // Honeypot anti-spam: campo invisível que humano não preenche.
  if (data && data._hp) return res.status(200).json({ ok: true });

  const erro = validar(kind, data);
  if (erro) return res.status(400).json({ ok: false, error: erro });

  const { RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !LEAD_TO_EMAIL) {
    console.error("Faltam RESEND_API_KEY e/ou LEAD_TO_EMAIL nas variáveis de ambiente.");
    return res.status(500).json({ ok: false, error: "Formulário indisponível no momento." });
  }

  const { titulo, texto } = montarTexto(kind, data);

  const resp = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: LEAD_FROM_EMAIL || "EdifiCore <onboarding@resend.dev>",
      to: [LEAD_TO_EMAIL],
      reply_to: data.email,
      subject: titulo,
      text: texto,
    }),
  });

  if (!resp.ok) {
    console.error("Resend respondeu", resp.status, await resp.text());
    return res.status(502).json({ ok: false, error: "Não foi possível enviar agora. Tente de novo." });
  }

  return res.status(200).json({ ok: true });
}
