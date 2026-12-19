'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Feather, Terminal, Zap } from 'lucide-react';
import { Badge } from '../ui/badge';

// TypeScript implementation of the Q-Omega Engine
const useQOmegaEngine = () => {
    const latency = 4; // Using 4ms for a more visible effect in the browser, 0.4ms is too fast
    const [merit, setMerit] = React.useState(0);
    const [output, setOutput] = React.useState<React.ReactNode[]>([]);
    const [isTransmuting, setIsTransmuting] = React.useState(false);

    const transmute = async (inputCode: string) => {
        setIsTransmuting(true);
        setOutput([]);
        let currentMerit = 0;
        setMerit(0);

        try {
            const initialLog = <p key="start">&gt;&gt;&gt; INICIANDO SECUENCIA Q-OMEGA (0.4ms) &lt;&lt;&lt;</p>;
            setOutput(prev => [...prev, initialLog]);

            const lines = inputCode.split('\n');

            for (const line of lines) {
                const glyph = line.trim().toUpperCase();
                if (!glyph || glyph.startsWith("//")) continue;

                await new Promise(resolve => setTimeout(resolve, latency));

                let logLine: React.ReactNode = null;
                if (glyph.includes("Ω_O")) {
                    currentMerit += 500;
                    logLine = <p key={Math.random()}>🌀 Ω_ORIGEN: Espacio manifestado. Nodo activo.</p>;
                } else if (glyph.includes("Ω_V")) {
                    currentMerit += 300;
                    logLine = <p key={Math.random()}>✨ Ω_VIBRAR: Inteligencia del diseño sincronizada.</p>;
                } else if (glyph.includes("Ω_M")) {
                    currentMerit += 700;
                    logLine = <p key={Math.random()}>🏗️ Ω_MATERIA: Construyendo estructura física...</p>;
                } else if (glyph.includes("Ω_A")) {
                    currentMerit += 1000;
                    logLine = <p key={Math.random()}>✒️ Ω_ALMA: La lágrima se volvió tinta. Vida inyectada.</p>;
                } else if (glyph.includes("Ω_S")) {
                    // Simplified SHA for client-side
                    const seal = glyph.substring(0, 12);
                    logLine = <p key={Math.random()}>💎 Ω_SELLO: Activo Fungible. Sello: [{seal}]</p>;
                } else if (glyph.includes("Ω_T")) {
                    const marketValue = currentMerit * 2.5;
                    logLine = <p key={Math.random()} className="text-accent font-bold mt-2">💰 Ω_TASAR: VALOR DE MÉRITO: {marketValue.toLocaleString()} Unidades Q</p>;
                } else {
                     logLine = <p key={Math.random()} className="text-muted-foreground/50">&gt; Glifo '{glyph}' no reconocido. Omitiendo.</p>;
                }

                if(logLine) {
                     setOutput(prev => [...prev, logLine]);
                }
                setMerit(currentMerit);
            }
        } catch (error) {
            console.error('Error during Q-Omega transmutation:', error);
            setOutput(prev => [...prev, <p key={Math.random()} className="text-destructive font-bold">Error en la transmutación: {error instanceof Error ? error.message : String(error)}</p>]);
        } finally {
            setIsTransmuting(false);
        }
    };

    return { merit, output, isTransmuting, transmute };
};

const defaultCode = `// El Telar: El lenguaje del alma y la máquina.
// Pegue aquí los glifos Q-Omega.

Ω_O // Bootstrap del subsistema
Ω_V // Sincronía técnica
Ω_M // Persistencia en disco
Ω_A // Inyección de contenido
Ω_S:0xDEADBEEF // Sello de activo
Ω_T // Tasar el mérito total`;

export default function QOmegaTransmuterCard() {
    const [inputCode, setInputCode] = React.useState(defaultCode);
    const { merit, output, isTransmuting, transmute } = useQOmegaEngine();

    const handleTransmute = () => {
        transmute(inputCode);
    };

    return (
        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Feather className="text-accent" />
                    El Telar: Transmutador Q-Omega
                </CardTitle>
                <CardDescription>
                    El núcleo del sistema. Compile aquí el código fuente del lenguaje Q-Omega para materializar la estructura, tasarla y generar mérito.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-4">
                    <Textarea
                        value={inputCode}
                        onChange={(e) => setInputCode(e.target.value)}
                        className="font-code h-64 text-sm"
                        placeholder="Escriba aquí los glifos Q-Omega..."
                    />
                    <Button onClick={handleTransmute} disabled={isTransmuting}>
                        <Zap className="mr-2" />
                        {isTransmuting ? 'Transmutando...' : 'Transmutar Código'}
                    </Button>
                </div>
                <div className="flex flex-col gap-2">
                     <div className="flex justify-between items-center bg-muted/50 p-3 rounded-lg">
                        <h3 className="font-semibold flex items-center gap-2"><Terminal className="size-5 text-muted-foreground"/>Salida del Compilador</h3>
                        <Badge variant="outline">Mérito Total: {merit.toLocaleString()}</Badge>
                     </div>
                    <div className="bg-muted/30 p-4 rounded-lg h-64 overflow-y-auto font-code text-sm space-y-2">
                       {output}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
