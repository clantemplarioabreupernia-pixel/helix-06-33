'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Waves, Timer, Zap, Gauge, GitBranch, Share2, Ghost } from "lucide-react";

const FINAL_METRICS = [
    { name: "Pulso de Sincronía", value: "0.38ms", icon: Timer },
    { name: "Pulso Crítico (Registro)", value: "1µs", icon: Zap },
    { name: "Precisión Jitter", value: "<1µs", icon: Gauge },
    { name: "Enjambre QACO", value: "10k Nodos", icon: Zap },
    { name: "Red de Drones", value: "10 (Entrelazados)", icon: Share2 },
    { name: "Comunicaciones", value: "Burbuja O2 (2.5m)", icon: Ghost },
    { name: "Estado del Kernel", value: "Anclaje Físico", icon: GitBranch },
];

export default function VibratioSynchronicaCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
           <Waves className="text-accent"/>
           Vibratio Synchronica
        </CardTitle>
        <CardDescription>Motor de Inferencia QACO. Opera en modo estándar (0.38ms) y modo de ultra-latencia (1µs) para procesos críticos de registro inmutable.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            {FINAL_METRICS.map((metric) => (
            <div key={metric.name} className="flex items-center gap-2">
                <metric.icon className="size-4 text-muted-foreground" />
                <div>
                    <p className="font-semibold">{metric.value}</p>
                    <p className="text-xs text-muted-foreground">{metric.name}</p>
                </div>
            </div>
        ))}
        </div>
      </CardContent>
    </Card>
  );
}
