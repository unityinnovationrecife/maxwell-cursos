// Update the import path if the component is located elsewhere, for example:
import DashboardShell from "@/components/DashboardShell";
import { supabaseServer } from "@/lib/supabaseServer";

export default async function LessonPage({ params }: { params: { id: string; slug: string } }) {
  const supabase = supabaseServer();

  const { data: lesson } = await (await supabase)
    .from("lessons")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!lesson) return <DashboardShell>Aula não encontrada.</DashboardShell>;

  return (
    <DashboardShell>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          {lesson.video_url?.includes("youtube") ? (
            <iframe className="w-full h-96" src={lesson.video_url} allowFullScreen />
          ) : (
            <video className="w-full h-96" controls>
              <source src={lesson.video_url} />
            </video>
          )}
        </div>

        <aside className="bg-[#0f0f16] p-4 rounded-xl">
          <h1 className="text-xl font-bold">{lesson.title}</h1>
          <p className="text-gray-300">{lesson.content}</p>

          <form action="/api/progress" method="POST" className="mt-4">
            <input type="hidden" name="lessonId" value={lesson.id} />
            <button className="w-full bg-indigo-600 p-3 rounded text-white">
              Marcar como concluída
            </button>
          </form>
        </aside>
      </div>
    </DashboardShell>
  );
}
