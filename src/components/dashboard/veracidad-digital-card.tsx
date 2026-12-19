'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Newspaper, Percent, Zap, Rss, BrainCircuit, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const VERACITY_METRICS = [
    { name: "Métrica Clave", value: "Certificación de Veracidad Digital", icon: ShieldCheck },
    { name: "Precisión de Análisis", value: "98.7%", icon: Percent },
    { name: "Latencia de Ciclo", value: "~1µs", icon: Zap },
    { name: "Fuentes de Datos", value: "Feeds Agregados en Tiempo Real", icon: Rss },
    { name: "Motor de Análisis", value: "Predictivo QACO", icon: BrainCircuit },
    { name: "Estado del Módulo", value: "Operacional", icon: Newspaper },
];

export default function VeracidadDigitalCard({ className }: { className?: string }) {
  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Newspaper className="text-accent" />
          Veracidad Digital ($\Omega_N$)
        </CardTitle>
        <CardDescription>Módulo de valoración que utiliza el pulso de 1µs para analizar fuentes de noticias en tiempo real, certificando su veracidad con un 98.7% de precisión.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {VERACITY_METRICS.map((metric) => (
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
