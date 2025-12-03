import { supabaseServer } from "@/lib/supabaseServer";

export async function POST(req: { json: () => any; }) {
    const supabase = supabaseServer();
    const body = await req.json();

    const {
        data: { user },
    } = await (await supabase).auth.getUser();

    if (!user) return Response.json({ error: "Not logged" }, { status: 401 });

    const { courseId, provider } = body;

    await (await supabase).from("enrollments").insert({
        user_id: user.id,
        course_id: courseId,
        provider,
    });

    return Response.json({ ok: true });
}
