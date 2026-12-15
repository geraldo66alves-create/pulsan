import React, { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";
import "./tema.css";

import Inicio from "./pages/Inicio";
import Login from "./pages/Login";
import PainelAdmin from "./pages/PainelAdmin";
import GestaoPsicologos from "./pages/GestaoPsicologos";
import Alertas from "./pages/Alertas";
import Cadastro from "./pages/Cadastro";
import Ambiente from "./pages/Ambiente";
import Desabafar from "./pages/Desabafar";
import Reflexao from "./pages/Reflexao";
import Conversas from "./pages/Conversa";
import Solicitacoes from "./pages/Solicitacoes";
import SolicitarAjuda from "./pages/SolicitarAjuda";
import Avaliacao from "./pages/Avaliacao";
import Perfil from "./pages/Perfil";
import Acessibilidade from "./pages/Acessibilidade";
import AcessibilidadeInicial from "./pages/AcessibilidadeInicial";
import Premios from "./pages/Premios";
import RecuperarSenha from "./pages/RecuperarSenha";
import RedefinirSenha from "./pages/RedefinirSenha";
import MiniCursoChat from "./pages/MiniCursoChat";
import CheckinEmocional from "./pages/CheckinEmocional";
import Autocuidado from "./pages/Autocuidado";

/* =====================================================
   TEMA GLOBAL PULSAN — CONTRASTE DOS CARDS
===================================================== */

const estiloTemaGlobal = `
  :root {
    --pulsan-bg: #EAF3FF;
    --pulsan-card: #FFFFFF;
    --pulsan-card-secundario: #F7FAFF;
    --pulsan-texto: #0F2D5B;
    --pulsan-texto-secundario: #5F7695;
    --pulsan-borda: #A8C7FF;
    --pulsan-primaria: #3A7DFF;
  }

  html[data-theme="escuro"] {
    --pulsan-bg: #081B35;
    --pulsan-card: #0F2D5B;
    --pulsan-card-secundario: #15365F;
    --pulsan-texto: #FFFFFF;
    --pulsan-texto-secundario: #C2D2E8;
    --pulsan-borda: #416DA4;
    --pulsan-primaria: #6EA0FF;
  }

  html[data-theme="escuro"] body {
    background: #081B35 !important;
    color: #FFFFFF;
  }

  html[data-theme="escuro"] .pulsan-app [style*="background: white"],
  html[data-theme="escuro"] .pulsan-app [style*="background: #fff"],
  html[data-theme="escuro"] .pulsan-app [style*="background:#fff"],
  html[data-theme="escuro"] .pulsan-app [style*="background: rgb(255, 255, 255)"] {
    background: #0F2D5B !important;
    color: #FFFFFF !important;
  }

  html[data-theme="escuro"] .pulsan-app .ambiente-card,
  html[data-theme="escuro"] .pulsan-app .ambiente-post,
  html[data-theme="escuro"] .pulsan-app .ambiente-hero-card {
    background: #0F2D5B !important;
    border-color: #416DA4 !important;
    box-shadow: 0 8px 24px rgba(0,0,0,.28) !important;
  }

  html[data-theme="escuro"] .pulsan-app .ambiente-card-soft {
    background: #15365F !important;
  }

  html[data-theme="escuro"] .pulsan-app input,
  html[data-theme="escuro"] .pulsan-app textarea,
  html[data-theme="escuro"] .pulsan-app select {
    background: #15365F !important;
    color: #FFFFFF !important;
    border-color: #416DA4 !important;
  }

  html[data-theme="escuro"] .pulsan-app input::placeholder,
  html[data-theme="escuro"] .pulsan-app textarea::placeholder {
    color: #B8C9DF !important;
  }

  html[data-theme="escuro"] .pulsan-app button {
    color: inherit;
  }

  html[data-theme="escuro"] .pulsan-app .pulsan-menu-inferior {
    background: #0F2D5B !important;
    border-top-color: #416DA4 !important;
    box-shadow: 0 -8px 25px rgba(0,0,0,.32) !important;
  }

  /* ACESSIBILIDADE GLOBAL */

  html[data-contraste="alto"] .pulsan-app {
    --pulsan-bg: #000000 !important;
    --pulsan-card: #111111 !important;
    --pulsan-card-secundario: #1A1A1A !important;
    --pulsan-texto: #FFFFFF !important;
    --pulsan-texto-secundario: #FFFFFF !important;
    --pulsan-borda: #FFFFFF !important;
    --pulsan-primaria: #FFFF00 !important;
  }

  html[data-contraste="alto"] .pulsan-app,
  html[data-contraste="alto"] .pulsan-app * {
    border-color: #FFFFFF !important;
  }

  html[data-contraste="alto"] .pulsan-app {
    background: #000000 !important;
    color: #FFFFFF !important;
  }

  html[data-contraste="alto"] .pulsan-app button,
  html[data-contraste="alto"] .pulsan-app a {
    color: #FFFF00 !important;
  }

  html[data-contraste="alto"] .pulsan-app input,
  html[data-contraste="alto"] .pulsan-app textarea,
  html[data-contraste="alto"] .pulsan-app select {
    background: #000000 !important;
    color: #FFFFFF !important;
    border: 2px solid #FFFFFF !important;
  }

  html[data-contraste="alto"] .pulsan-app input::placeholder,
  html[data-contraste="alto"] .pulsan-app textarea::placeholder {
    color: #FFFFFF !important;
    opacity: 1 !important;
  }

  html[data-contraste="alto"] .pulsan-app [style*="background"],
  html[data-contraste="alto"] .pulsan-app [style*="backgroundColor"] {
    color: #FFFFFF !important;
  }

  /* TEXTO MAIOR */

  html[data-texto-grande="true"] .pulsan-app {
    font-size: 18px;
  }

  html[data-texto-grande="true"] .pulsan-app p,
  html[data-texto-grande="true"] .pulsan-app span,
  html[data-texto-grande="true"] .pulsan-app label,
  html[data-texto-grande="true"] .pulsan-app li,
  html[data-texto-grande="true"] .pulsan-app input,
  html[data-texto-grande="true"] .pulsan-app textarea,
  html[data-texto-grande="true"] .pulsan-app select,
  html[data-texto-grande="true"] .pulsan-app button {
    font-size: 1.08em !important;
  }

  html[data-texto-grande="true"] .pulsan-app h1 {
    font-size: clamp(2rem, 5vw, 3.4rem) !important;
  }

  html[data-texto-grande="true"] .pulsan-app h2 {
    font-size: clamp(1.65rem, 4vw, 2.5rem) !important;
  }

  html[data-texto-grande="true"] .pulsan-app h3 {
    font-size: clamp(1.35rem, 3vw, 2rem) !important;
  }

  /* BOTÕES MAIORES */

  html[data-botoes-grandes="true"] .pulsan-app button,
  html[data-botoes-grandes="true"] .pulsan-app a[role="button"],
  html[data-botoes-grandes="true"] .pulsan-app input[type="button"],
  html[data-botoes-grandes="true"] .pulsan-app input[type="submit"] {
    min-height: 52px !important;
    min-width: 48px;
    padding: 12px 18px !important;
  }

  html[data-botoes-grandes="true"] .pulsan-app input,
  html[data-botoes-grandes="true"] .pulsan-app textarea,
  html[data-botoes-grandes="true"] .pulsan-app select {
    min-height: 52px !important;
  }

  /* REDUZIR ANIMAÇÕES */

  html[data-reduzir-animacoes="true"] .pulsan-app *,
  html[data-reduzir-animacoes="true"] .pulsan-app *::before,
  html[data-reduzir-animacoes="true"] .pulsan-app *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  /* FOCO VISÍVEL */

  .pulsan-app button:focus-visible,
  .pulsan-app a:focus-visible,
  .pulsan-app input:focus-visible,
  .pulsan-app textarea:focus-visible,
  .pulsan-app select:focus-visible {
    outline: 3px solid #3A7DFF !important;
    outline-offset: 3px !important;
  }

  html[data-contraste="alto"] .pulsan-app button:focus-visible,
  html[data-contraste="alto"] .pulsan-app a:focus-visible,
  html[data-contraste="alto"] .pulsan-app input:focus-visible,
  html[data-contraste="alto"] .pulsan-app textarea:focus-visible,
  html[data-contraste="alto"] .pulsan-app select:focus-visible {
    outline-color: #FFFF00 !important;
  }

  /* DALTONISMO */

  html[data-daltonismo="protanopia"] .pulsan-app {
    filter: url("#pulsan-protanopia");
  }

  html[data-daltonismo="deuteranopia"] .pulsan-app {
    filter: url("#pulsan-deuteranopia");
  }

  html[data-daltonismo="tritanopia"] .pulsan-app {
    filter: url("#pulsan-tritanopia");
  }

  #pulsan-filtros-acessibilidade {
    position: absolute;
    width: 0;
    height: 0;
    overflow: hidden;
  }
`;

if (typeof document !== "undefined" && !document.getElementById("pulsan-tema-global")) {
  const styleTema = document.createElement("style");
  styleTema.id = "pulsan-tema-global";
  styleTema.textContent = estiloTemaGlobal;
  document.head.appendChild(styleTema);
}

/* Filtros de daltonismo */

if (typeof document !== "undefined" && !document.getElementById("pulsan-filtros-acessibilidade")) {
  const svgFiltros = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svgFiltros.id = "pulsan-filtros-acessibilidade";
  svgFiltros.setAttribute("aria-hidden", "true");
  svgFiltros.innerHTML = `
    <filter id="pulsan-protanopia">
      <feColorMatrix type="matrix" values="
        0.567 0.433 0 0 0
        0.558 0.442 0 0 0
        0 0.242 0.758 0 0
        0 0 0 1 0" />
    </filter>
    <filter id="pulsan-deuteranopia">
      <feColorMatrix type="matrix" values="
        0.625 0.375 0 0 0
        0.700 0.300 0 0 0
        0 0.300 0.700 0 0
        0 0 0 1 0" />
    </filter>
    <filter id="pulsan-tritanopia">
      <feColorMatrix type="matrix" values="
        0.950 0.050 0 0 0
        0 0.433 0.567 0 0
        0 0.475 0.525 0 0
        0 0 0 1 0" />
    </filter>
  `;
  document.body.appendChild(svgFiltros);
}

// MENU INFERIOR

function MenuInferior({ pagina, irPara }) {
  const paginasComMenu = [
    "ambiente",
    "desabafar",
    "reflexao",
    "solicitacoes",
    "conversa",
    "solicitar-ajuda",
    "avaliacao",
    "perfil",
    "premios",
  ];

  if (!paginasComMenu.includes(pagina)) return null;

  return (
    <nav
      className="pulsan-menu-inferior"
      aria-label="Menu principal"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        minHeight: "76px",
        background: "var(--pulsan-card, rgba(255,255,255,0.97))",
        borderTop: "1px solid var(--pulsan-borda, #e5e5e5)",
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        alignItems: "center",
        boxShadow: "0 -5px 18px rgba(0,0,0,0.05)",
        zIndex: 9999,
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        padding: "5px 8px",
        boxSizing: "border-box",
      }}
    >
      <button
        type="button"
        onClick={() => irPara("ambiente")}
        aria-label="Início"
        aria-current={pagina === "ambiente" ? "page" : undefined}
        style={{
          border: "none",
          background: "transparent",
          cursor: "pointer",
          color: pagina === "ambiente" ? "var(--pulsan-primaria, #20adb0)" : "var(--pulsan-texto-secundario, #777)",
          fontSize: "11px",
          fontWeight: pagina === "ambiente" ? "700" : "600",
          padding: "6px",
          minWidth: 0,
        }}
      >
        <div style={{ fontSize: "22px", marginBottom: "3px" }}>🏠</div>
        <span>Início</span>
      </button>

      <button
        type="button"
        onClick={() => irPara("solicitacoes")}
        aria-label="Conversas"
        aria-current={pagina === "solicitacoes" || pagina === "conversa" ? "page" : undefined}
        style={{
          border: "none",
          background: "transparent",
          cursor: "pointer",
          color: pagina === "solicitacoes" || pagina === "conversa" ? "var(--pulsan-primaria, #20adb0)" : "var(--pulsan-texto-secundario, #777)",
          fontSize: "11px",
          fontWeight: pagina === "solicitacoes" || pagina === "conversa" ? "700" : "600",
          padding: "6px",
          minWidth: 0,
        }}
      >
        <div style={{ fontSize: "22px", marginBottom: "3px" }}>💬</div>
        <span>Conversas</span>
      </button>

      <button
        type="button"
        onClick={() => irPara("reflexao")}
        aria-label="Reflexão"
        aria-current={pagina === "reflexao" ? "page" : undefined}
        style={{
          border: "none",
          background: "transparent",
          cursor: "pointer",
          color: pagina === "reflexao" ? "var(--pulsan-primaria, #20adb0)" : "var(--pulsan-texto-secundario, #777)",
          fontSize: "11px",
          fontWeight: pagina === "reflexao" ? "700" : "600",
          padding: "6px",
          minWidth: 0,
        }}
      >
        <div style={{ fontSize: "22px", marginBottom: "3px" }}>🧠</div>
        <span>Reflexão</span>
      </button>

      <button
        type="button"
        onClick={() => irPara("perfil")}
        aria-label="Perfil"
        aria-current={pagina === "perfil" ? "page" : undefined}
        style={{
          border: "none",
          background: "transparent",
          cursor: "pointer",
          color: pagina === "perfil" ? "var(--pulsan-primaria, #20adb0)" : "var(--pulsan-texto-secundario, #777)",
          fontSize: "11px",
          fontWeight: pagina === "perfil" ? "700" : "600",
          padding: "6px",
          minWidth: 0,
        }}
      >
        <div style={{ fontSize: "22px", marginBottom: "3px" }}>👤</div>
        <span>Perfil</span>
      </button>
    </nav>
  );
}

// COMANDO DE VOZ GLOBAL

function ComandoVozGlobal({ irPara, tema, alterarTema, acessibilidade, alterarAcessibilidade }) {
  const [ouvindo, setOuvindo] = useState(false);
  const reconhecimentoRef = React.useRef(null);
  const toquesRef = React.useRef([]);

  function falar(texto) {
    if (!acessibilidade.voz || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = "pt-BR";
    fala.rate = 0.95;
    window.speechSynthesis.speak(fala);
  }

  function executarComando(frase) {
    const texto = frase.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    const comandos = [
      { termos: ["inicio", "tela inicial", "pagina inicial"], pagina: "ambiente", resposta: "Abrindo o início." },
      { termos: ["perfil", "meu perfil"], pagina: "perfil", resposta: "Abrindo seu perfil." },
      { termos: ["acessibilidade"], pagina: "acessibilidade", resposta: "Abrindo acessibilidade." },
      { termos: ["reflexao"], pagina: "reflexao", resposta: "Abrindo reflexão." },
      { termos: ["conversas", "mensagens"], pagina: "solicitacoes", resposta: "Abrindo conversas." },
      { termos: ["desabafar"], pagina: "desabafar", resposta: "Abrindo desabafar." },
      { termos: ["autocuidado", "cuidar de mim", "espaco de autocuidado"], pagina: "autocuidado", resposta: "Abrindo o espaço de autocuidado." },
    ];

    const destino = comandos.find((c) => c.termos.some((t) => texto.includes(t)));

    if (destino) {
      irPara(destino.pagina);
      falar(destino.resposta);
      return;
    }

    if (texto.includes("modo escuro") || texto.includes("modo noturno")) {
      alterarTema("escuro");
      falar("Modo escuro ativado.");
      return;
    }

    if (texto.includes("modo claro")) {
      alterarTema("claro");
      falar("Modo claro ativado.");
      return;
    }

    if (texto.includes("alto contraste")) {
      alterarAcessibilidade("altoContraste", true);
      falar("Alto contraste ativado.");
      return;
    }

    if (texto.includes("texto maior") || texto.includes("aumentar texto")) {
      alterarAcessibilidade("textoMaior", true);
      falar("Texto maior ativado.");
      return;
    }

    if (texto.includes("botoes maiores")) {
      alterarAcessibilidade("botoesMaiores", true);
      falar("Botões maiores ativados.");
      return;
    }

    if (texto.includes("reduzir animacoes")) {
      alterarAcessibilidade("reduzirAnimacoes", true);
      falar("Redução de animações ativada.");
      return;
    }

    if (texto.includes("ler pagina") || texto.includes("ler tela")) {
      falar(document.querySelector("main")?.innerText || document.body.innerText);
      return;
    }

    if (texto.includes("parar leitura") || texto.includes("silencio")) {
      window.speechSynthesis.cancel();
      return;
    }

    falar("Não reconheci esse comando.");
  }

  function iniciar() {
    const Reconhecimento = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Reconhecimento || ouvindo) return;

    const rec = new Reconhecimento();
    rec.lang = "pt-BR";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => setOuvindo(true);
    rec.onresult = (e) => executarComando(e.results[0][0].transcript);
    rec.onend = () => setOuvindo(false);
    rec.onerror = () => setOuvindo(false);
    reconhecimentoRef.current = rec;
    rec.start();
  }

  useEffect(() => {
    if (!acessibilidade.voz) return;

    function detectarTresToques() {
      const agora = Date.now();
      toquesRef.current = [...toquesRef.current.filter((t) => agora - t < 700), agora];

      if (toquesRef.current.length >= 3) {
        toquesRef.current = [];
        iniciar();
      }
    }

    document.addEventListener("click", detectarTresToques);
    return () => document.removeEventListener("click", detectarTresToques);
  }, [acessibilidade.voz, ouvindo]);

  useEffect(() => () => reconhecimentoRef.current?.stop(), []);

  return null;
}

// INSTALAÇÃO DO PULSAN — PWA

function InstalacaoPulsan() {
  const [eventoInstalacao, setEventoInstalacao] = useState(null);
  const [instalado, setInstalado] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const verificarInstalado = () => {
      const modoStandalone =
        window.matchMedia?.("(display-mode: standalone)")?.matches ||
        window.navigator.standalone === true;

      setInstalado(Boolean(modoStandalone));
    };

    verificarInstalado();

    const capturarInstalacao = (evento) => {
      evento.preventDefault();
      setEventoInstalacao(evento);
    };

    const quandoInstalado = () => {
      setInstalado(true);
      setEventoInstalacao(null);
    };

    window.addEventListener("beforeinstallprompt", capturarInstalacao);
    window.addEventListener("appinstalled", quandoInstalado);

    const mediaQuery = window.matchMedia?.("(display-mode: standalone)");
    mediaQuery?.addEventListener?.("change", verificarInstalado);

    return () => {
      window.removeEventListener("beforeinstallprompt", capturarInstalacao);
      window.removeEventListener("appinstalled", quandoInstalado);
      mediaQuery?.removeEventListener?.("change", verificarInstalado);
    };
  }, []);

  async function instalarPulsan() {
    if (!eventoInstalacao) return;

    try {
      await eventoInstalacao.prompt();
      const escolha = await eventoInstalacao.userChoice;

      if (escolha?.outcome === "accepted") {
        setInstalado(true);
      }
    } catch (erro) {
      console.error("Erro ao instalar o Pulsan:", erro);
    } finally {
      setEventoInstalacao(null);
    }
  }

  if (instalado || !eventoInstalacao) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        right: "16px",
        bottom: "92px",
        zIndex: 10050,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        maxWidth: "calc(100vw - 32px)",
        padding: "8px 10px 8px 12px",
        borderRadius: "18px",
        background: "var(--pulsan-card, #FFFFFF)",
        border: "1px solid var(--pulsan-borda, #A8C7FF)",
        boxShadow: "0 10px 30px rgba(15,45,91,.18)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div
        style={{
          width: "34px",
          height: "34px",
          flex: "0 0 34px",
          borderRadius: "10px",
          display: "grid",
          placeItems: "center",
          background: "#EAF3FF",
          overflow: "hidden",
        }}
      >
        <img
          src="/pulsan-icon-192.png"
          alt=""
          aria-hidden="true"
          style={{ width: "27px", height: "27px", objectFit: "contain" }}
        />
      </div>

      <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: "1px" }}>
        <strong
          style={{
            color: "var(--pulsan-texto, #0F2D5B)",
            fontSize: "13px",
            lineHeight: 1.2,
            whiteSpace: "nowrap",
          }}
        >
          Instalar Pulsan
        </strong>
        <span
          style={{
            color: "var(--pulsan-texto-secundario, #5F7695)",
            fontSize: "11px",
            lineHeight: 1.25,
          }}
        >
          Tenha o Pulsan na sua tela inicial.
        </span>
      </div>

      <button
        type="button"
        onClick={instalarPulsan}
        aria-label="Instalar Pulsan"
        style={{
          border: "none",
          borderRadius: "12px",
          padding: "9px 12px",
          background: "linear-gradient(135deg, #3A7DFF, #0F2D5B)",
          color: "#FFFFFF",
          fontSize: "12px",
          fontWeight: 800,
          cursor: "pointer",
          whiteSpace: "nowrap",
          boxShadow: "0 5px 14px rgba(58,125,255,.25)",
        }}
      >
        Instalar
      </button>
    </div>
  );
}

// SESSÃO DA CONTA — PERSISTÊNCIA CONFORME O MODO DE USO

const CHAVES_SESSAO_PULSAN = [
  "usuarioLogado",
  "pulsanUsuarioAtual",
  "pulsanNome",
  "pulsanEmail",
  "pulsanFoto",
  "pulsanTipo",
  "pulsanCRP",
  "pulsanVerificacaoPsicologo",
  "pulsanPsicologoParceiro",
  "pulsanDocumentoProfissional",
  "pulsanNomeDocumento",
  "pulsanEquipePulsan",
  "pulsanAcessoAdmin",
  "pulsanAreaAcesso",
];

function pulsAnEstaInstalado() {
  if (typeof window === "undefined") return false;

  return Boolean(
    window.matchMedia?.("(display-mode: standalone)")?.matches ||
    window.navigator.standalone === true ||
    document.referrer.startsWith("android-app://")
  );
}

function normalizarSessaoPulsan() {
  if (typeof window === "undefined") return;

  try {
    CHAVES_SESSAO_PULSAN.forEach((chave) => {
      const valorLocal = window.localStorage.getItem(chave);
      const valorSessao = window.sessionStorage.getItem(chave);

      if (valorLocal === null && valorSessao !== null) {
        window.localStorage.setItem(chave, valorSessao);
      }
    });
  } catch (erro) {
    console.error("Erro ao restaurar os dados da sessão Pulsan:", erro);
  }
}

normalizarSessaoPulsan();

function detectarFluxoRecuperacaoNaUrl() {
  if (typeof window === "undefined") return false;

  const parametros = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));

  return (
    parametros.get("redefinir-senha") === "1" ||
    (parametros.has("token_hash") &&
      (parametros.get("type") || hash.get("type")) === "recovery") ||
    Boolean(parametros.get("code")) ||
    hash.get("type") === "recovery" ||
    (Boolean(hash.get("access_token")) && Boolean(hash.get("refresh_token"))) ||
    parametros.has("error") ||
    parametros.has("error_description") ||
    hash.has("error") ||
    hash.has("error_description")
  );
}

// APP

function App() {
  const [emFluxoRecuperacao, setEmFluxoRecuperacao] = useState(() =>
    detectarFluxoRecuperacaoNaUrl()
  );

  function usuarioEhAdministradorInicial() {
    if (typeof window === "undefined") return false;

    normalizarSessaoPulsan();

    const armazenamento = window.localStorage;

    if (armazenamento.getItem("pulsanAcessoAdmin") === "true") return true;

    if (armazenamento.getItem("pulsanAreaAcesso") === "administrativo") return true;

    if (armazenamento.getItem("pulsanEquipePulsan") === "true") return true;

    const tipoSalvo = (armazenamento.getItem("pulsanTipo") || "").toLowerCase().trim();

    if (["admin", "administrador", "equipe_pulsan"].includes(tipoSalvo)) return true;

    for (const chave of ["usuarioLogado", "pulsanUsuarioAtual"]) {
      try {
        const dado = armazenamento.getItem(chave);
        if (!dado) continue;

        const usuario = JSON.parse(dado);
        const tipo =
          usuario?.tipo_usuario ||
          usuario?.tipo ||
          usuario?.user_metadata?.tipo_usuario ||
          usuario?.user_metadata?.tipo ||
          "";

        if (["admin", "administrador", "equipe_pulsan"].includes(String(tipo).toLowerCase().trim())) {
          return true;
        }
      } catch {
        // Mantém a verificação pelas outras chaves.
      }
    }

    return false;
  }

  const [pagina, setPagina] = useState(() => {
    if (detectarFluxoRecuperacaoNaUrl()) return "redefinir-senha";
    return usuarioEhAdministradorInicial() ? "painel-admin" : "inicio";
  });

  // RESTAURAÇÃO AUTOMÁTICA DA SESSÃO DO SUPABASE
  useEffect(() => {
    let ativo = true;

    function estaNoFluxoRecuperacao() {
      return emFluxoRecuperacao || detectarFluxoRecuperacaoNaUrl();
    }

    const fluxoRecuperacaoInicial = detectarFluxoRecuperacaoNaUrl();
    if (fluxoRecuperacaoInicial) {
      setEmFluxoRecuperacao(true);
      setPagina("redefinir-senha");
    }

    function abrirAreaDaConta(usuario) {
      if (!ativo || !usuario || estaNoFluxoRecuperacao()) return;

      normalizarSessaoPulsan();

      let perfilSalvo = null;
      for (const chave of ["usuarioLogado", "pulsanUsuarioAtual"]) {
        try {
          const valor = window.localStorage.getItem(chave);
          if (valor) {
            perfilSalvo = JSON.parse(valor);
            if (perfilSalvo) break;
          }
        } catch (erro) {
          console.error("Erro ao recuperar o perfil salvo:", erro);
        }
      }

      if (perfilSalvo?.id && perfilSalvo.id !== usuario.id) {
        perfilSalvo = null;
      }

      if (!perfilSalvo) {
        setPagina("login");
        return;
      }

      const tipo = String(
        perfilSalvo.tipo_usuario || perfilSalvo.tipo || usuario.user_metadata?.tipo_usuario || ""
      ).toLowerCase().trim();
      const ehAdmin = ["admin", "administrador", "equipe_pulsan"].includes(tipo);

      if (ehAdmin) {
        window.localStorage.setItem("pulsanAcessoAdmin", "true");
        window.localStorage.setItem("pulsanEquipePulsan", "true");
        window.localStorage.setItem("pulsanAreaAcesso", "administrativo");
        setPagina("painel-admin");
        return;
      }

      window.localStorage.removeItem("pulsanAcessoAdmin");
      window.localStorage.setItem("pulsanEquipePulsan", "false");
      window.localStorage.setItem("pulsanAreaAcesso", "usuario");

      const chaveAcessibilidade = `pulsanAcessibilidadeConfigurada_${usuario.id}`;
      if (window.localStorage.getItem(chaveAcessibilidade) !== "true") {
        setPagina("acessibilidade-inicial");
      } else {
        setPagina("ambiente");
      }
    }

    async function restaurarSessao() {
      if (!supabase?.auth) return;

      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        if (data?.session?.user && !estaNoFluxoRecuperacao()) {
          abrirAreaDaConta(data.session.user);
        }
      } catch (erro) {
        console.error("Erro ao restaurar sessão do Pulsan:", erro);
      }
    }

    if (!fluxoRecuperacaoInicial) restaurarSessao();

    const listener = supabase?.auth
      ? supabase.auth.onAuthStateChange((evento, sessao) => {
          if (evento === "PASSWORD_RECOVERY" || estaNoFluxoRecuperacao()) {
            if (ativo) {
              setEmFluxoRecuperacao(true);
              setPagina("redefinir-senha");
            }
            return;
          }

          if (
            evento === "SIGNED_IN" ||
            evento === "INITIAL_SESSION" ||
            evento === "TOKEN_REFRESHED" ||
            evento === "USER_UPDATED"
          ) {
            if (sessao?.user) abrirAreaDaConta(sessao.user);
          }
        })
      : null;

    return () => {
      ativo = false;
      listener?.data?.subscription?.unsubscribe?.();
    };
  }, [emFluxoRecuperacao]);

  function usuarioEstaLogado() {
    if (typeof window === "undefined") return false;

    normalizarSessaoPulsan();

    return Boolean(
      window.localStorage.getItem("usuarioLogado") ||
      window.localStorage.getItem("pulsanUsuarioAtual") ||
      window.sessionStorage.getItem("usuarioLogado") ||
      window.sessionStorage.getItem("pulsanUsuarioAtual")
    );
  }

  async function sairDaConta() {
    try {
      if (supabase?.auth) {
        const { error } = await supabase.auth.signOut();

        if (error) {
          console.error("Erro ao encerrar sessão:", error);
        }
      }
    } catch (erro) {
      console.error("Erro ao encerrar sessão:", erro);
    } finally {
      CHAVES_SESSAO_PULSAN.forEach((chave) => {
        try {
          window.localStorage.removeItem(chave);
          window.sessionStorage.removeItem(chave);
        } catch (erro) {
          console.error(`Erro ao limpar ${chave}:`, erro);
        }
      });

      setEmFluxoRecuperacao(false);
      setPagina("inicio");
    }
  }

  // ACESSIBILIDADE GLOBAL

  const [acessibilidade, setAcessibilidade] = useState(() => {
    try {
      const configuracoesSalvas = localStorage.getItem("pulsanAcessibilidade");

      if (configuracoesSalvas) {
        return JSON.parse(configuracoesSalvas);
      }
    } catch (erro) {
      console.error("Erro ao carregar acessibilidade:", erro);
    }

    return {
      altoContraste: false,
      textoMaior: false,
      botoesMaiores: false,
      reduzirAnimacoes: false,
      voz: false,
      daltonismo: "normal",
      libras: false,
    };
  });

  useEffect(() => {
    const html = document.documentElement;

    html.setAttribute("data-contraste", acessibilidade.altoContraste ? "alto" : "normal");
    html.setAttribute("data-texto-grande", acessibilidade.textoMaior ? "true" : "false");
    html.setAttribute("data-botoes-grandes", acessibilidade.botoesMaiores ? "true" : "false");
    html.setAttribute("data-reduzir-animacoes", acessibilidade.reduzirAnimacoes ? "true" : "false");
    html.setAttribute("data-daltonismo", acessibilidade.daltonismo || "normal");
    html.setAttribute("data-libras", acessibilidade.libras ? "true" : "false");

    try {
      localStorage.setItem("pulsanAcessibilidade", JSON.stringify(acessibilidade));
    } catch (erro) {
      console.error("Erro ao salvar configurações de acessibilidade:", erro);
    }
  }, [acessibilidade]);

  useEffect(() => {
    if (typeof document === "undefined") return;

    const html = document.documentElement;

    const modos = {
      altoContraste: Boolean(acessibilidade.altoContraste),
      textoMaior: Boolean(acessibilidade.textoMaior),
      botoesMaiores: Boolean(acessibilidade.botoesMaiores),
      reduzirAnimacoes: Boolean(acessibilidade.reduzirAnimacoes),
    };

    Object.entries(modos).forEach(([nome, ativo]) => {
      html.classList.toggle(`pulsan-${nome}`, ativo);
    });

    html.dataset.pulsanDaltonismo = acessibilidade.daltonismo || "normal";
    html.dataset.reduzirAnimacoes = modos.reduzirAnimacoes ? "true" : "false";

    const estiloId = "pulsan-acessibilidade-global-estilos";

    if (!document.getElementById(estiloId)) {
      const estilo = document.createElement("style");
      estilo.id = estiloId;
      estilo.textContent = `
        html.pulsan-altoContraste, html.pulsan-altoContraste body { --pulsan-bg:#05070a!important; --pulsan-card:#11161c!important; --pulsan-card-secundario:#171e26!important; --pulsan-texto:#fff!important; --pulsan-texto-secundario:#e7edf3!important; --pulsan-primaria:#5ecbff!important; --pulsan-borda:#d7e3ec!important; background:#05070a!important; color:#fff!important; color-scheme:dark; }
        html.pulsan-altoContraste body :is(main,section,article,aside,[role=dialog],[role=region]) { background:#11161c!important; border-color:#d7e3ec!important; }
        html.pulsan-altoContraste body :is(p,span,label,strong,h1,h2,h3,h4,small,li,a,button,input,select,textarea) { color:#fff!important; }
        html.pulsan-altoContraste body :is(button,[role=button]) { background:#171e26!important; border:2px solid #fff!important; }
        html.pulsan-altoContraste body :is(input,select,textarea) { background:#05070a!important; border:2px solid #fff!important; }
        html.pulsan-altoContraste body :focus-visible { outline:3px solid #ffd84d!important; outline-offset:3px!important; }
        html.pulsan-textoMaior body { font-size:1.12em!important; }
        html.pulsan-textoMaior body :is(p,li,label,small) { line-height:1.7!important; }
        html.pulsan-botoesMaiores body :is(button,[role=button],input[type=button],input[type=submit]) { min-height:52px!important; padding:14px 20px!important; }
        html.pulsan-reduzirAnimacoes *, html.pulsan-reduzirAnimacoes *::before, html.pulsan-reduzirAnimacoes *::after { animation-duration:.01ms!important; animation-iteration-count:1!important; transition-duration:.01ms!important; scroll-behavior:auto!important; }
      `;
      document.head.appendChild(estilo);
    }
  }, [acessibilidade]);

  function alterarAcessibilidade(chave, valor) {
    setAcessibilidade((anterior) => ({
      ...anterior,
      [chave]: valor,
    }));
  }

  // TEMA GLOBAL (CLARO / ESCURO)

  const [tema, setTema] = useState(() => {
    try {
      return localStorage.getItem("pulsanTema") || "claro";
    } catch {
      return "claro";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", tema);
    try {
      localStorage.setItem("pulsanTema", tema);
    } catch (erro) {
      console.error("Erro ao salvar tema:", erro);
    }
  }, [tema]);

  function alterarTema(novoTema) {
    setTema(novoTema);
  }

  function irPara(novaPagina) {
    if (novaPagina !== "redefinir-senha") {
      setEmFluxoRecuperacao(false);
    }
    setPagina(novaPagina);

    const reduzirMovimento =
      Boolean(acessibilidade?.reduzirAnimacoes) ||
      document.documentElement.getAttribute("data-reduzir-animacoes") === "true" ||
      (typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

    window.scrollTo({
      top: 0,
      behavior: reduzirMovimento ? "auto" : "smooth",
    });
  }

  const propsComuns = {
    pagina,
    irPara,
    tema,
    alterarTema,
    acessibilidade,
    alterarAcessibilidade,
    sairDaConta,
    usuarioEstaLogado,
    pulsAnEstaInstalado,
  };

  function renderizarPagina() {
    switch (pagina) {
      case "inicio":
        return <Inicio {...propsComuns} />;
      case "login":
        return <Login {...propsComuns} />;
      case "painel-admin":
        return <PainelAdmin {...propsComuns} />;
      case "gestao-psicologos":
        return <GestaoPsicologos {...propsComuns} />;
      case "alertas":
        return <Alertas {...propsComuns} />;
      case "cadastro":
        return <Cadastro {...propsComuns} />;
      case "ambiente":
        return <Ambiente {...propsComuns} />;
      case "desabafar":
        return <Desabafar {...propsComuns} />;
      case "reflexao":
        return <Reflexao {...propsComuns} />;
      case "conversa":
        return <Conversas {...propsComuns} />;
      case "solicitacoes":
        return <Solicitacoes {...propsComuns} />;
      case "solicitar-ajuda":
        return <SolicitarAjuda {...propsComuns} />;
      case "avaliacao":
        return <Avaliacao {...propsComuns} />;
      case "perfil":
        return <Perfil {...propsComuns} />;
      case "acessibilidade":
        return <Acessibilidade {...propsComuns} />;
      case "acessibilidade-inicial":
        return <AcessibilidadeInicial {...propsComuns} />;
      case "premios":
        return <Premios {...propsComuns} />;
      case "recuperar-senha":
        return <RecuperarSenha {...propsComuns} />;
      case "redefinir-senha":
        return <RedefinirSenha {...propsComuns} />;
      case "mini-curso-chat":
        return <MiniCursoChat {...propsComuns} />;
      case "checkin-emocional":
        return <CheckinEmocional {...propsComuns} />;
      case "autocuidado":
        return <Autocuidado {...propsComuns} />;
      default:
        return <Inicio {...propsComuns} />;
    }
  }

  return (
    <div className="pulsan-app">
      <ComandoVozGlobal
        irPara={irPara}
        tema={tema}
        alterarTema={alterarTema}
        acessibilidade={acessibilidade}
        alterarAcessibilidade={alterarAcessibilidade}
      />
      {renderizarPagina()}
      <InstalacaoPulsan />
      <MenuInferior pagina={pagina} irPara={irPara} />
    </div>
  );
}

export default App;