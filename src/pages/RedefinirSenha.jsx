import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

function validarSenhaForte(senha) {
  return (
    senha.length >= 8 &&
    /[A-Z]/.test(senha) &&
    /[a-z]/.test(senha) &&
    /\d/.test(senha) &&
    /[^A-Za-z0-9]/.test(senha)
  );
}

function RedefinirSenha({ irPara }) {
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [preparandoSessao, setPreparandoSessao] = useState(true);
  const [sessaoValida, setSessaoValida] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [mensagemErro, setMensagemErro] = useState("");
  const [sucesso, setSucesso] = useState(false);

  useEffect(() => {
    let ativo = true;

    async function prepararRecuperacao() {
      setPreparandoSessao(true);
      setMensagemErro("");

      if (!supabase?.auth) {
        if (ativo) {
          setMensagemErro("Serviço de autenticação indisponível no momento. Verifique a configuração do Supabase.");
          setSessaoValida(false);
          setPreparandoSessao(false);
        }
        return;
      }

      try {
        const busca = new URLSearchParams(window.location.search);
        const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));

        const erroUrl =
          busca.get("error_description") ||
          busca.get("error") ||
          hash.get("error_description") ||
          hash.get("error");

        if (erroUrl) {
          throw new Error(decodeURIComponent(erroUrl.replace(/\+/g, " ")));
        }

        const codigoPkce = busca.get("code");
        if (codigoPkce) {
          const { error } = await supabase.auth.exchangeCodeForSession(codigoPkce);
          if (error) throw error;
        }

        const tokenHash = busca.get("token_hash");
        const tipoToken = busca.get("type") || hash.get("type");
        if (tokenHash && tipoToken === "recovery") {
          const { error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type: "recovery",
          });
          if (error) throw error;
        }

        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;

        if (ativo) {
          if (data?.session) {
            setSessaoValida(true);
          } else {
            setSessaoValida(false);
            setMensagemErro(
              "Link de redefinição inválido ou expirado. Solicite um novo link na tela de recuperação de senha."
            );
          }
        }
      } catch (erro) {
        if (ativo) {
          setSessaoValida(false);
          setMensagemErro(
            erro?.message ||
              "Não foi possível validar o link de redefinição. Solicite uma nova recuperação de senha."
          );
        }
      } finally {
        if (ativo) setPreparandoSessao(false);
      }
    }

    prepararRecuperacao();

    return () => {
      ativo = false;
    };
  }, []);

  async function salvarNovaSenha(e) {
    e.preventDefault();
    if (salvando) return;

    setMensagemErro("");

    if (!supabase?.auth) {
      setMensagemErro("Conexão de autenticação indisponível.");
      return;
    }

    if (!validarSenhaForte(novaSenha)) {
      setMensagemErro(
        "A nova senha deve ter pelo menos 8 caracteres, com letra maiúscula, minúscula, número e caractere especial."
      );
      return;
    }

    if (novaSenha !== confirmarSenha) {
      setMensagemErro("A confirmação da senha não coincide com a nova senha.");
      return;
    }

    try {
      setSalvando(true);
      const { error } = await supabase.auth.updateUser({ password: novaSenha });
      if (error) throw error;

      // Limpa parâmetros sensíveis da URL após concluir
      window.history.replaceState({}, document.title, window.location.pathname);
      setSucesso(true);
    } catch (erro) {
      setMensagemErro(
        erro?.message || "Não foi possível atualizar a senha. Tente solicitar um novo link."
      );
    } finally {
      setSalvando(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background: "var(--pulsan-bg, #EAF3FF)",
        color: "var(--pulsan-texto, #0F2D5B)",
      }}
    >
      <section
        style={{
          width: "min(460px, 100%)",
          background: "var(--pulsan-card, #FFFFFF)",
          border: "1px solid var(--pulsan-borda, #A8C7FF)",
          borderRadius: "24px",
          padding: "28px",
          boxShadow: "0 20px 50px rgba(15, 45, 91, 0.12)",
        }}
      >
        <span
          style={{
            display: "inline-block",
            padding: "6px 12px",
            borderRadius: "999px",
            background: "#EAF3FF",
            color: "#3A7DFF",
            fontSize: "12px",
            fontWeight: 700,
            marginBottom: "12px",
          }}
        >
          Segurança da conta
        </span>

        <h1 style={{ margin: "0 0 8px", fontSize: "26px" }}>Redefinir senha</h1>
        <p style={{ margin: "0 0 20px", fontSize: "14px", color: "#5F7695", lineHeight: 1.6 }}>
          Escolha uma nova senha forte para acessar o Pulsan com segurança.
        </p>

        {preparandoSessao && (
          <p role="status" style={{ fontSize: "14px", color: "#3A7DFF", fontWeight: 600 }}>
            Validando link de recuperação...
          </p>
        )}

        {!preparandoSessao && sucesso && (
          <div>
            <div
              role="status"
              style={{
                padding: "14px",
                borderRadius: "12px",
                background: "#EAFBF2",
                border: "1px solid #8AD6AE",
                color: "#125C36",
                fontSize: "14px",
                lineHeight: 1.5,
                marginBottom: "18px",
              }}
            >
              Senha atualizada com sucesso. Agora você já pode entrar com sua nova senha.
            </div>

            <button
              type="button"
              onClick={() => irPara("login")}
              style={{
                width: "100%",
                minHeight: "48px",
                borderRadius: "12px",
                border: "none",
                background: "#3A7DFF",
                color: "#FFFFFF",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Ir para o login
            </button>
          </div>
        )}

        {!preparandoSessao && !sucesso && mensagemErro && (
          <div
            role="alert"
            style={{
              padding: "12px 14px",
              borderRadius: "12px",
              background: "#FFF3F3",
              border: "1px solid #F5B5B5",
              color: "#9B1C1C",
              fontSize: "13px",
              lineHeight: 1.5,
              marginBottom: "16px",
            }}
          >
            {mensagemErro}
          </div>
        )}

        {!preparandoSessao && !sucesso && sessaoValida && (
          <form onSubmit={salvarNovaSenha} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="nova-senha" style={{ fontSize: "13px", fontWeight: 700 }}>
                Nova senha
              </label>
              <input
                id="nova-senha"
                type="password"
                value={novaSenha}
                onChange={(e) => setNovaSenha(e.target.value)}
                placeholder="Mín. 8 caracteres, maiúscula, minúscula, número e símbolo"
                autoComplete="new-password"
                style={{
                  minHeight: "46px",
                  padding: "0 14px",
                  borderRadius: "12px",
                  border: "1px solid #C8DCFA",
                }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="confirmar-nova-senha" style={{ fontSize: "13px", fontWeight: 700 }}>
                Confirmar nova senha
              </label>
              <input
                id="confirmar-nova-senha"
                type="password"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
                placeholder="Digite a nova senha novamente"
                autoComplete="new-password"
                style={{
                  minHeight: "46px",
                  padding: "0 14px",
                  borderRadius: "12px",
                  border: "1px solid #C8DCFA",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={salvando}
              style={{
                marginTop: "6px",
                minHeight: "48px",
                borderRadius: "12px",
                border: "none",
                background: "#3A7DFF",
                color: "#FFFFFF",
                fontWeight: 700,
                cursor: salvando ? "wait" : "pointer",
              }}
            >
              {salvando ? "Salvando nova senha..." : "Salvar nova senha"}
            </button>
          </form>
        )}

        <div style={{ marginTop: "16px", display: "flex", justifyContent: "space-between", gap: "12px" }}>
          <button
            type="button"
            onClick={() => irPara("recuperar-senha")}
            style={{
              background: "transparent",
              border: "none",
              color: "#3A7DFF",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
              padding: 0,
            }}
          >
            Solicitar novo link
          </button>

          <button
            type="button"
            onClick={() => irPara("login")}
            style={{
              background: "transparent",
              border: "none",
              color: "#5F7695",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              padding: 0,
            }}
          >
            Voltar ao login
          </button>
        </div>
      </section>
    </main>
  );
}

export default RedefinirSenha;