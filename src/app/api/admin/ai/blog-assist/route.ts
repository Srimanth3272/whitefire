import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { generateBlogAssistDraft } from "@/lib/ai";

export async function POST(req: Request) {
  const { errorResponse } = await requireAdminApi("blog:write");
  if (errorResponse) return errorResponse;

  const { topic, category, tone } = await req.json();
  const draft = generateBlogAssistDraft(topic || "", category || "Diamond Education", tone || "Luxury Editorial");
  return NextResponse.json({ draft, requiresReview: true });
}
