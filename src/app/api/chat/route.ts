import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { stepCountIs, streamText } from 'ai';

import { weatherTool } from "@/lib/llmWeatherTool";
import { listDevicesTool, manageDeviceStateTool } from "@/lib/llmDeviceTool";

const lmstudio = createOpenAICompatible({
    name: 'lmstudio',
    baseURL: 'http://localhost:1234/v1',
    apiKey: 'lm-studio-api-key',
});
const LM_STUDIO_MODEL_ID = 'gpt-oss-20b';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const messages = body.messages || [];

        const coreMessages = messages.map((m: any) => ({
            role: m.role,
            content: m.content
        }));

        const result = streamText({
            model: lmstudio(LM_STUDIO_MODEL_ID),
            messages: coreMessages,
            stopWhen: stepCountIs(5),
            tools: {
                get_weather: weatherTool,
                list_devices: listDevicesTool,
                switch_device: manageDeviceStateTool
            },
            system: `Jesteś inteligentnym asystentem domowym... (PASTE THE NEW PROMPT HERE)`
        });
        return result.toTextStreamResponse();

    } catch (error: any) {
        console.error("API Route Error:", error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}