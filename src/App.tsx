import { useState, useEffect, useCallback } from "react";

/* ============================================================
   MARCA — único lugar onde o nome do produto é definido
   ============================================================ */
const BRAND = {
  nome: "EdifiCore",
  parte1: "Edifi",              // wordmark em duas cores: Edifi + Core
  parte2: "Core",
  dominio: "vanillasolutions.com.br",  // confirme o domínio real antes de publicar
  appHost: "app.edificore.com.br",
};

/* ============================================================
   CONFIGURAÇÃO — dados da empresa usados nas páginas
   Itens entre [colchetes] são placeholders: preencha antes de publicar.
   Deixe whatsapp vazio ("") para esconder o canal.
   ============================================================ */
const CONFIG = {
  empresa: "Vanilla Solutions",
  razaoSocial: "[Razão social — preencher quando o CNPJ abrir]",
  cnpj: "[CNPJ — preencher quando abrir]",
  emailContato: `contato@${BRAND.dominio}`,
  emailSuporte: `suporte@${BRAND.dominio}`,
  emailPrivacidade: "contato@vanillasolutions.com.br",
  whatsapp: "",                 // somente dígitos com DDI. Ex.: 5551999999999
  whatsappLabel: "",            // Ex.: (51) 99999-9999
  horario: "Segunda a sexta, em horário comercial",
  prazoContato: "24 horas",
  prazoSuporte: "1 dia útil",
  foro: "Lajeado/RS",
  atualizadoEm: "29 de dezembro de 2026",
  mostrarAvisoRevisao: false,    // desligar quando razão social/CNPJ forem preenchidos e o texto passar por revisão
};

/* ============================================================
   ÍCONES — SVG embutido (não depende de fonte de emoji do sistema)
   Cada ícone é uma lista de paths em grade 24x24, traço 2px.
   ============================================================ */
const ICONS = {
  home: ["M3 10.5 12 3l9 7.5", "M5 9.5V21h5v-6h4v6h5V9.5"],
  building: ["M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16", "M15 9h4a1 1 0 0 1 1 1v11", "M2 21h20", "M8 8h2", "M8 12h2", "M8 16h2"],
  tree: ["M9 3h6v5H9z", "M3 16h6v5H3z", "M15 16h6v5h-6z", "M12 8v4", "M6 16v-4h12v4"],
  box: ["M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z", "M12 12l8-4.5", "M12 12v9", "M12 12 4 7.5"],
  coins: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M14.6 9.3C14.2 8.5 13.3 8 12 8c-1.5 0-2.6.8-2.6 2s1 1.7 2.6 2 2.6.8 2.6 2-1.1 2-2.6 2c-1.3 0-2.2-.5-2.6-1.3", "M12 6v2", "M12 16v2"],
  users: ["M16 20v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1", "M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z", "M20 20v-1a4 4 0 0 0-3-3.9", "M16 4.2a3.5 3.5 0 0 1 0 6.6"],
  user: ["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"],
  clip: ["M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7"],
  map: ["M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z", "M9 4v14", "M15 6v14"],
  clock: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M12 7v5l3 2"],
  card: ["M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z", "M3 10h18", "M7 15h3"],
  truck: ["M2 6h11v10H2z", "M13 9h4l4 4v3h-8V9z", "M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", "M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"],
  briefcase: ["M3 8h18v12H3z", "M9 8V5h6v3", "M3 13h18"],
  calendar: ["M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z", "M4 10h16", "M8 3v4", "M16 3v4"],
  chart: ["M3 21h18", "M6 21V11", "M12 21V4", "M18 21v-8"],
  file: ["M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z", "M14 3v5h5", "M9 13h6", "M9 17h6"],
  zap: ["M13 2 4 14h7l-1 8 9-12h-7l1-8z"],
  lock: ["M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z", "M8 11V8a4 4 0 0 1 8 0v3"],
  wrench: ["M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"],
  message: ["M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z"],
  mail: ["M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z", "M3 7l9 6 9-6"],
  checkc: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M8 12.5l2.7 2.7L16 9.5"],
  send: ["M21 3 3 10.5l7 3 3 7L21 3z", "M10 13.5 21 3"],
  compass: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M15.5 8.5l-2 5-5 2 2-5 5-2z"],
  sprout: ["M12 21v-8", "M12 13c0-4 2.5-6.5 7-6.5 0 4.5-2.5 6.5-7 6.5z", "M12 15c0-3-2-5-6-5 0 3.5 2 5 6 5z"],
};

function Icon({ name, size = 20, style = {}, className = "" }) {
  const paths = ICONS[name] || [];
  return (
    <svg className={`ic ${className}`} style={style} viewBox="0 0 24 24" width={size} height={size}
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

/* O CSS da landing fica em src/index.css (importado em src/main.tsx). */


/* ============================================================
   DADOS DA HOME
   ============================================================ */
const NAV_LINKS = [
  { id: "showcase", label: "O sistema" },
  { id: "features", label: "Funcionalidades" },
  { id: "modules", label: "Módulos" },
  { id: "how", label: "Como funciona" },
  { id: "pricing", label: "Preços" },
];

const SIDE_ITEMS = [
  ["home", "Início"], ["building", "Obras"], ["tree", "Etapas"], ["box", "Lançamentos"],
  ["home", "Unidades"], ["users", "Funcionários"], ["chart", "Relatórios"],
];

const ETAPAS = [
  { n: "1. Fundação", p: "100%", c: "p-g", sel: true, kids: [["1.1 Locação da obra", "100%", "p-g"], ["1.2 Escavação", "100%", "p-g"], ["1.3 Concretagem", "100%", "p-g"]] },
  { n: "2. Estrutura", p: "100%", c: "p-g" },
  { n: "3. Alvenaria", p: "65%", c: "p-y", kids: [["3.1 Paredes externas", "80%", "p-y"], ["3.2 Paredes internas", "45%", "p-y"]] },
  { n: "4. Instalações Elétricas", p: "20%", c: "p-o" },
  { n: "5. Acabamento", p: "0%", c: "p-b" },
];

const LANCAMENTOS = [
  ["08/01", "Cimento CP-II", "Fundação", "R$ 8.400", "Pago", "p-g"],
  ["10/01", "Areia grossa", "Fundação", "R$ 5.400", "Pago", "p-g"],
  ["05/02", "Aço CA-50", "Estrutura", "R$ 36.000", "Pago", "p-g"],
  ["20/02", "Concreto usinado", "Estrutura", "R$ 48.000", "Pago", "p-g"],
  ["08/04", "Fio elétrico 2,5mm", "Instalações", "R$ 18.000", "Pago", "p-g"],
  ["28/04", "Quadro elétrico", "Instalações", "R$ 22.400", "Em aberto", "p-y"],
];

const FEATURES = [
  { icon: "tree", bg: "#fef0e6", fg: "#D35400", title: "Etapas em árvore", desc: "Organize as etapas da obra em hierarquia com sub-etapas, posição, progresso e status." },
  { icon: "box", bg: "#eaf3fb", fg: "#1a6fa0", title: "Controle de lançamentos", desc: "Registre materiais por obra e etapa, com fornecedor, quantidade, valor e forma de pagamento." },
  { icon: "coins", bg: "#e8f8f0", fg: "#1e8449", title: "Gestão financeira", desc: "Orçamento previsto vs realizado, entradas de unidades vendidas e comissões de corretores." },
  { icon: "users", bg: "#fef9e7", fg: "#b7950b", title: "Equipe e ponto", desc: "Cadastre funcionários, registre horas por obra e etapa e controle os pagamentos." },
  { icon: "home", bg: "#f5eef8", fg: "#6c3483", title: "Vendas e unidades", desc: "Gerencie unidades, compradores e corretores. Veja o que foi recebido e o que está em aberto." },
  { icon: "clip", bg: "#fdecea", fg: "#c0392b", title: "Anexos nos registros", desc: "Notas fiscais, comprovantes e fotos anexados direto no lançamento, na obra ou na etapa." },
];

const STEPS = [
  { t: "Solicite o acesso", d: "Preencha o formulário. Entramos em contato em até 24h para conversar sobre sua necessidade." },
  { t: "Configure sua empresa", d: "Cadastre obras, equipes, fornecedores e a estrutura de etapas." },
  { t: "Lance e acompanhe", d: "Registre materiais, horas e vendas e acompanhe o progresso em tempo real." },
  { t: "Gere relatórios", d: "Exporte relatórios profissionais em PDF ou Excel." },
];

const MODULES = [
  ["building", "Obras", "Empreendimentos"], ["tree", "Etapas", "Árvore hierárquica"], ["map", "Terrenos", "Lotes e matrículas"],
  ["box", "Materiais", "Catálogo e estoque"], ["coins", "Lançamentos", "Entradas por obra"], ["home", "Unidades", "Imóveis à venda"],
  ["users", "Funcionários", "Equipe de obra"], ["clock", "Ponto", "Horas trabalhadas"], ["card", "Pagamentos", "Folha de equipe"],
  ["truck", "Fornecedores", "Parceiros"], ["briefcase", "Corretores", "Vendas e comissões"], ["user", "Compradores", "Clientes"],
  ["calendar", "Agenda", "Prazos e eventos"], ["chart", "Relatórios", "PDF e Excel"],
];

const PROMISES = [
  ["zap", "Onboarding personalizado", "Configuramos o sistema junto com você."],
  ["lock", "Seus dados são seus", "Dados isolados por empresa, com sigilo total."],
  ["wrench", "Suporte direto", "Atendimento humano, falando com quem desenvolveu."],
  ["message", "Sua opinião molda o sistema", "Sugestões são bem-vindas e avaliadas com prioridade."],
];

/* ============================================================
   META POR PÁGINA (título da aba + descrição)
   ============================================================ */
const PAGE_META = {
  home: { title: `${BRAND.nome} — Gestão de obras do início ao fim`, desc: `${BRAND.nome}: sistema de gestão para construtoras. Controle obras, etapas, materiais, equipes, vendas e finanças em um só lugar.` },
  sobre: { title: `Sobre — ${BRAND.nome}`, desc: `Conheça o ${BRAND.nome}, o sistema de gestão de obras que reúne etapas, materiais, equipe, vendas e finanças em um só lugar.` },
  contato: { title: `Contato — ${BRAND.nome}`, desc: `Fale com a equipe do ${BRAND.nome}: dúvidas, propostas e solicitação de acesso.` },
  suporte: { title: `Suporte — ${BRAND.nome}`, desc: `Central de suporte do ${BRAND.nome}: como abrir um chamado e respostas para as dúvidas mais comuns.` },
  privacidade: { title: `Política de Privacidade — ${BRAND.nome}`, desc: `Como o ${BRAND.nome} trata dados pessoais, conforme a LGPD.` },
  termos: { title: `Termos de Uso — ${BRAND.nome}`, desc: `Condições de uso do sistema ${BRAND.nome}.` },
};

/* Rotas reais de cada página (sem biblioteca de roteamento). */
const PAGE_PATHS = {
  home: "/",
  sobre: "/sobre",
  contato: "/contato",
  suporte: "/suporte",
  privacidade: "/privacidade",
  termos: "/termos",
};
const PATH_PAGES = Object.fromEntries(
  Object.entries(PAGE_PATHS).map(([page, path]) => [path, page])
);

function pageFromPath(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PATH_PAGES[path] || "home";
}


const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><polygon points="24,1 46,12 46,36 24,47 2,36 2,12" fill="#D35400"/><rect x="13" y="13" width="22" height="4" rx="2" fill="white"/><rect x="13" y="22" width="16" height="4" rx="2" fill="#FAD7A0"/><rect x="13" y="31" width="22" height="4" rx="2" fill="white"/><rect x="13" y="13" width="4" height="22" rx="2" fill="white"/></svg>`;

function useDocumentHead(page) {
  useEffect(() => {
    const meta = PAGE_META[page] || PAGE_META.home;
    document.title = meta.title;

    const upsert = (selector, tag, attrs) => {
      let el = document.head.querySelector(selector);
      if (!el) { el = document.createElement(tag); document.head.appendChild(el); }
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    };
    upsert('link[rel="icon"]', "link", { rel: "icon", type: "image/svg+xml", href: `data:image/svg+xml,${encodeURIComponent(FAVICON_SVG)}` });
    const pageUrl = `https://www.edificore.com.br${PAGE_PATHS[page] || "/"}`;
    upsert('meta[name="description"]', "meta", { name: "description", content: meta.desc });
    upsert('meta[name="theme-color"]', "meta", { name: "theme-color", content: "#1C2433" });
    upsert('link[rel="canonical"]', "link", { rel: "canonical", href: pageUrl });
    upsert('meta[property="og:title"]', "meta", { property: "og:title", content: meta.title });
    upsert('meta[property="og:description"]', "meta", { property: "og:description", content: meta.desc });
    upsert('meta[property="og:url"]', "meta", { property: "og:url", content: pageUrl });
    upsert('meta[name="twitter:title"]', "meta", { name: "twitter:title", content: meta.title });
    upsert('meta[name="twitter:description"]', "meta", { name: "twitter:description", content: meta.desc });
  }, [page]);
}

/* ============================================================
   COMPONENTES BÁSICOS
   ============================================================ */
const LogoMark = ({ size = 32 }) => (
  <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
    <polygon points="24,1 46,12 46,36 24,47 2,36 2,12" fill="#D35400" />
    <rect x="13" y="13" width="22" height="4" rx="2" fill="white" />
    <rect x="13" y="22" width="16" height="4" rx="2" fill="#FAD7A0" />
    <rect x="13" y="31" width="22" height="4" rx="2" fill="white" />
    <rect x="13" y="13" width="4" height="22" rx="2" fill="white" />
  </svg>
);

const Brand = ({ size = 18 }) => (
  <div className="brand" style={{ fontSize: size }}><span>{BRAND.parte1}</span><span>{BRAND.parte2}</span></div>
);

const Pill = ({ c, children }) => <span className={`pill ${c}`}>{children}</span>;

/* Campo de formulário — definido FORA dos formulários (evita perder o foco a cada tecla) */
function Field({ label, error = undefined, span2 = false, children }) {
  return (
    <div className={`fg2 ${span2 ? "span2" : ""}`}>
      <label className="fl2">{label}</label>
      {children}
      {error && <span className="fe">{error}</span>}
    </div>
  );
}

/* TODO: trocar por envio real (fetch POST para o seu backend). Stub para a landing funcionar sozinha. */
async function submitLead(kind, data) {
  const resp = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, data }),
  });
  const json = await resp.json().catch(() => ({}));
  if (!resp.ok || !json.ok) {
    throw new Error(json.error || "Falha no envio.");
  }
  return { ok: true, kind, data };
}

function useLeadForm(initial, validateFn, kind) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({whatsapp: undefined, nome: undefined, email: undefined, empresa: undefined, mensagem: undefined});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  const bind = (name) => ({
    value: values[name],
    onChange: (e) => {
      const v = e.target.value;
      setValues((s) => ({ ...s, [name]: v }));
      setErrors((er) => (er[name] ? { ...er, [name]: undefined } : er));
    },
  });

  const submit = async () => {
    const e = validateFn(values);
    setErrors(e);
    if (Object.values(e).some(Boolean)) return;
    setStatus("sending");
    try {
      const res = await submitLead(kind, values);
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  return { values, errors, status, bind, submit };
}

const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

/* ============================================================
   MOCKUPS DO SISTEMA (troque por <img> com prints reais quando tiver)
   ============================================================ */
function BrowserFrame({ url, children }) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <div className="b-dots">
          <span className="b-dot" style={{ background: "#ff5f57" }} />
          <span className="b-dot" style={{ background: "#febc2e" }} />
          <span className="b-dot" style={{ background: "#28c840" }} />
        </div>
        <div className="b-url"><Icon name="lock" size={9} />{url}</div>
      </div>
      {children}
    </div>
  );
}

function SideNav({ active }) {
  return (
    <div className="s-side">
      <div className="s-logo"><LogoMark size={16} /><Brand size={12} /></div>
      {SIDE_ITEMS.map(([icon, label]) => (
        <div key={label} className={`s-nav ${label === active ? "on" : ""}`}><Icon name={icon} size={12} />{label}</div>
      ))}
    </div>
  );
}

function ShotDash() {
  const obras = [
    ["Parque das Flores", "Em andamento", "p-y", 42, "#D35400"],
    ["Edifício Comercial", "Atrasada", "p-r", 78, "#E67E22"],
    ["Galpão Industrial", "Em andamento", "p-y", 8, "#D35400"],
    ["Vila Nova", "Concluída", "p-g", 100, "#1e8449"],
  ];
  const bars = [30, 48, 66, 82, 58, 100];
  return (
    <BrowserFrame url={`${BRAND.appHost}/inicio`}>
      <div className="shot">
        <SideNav active="Início" />
        <div className="s-main">
          <div className="s-top">Início</div>
          <div className="s-body">
            <div className="s-kpis">
              <div className="s-kpi"><b style={{ color: "#D35400" }}>3</b><small>Obras em andamento</small></div>
              <div className="s-kpi"><b>R$ 2,4M</b><small>Valor total previsto</small></div>
              <div className="s-kpi"><b style={{ color: "#1e8449" }}>14</b><small>Funcionários ativos</small></div>
              <div className="s-kpi"><b style={{ color: "#c0392b" }}>2</b><small>Obras com atraso</small></div>
            </div>
            <div className="s-two">
              <div className="s-card">
                <h4>Obras em andamento</h4>
                {obras.map(([nome, status, c, pct, cor]) => (
                  <div className="s-obra" key={nome}>
                    <span className="nm">{nome}</span><Pill c={c}>{status}</Pill>
                    <div className="s-bar"><i style={{ width: `${pct}%`, background: cor }} /></div>
                  </div>
                ))}
              </div>
              <div className="s-card">
                <h4>Gastos por mês</h4>
                <div className="s-chart">
                  {bars.map((h, i) => <i key={i} className={i === bars.length - 1 ? "hi" : ""} style={{ height: `${h}%` }} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function TreeRow({ n, p, c, root = false, sel = false }) {
  return (
    <div className={`t-row ${root ? "root" : ""} ${sel ? "sel" : ""}`}>
      {root ? <Icon name="building" size={11} style={{ color: "#D35400" }} /> : <span className="t-dot" />}
      <span className="n">{n}</span><Pill c={c}>{p}</Pill>
    </div>
  );
}

function ShotEtapas() {
  return (
    <BrowserFrame url={`${BRAND.appHost}/etapas`}>
      <div className="shot">
        <SideNav active="Etapas" />
        <div className="s-main">
          <div className="s-top">Etapas <span style={{ fontWeight: 400, color: "#999", marginLeft: 6, fontSize: 10 }}>/ Parque das Flores</span></div>
          <div className="s-body">
            <div className="s-card">
              {ETAPAS.map((e) => (
                <div key={e.n}>
                  <TreeRow n={e.n} p={e.p} c={e.c} root sel={e.sel} />
                  {e.kids && (
                    <div className="t-kids">
                      {e.kids.map(([n, p, c]) => <TreeRow key={n} n={n} p={p} c={c} />)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function ShotLanc() {
  return (
    <BrowserFrame url={`${BRAND.appHost}/lancamentos`}>
      <div className="shot">
        <SideNav active="Lançamentos" />
        <div className="s-main">
          <div className="s-top">Lançamentos de Materiais</div>
          <div className="s-body">
            <div className="s-kpis">
              <div className="s-kpi"><b>87</b><small>Lançamentos</small></div>
              <div className="s-kpi"><b>R$ 357K</b><small>Valor total</small></div>
              <div className="s-kpi"><b style={{ color: "#1e8449" }}>R$ 312K</b><small>Pago</small></div>
              <div className="s-kpi"><b style={{ color: "#c0392b" }}>R$ 44K</b><small>Em aberto</small></div>
            </div>
            <div className="s-card s-scroll" style={{ padding: 0 }}>
              <table className="s-table">
                <thead><tr><th>Data</th><th>Descrição</th><th>Etapa</th><th>Valor</th><th>Status</th></tr></thead>
                <tbody>
                  {LANCAMENTOS.map(([d, n, e, v, s, c]) => (
                    <tr key={d + n}><td>{d}</td><td><b>{n}</b></td><td>{e}</td><td><b>{v}</b></td><td><Pill c={c}>{s}</Pill></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function ShotPdf() {
  const linhas = [
    ["Residencial Parque das Flores", "R$ 357.000"], ["Edifício Comercial Centro", "R$ 936.000"],
    ["Galpão Industrial Norte", "R$ 38.400"], ["Condomínio Vila Nova", "R$ 320.000"],
  ];
  return (
    <BrowserFrame url={`${BRAND.appHost}/relatorios`}>
      <div className="shot">
        <SideNav active="Relatórios" />
        <div className="pdf-wrap">
          <div className="pdf-page">
            <div className="pdf-h"><b>Gastos por Obra</b><small>Construtora Silva &amp; Filhos · Jan–Abr 2026</small></div>
            <div className="pdf-sum">
              <div><b>4</b><small>Obras</small></div><div><b>R$ 2,8M</b><small>Previsto</small></div><div><b>55%</b><small>Utilizado</small></div>
            </div>
            <div className="pdf-body">
              {linhas.map(([a, b]) => <div className="pdf-line" key={a}><span>{a}</span><b>{b}</b></div>)}
              <div className="s-chart" style={{ height: 60, marginTop: 10 }}>
                <i style={{ height: "45%" }} /><i className="hi" style={{ height: "100%" }} /><i style={{ height: "12%" }} /><i style={{ height: "40%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

const SHOTS = {
  dash:   { icon: "chart", label: "Dashboard",     Comp: ShotDash,   caption: <><strong>Dashboard</strong> — o estado de todas as obras em poucos segundos.</> },
  etapas: { icon: "tree",  label: "Etapas",        Comp: ShotEtapas, caption: <><strong>Etapas em árvore</strong> — progresso e status de cada fase da obra.</> },
  lanc:   { icon: "box",   label: "Lançamentos",   Comp: ShotLanc,   caption: <><strong>Lançamentos</strong> — materiais por obra, etapa e fornecedor.</> },
  pdf:    { icon: "file",  label: "Relatório PDF", Comp: ShotPdf,    caption: <><strong>Relatórios</strong> — documentos profissionais prontos para exportar.</> },
};

/* ============================================================
   NAV / FOOTER / CTA MOBILE
   ============================================================ */
function Navbar({ onGo }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id) => { setOpen(false); onGo(id); };

  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <button className="nav-logo" onClick={() => go("hero")} aria-label="Ir para o início">
          <LogoMark /><Brand />
        </button>
        <button
          className={`nav-toggle ${open ? "open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
        <div className={`nav-links ${open ? "open" : ""}`}>
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => { e.preventDefault(); go(l.id); }}>{l.label}</a>
          ))}
          <a href="#form" className="nav-cta" onClick={(e) => { e.preventDefault(); go("form"); }}>Solicitar acesso</a>
        </div>
      </div>
    </nav>
  );
}

function Footer({ onGo, onPage }) {
  const section = (id, label) => (
    <a className="footer-link" href={`#${id}`} onClick={(e) => { e.preventDefault(); onGo(id); }}>{label}</a>
  );
  const page = (p, label) => (
    <a className="footer-link" href={`/${p}`} onClick={(e) => { e.preventDefault(); onPage(p); }}>{label}</a>
  );
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="footer-logo"><LogoMark size={28} /><Brand size={16} /></div>
            <div className="footer-tagline">Gestão de obras do início ao fim. Do terreno à entrega, tudo em um lugar.</div>
          </div>
          <div>
            <div className="footer-col-title">Sistema</div>
            {section("showcase", "O sistema")}{section("features", "Funcionalidades")}{section("modules", "Módulos")}{section("form", "Solicitar acesso")}
          </div>
          <div>
            <div className="footer-col-title">Empresa</div>
            {page("sobre", "Sobre")}{page("contato", "Contato")}{page("suporte", "Suporte")}
          </div>
          <div>
            <div className="footer-col-title">Legal</div>
            {page("privacidade", "Privacidade")}{page("termos", "Termos de uso")}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {BRAND.nome}. Todos os direitos reservados.</span>
          <span>Desenvolvido pela <em>{CONFIG.empresa}</em></span>
        </div>
      </div>
    </footer>
  );
}

function MobileCta({ onGo }) {
  const [heroVisible, setHeroVisible] = useState(true);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const form = document.getElementById("form");
    const o1 = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting), { threshold: 0.05 });
    const o2 = new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting), { threshold: 0.1 });
    if (hero) o1.observe(hero);
    if (form) o2.observe(form);
    return () => { o1.disconnect(); o2.disconnect(); };
  }, []);

  return (
    <div className={`mobile-cta ${!heroVisible && !formVisible ? "show" : ""}`}>
      <button onClick={() => onGo("form")}>Solicitar acesso →</button>
    </div>
  );
}

/* ============================================================
   HOME
   ============================================================ */
function Hero({ onGo }) {
  return (
    <section className="hero" id="hero">
      <div className="hero-deco-1" /><div className="hero-deco-2" />
      <div className="container">
        <div className="hero-top">
          <div className="hero-badge"><Icon name="building" size={14} />Gestão de obras inteligente</div>
          <h1 className="hero-title">Sua obra,<br />sob <span>controle.</span></h1>
          <p className="hero-desc">{BRAND.nome} é o sistema completo de gestão para construtoras. Controle obras, etapas, materiais, equipes, vendas e finanças em um só lugar — do terreno à entrega.</p>
          <div className="hero-actions">
            <button className="btn-hero btn-hero-primary" onClick={() => onGo("form")}>Solicitar acesso →</button>
            <button className="btn-hero btn-hero-outline" onClick={() => onGo("showcase")}>Ver o sistema por dentro</button>
          </div>
        </div>
        <div className="hero-shot-wrap">
          <ShotDash />
          <div className="float-badge fb-1"><Icon name="checkc" size={15} style={{ color: "#1e8449" }} />Etapa concluída · <strong style={{ color: "var(--green)" }}>Fundação</strong></div>
          <div className="float-badge fb-2"><Icon name="box" size={15} style={{ color: "#D35400" }} />Novo lançamento · <strong style={{ color: "var(--primary)" }}>R$ 8.400</strong></div>
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  const [active, setActive] = useState("dash");
  const { Comp, caption } = SHOTS[active];

  return (
    <section className="showcase" id="showcase">
      <div className="container">
        <div className="showcase-head">
          <div className="section-tag">Veja por dentro</div>
          <h2 className="section-title">Conheça o {BRAND.nome} na prática</h2>
          <p className="section-desc">Uma interface limpa, pensada para quem vive a obra todo dia — sem planilhas e sem complicação.</p>
        </div>
        <div className="sc-tabs" role="tablist">
          {Object.entries(SHOTS).map(([key, s]) => (
            <button
              key={key}
              role="tab"
              aria-selected={active === key}
              className={`sc-tab ${active === key ? "active" : ""}`}
              onClick={(e) => { setActive(key); e.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); }}
            >
              <Icon name={s.icon} size={15} />{s.label}
            </button>
          ))}
        </div>
        <div className="sc-stage"><Comp /></div>
        <div className="sc-caption">{caption}</div>
      </div>
    </section>
  );
}

function FeatureRow({ tag, title, desc, bullets, shot, reverse = false, alt = false }) {
  const text = (
    <div>
      <div className="section-tag">{tag}</div>
      <h2 className="section-title">{title}</h2>
      <p className="section-desc">{desc}</p>
      <ul className="feat-list">{bullets.map((b) => <li key={b}>{b}</li>)}</ul>
    </div>
  );
  return (
    <section className={`feat-row ${alt ? "alt" : ""}`}>
      <div className="container">
        <div className={`feat-grid ${reverse ? "rev" : ""}`}>
          {reverse ? <>{shot}{text}</> : <>{text}{shot}</>}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-tag">Funcionalidades</div>
        <h2 className="section-title">Tudo que sua construtora precisa</h2>
        <p className="section-desc">Do lançamento de materiais à venda das unidades — toda a gestão em um sistema simples e poderoso.</p>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <div className="feat-card" key={f.title}>
              <div className="feat-icon" style={{ background: f.bg, color: f.fg }}><Icon name={f.icon} size={22} /></div>
              <div className="feat-title">{f.title}</div>
              <div className="feat-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="how" id="how">
      <div className="container">
        <div style={{ textAlign: "center" }}>
          <div className="section-tag">Como funciona</div>
          <h2 className="section-title">Do cadastro à gestão completa</h2>
          <p className="section-desc" style={{ margin: "0 auto" }}>Em poucos passos sua construtora já está operando no {BRAND.nome}.</p>
        </div>
        <div className="steps">
          {STEPS.map((s, i) => (
            <div className="step" key={s.t}>
              <div className="step-num">{i + 1}</div>
              <div><div className="step-title">{s.t}</div><div className="step-desc">{s.d}</div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Modules() {
  return (
    <section className="modules" id="modules">
      <div className="container">
        <div className="section-tag" style={{ background: "rgba(211,84,0,.15)", color: "var(--accent)" }}>Módulos</div>
        <h2 className="section-title">Módulos integrados</h2>
        <p className="section-desc">Cada módulo conectado ao outro — dados que fluem de uma ponta à outra do seu processo construtivo.</p>
        <div className="modules-grid">
          {MODULES.map(([icon, name, sub]) => (
            <div className="mod-item" key={name}>
              <span className="mod-icon"><Icon name={icon} size={22} /></span>
              <div><div className="mod-name">{name}</div><div className="mod-sub">{sub}</div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PLANS = [
  {
    name: "Alicerce", monthly: 249, annual: 208, highlight: false,
    desc: "Para construtora pequena organizando as primeiras obras.",
    items: ["2 obras ativas", "3 usuários", "Obras arquivadas ilimitadas, em modo leitura"],
    cta: "Começar teste de 60 dias",
  },
  {
    name: "Estrutura", monthly: 549, annual: 458, highlight: true,
    desc: "Para quem já tem equipe e várias obras andando ao mesmo tempo.",
    items: ["5 obras ativas", "10 usuários", "Obras arquivadas ilimitadas, em modo leitura", "Implantação: 1 mensalidade, isenta no plano anual"],
    cta: "Começar teste de 60 dias",
  },
  {
    name: "Pilar", monthly: 999, annual: 833, highlight: false,
    desc: "Para operação maior, com mais obras, usuários e controle.",
    items: ["15 obras ativas", "30 usuários", "Obras arquivadas ilimitadas, em modo leitura", "Implantação: 1 mensalidade, isenta no plano anual"],
    cta: "Falar com a gente",
  },
  {
    name: "Enterprise", monthly: null, annual: null, highlight: false,
    desc: "Para grupos e operações com necessidades específicas.",
    items: ["Obras e usuários sob medida", "Condições negociadas caso a caso"],
    cta: "Conversar",
  },
];

const PRICING_SEALS = [
  "60 dias de teste, sem cartão de crédito",
  "Preço de fundador: quem entrar em janeiro trava o valor por 12 meses",
  "Suporte dentro do sistema, com a equipe que constrói o EdifiCore",
  "Seus dados ficam seus: exportação e retenção de 60 dias após o teste",
];

function Pricing({ onGo }) {
  const [annual, setAnnual] = useState(false);
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div style={{ textAlign: "center" }}>
          <div className="section-tag">Preços</div>
          <h2 className="section-title">Preço claro, sem reunião para descobrir</h2>
          <p className="section-desc" style={{ margin: "0 auto" }}>Comece com 60 dias de teste, sem cartão. Sem taxa escondida: o que está aqui é o que você paga.</p>
          <div className="billing-toggle" role="group" aria-label="Período de cobrança">
            <button className={annual ? "" : "on"} onClick={() => setAnnual(false)}>Mensal</button>
            <button className={annual ? "on" : ""} onClick={() => setAnnual(true)}>Anual <span className="billing-save">2 meses grátis</span></button>
          </div>
        </div>
        <div className="pricing-grid">
          {PLANS.map((p) => {
            const price = annual ? p.annual : p.monthly;
            return (
              <div className={`plan-card${p.highlight ? " highlight" : ""}`} key={p.name}>
                {p.highlight && <span className="plan-badge">Mais escolhido</span>}
                <div className="plan-name">{p.name}</div>
                <p className="plan-desc">{p.desc}</p>
                {price ? (
                  <div className="plan-price">
                    <span className="plan-currency">R$</span>
                    <span className="plan-value">{price}</span>
                    <span className="plan-period">/mês</span>
                  </div>
                ) : (
                  <div className="plan-price"><span className="plan-value plan-value-text">Sob análise</span></div>
                )}
                <div className="plan-note">{price ? (annual ? "no plano anual" : "no plano mensal") : "condições sob medida"}</div>
                <ul className="plan-items">
                  {p.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <button className={`plan-cta${p.highlight ? " primary" : ""}`} onClick={() => onGo("form")}>{p.cta}</button>
              </div>
            );
          })}
        </div>
        <div className="pricing-seals">
          {PRICING_SEALS.map((s) => (
            <span className="pricing-seal" key={s}><Icon name="checkc" size={18} />{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

const ACCESS_EMPTY = { nome: "", empresa: "", email: "", whatsapp: "", cidade: "", obras: "1 obra", controle: "Planilha Excel", equipe: "1 a 5", mensagem: "" };

function validateAccess(v) {
  const e = {nome : undefined, empresa: undefined, email: undefined, whatsapp: undefined};
  if (v.nome.trim().length < 3) e.nome = "Informe seu nome.";
  if (v.empresa.trim().length < 2) e.empresa = "Informe a empresa.";
  if (!isEmail(v.email)) e.email = "E-mail inválido.";
  if (v.whatsapp.replace(/\D/g, "").length < 10) e.whatsapp = "Informe DDD + número.";
  return e;
}

function RequestForm() {
  const { errors, status, bind, submit } = useLeadForm(ACCESS_EMPTY, validateAccess, "acesso");

  return (
    <section className="form-section" id="form">
      <div className="container">
        <div className="form-inner">
          <div className="form-left">
            <div className="section-tag">Solicitar acesso</div>
            <h2 className="section-title" style={{ fontSize: 32 }}>Comece a usar o {BRAND.nome}</h2>
            <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.7 }}>
              Preencha o formulário e nossa equipe entra em contato em até 24 horas para entender sua operação e configurar o sistema do jeito certo para você.
            </p>
            <div className="form-promise">
              {PROMISES.map(([icon, t, d]) => (
                <div className="fp-item" key={t}>
                  <div className="fp-icon"><Icon name={icon} size={18} /></div>
                  <div><strong>{t}</strong><span>{d}</span></div>
                </div>
              ))}
            </div>
          </div>

          <div>
            {status === "done" ? (
              <div className="form-success">
                <div className="form-success-icon"><Icon name="checkc" size={36} /></div>
                <h3>Solicitação enviada!</h3>
                <p>Recebemos seu contato e nossa equipe vai falar com você em até <strong>24 horas</strong> pelo WhatsApp ou e-mail informado.</p>
              </div>
            ) : (
              <div className="form-card">
                <div className="form-card-title">Solicite seu acesso</div>
                <div className="form-card-sub">Sem compromisso — conversamos primeiro antes de qualquer coisa.</div>

                <div className="fgrid2">
                  <Field label="Nome completo *" error={errors.nome}>
                    <input className={`fi2 ${errors.nome ? "err" : ""}`} placeholder="Seu nome" autoComplete="name" {...bind("nome")} />
                  </Field>
                  <Field label="Empresa / Construtora *" error={errors.empresa}>
                    <input className={`fi2 ${errors.empresa ? "err" : ""}`} placeholder="Nome da empresa" autoComplete="organization" {...bind("empresa")} />
                  </Field>
                  <Field label="E-mail *" error={errors.email}>
                    <input className={`fi2 ${errors.email ? "err" : ""}`} type="email" inputMode="email" placeholder="seu@email.com" autoComplete="email" {...bind("email")} />
                  </Field>
                  <Field label="WhatsApp *" error={errors.whatsapp}>
                    <input className={`fi2 ${errors.whatsapp ? "err" : ""}`} type="tel" inputMode="tel" placeholder="(00) 99999-9999" autoComplete="tel" {...bind("whatsapp")} />
                  </Field>
                  <Field label="Cidade / Estado">
                    <input className="fi2" placeholder="Ex: Lajeado/RS" {...bind("cidade")} />
                  </Field>
                  <Field label="Obras ativas">
                    <select className="fi2" {...bind("obras")}>
                      <option>1 obra</option><option>2 a 5 obras</option><option>6 a 10 obras</option><option>Mais de 10</option>
                    </select>
                  </Field>
                  <Field label="Como controla hoje?">
                    <select className="fi2" {...bind("controle")}>
                      <option>Planilha Excel</option><option>Papel / caderno</option><option>Outro sistema</option><option>Sem controle formal</option>
                    </select>
                  </Field>
                  <Field label="Funcionários">
                    <select className="fi2" {...bind("equipe")}>
                      <option>1 a 5</option><option>6 a 20</option><option>21 a 50</option><option>Mais de 50</option>
                    </select>
                  </Field>
                  <Field label="O que você mais precisa controlar?" span2>
                    <textarea className="fi2" placeholder="Conte um pouco sobre sua operação..." {...bind("mensagem")} />
                  </Field>
                </div>

                {status === "error" && (
                  <p className="fe" style={{ marginBottom: 12, textAlign: "center" }}>Não foi possível enviar agora. Tente novamente em instantes.</p>
                )}
                <button className="btn-submit" onClick={submit} disabled={status === "sending"}>
                  {status === "sending" ? "Enviando..." : "Quero solicitar acesso →"}
                </button>
                <div className="form-note"><Icon name="lock" size={12} />Seus dados são confidenciais. Não compartilhamos com terceiros.</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage({ onGo }) {
  return (
    <>
      <Hero onGo={onGo} />
      <Showcase />
      <FeatureRow
        tag="Etapas da obra"
        title="Cada etapa organizada em árvore"
        desc="Divida a obra em etapas e sub-etapas, acompanhe o progresso de cada uma e saiba na hora o que está em dia e o que está atrasado."
        bullets={["Etapas e sub-etapas com quantos níveis precisar", "Progresso e status visíveis em cada nó", "Painel de detalhe ao clicar em qualquer etapa"]}
        shot={<ShotEtapas />}
      />
      <FeatureRow
        alt
        reverse
        tag="Relatórios"
        title="Relatórios prontos para enviar"
        desc="Gastos por obra, pagamento de funcionários, vendas e progresso — tudo com a logo da sua empresa, em PDF ou Excel."
        bullets={["Previsto vs realizado por obra", "Filtros por período, obra, etapa e fornecedor", "Documento profissional para clientes e contador"]}
        shot={<ShotPdf />}
      />
      <Features />
      <HowItWorks />
      <Modules />
      <Pricing onGo={onGo} />
      <RequestForm />
    </>
  );
}

/* ============================================================
   PÁGINAS INTERNAS — estrutura comum
   ============================================================ */
function PageHero({ crumb, title, subtitle, onPage }) {
  return (
    <header className="page-hero">
      <div className="container">
        <div className="crumb">
          <button onClick={() => onPage("home")}>Início</button><span>/</span><span>{crumb}</span>
        </div>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-sub">{subtitle}</p>}
      </div>
    </header>
  );
}

function Channel({ icon, bg, fg, title, text, href = undefined, cta = undefined }) {
  const external = href && href.startsWith("http");
  return (
    <div className="channel">
      <div className="feat-icon" style={{ background: bg, color: fg, marginBottom: 0 }}><Icon name={icon} size={22} /></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="feat-title" style={{ marginBottom: 2 }}>{title}</div>
        <div className="feat-desc">{text}</div>
        {href && (
          <a className="ch-link" href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{cta}</a>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SOBRE
   ============================================================ */
const VALORES = [
  ["compass", "#fef0e6", "#D35400", "Simples de usar", "Interface pensada para o dia a dia de quem está na obra e no escritório, sem exigir treinamento longo."],
  ["lock", "#e8f8f0", "#1e8449", "Dados só da sua empresa", "As informações são separadas por empresa, com controle de acesso por perfil de usuário."],
  ["users", "#eaf3fb", "#1a6fa0", "Atendimento direto", "Você fala com quem desenvolve o sistema, sem robôs no meio do caminho."],
  ["sprout", "#f5eef8", "#6c3483", "Evolui com quem usa", "Sugestões dos clientes entram no planejamento e são avaliadas com prioridade."],
];

function SobrePage({ onPage, onGo }) {
  return (
    <>
      <PageHero
        crumb="Sobre"
        onPage={onPage}
        title="Gestão de obra sem depender de planilha"
        subtitle={`O ${BRAND.nome} reúne, em um só lugar, o que costuma ficar espalhado entre planilhas, cadernos e mensagens: obras, etapas, materiais, equipe, vendas e finanças.`}
      />
      <div className="container page-body">
        <div className="block">
          <h2 className="block-title">Por que o {BRAND.nome} existe</h2>
          <p className="block-text">
            Em construtoras pequenas e médias, a informação da obra costuma estar em muitos lugares ao mesmo tempo: uma planilha para os gastos, outra para a equipe, anotações em papel e conversas de WhatsApp com fornecedores.
          </p>
          <p className="block-text">
            O resultado é retrabalho, números que não batem e pouca visão de quanto a obra realmente está custando. O {BRAND.nome} conecta esses dados do terreno à entrega, para que você saiba, a qualquer momento, em que ponto cada obra está.
          </p>
        </div>

        <div className="block">
          <h2 className="block-title">O que nos guia</h2>
          <div className="cards-2">
            {VALORES.map(([icon, bg, fg, t, d]) => (
              <div className="feat-card" key={t}>
                <div className="feat-icon" style={{ background: bg, color: fg }}><Icon name={icon} size={22} /></div>
                <div className="feat-title">{t}</div>
                <div className="feat-desc">{d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="block">
          <h2 className="block-title">Quem está por trás</h2>
          <p className="block-text">
            O {BRAND.nome} é desenvolvido e mantido pela <strong>{CONFIG.empresa}</strong>, empresa de tecnologia que desenvolve software de gestão. O produto evolui a partir do uso real: o que os clientes pedem e o que a rotina da obra mostra que falta.
          </p>
        </div>

        <div className="cta-band">
          <div>
            <h3>Quer ver se faz sentido para a sua construtora?</h3>
            <p>Conte um pouco sobre a sua operação e conversamos sem compromisso.</p>
          </div>
          <div className="btn-row">
            <button className="btn-line" onClick={() => onGo("form")}>Solicitar acesso</button>
            <button className="btn-line ghost" onClick={() => onPage("contato")}>Falar com a equipe</button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   CONTATO
   ============================================================ */
const ASSUNTOS = ["Quero conhecer o sistema", "Planos e valores", "Parceria", "Imprensa", "Outro assunto"];
const CONTACT_EMPTY = { nome: "", email: "", empresa: "", assunto: ASSUNTOS[0], mensagem: "" };

function validateContact(v) {
  const e = {nome: undefined, email: undefined, mensagem: undefined};
  if (v.nome.trim().length < 3) e.nome = "Informe seu nome.";
  if (!isEmail(v.email)) e.email = "E-mail inválido.";
  if (v.mensagem.trim().length < 10) e.mensagem = "Escreva ao menos algumas palavras.";
  return e;
}

function ContactForm() {
  const { errors, status, bind, submit } = useLeadForm(CONTACT_EMPTY, validateContact, "contato");

  if (status === "done") {
    return (
      <div className="form-success">
        <div className="form-success-icon"><Icon name="checkc" size={36} /></div>
        <h3>Mensagem enviada!</h3>
        <p>Obrigado pelo contato. Respondemos em até <strong>{CONFIG.prazoContato}</strong> pelo e-mail informado.</p>
      </div>
    );
  }

  return (
    <div className="form-card">
      <div className="form-card-title">Envie uma mensagem</div>
      <div className="form-card-sub">Preencha os campos e retornamos em até {CONFIG.prazoContato}.</div>
      <div className="fgrid2">
        <Field label="Nome *" error={errors.nome}>
          <input className={`fi2 ${errors.nome ? "err" : ""}`} placeholder="Seu nome" autoComplete="name" {...bind("nome")} />
        </Field>
        <Field label="E-mail *" error={errors.email}>
          <input className={`fi2 ${errors.email ? "err" : ""}`} type="email" inputMode="email" placeholder="seu@email.com" autoComplete="email" {...bind("email")} />
        </Field>
        <Field label="Empresa">
          <input className="fi2" placeholder="Nome da empresa" autoComplete="organization" {...bind("empresa")} />
        </Field>
        <Field label="Assunto">
          <select className="fi2" {...bind("assunto")}>{ASSUNTOS.map((a) => <option key={a}>{a}</option>)}</select>
        </Field>
        <Field label="Mensagem *" error={errors.mensagem} span2>
          <textarea className={`fi2 ${errors.mensagem ? "err" : ""}`} placeholder="Como podemos ajudar?" {...bind("mensagem")} />
        </Field>
      </div>
      {status === "error" && (
        <p className="fe" style={{ marginBottom: 12, textAlign: "center" }}>Não foi possível enviar agora. Tente novamente em instantes.</p>
      )}
      <button className="btn-submit" onClick={submit} disabled={status === "sending"}>
        {status === "sending" ? "Enviando..." : "Enviar mensagem →"}
      </button>
      <div className="form-note"><Icon name="lock" size={12} />Usamos seus dados apenas para responder ao contato. Veja a Política de Privacidade.</div>
    </div>
  );
}

function ContatoPage({ onPage }) {
  return (
    <>
      <PageHero
        crumb="Contato"
        onPage={onPage}
        title="Fale com a equipe"
        subtitle={`Dúvidas, propostas ou interesse em conhecer o sistema? Respondemos em até ${CONFIG.prazoContato}.`}
      />
      <div className="container page-body">
        <div className="split-2">
          <div className="channels">
            <Channel icon="mail" bg="#eaf3fb" fg="#1a6fa0" title="E-mail" text="Para dúvidas gerais, propostas e parcerias." href={`mailto:${CONFIG.emailContato}`} cta={CONFIG.emailContato} />
            {CONFIG.whatsapp && (
              <Channel icon="message" bg="#e8f8f0" fg="#1e8449" title="WhatsApp" text="Atendimento rápido para quem quer conhecer o sistema." href={`https://wa.me/${CONFIG.whatsapp}`} cta={CONFIG.whatsappLabel || "Abrir conversa"} />
            )}
            <Channel icon="clock" bg="#fef9e7" fg="#b7950b" title="Horário de atendimento" text={CONFIG.horario} />
            <div className="channel" style={{ background: "#fef0e6", borderColor: "var(--accent)" }}>
              <div className="feat-icon" style={{ background: "#fff", color: "#D35400", marginBottom: 0 }}><Icon name="wrench" size={22} /></div>
              <div style={{ flex: 1 }}>
                <div className="feat-title" style={{ marginBottom: 2 }}>Já é cliente?</div>
                <div className="feat-desc">Para problemas no sistema, use a página de Suporte: lá você encontra as respostas mais comuns e como abrir um chamado.</div>
                <button className="ch-link" style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }} onClick={() => onPage("suporte")}>Ir para o Suporte →</button>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </>
  );
}

/* ============================================================
   SUPORTE
   ============================================================ */
const FAQ = [
  { q: "Esqueci minha senha. O que faço?", a: "Peça ao administrador da sua empresa para redefinir a sua senha. Se você é o administrador, fale com o suporte informando o seu login e o e-mail cadastrado." },
  { q: "Minha sessão expirou. Perdi o que estava fazendo?", a: "Por segurança, a sessão é encerrada depois de um período sem atividade. Basta entrar novamente. O que já estava salvo é mantido; formulários abertos e não salvos podem precisar ser preenchidos de novo." },
  { q: "Aparece que o registro está em uso por outro usuário. E agora?", a: "Para evitar que duas pessoas alterem o mesmo registro ao mesmo tempo, o sistema bloqueia a edição enquanto alguém está com ele aberto. Aguarde essa pessoa salvar ou fechar o formulário. Se ela já saiu e o bloqueio persistiu, peça ao administrador da empresa ou ao suporte para liberar o registro." },
  { q: "Como gero um relatório em PDF ou Excel?", a: "Abra Relatórios, escolha o tipo, ajuste os filtros (período, obra, etapa, fornecedor) e confira a prévia. Depois é só exportar. Se o botão de exportar não aparece para você, o administrador da empresa pode ter restringido essa permissão ao seu perfil." },
  { q: "Não vejo um módulo no menu. Por quê?", a: "Os módulos disponíveis variam conforme a configuração de cada empresa e o perfil do usuário. Se você precisa de um módulo que não aparece, fale com o administrador da sua empresa ou com o suporte." },
  { q: "Atingi o limite de obras, usuários ou lançamentos. O que fazer?", a: "Os limites são definidos por empresa. Entre em contato com o suporte para avaliarmos o ajuste conforme a sua necessidade." },
  { q: "Apareceu uma página de erro. O que informo ao suporte?", a: "Anote o código de referência exibido na tela (quando houver), o horário e o que você estava fazendo, e envie junto com um print. Isso acelera muito o diagnóstico." },
  { q: "Como adiciono novos usuários?", a: "O administrador da empresa cadastra e gerencia os usuários, com o respectivo perfil de acesso, no módulo de Usuários." },
  { q: "Posso exportar todos os meus dados?", a: "Sim. Solicite pelo suporte e disponibilizamos a exportação dos dados da sua empresa." },
];

function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((it, i) => (
        <div className={`faq-item ${open === i ? "open" : ""}`} key={it.q}>
          <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{it.q}</span><span className="faq-ic">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <div className="faq-a">{it.a}</div>}
        </div>
      ))}
    </div>
  );
}

function SuportePage({ onPage }) {
  const assunto = encodeURIComponent(`Suporte ${BRAND.nome} — [descreva o problema]`);
  return (
    <>
      <PageHero
        crumb="Suporte"
        onPage={onPage}
        title="Central de suporte"
        subtitle={`Ajuda para quem já usa o ${BRAND.nome}: respostas rápidas e o caminho para abrir um chamado.`}
      />
      <div className="container page-body">
        <div className="block">
          <h2 className="block-title">Como abrir um chamado</h2>
          <div className="cards-3">
            <div className="feat-card">
              <div className="feat-icon" style={{ background: "#fef0e6", color: "#D35400" }}><Icon name="file" size={22} /></div>
              <div className="feat-title">1. Reúna as informações</div>
              <div className="feat-desc">Nome da empresa, seu login, a tela onde aconteceu, o horário, o que você esperava e o que aconteceu. Um print ajuda muito.</div>
            </div>
            <div className="feat-card">
              <div className="feat-icon" style={{ background: "#eaf3fb", color: "#1a6fa0" }}><Icon name="send" size={22} /></div>
              <div className="feat-title">2. Envie pelo canal</div>
              <div className="feat-desc">Mande por e-mail{CONFIG.whatsapp ? " ou WhatsApp" : ""}. Se a tela mostrou um código de referência de erro, inclua na mensagem.</div>
            </div>
            <div className="feat-card">
              <div className="feat-icon" style={{ background: "#e8f8f0", color: "#1e8449" }}><Icon name="checkc" size={22} /></div>
              <div className="feat-title">3. Acompanhe a resposta</div>
              <div className="feat-desc">Respondemos em até {CONFIG.prazoSuporte}. Casos que impedem o uso do sistema têm prioridade.</div>
            </div>
          </div>
          <div className="btn-row">
            <a className="btn-line" href={`mailto:${CONFIG.emailSuporte}?subject=${assunto}`}><Icon name="mail" size={17} />Enviar e-mail ao suporte</a>
            {CONFIG.whatsapp && (
              <a className="btn-line ghost" href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer"><Icon name="message" size={17} />Falar no WhatsApp</a>
            )}
          </div>
          <p className="block-text" style={{ marginTop: 14, fontSize: 13, color: "var(--text-3)" }}>
            {CONFIG.horario}. E-mail: {CONFIG.emailSuporte}
          </p>
        </div>

        <div className="block">
          <h2 className="block-title">Perguntas frequentes</h2>
          <Faq items={FAQ} />
        </div>

        <div className="cta-band">
          <div>
            <h3>Não encontrou o que procurava?</h3>
            <p>Fale com a nossa equipe e vamos ajudar a resolver.</p>
          </div>
          <div className="btn-row">
            <button className="btn-line" onClick={() => onPage("contato")}>Ir para Contato</button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   PÁGINAS JURÍDICAS (Privacidade e Termos)
   Texto-base para revisão por assessoria jurídica antes de publicar.
   ============================================================ */
function LegalPage({ crumb, title, subtitle, sections, onPage }) {
  return (
    <>
      <PageHero crumb={crumb} onPage={onPage} title={title} subtitle={subtitle} />
      <div className="container page-body">
        {CONFIG.mostrarAvisoRevisao && (
          <div className="notice">
            <strong>Texto-base em revisão.</strong> Este documento é um modelo e deve ser revisado por assessoria jurídica, com os itens entre [colchetes] preenchidos, antes da publicação. Para ocultar este aviso, defina <code>mostrarAvisoRevisao: false</code> em CONFIG.
          </div>
        )}
        <div className="prose">
          <p className="meta-line">Última atualização: {CONFIG.atualizadoEm}</p>
          {sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.p && s.p.map((t, i) => <p key={i}>{t}</p>)}
              {s.ul && <ul>{s.ul.map((t, i) => <li key={i}>{t}</li>)}</ul>}
              {s.after && s.after.map((t, i) => <p key={`a${i}`}>{t}</p>)}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const PRIVACIDADE = [
  { h: "1. Quem somos", p: [
    `Esta Política explica como o ${BRAND.nome} trata dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD). O ${BRAND.nome} é operado por ${CONFIG.empresa}.`,
    `Encarregado pelo tratamento de dados pessoais: ${CONFIG.empresa}, contato em ${CONFIG.emailPrivacidade}.`,
  ] },
  { h: "2. Dados que coletamos", p: ["Coletamos apenas o necessário para as finalidades descritas abaixo:"], ul: [
    "Dados de contato e de solicitação de acesso, informados nos formulários do site: nome, empresa, e-mail, telefone/WhatsApp, cidade, porte da operação (número de obras e funcionários), forma atual de controle e mensagem.",
    "Dados de conta de quem usa o sistema: nome, login, e-mail, perfil de acesso e empresa à qual o usuário pertence.",
    "Registros de acesso e auditoria: data e hora, endereço IP e ações realizadas no sistema, para segurança e rastreabilidade.",
    "Dados técnicos de navegação neste site, como endereço IP e tipo de navegador, tratados pelos provedores de infraestrutura.",
  ] },
  { h: "3. Nossos papéis: controlador e operador", p: [
    "Para os dados de contato e de conta descritos acima, atuamos como controladores.",
    "Para os dados que as empresas clientes inserem no sistema (por exemplo, informações de funcionários, fornecedores, compradores e corretores), a empresa cliente é a controladora e a nossa atuação é a de operadora: tratamos esses dados conforme as instruções do cliente e o contrato. Pedidos de titulares sobre esses dados devem ser dirigidos primeiro à empresa cliente.",
  ] },
  { h: "4. Para que usamos os dados e em que bases legais", ul: [
    "Responder contatos e conduzir a negociação do acesso ao sistema: procedimentos preliminares relacionados a contrato, a pedido do titular, e consentimento quando aplicável.",
    "Prestar o serviço contratado, manter contas de usuário e dar suporte: execução de contrato.",
    "Garantir a segurança, prevenir fraudes e manter registros de auditoria: legítimo interesse e cumprimento de obrigação legal ou regulatória, conforme o caso.",
    "Cumprir obrigações legais e exercer direitos em processos: cumprimento de obrigação legal e exercício regular de direitos.",
    "Enviar comunicações sobre o serviço, como avisos de manutenção: execução de contrato e legítimo interesse.",
  ] },
  { h: "5. Compartilhamento", p: [
    "Não vendemos dados pessoais. Podemos compartilhá-los com prestadores que nos ajudam a operar o serviço (hospedagem e infraestrutura, envio de e-mail), sempre com a finalidade limitada ao serviço, e com autoridades quando houver obrigação legal ou ordem competente.",
    "Este site carrega fontes tipográficas do Google Fonts. Ao fazer isso, o seu navegador pode enviar o endereço IP aos servidores do Google.",
  ] },
  { h: "6. Cookies", p: [
    `Este site institucional não utiliza cookies de publicidade ou de rastreamento. O sistema ${BRAND.nome} utiliza cookies de sessão estritamente necessários para manter você autenticado.`,
  ] },
  { h: "7. Por quanto tempo guardamos os dados", p: [
    "Mantemos os dados pelo tempo necessário para cumprir as finalidades acima, o contrato e prazos legais. Contatos que não resultarem em contratação são mantidos por até 12 meses. Registros de auditoria são mantidos por 12 meses para eventos de autenticação e por 24 meses para os demais registros. Após o encerramento do contrato, os dados da empresa cliente ficam disponíveis para exportação por 60 dias e, depois disso, são eliminados, salvo obrigação legal de guarda.",
  ] },
  { h: "8. Segurança", p: [
    "Adotamos medidas técnicas e administrativas para proteger os dados contra acessos não autorizados, perda e alteração, como conexão criptografada (HTTPS), controle de acesso por perfil, separação dos dados por empresa, registros de auditoria e rotinas de backup. Nenhum sistema é totalmente imune a incidentes; em caso de incidente com risco relevante, comunicaremos os envolvidos e a ANPD nos termos da lei.",
  ] },
  { h: "9. Seus direitos", p: ["Nos termos do art. 18 da LGPD, o titular pode solicitar:"], ul: [
    "confirmação da existência de tratamento e acesso aos dados;",
    "correção de dados incompletos, inexatos ou desatualizados;",
    "anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade;",
    "portabilidade dos dados, quando aplicável;",
    "informação sobre com quem os dados foram compartilhados;",
    "revogação do consentimento e eliminação dos dados tratados com base nele;",
    "oposição a tratamento realizado com fundamento em hipótese de dispensa de consentimento, em caso de descumprimento da lei.",
  ], after: [
    `Para exercer seus direitos, escreva para ${CONFIG.emailPrivacidade}. Podemos pedir informações para confirmar a sua identidade. Se você tiver uma reclamação, também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).`,
  ] },
  { h: "10. Transferência internacional", p: [
    "Utilizamos prestadores de infraestrutura e de envio de e-mail que podem armazenar ou processar dados fora do Brasil. Nesses casos, a transferência é feita com as garantias exigidas pela LGPD, e os dados são tratados apenas para as finalidades descritas nesta Política.",
  ] },
  { h: "11. Crianças e adolescentes", p: [
    `O ${BRAND.nome} é destinado a empresas e profissionais. Não coletamos intencionalmente dados de crianças e adolescentes.`,
  ] },
  { h: "12. Alterações desta Política", p: [
    "Podemos atualizar esta Política periodicamente. A data da última atualização aparece no topo da página; mudanças relevantes serão comunicadas pelos canais adequados.",
  ] },
  { h: "13. Contato", p: [`Dúvidas sobre esta Política: ${CONFIG.emailPrivacidade}.`] },
];

const TERMOS = [
  { h: "1. Aceitação e objeto", p: [
    `Estes Termos de Uso regulam o acesso e a utilização do sistema ${BRAND.nome} (o “Sistema”), software de gestão para construtoras fornecido por ${CONFIG.empresa}. Ao utilizar o Sistema, a empresa contratante e seus usuários declaram ter lido e aceito estes Termos e a Política de Privacidade.`,
  ] },
  { h: "2. Definições", ul: [
    "Cliente: a empresa que contrata o Sistema.",
    "Usuário: a pessoa autorizada pelo Cliente a acessar o Sistema.",
    "Administrador: Usuário com poderes de gestão da conta do Cliente, como cadastro de usuários e configurações da empresa.",
    "Plano: o conjunto de módulos, limites e condições comerciais contratado pelo Cliente.",
  ] },
  { h: "3. Contratação e acesso", p: [
    "O acesso ao Sistema é concedido após solicitação e alinhamento comercial com a nossa equipe. Plano, valores, vigência e demais condições comerciais são definidos em proposta ou contrato específico, que prevalece sobre estes Termos em caso de conflito.",
  ] },
  { h: "4. Conta, credenciais e responsabilidades do Cliente", ul: [
    "O Cliente é responsável pelos Usuários que cadastrar e pelas atividades realizadas em sua conta.",
    "Cada Usuário deve manter suas credenciais em sigilo e não as compartilhar. Suspeita de uso indevido deve ser comunicada imediatamente.",
    "O Cliente deve manter os dados cadastrais e a lista de Usuários atualizados, desativando quem não deve mais ter acesso.",
  ] },
  { h: "5. Uso permitido", p: ["É vedado ao Cliente e aos Usuários:"], ul: [
    "utilizar o Sistema para fins ilícitos ou que violem direitos de terceiros;",
    "tentar acessar dados de outras empresas, contornar controles de segurança, limites do Plano ou mecanismos de bloqueio;",
    "realizar engenharia reversa, copiar, revender ou sublicenciar o Sistema sem autorização;",
    "sobrecarregar a infraestrutura de forma abusiva ou inserir conteúdo malicioso.",
  ] },
  { h: "6. Planos, módulos e limites", p: [
    "Cada Plano pode incluir módulos e limites próprios, como número de obras, usuários, lançamentos, relatórios e armazenamento. Módulos e limites podem ser ajustados por acordo entre as partes.",
  ] },
  { h: "7. Dados do Cliente", p: [
    "Os dados inseridos no Sistema pertencem ao Cliente. Tratamos esses dados para prestar o serviço, conforme a Política de Privacidade e o contrato.",
    "O Cliente declara ter legitimidade e base legal para inserir no Sistema os dados que informar, inclusive dados pessoais de funcionários, compradores, corretores e fornecedores, e é responsável por atender aos titulares quando atuar como controlador. O Cliente pode solicitar a exportação dos seus dados a qualquer momento pelo suporte.",
  ] },
  { h: "8. Propriedade intelectual", p: [
    `O Sistema, incluindo código, design, marca, textos e documentação, é de titularidade de ${CONFIG.empresa}. É concedida ao Cliente uma licença de uso limitada, não exclusiva e intransferível, válida durante a vigência do contrato. Nada nestes Termos transfere ao Cliente direitos de propriedade sobre o Sistema.`,
  ] },
  { h: "9. Disponibilidade e suporte", p: [
    "Empregamos esforços razoáveis para manter o Sistema disponível, mas não garantimos funcionamento ininterrupto, salvo nível de serviço expressamente contratado. Manutenções programadas serão avisadas com antecedência sempre que possível. O suporte é prestado pelos canais divulgados no site.",
  ] },
  { h: "10. Pagamento", p: [
    "Os valores, a periodicidade e as formas de pagamento seguem o que foi contratado. O atraso pode resultar em suspensão do acesso após aviso prévio e período de carência definidos em contrato.",
  ] },
  { h: "11. Suspensão e encerramento", p: [
    "O acesso pode ser suspenso em caso de inadimplência ou violação destes Termos. O Cliente pode encerrar o contrato conforme as condições contratadas. Encerrado o contrato, os dados do Cliente ficam disponíveis para exportação por 60 dias e, depois, são eliminados, salvo obrigação legal de guarda.",
  ] },
  { h: "12. Limitação de responsabilidade", p: [
    "O Sistema é uma ferramenta de apoio à gestão. A conferência das informações lançadas (valores, prazos, quantidades, documentos) e o cumprimento de obrigações fiscais, contábeis, trabalhistas e técnicas continuam sendo responsabilidade do Cliente.",
    `Na medida permitida pela lei, a responsabilidade de ${CONFIG.empresa} por danos decorrentes do uso do Sistema fica limitada ao valor pago pelo Cliente nos 12 meses anteriores ao evento, não respondendo por lucros cessantes ou danos indiretos.`,
  ] },
  { h: "13. Alterações destes Termos", p: [
    "Podemos atualizar estes Termos. Mudanças relevantes serão comunicadas com antecedência razoável. O uso continuado do Sistema após a vigência da nova versão indica concordância.",
  ] },
  { h: "14. Lei aplicável e foro", p: [
    `Estes Termos são regidos pelas leis do Brasil. Fica eleito o foro da comarca de ${CONFIG.foro} para dirimir controvérsias, ressalvadas as hipóteses em que a lei determine foro diverso.`,
  ] },
  { h: "15. Contato", p: [`Dúvidas sobre estes Termos: ${CONFIG.emailContato}.`] },
];

/* ============================================================
   APP
   ============================================================ */
export default function EdifiCoreLanding() {
  const [page, setPage] = useState(() => pageFromPath(window.location.pathname));
  const [pending, setPending] = useState(null);
  useDocumentHead(page);

  const scrollToId = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const navigateToPage = useCallback((p) => {
    const nextPage = PAGE_PATHS[p] ? p : "home";
    const path = PAGE_PATHS[nextPage];
    if (window.location.pathname !== path) {
      window.history.pushState(null, "", path);
    }
    setPage(nextPage);
  }, []);

  /* Vai para uma seção da home (se estiver em outra página, volta para a home e rola depois) */
  const goSection = useCallback((id) => {
    if (page === "home") scrollToId(id);
    else { setPending(id); navigateToPage("home"); }
  }, [page, scrollToId, navigateToPage]);

  const goPage = useCallback((p) => { setPending(null); navigateToPage(p); }, [navigateToPage]);

  /* Botão voltar/avançar do navegador troca a página junto com a URL. */
  useEffect(() => {
    const onPopState = () => {
      setPending(null);
      setPage(pageFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (pending) {
      const t = setTimeout(() => { scrollToId(pending); setPending(null); }, 60);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0 });
  }, [page]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="eh">
      <Navbar onGo={goSection} />

      {page === "home" && <HomePage onGo={goSection} />}
      {page === "sobre" && <SobrePage onPage={goPage} onGo={goSection} />}
      {page === "contato" && <ContatoPage onPage={goPage} />}
      {page === "suporte" && <SuportePage onPage={goPage} />}
      {page === "privacidade" && (
        <LegalPage crumb="Privacidade" title="Política de Privacidade" subtitle={`Como o ${BRAND.nome} trata dados pessoais, conforme a LGPD.`} sections={PRIVACIDADE} onPage={goPage} />
      )}
      {page === "termos" && (
        <LegalPage crumb="Termos de uso" title="Termos de Uso" subtitle={`Condições para o uso do sistema ${BRAND.nome}.`} sections={TERMOS} onPage={goPage} />
      )}

      <Footer onGo={goSection} onPage={goPage} />
      {page === "home" && <MobileCta onGo={goSection} />}
    </div>
  );
}