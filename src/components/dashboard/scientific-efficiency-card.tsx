'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";
import { Beaker, ShieldCheck, Zap } from "lucide-react";

const chartData = [
  { metric: "Integridad", value: 100 },
  { metric: "PQC Resistance", value: 98 },
  { metric: "Latencia", value: 95 },
  { metric: "Entropía", value: 99 },
  { metric: "Soberanía", value: 100 },
];

const chartConfig = {
  value: {
    label: "Nivel de Eficiencia",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig;

export default function ScientificEfficiencyCard() {
  return (
    <Card className="lg:col-span-2 border-accent/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Beaker className="text-accent" />
          Certificación de Eficiencia Científica
        </CardTitle>
        <CardDescription>
          Validación métrica del motor Q-Omega. Análisis de rendimiento determinista bajo carga máxima.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2 items-center">
          <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px]">
            <RadarChart data={chartData}>
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <PolarGrid className="fill-[--color-value] opacity-10" />
              <PolarAngleAxis dataKey="metric" />
              <Radar
                dataKey="value"
                fill="var(--color-value)"
                fillOpacity={0.6}
                dot={{
                  r: 4,
                  fillOpacity: 1,
                }}
              />
            </RadarChart>
          </ChartContainer>
          <div className="space-y-4">
            <div className="rounded-lg bg-accent/5 p-4 border border-accent/10">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="size-4 text-accent" />
                <span className="font-bold text-sm">RENDIMIENTO DETERMINISTA</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                El motor QACO mantiene una latencia constante de 0.38ms con una desviación estándar (jitter) de &lt;1μs, garantizando una respuesta en tiempo real crítica.
              </p>
            </div>
            <div className="rounded-lg bg-primary/5 p-4 border border-primary/10">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="size-4 text-primary" />
                <span className="font-bold text-sm">CERTIFICACIÓN FORMAL</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Código verificado mediante lógica de Hoare y asistentes de prueba (Coq). Cero errores de desbordamiento o punteros detectados en el kernel.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
