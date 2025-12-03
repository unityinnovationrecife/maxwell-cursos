"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

// Pegue do seu .env.local
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setErro("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: senha,
    });

    if (error) {
      setErro("Email ou senha incorretos.");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0d0120] to-[#06061a] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#0f0f1c]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-8 shadow-2xl">
        
        {/* Título */}
        <h1 className="text-3xl font-bold text-center text-white mb-2">
          Maxwell Silvestre
        </h1>
        <p className="text-center text-gray-400 mb-6">
          Acesse sua conta para continuar seus estudos
        </p>

        {/* Erro */}
        {erro && (
          <div className="mb-4 text-center text-red-400 bg-red-400/10 border border-red-400/30 px-3 py-2 rounded-lg">
            {erro}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          
          {/* Email */}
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

          {/* Senha */}
          <div>
            <label className="text-gray-300 text-sm">Senha</label>
            <input
              type="password"
              className="w-full mt-1 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </div>

          {/* Botão */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-600 to-indigo-700 hover:opacity-90 transition disabled:opacity-30"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        {/* Links */}
        <div className="mt-6 flex justify-between text-sm text-gray-400">
          <button
            onClick={() => router.push("/cadastro")}
            className="hover:text-white transition"
          >
            Criar conta
          </button>

          <button
            onClick={() => router.push("/recuperar")}
            className="hover:text-white transition"
          >
            Esqueci minha senha
          </button>
        </div>
      </div>
    </div>
  );
}
