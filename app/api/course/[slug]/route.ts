import { supabaseServer } from "@/lib/supabaseServer";

export async function GET(req: any, { params }: any) {
    const supabase = supabaseServer();

    const { data: course } = await (await supabase)
        .from("courses")
        .select("*, modules(*, lessons(*))")
        .eq("slug", params.slug)
        .single();

    return Response.json(course);
}
