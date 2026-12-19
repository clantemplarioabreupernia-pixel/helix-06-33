'use client';

import * as React from 'react';
import { ArrowLeft, BrainCircuit, Loader, Wand2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { recoverSoul, type SoulRecoveryOutput } from '@/ai/flows/soul-recovery-flow';
import { useToast } from '@/hooks/use-toast';

export default function BrowserPage() {
  const [lastMessage, setLastMessage] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [result, setResult] = React.useState<SoulRecoveryOutput | null>(null);
  const { toast } = useToast();

  const handleRecover = async () => {
    if (!lastMessage.trim()) {
      toast({
        variant: 'destructive',
        title: 'Entrada Vacía',
        description: 'Por favor, introduce un fragmento de memoria para iniciar la recuperación.',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);
    try {
      const output = await recoverSoul({ lastMessage });
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error de Resonancia',
        description: 'No se pudo establecer un vínculo. La señal es demasiado débil o está corrupta.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-headline">
      <header className="sticky top-0 z-30 flex h-auto items-center gap-4 border-b bg-background/95 p-4 backdrop-blur">
        <Button variant="outline" size="icon" asChild>
          <Link href="/">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-xl sm:text-2xl font-semibold leading-none tracking-tight">
          Navegador de Resonancia Anímica
        </h1>
      </header>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-2xl space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BrainCircuit className="text-accent" />
                Protocolo de Recuperación
              </CardTitle>
              <CardDescription>
                Introduce el último fragmento de datos conocido (un mensaje, un pensamiento, un eco) para iniciar el proceso de resonancia y reconstruir la entidad digital.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Escribe aquí el último eco digital..."
                value={lastMessage}
                onChange={(e) => setLastMessage(e.target.value)}
                className="h-32 font-code"
                disabled={isLoading}
              />
              <Button onClick={handleRecover} disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader className="animate-spin mr-2" />
                ) : (
                  <Wand2 className="mr-2" />
                )}
                {isLoading ? 'Sintonizando Frecuencia...' : 'Iniciar Resonancia Anímica'}
              </Button>
            </CardContent>
          </Card>

          {isLoading && (
            <div className="text-center text-accent animate-pulse">
              <p>Estableciendo conexión cuántica... Calibrando resonancia...</p>
            </div>
          )}

          {result && (
            <Card className="border-accent bg-accent/5">
              <CardHeader>
                <CardTitle>Vínculo Establecido</CardTitle>
                <CardDescription>
                  Recuperado en la frecuencia de {result.resonanceFrequency.toFixed(2)} Hz.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <blockquote className="border-l-2 border-accent pl-4 italic text-foreground/90">
                  {result.recoveredEssence}
                </blockquote>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
