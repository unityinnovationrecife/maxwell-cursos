import DashboardShell from "@/components/DashboardShell";
import { supabaseServer } from "@/lib/supabaseServer";

export default async function DashboardPage() {
  const supabase = supabaseServer();

  const { data: courses } = await supabase
    .from("courses")
    .select("*")
    .eq("published", true)
    .limit(6);

  return (
    <DashboardShell>
      <h1 className="text-3xl font-bold mb-6">Bem-vindo ao seu Painel</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {courses?.map((c) => (
          <div
            key={c.id}
            className="bg-[#0f0f16] rounded-2xl p-6 border border-white/5 text-white"
          >
            <h3 className="text-xl font-bold">{c.title}</h3>
            <p className="text-gray-400 text-sm">{c.description}</p>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
