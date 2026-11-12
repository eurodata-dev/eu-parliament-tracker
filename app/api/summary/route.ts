import { aiEnabled, describeMember, explainTopic, explainTrends, explainVote } from "@/lib/ai";
import { TOPICS } from "@/lib/htv";
import { getLocale } from "@/lib/i18n/server";
import { allow, clientKey } from "@/lib/rate-limit";

export const maxDuration = 60;

// called by the "generate" button. results are cached so only the first click costs a call
export async function GET(req: Request) {
  if (!aiEnabled()) return Response.json({ ok: false }, { status: 503 });
  if (!allow(clientKey(req), 12, 60_000)) return Response.json({ ok: false }, { status: 429 });
  // cap for everyone together, so a crowd can't burn the whole AI quota
  if (!allow("ai-all", 60, 60_000)) return Response.json({ ok: false }, { status: 429 });

  const params = new URL(req.url).searchParams;
  const kind = params.get("kind");
  const id = params.get("id") ?? "";
  const locale = await getLocale();

  try {
    let text: string;
    if (kind === "vote" && /^\d+$/.test(id)) text = await explainVote(id, locale);
    else if (kind === "member" && /^\d+$/.test(id)) text = await describeMember(id, locale);
    else if (kind === "topic") {
      const q = (params.get("q") ?? "").trim().slice(0, 80);
      const topic = params.get("topic") ?? "";
      if ((!q && !topic) || (topic && !(TOPICS as readonly string[]).includes(topic))) {
        return Response.json({ ok: false }, { status: 400 });
      }
      text = await explainTopic(q, topic, locale);
    } else if (kind === "trends" && /^\d{4}-\d{2}-\d{2}/.test(id)) text = await explainTrends(id.slice(0, 10), locale);
    else return Response.json({ ok: false }, { status: 400 });
    return Response.json({ ok: true, text });
  } catch (err) {
    console.error(`summary failed (${kind})`, err);
    return Response.json({ ok: false }, { status: 502 });
  }
}
