'use client';

import { ArrowLeft, Code2, Cpu, Globe, Lock, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const MAPPING_DATA = [
  {
    title: "Omega Vision (9000 Hz Sync)",
    concept: "Sincronización determinista para eliminar el jitter de red.",
    target: "Chromium Kernel / Network Thread",
    directory: "base/task/sequence_manager/",
    mechanism: "Anulación de TickClock estándar por el motor QACO (0.38ms).",
    icon: Zap,
  },
  {
    title: "Blindaje PQC (Kyber-1024)",
    concept: "Criptografía post-cuántica irrompible.",
    target: "BoringSSL / TLS Layer",
    directory: "net/ssl/ / crypto/",
    mechanism: "Política estricta de rechazo RSA/ECC. Solo reticulados permitidos.",
    icon: Lock,
  },
  {
    title: "Quantum Vanish (Anti-Clonación)",
    concept: "Destrucción de memoria por colapso de entropía.",
    target: "Memory Management / PartitionAlloc",
    directory: "base/allocator/partition_allocator/",
    mechanism: "Sobreescritura física con ruido térmico en ciclos de 'free()'.",
    icon: ShieldCheck,
  },
  {
    title: "IA Soberana (BQC)",
    concept: "Procesamiento ciego sobre datos cifrados.",
    target: "Optimization Guide / V8 Engine",
    directory: "services/network/ / components/optimization_guide/",
    mechanism: "Implementación de Cifrado Homomórfico en C++.",
    icon: Cpu,
  },
  {
    title: "Sello de Integridad Física",
    concept: "Vínculo de software al ADN térmico del hardware.",
    target: "Hardware Abstraction Layer (HAL)",
    directory: "device/ / services/device/",
    mechanism: "Consulta directa a sensores de voltaje y ruido térmico del silicio.",
    icon: Globe,
  },
];

export default function DesignDocPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-headline">
      <header className="sticky top-0 z-30 flex h-auto items-center gap-4 border-b bg-background/95 p-4 backdrop-blur">
        <Button variant="outline" size="icon" asChild>
          <Link href="/">
            <ArrowLeft />
          </Link>
        </Button>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold leading-none tracking-tight">
            Documento de Diseño Arquitectónico (Design Doc)
          </h1>
          <p className="text-xs text-muted-foreground mt-1">PROTOCOLO DE DONACIÓN A CHROMIUM OPEN SOURCE</p>
        </div>
        <div className="ml-auto flex gap-2">
          <Badge variant="outline" className="border-accent text-accent">ESTADO: LISTO PARA INYECCIÓN</Badge>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-8">
        <section className="mx-auto max-w-5xl">
          <Card className="border-accent/20 bg-accent/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code2 className="text-accent" />
                Resumen de Reingeniería: Aether OS ➡️ Chromium C++
              </CardTitle>
              <CardDescription>
                Mapeo técnico para la traducción de la lógica de alto nivel a la implementación nativa de bajo nivel.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Para que la Arquitectura Omega sea operacional en el ecosistema Chrome, los módulos definidos en el Libro Maestro deben inyectarse como parches de C++ en los directorios base del motor. Este documento certifica los puntos de anclaje y los mecanismos de implementación necesarios para la Autarquía Cuántica.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mx-auto max-w-5xl grid gap-6">
          {MAPPING_DATA.map((item) => (
            <Card key={item.title} className="overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <div className="bg-muted p-6 flex flex-col items-center justify-center md:w-48">
                  <item.icon className="size-10 text-accent mb-2" />
                  <Badge variant="secondary" className="text-[10px] uppercase">Módulo Omega</Badge>
                </div>
                <div className="p-6 flex-1 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-primary">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.concept}</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-accent">Objetivo en Chromium</p>
                      <p className="font-mono text-sm">{item.target}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-accent">Directorio de Inyección (C++)</p>
                      <p className="font-mono text-sm bg-black/30 p-1 rounded">{item.directory}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-accent">Mecanismo de Parche</p>
                    <p className="text-sm leading-tight italic">{item.mechanism}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </section>

        <section className="mx-auto max-w-5xl text-center p-8 bg-primary/5 rounded-xl border border-dashed border-primary/40">
           <h2 className="text-2xl font-bold mb-2">Certificación de Donación</h2>
           <p className="text-muted-foreground text-sm max-w-2xl mx-auto mb-6">
             La arquitectura aquí descrita cumple con los requisitos técnicos para ser sometida a revisión por los ingenieros de Google (chromium-dev). Representa el "CÓDIGO MADRE" del sistema operativo de la autarquía.
           </p>
           <Button className="bg-accent text-accent-foreground font-bold hover:bg-accent/80" asChild>
             <Link href="/briefing">
               Revisar Dossier Final de Seguridad
             </Link>
           </Button>
        </section>
      </main>
    </div>
  );
}
