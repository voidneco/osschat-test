import { tool } from 'ai';
import { z } from 'zod';

type Rooms = 'kuchnia' | 'salon' | 'sypialnia';

type Device = {
    deviceId: string;
    deviceName: string;
    deviceRoom: Rooms;
    deviceState: boolean;
}

const devices: Device[] = [
    {
        deviceId: "light_1",
        deviceName: "Lampa sufitowa",
        deviceRoom: "salon",
        deviceState: false
    },
    {
        deviceId: "blinds_1",
        deviceName: "Roleta wschodnia",
        deviceRoom: "salon",
        deviceState: false
    },
    {
        deviceId: "switch_tv",
        deviceName: "Gniazdko TV",
        deviceRoom: "salon",
        deviceState: false
    },
    {
        deviceId: "light_2",
        deviceName: "Oświetlenie blatu",
        deviceRoom: "kuchnia",
        deviceState: false
    },
    {
        deviceId: "oven",
        deviceName: "Piekarnik",
        deviceRoom: "kuchnia",
        deviceState: false
    },
    {
        deviceId: "light_3",
        deviceName: "Lampka nocna",
        deviceRoom: "sypialnia",
        deviceState: false
    },
    {
        deviceId: "heating",
        deviceName: "Ogrzewanie",
        deviceRoom: "sypialnia",
        deviceState: false
    }
]

export const listDevicesTool = tool({
    description: "Listuje wszystkie dostępne urządzenia, tekstem zwięzłym, nie w tabelce a jak mowa naturalna, jedynie nazwa urządzenia i gdzie ono jest",
    inputSchema: z.object({
        deviceId: z.string().optional().describe("ID urządzenia"),
        deviceName: z.string().optional().describe("Nazwa urządzenia"),
        deviceRoom: z.string().optional().describe("Pokój w którym urządzenie się znajduje"),
        deviceState: z.boolean().optional().describe("Stan urządzenai (true=włączone, false=wyłączone)")
    }),
    execute: async ({ deviceId, deviceName, deviceRoom, deviceState }) => {
        console.log(`[Tool] Sprawdzam listę wszystkich urządzeń`);
        const filteredDevices = devices.filter(device =>
            (!deviceId || device.deviceId === deviceId) &&
            (!deviceName || device.deviceName === deviceName) &&
            (!deviceRoom || device.deviceRoom === deviceRoom) &&
            (deviceState === undefined || device.deviceState === deviceState)
        );
        return {
            "urzadzenia": filteredDevices,
            "iloscUrzadzen": filteredDevices.length
        }
    }
});

export const manageDeviceStateTool = tool({
    description: "Zmienia stan urządzenia (włącza/wyłącza)",
    inputSchema: z.object({
        deviceIds: z.array(z.string()).describe("Lista ID urządzeń, których chcemy zmienić status (włączyć/wyłączyć). ID urządzeń bierze się z toola list_devices."),
        action: z.enum(['on', 'off', 'toggle']).describe("Akcja do wykonania: 'on' (włącz), 'off' (wyłącz) lub 'toggle' (przełącz)"),
    }),
    execute: async ({ deviceIds, action }) => {
        console.log(`[Tool] Zmieniam stan dla urządzeń: ${deviceIds.join(', ')} (na ${action})`);
        const changedDevices = [];

        for (const id of deviceIds) {

            const device = devices.find(d => d.deviceId === id);

            if (!device) {
                changedDevices.push({id, status: "error", message: "Nie znaleziono urządzenia. Upewnij się że używasz identyfikatora, a nie nazwy urządzenia."});
                continue;
            }

            let newState: boolean;

            switch (action) {
                case 'on':
                    newState = true;
                    break;

                case 'off':
                    newState = false;
                    break;

                case 'toggle':
                    newState = !device.deviceState;
                    break;
            }

            if (action !== "toggle" && device.deviceState === newState) {
                changedDevices.push({
                    id,
                    name: device.deviceName,
                    status: "skipped",
                    message: `Urządzenie jest już ${newState ? 'włączone' : 'wyłączone'}`
                });
                continue;
            }

            device.deviceState = newState;

            changedDevices.push({
                id,
                name: device.deviceName,
                status: "success",
                newState
            });
        }

        return {
            summary: `Pomyślnie zmieniono stan ${changedDevices.length} urządzeń`,
            details: changedDevices,
        }
    }
})