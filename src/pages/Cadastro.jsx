import React, { useEffect, useState } from "react";

import { supabase } from "../lib/supabase";

const API_URL = String(import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");

function obterUrlApi() {
   return API_URL || window.location.origin;
}

function Icon({ name, size = 18, strokeWidth = 1.9, className = "" }) {

   const common = {

      width: size,

      height: size,

      viewBox: "0 0 24 24",

      fill: "none",

      stroke: "currentColor",

      strokeWidth,

      strokeLinecap: "round",

      strokeLinejoin: "round",

      className: `pulsan-svg-icon ${className}`.trim(),

      "aria-hidden": "true",

   };

   const paths = {

      shield: (

         <>

            <path d="M12 3 5 6v5c0 4.6 2.8 8.2 7 10 4.2-1.8 7-5.4 7-10V6l-7-3Z" />

            <path d="m9.2 12 1.8 1.8 3.8-4" />

         </>

      ),

      heart: (

         <>

            <path d="M20.8 8.8c0 5.1-8.8 10-8.8 10s-8.8-4.9-8.8-10A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" />

         </>

      ),

      users: (

         <>

            <circle cx="9" cy="8" r="3" />

            <path d="M3.5 20c.5-3.2 2.3-5 5.5-5s5 1.8 5.5 5" />

            <path d="M16 5.5a3 3 0 0 1 0 5.9M17 15c2.1.4 3.4 1.8 3.8 4" />

         </>

      ),

      mailLock: (

         <>

            <rect x="3" y="5" width="18" height="14" rx="2.5" />

            <path d="m3.5 7 8.5 6 8.5-6" />

            <rect x="14.5" y="12.5" width="5" height="4.5" rx="1" />

            <path d="M16 12.5v-1a1.5 1.5 0 0 1 3 0v1" />

         </>

      ),

      student: (

         <>

            <path d="m3 9 9-5 9 5-9 5-9-5Z" />

            <path d="M7 11.2V16c2.7 2 7.3 2 10 0v-4.8" />

            <path d="M21 9v6" />

         </>

      ),

      user: (

         <>

            <circle cx="12" cy="8" r="3.2" />

            <path d="M5 20c.7-3.7 3-5.6 7-5.6s6.3 1.9 7 5.6" />

         </>

      ),

      briefcase: (

         <>

            <rect x="3" y="7" width="18" height="13" rx="2.5" />

            <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 12h18M10 12v2h4v-2" />

         </>

      ),

      brain: (

         <>

            <path d="M9 4.5A3 3 0 0 0 6 7.4 3.2 3.2 0 0 0 4 10.3a3.4 3.4 0 0 0 2 3.1A3.3 3.3 0 0 0 9 17h1V6a3 3 0 0 0-1-1.5Z" />

            <path d="M15 4.5A3 3 0 0 1 18 7.4a3.2 3.2 0 0 1 2 2.9 3.4 3.4 0 0 1-2 3.1 3.3 3.3 0 0 1-3 3.5h-1V6a3 3 0 0 1 1-1.5Z" />

            <path d="M10 9H8.5M10 13H8M14 9h1.5M14 13h2" />

         </>

      ),

      building: (

         <>

            <path d="M4 21V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16M17 9h3v12M2 21h20" />

            <path d="M8 7h2M13 7h2M8 11h2M13 11h2M8 15h2M13 15h2" />

         </>

      ),

      camera: (

         <>

            <path d="M4 7h3l1.5-2h7L17 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />

            <circle cx="12" cy="13" r="4" />

         </>

      ),

      file: (

         <>

            <path d="M7 3h7l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />

            <path d="M14 3v5h5M9 13h6M9 17h5" />

         </>

      ),

      paperclip: (

         <>

            <path d="m9.5 12.5 5.7-5.7a3 3 0 1 1 4.2 4.2l-7.5 7.5a5 5 0 0 1-7.1-7.1l7.4-7.4a2.8 2.8 0 0 1 4 4l-7.2 7.2a1.5 1.5 0 0 1-2.1-2.1l6.4-6.4" />

         </>

      ),

      lock: (

         <>

            <rect x="5" y="10" width="14" height="10" rx="2" />

            <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2" />

         </>

      ),

      eye: (

         <>

            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />

            <circle cx="12" cy="12" r="3" />

         </>

      ),

      eyeOff: (

         <>

            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.4 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19" />

            <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />

            <path d="M1 1l22 22" />

         </>

      ),

      arrowLeft: (

         <>

            <path d="M19 12H5M11 18l-6-6 6-6" />

         </>

      ),

      refresh: (

         <>

            <path d="M20 11a8 8 0 0 0-14.8-4L3 10M3 5v5h5" />

            <path d="M4 13a8 8 0 0 0 14.8 4L21 14m0 5v-5h-5" />

         </>

      ),

   };

   return <svg {...common}>{paths[name] || paths.user}</svg>;

}

// A confirmação de e-mail usa o Site URL configurado no Supabase.

// Isso é importante porque o cadastro pode ser iniciado em localhost,

// mas o link recebido por e-mail pode ser aberto em outro dispositivo.

function Cadastro({ irPara }) {

   const [nome, setNome] = useState("");

   const [email, setEmail] = useState("");

   const [tipo, setTipo] = useState("");

   const [senha, setSenha] = useState("");

   const [confirmarSenha, setConfirmarSenha] = useState("");

   const [mostrarSenha, setMostrarSenha] = useState(false);

   const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);

   const [foto, setFoto] = useState("");

   // Dados do psicólogo

   const [crp, setCrp] = useState("");

   const [documento, setDocumento] = useState("");

   const [nomeDocumento, setNomeDocumento] = useState("");

   const [estadoCrp, setEstadoCrp] = useState("");

   const [areaAtuacao, setAreaAtuacao] = useState("");

   const [telefone, setTelefone] = useState("");

   const [carregando, setCarregando] = useState(false);

   const [navegando, setNavegando] = useState(false);

   const [aceitouTermos, setAceitouTermos] = useState(false);

   const [mostrarTermos, setMostrarTermos] = useState(false);

   useEffect(() => {
      if (!mostrarTermos) return undefined;

      function aoPressionarEsc(evento) {
         if (evento.key === "Escape") {
            setMostrarTermos(false);
         }
      }

      window.addEventListener("keydown", aoPressionarEsc);
      return () => window.removeEventListener("keydown", aoPressionarEsc);
   }, [mostrarTermos]);

   function navegarPara(destino) {
      if (carregando || navegando || typeof irPara !== "function") return;
      setNavegando(true);
      irPara(destino);
      setTimeout(() => setNavegando(false), 300);
   }

   // =========================

   // SELECIONAR FOTO

   // =========================

   async function selecionarFoto(e) {

      const arquivo = e.target.files?.[0];

      if (!arquivo) return;

      if (!arquivo.type.startsWith("image/")) {

         alert("Selecione apenas uma imagem.");

         return;

      }

      if (arquivo.size > 8 * 1024 * 1024) {

         alert("A foto deve ter no máximo 8 MB.");

         return;

      }

      try {

         const leitor = new FileReader();

         leitor.onload = () => {

            const imagem = new Image();

            imagem.onload = () => {

               const tamanhoMaximo = 900;

               const escala = Math.min(

                  1,

                  tamanhoMaximo / Math.max(imagem.width, imagem.height)

               );

               const largura = Math.max(1, Math.round(imagem.width * escala));

               const altura = Math.max(1, Math.round(imagem.height * escala));

               const canvas = document.createElement("canvas");

               canvas.width = largura;

               canvas.height = altura;

               const contexto = canvas.getContext("2d");

               if (!contexto) {

                  alert("Não foi possível preparar a foto.");

                  return;

               }

               contexto.drawImage(imagem, 0, 0, largura, altura);

               const fotoComprimida = canvas.toDataURL("image/jpeg", 0.82);

               if (fotoComprimida.length > 900000) {

                  const fotoMenor = canvas.toDataURL("image/jpeg", 0.68);

                  setFoto(fotoMenor);

               } else {

                  setFoto(fotoComprimida);

               }

            };

            imagem.onerror = () => {

               alert("Não foi possível carregar a foto selecionada.");

            };

            imagem.src = String(leitor.result || "");

         };

         leitor.onerror = () => {

            alert("Não foi possível ler a foto selecionada.");

         };

         leitor.readAsDataURL(arquivo);

      } catch (erro) {

         console.error("Erro ao preparar foto:", erro);

         alert("Não foi possível preparar a foto.");

      }

   }

   // =========================

   // SELECIONAR DOCUMENTO

   // =========================

   function selecionarDocumento(e) {

      const arquivo = e.target.files?.[0];

      if (!arquivo) return;

      const tiposPermitidos = [

         "application/pdf",

         "image/jpeg",

         "image/png",

         "image/webp",

      ];

      if (!tiposPermitidos.includes(arquivo.type)) {

         alert("Envie um documento em PDF, JPG, PNG ou WEBP.");

         return;

      }

      if (arquivo.size > 5 * 1024 * 1024) {

         alert("O documento deve ter no máximo 5 MB.");

         return;

      }

      setNomeDocumento(arquivo.name);

      const leitor = new FileReader();

      leitor.onload = () => {

         setDocumento(leitor.result);

      };

      leitor.readAsDataURL(arquivo);

   }

   // =========================

   // CADASTRAR

   // =========================

   async function cadastrar(e) {

      e.preventDefault();

      if (carregando) return;

      if (!aceitouTermos) {

         alert("Você precisa ler e aceitar o Termo de Uso e a Política de Privacidade para criar sua conta.");

         return;

      }

      if (

         !nome.trim() ||

         !email.trim() ||

         !tipo ||

         !senha ||

         !confirmarSenha ||

         !foto

      ) {

         alert("Preencha todos os campos e selecione uma foto.");

         return;

      }

      const emailNormalizado = email.trim().toLowerCase();

      if (tipo === "colaborador" && !emailNormalizado.endsWith("@grupobrisanet.com.br")) {

         alert("Para criar uma conta como Funcionário, utilize seu e-mail corporativo terminado em @grupobrisanet.com.br.");

         return;

      }

      if (tipo === "psicologo") {

         if (!telefone.trim()) {

            alert("Informe seu telefone.");

            return;

         }

         if (!crp.trim()) {

            alert("Informe seu CRP.");

            return;

         }

         if (!estadoCrp) {

            alert("Selecione o estado/região do seu CRP.");

            return;

         }

         if (!areaAtuacao) {

            alert("Selecione sua área de atuação.");

            return;

         }

         if (!documento) {

            alert(

               "Envie um documento para comprovar sua habilitação profissional."

            );

            return;

         }

      }

      const requisitosSenha = {

         tamanho: senha.length >= 8,

         maiuscula: /[A-Z]/.test(senha),

         minuscula: /[a-z]/.test(senha),

         numero: /\d/.test(senha),

         especial: /[^A-Za-z0-9]/.test(senha),

      };

      const senhaMuitoComum = [

         "12345678",

         "123456789",

         "1234567890",

         "password",

         "password123",

         "senha123",

         "qwerty123",

         "qwertyui",

         "abc12345",

         "abcdefgh",

      ].includes(senha.trim().toLowerCase());

      const senhaForte =

         requisitosSenha.tamanho &&

         requisitosSenha.maiuscula &&

         requisitosSenha.minuscula &&

         requisitosSenha.numero &&

         requisitosSenha.especial &&

         !senhaMuitoComum;

      if (!senhaForte) {

         alert(

            "Crie uma senha forte para continuar.\n\n" +

               "Ela precisa ter:\n" +

               "• pelo menos 8 caracteres;\n" +

               "• uma letra maiúscula;\n" +

               "• uma letra minúscula;\n" +

               "• um número;\n" +

               "• um caractere especial, como ! @ # $ %."

         );

         return;

      }

      if (senha !== confirmarSenha) {

         alert("As senhas não são iguais.");

         return;

      }

      try {

         setCarregando(true);

         const { data: cadastroAuth, error: erroAuth } =
  await supabase.auth.signUp({
    email: emailNormalizado,
    password: senha,
    options: {
      data: {
        nome: nome.trim(),
        tipo_usuario: tipo,
        aceitou_termos_lgpd: true,
        data_aceite_termos: new Date().toISOString(),
      },
    },
  });

if (erroAuth) {
  throw new Error(erroAuth.message || "Não foi possível criar a conta.");
}

const usuarioAuth = cadastroAuth?.user;

if (!usuarioAuth) {
  throw new Error("O Supabase não retornou o usuário criado.");
}

if (!cadastroAuth.session) {
  throw new Error(
    "A conta foi criada, mas não há sessão ativa para salvar a foto. Verifique a confirmação de e-mail."
  );
}

const { error: erroFoto } = await supabase
  .from("perfis")
  .update({ foto_url: foto })
  .eq("id", usuarioAuth.id);

if (erroFoto) {
  console.error("Erro ao salvar foto do perfil:", erroFoto);
  throw new Error(
    "A conta foi criada, mas não foi possível salvar a foto do perfil: " +
    erroFoto.message
  );
}

         if (tipo === "psicologo") {

            const resposta = await fetch(`${obterUrlApi()}/api/psicologos`, {

               method: "POST",

               headers: { "Content-Type": "application/json" },

               body: JSON.stringify({

                  usuario_id: usuarioAuth.id,

                  nome: nome.trim(),

                  email: emailNormalizado,

                  telefone: telefone.trim(),

                  crp: crp.trim(),

                  estado_crp: estadoCrp,

                  area_atuacao: areaAtuacao,

                  documento,

                  nome_documento: nomeDocumento,

               }),

            });

            const resultado = await resposta.json().catch(() => ({}));

            if (!resposta.ok) {

               throw new Error(

                  resultado?.erro ||

                     resultado?.error ||

                     "A conta foi criada, mas não foi possível registrar a solicitação do psicólogo."

               );

            }

         }

         alert(

            `Conta criada com sucesso!\n\nAgora entre no Pulsan usando seu e-mail e sua senha.`

         );

         navegarPara("login");

      } catch (erro) {

         console.error("Erro no cadastro:", erro);

         alert(

            "Não foi possível iniciar o cadastro.\n\n" +

               (erro?.message || "Verifique sua conexão e tente novamente.")

         );

      } finally {

         setCarregando(false);

      }

   }

      const requisitosSenhaVisual = {

      tamanho: senha.length >= 8,

      maiuscula: /[A-Z]/.test(senha),

      minuscula: /[a-z]/.test(senha),

      numero: /\d/.test(senha),

      especial: /[^A-Za-z0-9]/.test(senha),

   };

   const senhaMuitoComumVisual = [

      "12345678",

      "123456789",

      "1234567890",

      "password",

      "password123",

      "senha123",

      "qwerty123",

      "qwertyui",

      "abc12345",

      "abcdefgh",

   ].includes(senha.trim().toLowerCase());

   const senhaForteVisual =

      requisitosSenhaVisual.tamanho &&

      requisitosSenhaVisual.maiuscula &&

      requisitosSenhaVisual.minuscula &&

      requisitosSenhaVisual.numero &&

      requisitosSenhaVisual.especial &&

      !senhaMuitoComumVisual;

   return (

      <>

         <style>{`

            :root {

               --pulsan-blue: #3A7DFF;

               --pulsan-deep: #0F2D5B;

               --pulsan-soft: #EAF3FF;

               --pulsan-light: #A8C7FF;

               --pulsan-text: #18345C;

               --pulsan-muted: #6D7F99;

               --pulsan-border: #DCE8F8;

               --pulsan-white: #FFFFFF;

            }

            *, *::before, *::after { box-sizing: border-box; }

            .pulsan-cadastro-page {

               min-height: 100vh;

               min-height: 100dvh;

               padding: 32px;

               display: flex;

               align-items: center;

               justify-content: center;

               position: relative;

               overflow: hidden;

               background:

                  radial-gradient(circle at 8% 12%, rgba(168,199,255,.42), transparent 28%),

                  radial-gradient(circle at 92% 88%, rgba(58,125,255,.12), transparent 30%),

                  linear-gradient(135deg, #F8FBFF 0%, #EAF3FF 48%, #FFFFFF 100%);

               color: var(--pulsan-text);

               font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;

            }

            .pulsan-glow {

               position: absolute;

               width: 380px;

               height: 380px;

               border-radius: 50%;

               background: rgba(168,199,255,.18);

               filter: blur(8px);

               pointer-events: none;

            }

            .pulsan-glow.one { top: -210px; left: -120px; }

            .pulsan-glow.two { bottom: -240px; right: -130px; background: rgba(58,125,255,.10); }

            .cadastro-shell {

               width: min(1080px, 100%);

               min-height: 680px;

               display: grid;

               grid-template-columns: .86fr 1.14fr;

               background: rgba(255,255,255,.88);

               border: 1px solid rgba(255,255,255,.95);

               border-radius: 32px;

               box-shadow: 0 28px 80px rgba(15,45,91,.16);

               overflow: hidden;

               position: relative;

               z-index: 1;

               backdrop-filter: blur(16px);

            }

            .cadastro-story {

               position: relative;

               padding: 52px 44px;

               display: flex;

               flex-direction: column;

               justify-content: space-between;

               background:

                  radial-gradient(circle at 80% 18%, rgba(168,199,255,.30), transparent 26%),

                  linear-gradient(155deg, #0F2D5B 0%, #183F78 62%, #3A7DFF 150%);

               color: white;

               overflow: hidden;

            }

            .cadastro-story::after {

               content: "";

               position: absolute;

               width: 260px;

               height: 260px;

               border: 1px solid rgba(255,255,255,.16);

               border-radius: 50%;

               right: -100px;

               bottom: -100px;

            }

            .story-brand {

               display: flex;

               align-items: center;

               gap: 13px;

               position: relative;

               z-index: 1;

            }

            .story-logo {

               width: 54px;

               height: 54px;

               object-fit: contain;

               border-radius: 16px;

               background: rgba(255,255,255,.12);

               padding: 7px;

            }

            .story-brand strong {

               letter-spacing: .18em;

               font-size: 15px;

            }

            .story-content {

               position: relative;

               z-index: 1;

               max-width: 410px;

            }

            .story-kicker {

               display: inline-flex;

               padding: 7px 12px;

               border-radius: 999px;

               background: rgba(255,255,255,.11);

               border: 1px solid rgba(255,255,255,.14);

               font-size: 12px;

               font-weight: 700;

               letter-spacing: .04em;

               margin-bottom: 22px;

            }

            .story-content h2 {

               margin: 0 0 17px;

               font-size: clamp(30px, 4vw, 46px);

               line-height: 1.06;

               letter-spacing: -.04em;

            }

            .story-content p {

               margin: 0;

               color: rgba(255,255,255,.78);

               line-height: 1.7;

               font-size: 15px;

            }

            .story-message {

               margin-top: 28px;

               padding: 18px;

               border-left: 3px solid #A8C7FF;

               background: rgba(255,255,255,.07);

               border-radius: 0 16px 16px 0;

               font-size: 14px;

               line-height: 1.6;

               color: rgba(255,255,255,.91);

            }

            .story-footer {

               position: relative;

               z-index: 1;

               display: flex;

               gap: 9px;

               flex-wrap: wrap;

            }

            .pulsan-svg-icon { display: inline-block; vertical-align: middle; flex: 0 0 auto; }

            .story-pill {

               border: 1px solid rgba(255,255,255,.14);

               background: rgba(255,255,255,.08);

               border-radius: 999px;

               padding: 8px 11px;

               font-size: 11px;

               color: rgba(255,255,255,.82);

            }

            .cadastro-form-side {

               padding: 46px clamp(28px, 5vw, 58px);

               overflow-y: auto;

               max-height: 92vh;

               max-height: 92dvh;

               background: #fff;

            }

            .form-heading {

               margin-bottom: 28px;

            }

            .form-heading .eyebrow {

               color: var(--pulsan-blue);

               font-size: 12px;

               font-weight: 800;

               text-transform: uppercase;

               letter-spacing: .12em;

               margin-bottom: 9px;

            }

            .form-heading h1 {

               margin: 0 0 9px;

               color: var(--pulsan-deep);

               font-size: clamp(27px, 3vw, 36px);

               letter-spacing: -.035em;

            }

            .form-heading p {

               margin: 0;

               color: var(--pulsan-muted);

               line-height: 1.55;

               font-size: 14px;

            }

            .auth-form { display: flex; flex-direction: column; gap: 17px; }

            .form-grid {

               display: grid;

               grid-template-columns: 1fr 1fr;

               gap: 15px;

            }

            .form-group { display: flex; flex-direction: column; gap: 7px; }

            .form-group label,

            .profile-photo-group > label,

            .terms-label {

               color: var(--pulsan-text);

               font-size: 12px;

               font-weight: 800;

            }

            .form-group input,

            .form-group select {

               width: 100%;

               min-height: 49px;

               border: 1px solid var(--pulsan-border);

               border-radius: 14px;

               padding: 0 14px;

               background: #FBFDFF;

               color: var(--pulsan-text);

               outline: none;

               font-size: 14px;

               transition: .2s ease;

            }

            .form-group input:focus,

            .form-group select:focus {

               border-color: var(--pulsan-blue);

               box-shadow: 0 0 0 4px rgba(58,125,255,.10);

               background: #fff;

            }

            .form-group input::placeholder { color: #A0AEC0; }

            .password-input-wrap {

               position: relative;

               display: flex;

               align-items: center;

               width: 100%;

            }

            .password-input-wrap input {

               padding-right: 46px;

            }

            .password-toggle-btn {

               position: absolute;

               right: 10px;

               top: 50%;

               transform: translateY(-50%);

               width: 32px;

               height: 32px;

               border: 0;

               background: transparent;

               color: var(--pulsan-muted);

               border-radius: 9px;

               display: grid;

               place-items: center;

               cursor: pointer;

               padding: 0;

               transition: color 0.18s ease, background-color 0.18s ease;

            }

            .password-toggle-btn:hover {

               color: var(--pulsan-blue);

               background: var(--pulsan-soft);

            }

            .type-section {

               padding: 18px;

               border: 1px solid var(--pulsan-border);

               background: linear-gradient(180deg, #FBFDFF, #F7FAFF);

               border-radius: 19px;

            }

            .type-section > label {

               display: block;

               margin-bottom: 12px;

               color: var(--pulsan-text);

               font-size: 12px;

               font-weight: 800;

            }

            .type-options {

               display: grid;

               grid-template-columns: repeat(2, 1fr);

               gap: 10px;

            }

            .type-option {

               min-height: 72px;

               text-align: left;

               border: 1px solid var(--pulsan-border);

               background: #fff;

               border-radius: 15px;

               padding: 11px 12px;

               cursor: pointer;

               color: var(--pulsan-text);

               transition: .2s ease;

            }

            .type-option:hover { border-color: #A8C7FF; transform: translateY(-1px); }

            .type-option.active {

               border-color: var(--pulsan-blue);

               background: var(--pulsan-soft);

               box-shadow: 0 7px 18px rgba(58,125,255,.10);

            }

            .type-icon { width: 28px; height: 28px; display: grid; place-items: center; margin-bottom: 5px; color: var(--pulsan-blue); }

            .type-title { font-weight: 800; font-size: 12px; display: block; }

            .type-desc { font-size: 10px; color: var(--pulsan-muted); display: block; margin-top: 3px; }

            .profile-photo-group {

               display: flex;

               align-items: center;

               gap: 15px;

               padding: 15px;

               border: 1px solid var(--pulsan-border);

               border-radius: 18px;

               background: #FBFDFF;

               flex-wrap: wrap;

            }

            .profile-photo-preview {

               width: 64px;

               height: 64px;

               border-radius: 20px;

               overflow: hidden;

               display: grid;

               place-items: center;

               flex: 0 0 auto;

               background: var(--pulsan-soft);

               border: 1px solid #D5E4F8;

               font-size: 25px;

            }

            .profile-photo-preview img { width: 100%; height: 100%; object-fit: cover; }

            .photo-info { flex: 1; min-width: 180px; }

            .photo-info strong { display: block; font-size: 12px; color: var(--pulsan-text); margin-bottom: 4px; }

            .photo-info small { color: var(--pulsan-muted); line-height: 1.45; font-size: 10px; display: block; }

            .photo-upload-button,

            .document-button {

               display: inline-flex;

               justify-content: center;

               align-items: center;

               min-height: 42px;

               padding: 0 14px;

               border-radius: 12px;

               background: #fff;

               border: 1px solid #C9DCF7;

               color: var(--pulsan-blue);

               cursor: pointer;

               font-size: 12px;

               font-weight: 800;

            }

            .psychology-box {

               padding: 20px;

               border-radius: 20px;

               border: 1px solid #CFE1FA;

               background:

                  radial-gradient(circle at 100% 0%, rgba(168,199,255,.25), transparent 34%),

                  linear-gradient(145deg, #F5FAFF, #ECF4FF);

            }

            .psychology-header {

               display: flex;

               align-items: flex-start;

               gap: 12px;

               margin-bottom: 17px;

            }

            .psychology-icon {

               width: 43px;

               height: 43px;

               border-radius: 14px;

               display: grid;

               place-items: center;

               background: #fff;

               box-shadow: 0 6px 16px rgba(58,125,255,.12);

               font-size: 21px;

               flex: 0 0 auto;

            }

            .psychology-header h2 { margin: 0 0 4px; font-size: 16px; color: var(--pulsan-deep); }

            .psychology-header p { margin: 0; font-size: 11px; line-height: 1.5; color: var(--pulsan-muted); }

            .document-area {

               padding: 14px;

               border: 1px dashed #AFC9E9;

               border-radius: 14px;

               background: rgba(255,255,255,.72);

            }

            .document-area small { display: block; margin-top: 8px; color: var(--pulsan-muted); line-height: 1.45; font-size: 10px; }

            .document-name { margin-top: 9px; padding: 9px 11px; background: #fff; border-radius: 10px; font-size: 11px; color: var(--pulsan-text); overflow-wrap: anywhere; }

            .verification-note {

               margin-top: 13px;

               padding: 12px;

               border-radius: 12px;

               background: rgba(255,255,255,.65);

               color: #536B88;

               font-size: 10px;

               line-height: 1.5;

            }

            .password-strength-box {

               margin-top: -5px;

               padding: 12px 14px;

               border: 1px solid var(--pulsan-border);

               border-radius: 14px;

               background: #F8FBFF;

            }

            .password-strength-title {

               display: flex;

               align-items: center;

               justify-content: space-between;

               gap: 10px;

               margin-bottom: 8px;

               color: var(--pulsan-text);

               font-size: 11px;

               font-weight: 800;

            }

            .password-strength-status {

               font-size: 10px;

               font-weight: 800;

            }

            .password-strength-status.ok {

               color: #16845B;

            }

            .password-strength-status.pending {

               color: #7B8BA0;

            }

            .password-requirements {

               display: grid;

               grid-template-columns: 1fr 1fr;

               gap: 6px 10px;

            }

            .password-requirement {

               display: flex;

               align-items: center;

               gap: 6px;

               color: #7B8BA0;

               font-size: 10px;

               line-height: 1.35;

            }

            .password-requirement.ok {

               color: #16845B;

               font-weight: 700;

            }

            .password-common-warning {

               margin-top: 8px;

               color: #A35A00;

               font-size: 10px;

               line-height: 1.4;

            }

            .terms-box {

               padding: 13px 14px;

               border-radius: 14px;

               background: #F8FBFF;

               border: 1px solid var(--pulsan-border);

            }

            .terms-label {

               display: flex;

               align-items: flex-start;

               gap: 10px;

               cursor: pointer;

               line-height: 1.5;

               font-weight: 600;

               color: #526984;

            }

            .terms-label input {

               width: 17px;

               height: 17px;

               margin: 1px 0 0;

               accent-color: var(--pulsan-blue);

               flex: 0 0 auto;

            }

            .terms-label button {

               border: 0;

               background: transparent;

               padding: 0;

               color: var(--pulsan-blue);

               text-decoration: underline;

               cursor: pointer;

               font-weight: 800;

            }

            .security-line {

               display: flex;

               align-items: center;

               gap: 8px;

               color: #6D7F99;

               font-size: 11px;

               line-height: 1.45;

            }

            .auth-button {

               width: 100%;

               min-height: 52px;

               border: 0;

               border-radius: 15px;

               background: linear-gradient(135deg, #3A7DFF, #2F69DE);

               color: #fff;

               font-size: 14px;

               font-weight: 800;

               cursor: pointer;

               box-shadow: 0 10px 22px rgba(58,125,255,.22);

               transition: .2s ease;

            }

            .auth-button:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 13px 26px rgba(58,125,255,.28); }

            .auth-button:disabled { opacity: .65; cursor: not-allowed; }

            .auth-register,

            .auth-back {

               width: 100%;

               border: 0;

               background: transparent;

               cursor: pointer;

               font-weight: 700;

               font-size: 12px;

               padding: 8px;

            }

            .auth-register { color: var(--pulsan-blue); margin-top: 11px; }

            .auth-back { color: #7B8BA0; }

            .terms-modal {

               position: fixed;

               inset: 0;

               z-index: 1000;

               background: rgba(5,22,45,.58);

               display: flex;

               align-items: center;

               justify-content: center;

               padding: 18px;

               backdrop-filter: blur(6px);

            }

            .terms-modal-card {

               width: 100%;

               max-width: 640px;

               max-height: 86vh;

               max-height: 86dvh;

               overflow-y: auto;

               background: #fff;

               color: var(--pulsan-text);

               border-radius: 24px;

               padding: 28px;

               box-shadow: 0 25px 70px rgba(0,0,0,.24);

            }

            .terms-badge {

               display: inline-block;

               padding: 5px 10px;

               border-radius: 999px;

               background: var(--pulsan-soft);

               color: var(--pulsan-blue);

               font-size: 11px;

               font-weight: 800;

               margin-bottom: 10px;

            }

            .terms-modal-card h2 { margin-top: 0; color: var(--pulsan-deep); font-size: 21px; }

            .terms-modal-card h3 { margin: 16px 0 6px; color: var(--pulsan-deep); font-size: 14px; }

            .terms-modal-card p { margin: 0 0 8px; color: #536986; font-size: 13px; line-height: 1.65; }

            .terms-list {

               margin: 6px 0 10px;

               padding-left: 18px;

               color: #415875;

               font-size: 13px;

               line-height: 1.6;

            }

            .terms-list li { margin-bottom: 6px; }

            .terms-emergency-box {

               margin-top: 14px;

               padding: 12px 14px;

               border-radius: 14px;

               background: #F4F8FF;

               border: 1px solid #CFE1FA;

               color: var(--pulsan-deep);

               font-size: 12px;

               line-height: 1.55;

            }

            @media (max-width: 900px) {

               .pulsan-cadastro-page { padding: 20px; align-items: flex-start; }

               .cadastro-shell { grid-template-columns: 1fr; max-width: 720px; margin: 12px auto; }

               .cadastro-story { padding: 28px; min-height: 250px; }

               .story-content { max-width: none; }

               .story-content h2 { font-size: 32px; }

               .story-footer { margin-top: 25px; }

               .cadastro-form-side { max-height: none; padding: 34px 28px; }

            }

            @media (max-width: 600px) {

               .pulsan-cadastro-page { padding: 0; display: block; }

               .cadastro-shell {

                  width: 100%;

                  min-height: 100vh;

                  min-height: 100dvh;

                  margin: 0;

                  border-radius: 0;

                  display: block;

                  box-shadow: none;

               }

               .cadastro-story {

                  min-height: auto;

                  padding: 24px 20px 25px;

                  border-radius: 0;

               }

               .story-brand { margin-bottom: 27px; }

               .story-logo { width: 45px; height: 45px; }

               .story-content h2 { font-size: 29px; }

               .story-content p { font-size: 13px; }

               .story-message { margin-top: 18px; font-size: 12px; padding: 13px; }

               .story-footer { display: none; }

               .cadastro-form-side { padding: 27px 18px 32px; }

               .form-heading { margin-bottom: 22px; }

               .form-heading h1 { font-size: 27px; }

               .form-grid { grid-template-columns: 1fr; }

               .type-options { grid-template-columns: 1fr 1fr; }

               .type-option { min-height: 78px; }

               .password-requirements { grid-template-columns: 1fr; }

               .profile-photo-group { align-items: flex-start; }

               .photo-info { min-width: calc(100% - 80px); }

               .photo-upload-button { width: 100%; }

               .psychology-box { padding: 15px; }

            }

            @media (max-width: 380px) {

               .type-options { grid-template-columns: 1fr; }

               .type-option { min-height: 67px; }

               .cadastro-form-side { padding-left: 14px; padding-right: 14px; }

            }

            @media (prefers-reduced-motion: reduce) {

               .type-option, .auth-button, .form-group input, .form-group select { transition: none; }

            }

         `}</style>

         <main className="pulsan-cadastro-page">

            <div className="pulsan-glow one" />

            <div className="pulsan-glow two" />

            <div className="cadastro-shell">

               <section className="cadastro-story">

                  <div className="story-brand">

                     <img src="/logo.png" alt="Logo Pulsan" className="story-logo" />

                     <strong>PULSAN</strong>

                  </div>

                  <div className="story-content">

                     <span className="story-kicker">um espaço para você</span>

                     <h2>Você não precisa passar por tudo sozinho.</h2>

                     <p>

                        O Pulsan nasceu para aproximar pessoas, incentivar a escuta

                        e criar um ambiente onde falar, ouvir e pedir apoio possa ser

                        mais leve.

                     </p>

                     <div className="story-message">

                        <strong>“Você decide o que compartilhar.”</strong><br />

                        Aqui, cada pessoa tem seu próprio espaço e seu próprio tempo.

                     </div>

                  </div>

                  <div className="story-footer">

                     <span className="story-pill"><Icon name="shield" size={14} /> Segurança</span>

                     <span className="story-pill"><Icon name="heart" size={14} /> Acolhimento</span>

                     <span className="story-pill"><Icon name="users" size={14} /> Respeito</span>

                  </div>

               </section>

               <section className="cadastro-form-side">

                  <div className="form-heading">

                     <div className="eyebrow">Primeiro passo</div>

                     <h1>Criar minha conta</h1>

                     <p>

                        Dê apenas as informações necessárias para começar a fazer

                        parte do Pulsan.

                     </p>

                  </div>

                     <form className="auth-form" onSubmit={cadastrar}>

                     <div className="form-grid">

                        <div className="form-group">

                           <label htmlFor="nome">Nome</label>

                           <input

                              id="nome"

                              type="text"

                              placeholder="Como podemos chamar você?"

                              value={nome}

                              onChange={(e) => setNome(e.target.value)}

                              autoComplete="name"

                           />

                        </div>

                        <div className="form-group">

                           <label htmlFor="cadastro-email">E-mail</label>

                           <input

                              id="cadastro-email"

                              type="email"

                              placeholder="seuemail@exemplo.com"

                              value={email}

                              onChange={(e) => setEmail(e.target.value)}

                              autoComplete="email"

                           />

                        </div>

                     </div>

                     <div className="type-section">

                        <label>Como você quer entrar no Pulsan?</label>

                        <div className="type-options">

                           {[

                              ["aluno", "student", "Aluno", "Sem critério adicional"],

                              ["visitante", "user", "Visitante", "Conheça o Pulsan"],

                              ["colaborador", "briefcase", "Funcionário", "Conta corporativa"],

                              ["psicologo", "brain", "Psicólogo parceiro", "Verificação profissional"],

                           ].map(([valor, icone, titulo, descricao]) => (

                              <button

                                 key={valor}

                                 type="button"

                                 className={`type-option ${tipo === valor ? "active" : ""}`}

                                 onClick={() => setTipo(valor)}

                                 aria-pressed={tipo === valor}

                              >

                                 <span className="type-icon"><Icon name={icone} size={22} /></span>

                                 <span className="type-title">{titulo}</span>

                                 <span className="type-desc">{descricao}</span>

                              </button>

                           ))}

                        </div>

                        {tipo === "colaborador" && (

                           <div style={{ marginTop: 12, color: "#6D7F99", fontSize: 11, lineHeight: 1.5 }}>

                              <Icon name="building" size={14} /> Para criar uma conta como Funcionário, é obrigatório utilizar e-mail corporativo terminado em

                              <strong> @grupobrisanet.com.br</strong>.

                           </div>

                        )}

                     </div>

                     <div className="profile-photo-group">

                        <div className="profile-photo-preview">

                           {foto ? <img src={foto} alt="Prévia da foto de perfil" /> : <Icon name="user" size={25} />}

                        </div>

                        <div className="photo-info">

                           <strong>Foto de perfil</strong>

                           <small>

                              Sua foto ajuda outras pessoas a reconhecer você quando

                              oferecer ajuda.

                           </small>

                        </div>

                        <label htmlFor="foto" className="photo-upload-button"><Icon name="camera" size={16} /> Escolher foto</label>

                        <input

                           id="foto"

                           type="file"

                           accept="image/*"

                           onChange={selecionarFoto}

                           hidden

                        />

                     </div>

                     {tipo === "psicologo" && (

                        <div className="psychology-box">

                           <div className="psychology-header">

                              <div className="psychology-icon"><Icon name="brain" size={22} /></div>

                              <div>

                                 <h2>Verificação profissional</h2>

                                 <p>

                                    Essas informações serão analisadas pela equipe Pulsan

                                    antes da liberação do selo de Psicólogo parceiro.

                                 </p>

                              </div>

                           </div>

                           <div className="form-grid">

                              <div className="form-group">

                                 <label htmlFor="telefone">Telefone</label>

                                 <input

                                    id="telefone"

                                    type="tel"

                                    placeholder="(00) 00000-0000"

                                    value={telefone}

                                    onChange={(e) => setTelefone(e.target.value)}

                                    autoComplete="tel"

                                 />

                              </div>

                              <div className="form-group">

                                 <label htmlFor="crp">Número do CRP</label>

                                 <input

                                    id="crp"

                                    type="text"

                                    placeholder="Ex.: CRP 00/00000"

                                    value={crp}

                                    onChange={(e) => setCrp(e.target.value)}

                                 />

                              </div>

                           </div>

                           <div className="form-grid" style={{ marginTop: 15 }}>

                              <div className="form-group">

                                 <label htmlFor="estado-crp">Estado/região do CRP</label>

                                 <select

                                    id="estado-crp"

                                    value={estadoCrp}

                                    onChange={(e) => setEstadoCrp(e.target.value)}

                                 >

                                    <option value="">Selecione</option>

                                    {[

                                       "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT",

                                       "MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO",

                                       "RR","SC","SP","SE","TO"

                                    ].map((uf) => <option key={uf} value={uf}>{uf}</option>)}

                                 </select>

                              </div>

                              <div className="form-group">

                                 <label htmlFor="area-atuacao">Área de atuação</label>

                                 <select

                                    id="area-atuacao"

                                    value={areaAtuacao}

                                    onChange={(e) => setAreaAtuacao(e.target.value)}

                                 >

                                    <option value="">Selecione uma área</option>

                                    <option>Psicologia clínica</option>

                                    <option>Psicologia escolar/educacional</option>

                                    <option>Psicologia organizacional e do trabalho</option>

                                    <option>Psicologia social</option>

                                    <option>Saúde mental</option>

                                    <option>Psicologia familiar</option>

                                    <option>Psicologia infantil</option>

                                    <option>Psicologia do adolescente</option>

                                    <option>Outra</option>

                                 </select>

                              </div>

                           </div>

                           <div className="document-area" style={{ marginTop: 15 }}>

                              <div className="form-group">

                                 <label>Documento comprobatório profissional</label>

                                 <label htmlFor="documento-profissional" className="document-button">

                                    <Icon name="file" size={16} /> Selecionar documento

                                 </label>

                                 <input

                                    id="documento-profissional"

                                    type="file"

                                    accept=".pdf,image/jpeg,image/png,image/webp"

                                    onChange={selecionarDocumento}

                                    hidden

                                 />

                                 {nomeDocumento && <div className="document-name"><Icon name="paperclip" size={14} /> {nomeDocumento}</div>}

                                 <small>

                                    PDF, JPG, PNG ou WEBP · máximo de 5 MB.

                                 </small>

                              </div>

                           </div>

                           <div className="verification-note">

                              <Icon name="lock" size={14} /> O documento será utilizado somente para a verificação

                              profissional. O selo não será liberado automaticamente:

                              a aprovação será feita pela equipe responsável do Pulsan.

                           </div>

                        </div>

                     )}

                     <div className="form-grid">

                        <div className="form-group">

                           <label htmlFor="cadastro-senha">Senha</label>

                           <div className="password-input-wrap">

                              <input

                                 id="cadastro-senha"

                                 type={mostrarSenha ? "text" : "password"}

                                 placeholder="Crie uma senha"

                                 value={senha}

                                 onChange={(e) => setSenha(e.target.value)}

                                 autoComplete="new-password"

                              />

                              <button

                                 type="button"

                                 className="password-toggle-btn"

                                 onClick={() => setMostrarSenha((prev) => !prev)}

                                 aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}

                                 title={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}

                              >

                                 <Icon name={mostrarSenha ? "eyeOff" : "eye"} size={18} />

                              </button>

                           </div>

                        </div>

                        <div className="form-group">

                           <label htmlFor="confirmar-senha">Confirmar senha</label>

                           <div className="password-input-wrap">

                              <input

                                 id="confirmar-senha"

                                 type={mostrarConfirmarSenha ? "text" : "password"}

                                 placeholder="Digite novamente"

                                 value={confirmarSenha}

                                 onChange={(e) => setConfirmarSenha(e.target.value)}

                                 autoComplete="new-password"

                              />

                              <button

                                 type="button"

                                 className="password-toggle-btn"

                                 onClick={() => setMostrarConfirmarSenha((prev) => !prev)}

                                 aria-label={mostrarConfirmarSenha ? "Ocultar confirmação de senha" : "Mostrar confirmação de senha"}

                                 title={mostrarConfirmarSenha ? "Ocultar confirmação de senha" : "Mostrar confirmação de senha"}

                              >

                                 <Icon name={mostrarConfirmarSenha ? "eyeOff" : "eye"} size={18} />

                              </button>

                           </div>

                        </div>

                     </div>

                     <div className="password-strength-box" aria-live="polite">

                        <div className="password-strength-title">

                           <span><Icon name="lock" size={14} /> Segurança da senha</span>

                           <span

                              className={`password-strength-status ${

                                 senhaForteVisual ? "ok" : "pending"

                              }`}

                           >

                              {senhaForteVisual ? "Senha forte" : "Em análise"}

                           </span>

                        </div>

                        <div className="password-requirements">

                           {[

                              ["tamanho", "8 caracteres ou mais"],

                              ["maiuscula", "Letra maiúscula"],

                              ["minuscula", "Letra minúscula"],

                              ["numero", "Número"],

                              ["especial", "Caractere especial"],

                           ].map(([chave, texto]) => (

                              <div

                                 key={chave}

                                 className={`password-requirement ${

                                    requisitosSenhaVisual[chave] ? "ok" : ""

                                 }`}

                              >

                                 <span>{requisitosSenhaVisual[chave] ? "✓" : "○"}</span>

                                 <span>{texto}</span>

                              </div>

                           ))}

                        </div>

                        {senhaMuitoComumVisual && (

                           <div className="password-common-warning">

                              ⚠️ Essa senha é muito fácil de adivinhar. Escolha uma

                              combinação diferente.

                           </div>

                        )}

                     </div>

                     <div className="terms-box">

                        <label className="terms-label">

                           <input

                              type="checkbox"

                              checked={aceitouTermos}

                              onChange={(e) => setAceitouTermos(e.target.checked)}

                              disabled={carregando}

                           />

                           <span>

                              Li e aceito o{" "}

                              <button

                                 type="button"

                                 onClick={() => setMostrarTermos(true)}

                                 disabled={carregando}

                              >

                                 Termo de Uso

                              </button>{" "}

                              e a Política de Privacidade do Pulsan (LGPD).

                           </span>

                        </label>

                     </div>

                     <div className="security-line">

                        <span><Icon name="lock" size={15} /></span>

                        <span>Seus dados são protegidos pela LGPD. Sua participação na comunidade pode ser anônima.</span>

                     </div>

                     <button type="submit" className="auth-button" disabled={carregando || navegando}>

                        {carregando ? "Criando seu espaço..." : "Criar meu espaço"}

                     </button>

                  </form>

                  {mostrarTermos && (

                     <div

                        className="terms-modal"

                        role="dialog"

                        aria-modal="true"

                        aria-labelledby="titulo-termo-pulsan"

                        onClick={(e) => {

                           if (e.target === e.currentTarget) setMostrarTermos(false);

                        }}

                     >

                        <div className="terms-modal-card">

                           <span className="terms-badge">Legislação Brasileira • LGPD (Lei nº 13.709/2018)</span>

                           <h2 id="titulo-termo-pulsan">Termo de Uso, Consentimento e Política de Privacidade — Pulsan</h2>

                           <p>

                              Este documento estabelece as condições de acesso e uso da plataforma

                              Pulsan em conformidade com a legislação brasileira vigente, incluindo a

                              Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 – LGPD) e o

                              Marco Civil da Internet (Lei nº 12.965/2014).

                           </p>

                           <h3>1. Natureza do serviço e limitação clínica</h3>

                           <p>

                              O Pulsan é uma plataforma digital de apoio emocional, escuta empática e

                              conexão comunitária. Ele não presta atendimento psicológico, médico,

                              psiquiátrico ou clínico de saúde mental, nem atua como serviço de

                              emergência, urgência ou pronto-socorro.

                           </p>

                           <h3>2. Conduta responsável e uso proibido</h3>

                           <ul className="terms-list">

                              <li>É vedado publicar ameaças, ofensas, discursos de discriminação ou ódio, assédio, perseguição ou violências de qualquer natureza.</li>

                              <li>É proibido divulgar dados pessoais próprios ou de terceiros (nome completo, documentos, endereço, telefone, credenciais ou imagens sem autorização).</li>

                              <li>É expressamente proibido incentivar, instruir ou promover automutilação, suicídio ou condutas ilícitas.</li>

                           </ul>

                           <h3>3. Privacidade, minimização de dados e anonimato (LGPD)</h3>

                           <p>

                              O tratamento de dados pessoais observa os princípios da LGPD — finalidade,

                              adequação, necessidade (minimização), livre acesso, qualidade dos dados,

                              transparência, segurança, prevenção e não discriminação. Solicitamos apenas

                              as informações necessárias para o funcionamento da conta e da verificação

                              indicada.

                           </p>

                           <p>

                              A participação nos espaços de desabafo preza pela preservação da

                              identidade perante outros usuários. Contudo, nenhum ambiente conectado à

                              rede oferece anonimato absoluto, podendo dados e registros técnicos ser

                              tratados nos termos da lei para segurança da plataforma, prevenção de

                              riscos, proteção à vida ou cumprimento de obrigação legal/ordem judicial.

                           </p>

                           <h3>4. Participação de menores de 18 anos</h3>

                           <p>

                              Quando utilizado por adolescentes ou em contextos escolares, o

                              tratamento de dados observará o melhor interesse do menor, os

                              princípios da LGPD (Art. 14) e o Estatuto da Criança e do Adolescente

                              (Lei nº 8.069/1990), incluindo a participação ou ciência de responsável

                              legal quando exigida por lei.

                           </p>

                           <h3>5. Conversas privadas e moderação</h3>

                           <p>

                              Conversas privadas dependem de iniciativa e aceitação mútua, sem

                              obrigatoriedade de aceitar ou manter interações. O Pulsan pode utilizar

                              moderação automatizada e revisão humana para coibir abusos e identificar

                              situações de risco, aplicando medidas como advertência, restrição,

                              suspensão ou bloqueio conforme a gravidade e a legislação aplicável.

                           </p>

                           <h3>6. Direitos do titular de dados (Art. 18 da LGPD)</h3>

                           <ul className="terms-list">

                              <li>Confirmar a existência de tratamento e acessar seus dados pessoais.</li>

                              <li>Solicitar a correção de dados incompletos, inexatos ou desatualizados.</li>

                              <li>Requerer a anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a LGPD.</li>

                              <li>Obter informações sobre compartilhamento e revogar consentimentos quando aplicável.</li>

                           </ul>

                           <div className="terms-emergency-box">

                              <strong>Apoio imediato no Brasil:</strong> em caso de sofrimento intenso,

                              crise emocional ou risco imediato à vida, procure ajuda profissional ou

                              ligue gratuitamente para o <strong>CVV (188 — 24h)</strong> ou o{" "}

                              <strong>SAMU (192)</strong>.

                           </div>

                           <button

                              type="button"

                              className="auth-button"

                              style={{ marginTop: 18 }}

                              onClick={() => {

                                 setAceitouTermos(true);

                                 setMostrarTermos(false);

                              }}

                           >

                              Li e aceito os termos

                           </button>

                           <button

                              type="button"

                              className="auth-back"

                              onClick={() => setMostrarTermos(false)}

                           >

                              Fechar

                           </button>

                        </div>

                     </div>

                  )}

                  <button

                     type="button"

                     className="auth-register"

                     disabled={carregando || navegando}

                     onClick={() => navegarPara("login")}

                  >

                     Já tenho uma conta

                  </button>

                  <button

                     type="button"

                     className="auth-back"

                     disabled={carregando || navegando}

                     onClick={() => navegarPara("inicio")}

                  >

                     <><Icon name="arrowLeft" size={14} /> Voltar</>

                  </button>

               </section>

            </div>

         </main>

      </>

   );

}

export default Cadastro;