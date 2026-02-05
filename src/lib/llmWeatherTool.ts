import { tool } from 'ai';
import { z } from 'zod';

export const weatherTool = tool({
    description: "Sprawdza pogodę w danym mieście w Polsce",
    inputSchema: z.object({
        city: z.string().describe("Nazwa miasta, np. 'Warszawa'"),
    }),
    execute: async ({ city }) => {
        const apiKey = process.env.OPENWEATHER_API_KEY;
        if (!apiKey) return { error: "Configuration error: No API key" };

        try {
            console.log(`[Tool] Sprawdzam pogodę dla: ${city}`);

            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)},PL&appid=${apiKey}&units=metric&lang=pl`);
            if (!response.ok) {
                if (response.status === 404) {
                    return { error: `Nie znaleziono miasta: ${city}` };
                }
                throw new Error(`API Error: ${response.statusText}`);
            }

            const data = await response.json();

            return {
                city: data.name,
                temperature: data.main.temp
            };
        } catch (error: any) {
            return { error: `Nie udało się pobrać danych o pogodzie.`};
        }
    },
});