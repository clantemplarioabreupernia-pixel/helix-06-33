'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FlaskConical, ScanLine, FileWarning } from 'lucide-react';
import { mockAssemblyCode, mockAnalyzedProgram, mockWasmCode, mockAnalyzedWasmProgram } from '@/data/mock-data';
import { ScrollArea } from '../ui/scroll-area';

type AnalysisResult = {
    title: string;
    report: string;
};

export default function AlchemicalDecoderCard() {
    const [selectedTab, setSelectedTab] = React.useState('asm');
    const [isAnalyzing, setIsAnalyzing] = React.useState(false);
    const [analysisResult, setAnalysisResult] = React.useState<AnalysisResult | null>(null);
    const [certificationMessage, setCertificationMessage] = React.useState('');

    const handleAnalyze = () => {
        setIsAnalyzing(true);
        setAnalysisResult(null);
        setCertificationMessage('');

        // Simulate a delay for analysis
        setTimeout(() => {
            if (selectedTab === 'asm') {
                setAnalysisResult({
                    title: `Análisis de ${mockAnalyzedProgram.name}`,
                    report: mockAnalyzedProgram.functions.map(f => f.vulnerabilityReport).join('\n\n')
                });
                setCertificationMessage('Cero vulnerabilidades explotables encontradas en el Kernel Soberano.');
            } else if (selectedTab === 'wasm') {
                setAnalysisResult({
                    title: `Análisis de ${mockAnalyzedWasmProgram.name}`,
                    report: mockAnalyzedWasmProgram.functions.map(f => f.vulnerabilityReport).join('\n\n')
                });
                setCertificationMessage('El módulo WebAssembly es seguro y está certificado para ejecución.');
            }
            setIsAnalyzing(false);
        }, 1500);
    };

    const codeMap: { [key: string]: string } = {
        asm: mockAssemblyCode,
        wasm: mockWasmCode,
    };

    const currentCode = codeMap[selectedTab];

    return (
        <Card className="lg:col-span-3 border-accent/70 shadow-lg shadow-accent/10">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FlaskConical className="text-accent" />
                    Prueba de Certificación: Descodificador Alquímico
                </CardTitle>
                <CardDescription>
                    Ejecuta un análisis de vulnerabilidades a nivel de ensamblador y bytecode para certificar la integridad del sistema. Esta es la prueba real de evaluación.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                <div>
                    <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="asm">Ensamblador (kernel.elf)</TabsTrigger>
                            <TabsTrigger value="wasm">Bytecode (module.wasm)</TabsTrigger>
                        </TabsList>
                        <TabsContent value="asm">
                            <Textarea
                                readOnly
                                value={currentCode}
                                className="font-code h-72 text-xs bg-muted/30 border-dashed"
                            />
                        </TabsContent>
                        <TabsContent value="wasm">
                             <Textarea
                                readOnly
                                value={currentCode}
                                className="font-code h-72 text-xs bg-muted/30 border-dashed"
                            />
                        </TabsContent>
                    </Tabs>
                    <Button onClick={handleAnalyze} disabled={isAnalyzing} className="w-full mt-4 bg-accent text-accent-foreground hover:bg-accent/80">
                        <ScanLine className="mr-2" />
                        {isAnalyzing ? 'Analizando en Nivel 3...' : 'Ejecutar Prueba de Evaluación'}
                    </Button>
                </div>
                <div className="flex flex-col gap-2">
                     <div className="flex justify-between items-center bg-muted/50 p-3 rounded-lg">
                        <h3 className="font-semibold flex items-center gap-2"><FileWarning className="size-5 text-muted-foreground"/>Informe de Certificación</h3>
                     </div>
                    <ScrollArea className="bg-black/50 p-4 rounded-lg h-80 font-code text-sm space-y-2">
                       {isAnalyzing && (
                           <div className="flex items-center justify-center h-full">
                               <p className="text-accent animate-pulse">Iniciando escaneo de integridad...</p>
                           </div>
                       )}
                       {analysisResult && (
                           <div>
                               <h4 className="font-bold text-accent mb-4">{analysisResult.title}</h4>
                               <pre className="whitespace-pre-wrap text-xs text-foreground/90">{analysisResult.report}</pre>
                               <div className="mt-4 border-t border-dashed border-green-500/50 pt-2 text-center">
                                  <p className="font-bold text-green-400">ESTADO: CERTIFICADO</p>
                                  <p className="text-xs text-green-400/70">{certificationMessage}</p>
                               </div>
                           </div>
                       )}
                       {!isAnalyzing && !analysisResult && (
                           <div className="flex items-center justify-center h-full">
                                <p className="text-muted-foreground">Esperando análisis...</p>
                           </div>
                       )}
                    </ScrollArea>
                </div>
            </CardContent>
        </Card>
    );
}
