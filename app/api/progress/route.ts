import { supabaseServer } from "@/lib/supabaseServer";

export async function POST(req: { json: () => PromiseLike<{ lessonId: any; }> | { lessonId: any; }; }) {
    const supabase = supabaseServer();
    const { lessonId } = await req.json();

    const { data: { user } } = await (await supabase).auth.getUser();
    if (!user) return Response.json({ error: "no user" }, { status: 401 });

    await (await supabase)
        .from("progress")
        .upsert({
            user_id: user.id,
            lesson_id: lessonId,
            completed: true,
        });

    return Response.json({ success: true });
}
