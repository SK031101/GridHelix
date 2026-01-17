export type GridAlert = {
    id: string;
    type: "CRITICAL" | "WARNING" | "INFO";
    message: string;
    timestamp: string;
    zone: string;
    probability?: number;
};

export type GridStats = {
    totalLoadMW: number;
    renewablePenetration: number; // percentage
    gridHealthScore: number; // 0-100
    carbonIntensity: number; // gCO2/kWh
};


export const DEFAULT_STATS: GridStats = {
    totalLoadMW: 450,
    renewablePenetration: 45,
    gridHealthScore: 98,
    carbonIntensity: 150,
};

// Deterministic mock generator
export const AIService = {
    getLiveStats: (): GridStats => {
        // Simulate slight fluctuations based on time
        const now = Date.now();
        const baseLoad = 450;
        const fluctuation = Math.sin(now / 10000) * 20;

        return {
            totalLoadMW: Math.round(baseLoad + fluctuation),
            renewablePenetration: 42 + Math.sin(now / 50000) * 10,
            gridHealthScore: 94,
            carbonIntensity: 180,
        };
    },

    getPredictiveAlerts: (): GridAlert[] => {
        return [
            {
                id: "alert-1",
                type: "CRITICAL",
                message: "Transformer overload risk in Zone B in 2.3 hrs",
                timestamp: new Date().toISOString(),
                zone: "Zone B",
                probability: 0.89,
            },
            {
                id: "alert-2",
                type: "WARNING",
                message: "Voltage instability detected",
                timestamp: new Date().toISOString(),
                zone: "Zone A",
                probability: 0.71,
            },
            {
                id: "alert-3",
                type: "INFO",
                message: "Renewable curtailment active to stabilize frequency",
                timestamp: new Date().toISOString(),
                zone: "Zone C",
            },
        ];
    },

    getOptimizationSuggestions: () => {
        return [
            {
                action: "Store excess energy",
                impact: "+12 MW saved",
                confidence: 0.95,
            },
            {
                action: "Reroute load to Zone C",
                impact: "Stabilize Zone B transformer",
                confidence: 0.82,
            },
        ];
    }
};
