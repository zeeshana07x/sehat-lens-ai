import Anthropic from "@anthropic-ai/sdk";
export const client = new Anthropic(); // reads ANTHROPIC_API_KEY
export const MODELS = {
  report: process.env.CLAUDE_MODEL_REPORT ?? "claude-sonnet-5-5",
  check: process.env.CLAUDE_MODEL_CHECK ?? "claude-sonnet-5-5",
  chat: process.env.CLAUDE_MODEL_CHAT ?? "claude-haiku-5-5",
};
export function toolInput(msg: Anthropic.Message): unknown {
  const b = msg.content.find((c) => c.type === "tool_use");
  return b && b.type === "tool_use" ? b.input : null;
}
export function errorResponse(e: unknown) {
  if (e instanceof Anthropic.RateLimitError) return Response.json({ error: "We're busy right now. Please try again in a minute." }, { status: 429 });
  console.error(e);
  return Response.json({ error: "Something went wrong. Please try again." }, { status: 502 });
}
