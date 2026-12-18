import { getLlmsFull, llmsTextResponse } from '@/lib/llms';


export async function GET() {
  const body = await getLlmsFull();
  return llmsTextResponse(body);
}
