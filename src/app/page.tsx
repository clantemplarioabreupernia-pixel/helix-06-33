import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpen, FileText, Terminal, Code2 } from "lucide-react";
import FinalReportCard from "@/components/dashboard/final-report-card";
import AntiHackingCard from "@/components/dashboard/anti-hacking-card";
import AntiEspionajeCard from "@/components/dashboard/anti-espionaje-card";
import AntiClonacionCard from "@/components/dashboard/anti-clonacion-card";
import QuantumConsoleView from "@/components/dashboard/quantum-console-view";
import VibratioSynchronicaCard from "@/components/dashboard/vibratio-synchronica-card";
import SelloIntegridadCard from "@/components/dashboard/sello-integridad-card";
import PqcBlindajeCard from "@/components/dashboard/pqc-blindaje-card";
import OcultamientoAtomicoCard from "@/components/dashboard/ocultamiento-atomico-card";
import AutarquiaSistemaCard from "@/components/dashboard/qom-card";
import OmegaVisionCard from "@/components/dashboard/omega-vision-card";
import ScientificEfficiencyCard from "@/components/dashboard/scientific-efficiency-card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import QOmegaTransmuterCard from "@/components/dashboard/qomega-transmuter-card";
import RegistroInmutableCard from "@/components/dashboard/registro-inmutable-card";
import VeracidadDigitalCard from "@/components/dashboard/veracidad-digital-card";
import AlchemicalDecoderCard from "@/components/dashboard/alchemical-decoder-card";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-headline">
      <header className="sticky top-0 z-30 flex h-auto flex-col items-start gap-2 border-b bg-background/95 p-4 backdrop-blur sm:flex-row sm:items-center sm:gap-4 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-semibold leading-none tracking-tight text-primary">
          AETHER OS [Q-OMEGA] <span className="text-muted-foreground">// LIBRO MAESTRO //</span>
        </h1>
        <div className="ml-auto flex flex-wrap items-center gap-4 text-xs sm:text-sm">
           <Button variant="outline" size="sm" asChild className="border-accent">
            <Link href="/design-doc">
              <Code2 className="mr-2 size-4 text-accent" />
              Documento de Diseño
            </Link>
          </Button>
           <Button variant="outline" size="sm" asChild>
            <Link href="/briefing">
              <FileText className="mr-2 size-4" />
              Informe de Seguridad
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/architecture">
              <BookOpen className="mr-2 size-4" />
              Plano Arquitectónico
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            <Badge variant="default" className="bg-accent text-accent-foreground">ESTADO: CERTIFICADO OPERACIONAL</Badge>
            <Badge variant="secondary">SELLO: [7FEE26DBFF29]</Badge>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid auto-rows-max items-start gap-6">
          <div className="grid gap-6 lg:grid-cols-3">
              <FinalReportCard />
              <ScientificEfficiencyCard />
              <OmegaVisionCard />
              <RegistroInmutableCard />
              <VeracidadDigitalCard />
              <AntiHackingCard />
              <AntiEspionajeCard />
              <AntiClonacionCard />
              <VibratioSynchronicaCard />
              <SelloIntegridadCard />
              <PqcBlindajeCard />
              <OcultamientoAtomicoCard />
              <AutarquiaSistemaCard />
          </div>
          <QOmegaTransmuterCard />
          <AlchemicalDecoderCard />
          <Card>
              <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                      <Terminal className="text-accent" />
                      Consola Cuántica
                  </CardTitle>
                  <CardDescription>
                      Interactúa con el micro-kernel de Aether OS. Usa 'help' para ver los nuevos comandos de diseño.
                  </CardDescription>
              </CardHeader>
              <CardContent>
                  <QuantumConsoleView />
              </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
