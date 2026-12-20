import Anthropic from "@anthropic-ai/sdk";
export const client = new Anthropic(); // reads ANTHROPIC_API_KEY
export const MODELS = {
  report: process.env.CLAUDE_MODEL_REPORT ?? "claude-sonnet-5-5",
  check: process.env.CLAUDE_MODEL_CHECK ?? "claude-sonnet-5-5",
  chat: process.env.CLAUDE_MODEL_CHAT ?? "claude-haiku-5-5",
};

type ToolParams = Omit<Anthropic.MessageCreateParamsNonStreaming, "tool_choice"> & { tools: Anthropic.Tool[] };

// Newer models reject a forced tool_choice, so we let the model choose ("auto"),
// tell it in the prompt to use the tool, and retry once if it answers in plain text.
export async function callTool(params: ToolParams): Promise<unknown> {
  const name = params.tools[0].name;
  const messages = [...params.messages];
  for (let attempt = 0; attempt < 2; attempt++) {
    const msg = await client.messages.create({ ...params, messages, tool_choice: { type: "auto", disable_parallel_tool_use: true } });
    const block = msg.content.find((c) => c.type === "tool_use");
    if (block && block.type === "tool_use") return block.input;
    messages.push(
      { role: "assistant", content: msg.content },
      { role: "user", content: `Call the ${name} tool now with your answer. Do not reply in plain text.` },
    );
  }
  return null;
}

export function errorResponse(e: unknown) {
  if (e instanceof Anthropic.RateLimitError) return Response.json({ error: "We're busy right now. Please try again in a minute." }, { status: 429 });
  console.error(e);
  return Response.json({ error: "Something went wrong. Please try again." }, { status: 502 });
}