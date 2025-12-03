"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function EsqueciSenhaPage() {
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEnviar = async (e: any) => {
    e.preventDefault();
    setErro("");
    setMensagem("");
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_URL}/resetar-senha`,
    });

    if (error) {
      setErro(error.message);
      setLoading(false);
      return;
    }

    setMensagem("Um e-mail foi enviado com instruções para redefinir sua senha.");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0d0120] to-[#06061a] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#0f0f1c]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-8 shadow-2xl">
        
        <h1 className="text-3xl font-bold text-center text-white mb-2">
          Recuperar Senha
        </h1>

        <p className="text-center text-gray-400 mb-6">
          Informe seu e-mail para enviar o link de redefinição.
        </p>

        {erro && (
          <div className="mb-4 text-center text-red-400 bg-red-400/10 border border-red-400/30 px-3 py-2 rounded-lg">
            {erro}
          </div>
        )}

        {mensagem && (
          <div className="mb-4 text-center text-green-400 bg-green-400/10 border border-green-400/30 px-3 py-2 rounded-lg">
            {mensagem}
          </div>
        )}

        <form onSubmit={handleEnviar} className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <input
              type="email"
              className="w-full mt-1 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
              placeholder="seuemail@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-600 to-indigo-700 hover:opacity-90 transition disabled:opacity-30"
          >
            {loading ? "Enviando..." : "Enviar link de recuperação"}
          </button>
        </form>
      </div>
    </div>
  );
}
