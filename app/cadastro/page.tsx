"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function CadastroPage() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  const handleCadastro = async (e: any) => {
    e.preventDefault();
    setErro("");
    setSucesso("");
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password: senha,
    });

    if (error) {
      setErro(error.message);
      setLoading(false);
      return;
    }

    // Salvar nome no perfil (Opcional — posso criar a tabela para você)
    await supabase.from("profiles").insert({
      id: data.user?.id,
      nome,
      email,
    });

    setSucesso("Conta criada com sucesso! Verifique seu e-mail.");
    setLoading(false);

    setTimeout(() => {
      router.push("/login");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0d0120] to-[#06061a] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#0f0f1c]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-8 shadow-2xl">
        
        <h1 className="text-3xl font-bold text-center text-white mb-2">
          Crie sua conta
        </h1>
        <p className="text-center text-gray-400 mb-6">
          Comece hoje suas aulas com Maxwell Silvestre 🎹
        </p>

        {/* Erro */}
        {erro && (
          <div className="mb-4 text-center text-red-400 bg-red-400/10 border border-red-400/30 px-3 py-2 rounded-lg">
            {erro}
          </div>
        )}

        {/* Sucesso */}
        {sucesso && (
          <div className="mb-4 text-center text-green-400 bg-green-400/10 border border-green-400/30 px-3 py-2 rounded-lg">
            {sucesso}
          </div>
        )}

        <form onSubmit={handleCadastro} className="space-y-4">
          
          {/* Nome */}
          <div>
            <label className="text-gray-300 text-sm">Nome completo</label>
            <input
              type="text"
              className="w-full mt-1 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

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
              placeholder="Crie uma senha"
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
            {loading ? "Criando conta..." : "Criar conta"}
          </button>
        </form>

        <div className="mt-6 text-center text-gray-400 text-sm">
          Já tem uma conta?
          <button
            onClick={() => router.push("/login")}
            className="text-blue-400 hover:text-white transition"
          >
            Entrar
          </button>
        </div>
      </div>
    </div>
  );
}
