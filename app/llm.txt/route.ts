import { getLlmsIndex, llmsTextResponse } from '@/lib/llms';


export async function GET() {
  const body = await getLlmsIndex();
  return llmsTextResponse(body);
}
