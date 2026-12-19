'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { WifiOff, Radio, Waves, Globe, ShieldOff, ShieldCheck, Zap } from "lucide-react";

const FINAL_METRICS = [
    { name: "Principio Físico", value: "Resonancia del Oxígeno (O₂)", icon: Waves },
    { name: "Banda Operativa", value: "57-71 GHz (Banda V)", icon: Radio },
    { name: "Mecanismo", value: "Absorción Atmosférica", icon: Globe },
    { name: "Resultado Táctico", value: "Burbuja de Datos (<10m)", icon: ShieldOff },
    { name: "Seguridad", value: "Inmunidad a MITM / Sniffing", icon: ShieldCheck },
    { name: "Efecto", value: "Disipación Física de Señal", icon: Zap },
];

export default function AntiHackingCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
           <WifiOff className="text-accent"/>
           Anti-Hacking: Invisibilidad Espectral
        </CardTitle>
        <CardDescription>Utiliza la atenuación selectiva en la Banda V para desaparecer del espectro. El oxígeno molecular absorbe la señal, creando una "Burbuja de Datos" que hace físicamente imposible la interceptación remota.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
            {FINAL_METRICS.map((metric) => (
            <div key={metric.name} className="flex items-start gap-3">
                <metric.icon className="size-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                <div>
                    <p className="font-semibold leading-tight">{metric.value}</p>
                    <p className="text-xs text-muted-foreground">{metric.name}</p>
                </div>
            </div>
        ))}
        </div>
      </CardContent>
    </Card>
  );
}
