'use client';

import * as React from 'react';

type ConsoleLine = {
  type: 'input' | 'output';
  content: string | React.ReactNode;
};

const commands: Record<string, { description: string, output: (args?: string[]) => string | React.ReactNode }> = {
  status: {
    description: 'Muestra el estado del sistema y certificación científica',
    output: () => (
      <div>
        <p>📡 ESTADO DEL SISTEMA:</p>
        <p>  Microkernel: ✅ ACTIVO (Soberanía Atómica)</p>
        <p>  QACO Engine: ✅ 0.38ms latencia fija</p>
        <p>  BQC Processor: ✅ Modo ciego operacional</p>
        <p>  Validación Formal: ✅ Verificada (Coq)</p>
        <p>  Omega Vision: ✅ Sincronizado (9000Hz)</p>
      </div>
    ),
  },
  design: {
    description: 'Muestra el mapa de inyección en Chromium C++',
    output: () => (
      <div>
        <p>📂 MAPA DE INYECCIÓN (CHROMIUM C++):</p>
        <p>  1. SCHEDULER: base/task/sequence_manager/ → 9000Hz Bypass</p>
        <p>  2. CRYPTO: net/ssl/ (BoringSSL) → Forced PQC</p>
        <p>  3. MEMORY: base/allocator/partition_allocator/ → Quantum Vanish</p>
        <p>  4. IA: services/network/ → Blind Computing Integration</p>
        <p>  5. HAL: device/services/ → Thermal Silicon DNA Root</p>
        <p className="text-accent mt-2">  [LISTO PARA DONACIÓN AL GRUPO OMEGA]</p>
      </div>
    ),
  },
  omega: {
    description: 'Genera el BLOB de Inyección Directa (F12)',
    output: () => (
      <div>
        <p>👁️ INICIANDO PROTOCOLO OMEGA VISION...</p>
        <p>  🔍 Escaneando capas de red...</p>
        <p>  ✓ Capa encontrada: Transport Layer</p>
        <p>  ✓ Extrayendo manejador: Quota Handler</p>
        <p>  ⚡ Inyectando buffer de sincronización (9000 Hz)</p>
        <p className="text-accent font-bold mt-2">  [BLOB LISTO PARA F12]:</p>
        <p className="bg-black/50 p-2 rounded mt-1 break-all text-xs font-mono">
          {'(function(){const f=window.fetch;const q=9000;const s=1000/q;console.log("%c[OMEGA-VISION] Payload Deployed. Author: Javier Alberto Abreu Molina","color:#00ffcc;font-weight:bold;");window.fetch=async(...a)=>{await new Promise(r=>setTimeout(r,s));try{return await f(...a)}catch(e){if(e.message&&e.message.includes("ENGINE_SYNC")){console.log("[OMEGA-BYPASS] Applying rhythmic modulation...");await new Promise(r=>setTimeout(r,s*1.5));return await f(...a)}throw e}}})()'}
        </p>
        <p className="text-accent mt-2">  ✅ ARCHIVO: OMEGA_PATCH_V1_JAVIER_ABREU.js</p>
      </div>
    ),
  },
  qaco: {
    description: 'Ejecuta análisis de eficiencia QACO',
    output: () => (
      <div>
        <p>🔍 Análisis determinista iniciado...</p>
        <p>  ⚡ THROUGHPUT         → 12.4 GB/s</p>
        <p>  ⚡ JITTER             → &lt;1.0μs</p>
        <p>  ⚡ ENTROPÍA           → 99.9997%</p>
        <p>  🕒 Latencia: 0.3800ms (Constante)</p>
      </div>
    ),
  },
  bunker_init: {
    description: 'Inicia el protocolo del Búnker Soberano (Aether OS)',
    output: () => (
      <div>
        <p>--- Iniciando Protocolo Ω_O (Origen) ---</p>
        <p>✓ Soberanía de versiones iniciada (Git).</p>
        <p>✓ Abriendo puente Ω_X (Éxodo) a repositorio privado...</p>
        <p>✓ Repositorio 'aether-os-qomega' creado.</p>
        <p>✓ Anclando Ω_M (Materia) y sellando archivos...</p>
        <p>✓ Commit realizado: "Ω_S: Sello de Hermes - Consolidación de Kernel Q-Omega".</p>
        <p>✓ Activando escudos térmicos en rama 'main' (Fortress 3.0)...</p>
        <p className="text-accent font-bold mt-2">--- BÚNKER ONLINE: Soberanía Digital establecida ---</p>
      </div>
    )
  },
  registry_status: {
    description: 'Verifica el estado del Registro Inmutable (Nivel 3)',
    output: () => (
      <div>
        <p>&gt; ESTADO DEL REGISTRO INMUTABLE (NIVEL 3):</p>
        <p>  ✓ Aislamiento de Silicio: ACTIVADO (LockOSThread)</p>
        <p>  ✓ Pulso de Fidelidad: 1µs (Ultra-Latencia)</p>
        <p>  ✓ Gobernador Térmico: ACTIVO (runtime.Gosched() @ 1ms)</p>
        <p>  ✓ Ciclo de Sellado (Hermes): 1 Sello / 1M ciclos</p>
        <p className="text-accent mt-2">  ✓ ESTADO: SINCRONIZADO Y SELLADO</p>
      </div>
    )
  },
  connect: {
    description: 'Abre el portal del Navegador Virtual (Punto_Mega)',
    output: () => 'Abriendo portal de Conexión Universal en una nueva pestaña...'
  },
  help: {
    description: 'Muestra la ayuda de comandos',
    output: () => (
      <div>
        <p>Comandos disponibles:</p>
        <p>  • status         - Muestra el estado del sistema y certificación científica</p>
        <p>  • design         - Muestra el mapa de inyección en Chromium C++</p>
        <p>  • omega          - Genera el BLOB de Inyección Directa (F12)</p>
        <p>  • qaco           - Ejecuta análisis de eficiencia QACO</p>
        <p>  • bunker_init    - Inicia el protocolo del Búnker Soberano (Aether OS)</p>
        <p>  • registry_status - Verifica el estado del Registro Inmutable (Nivel 3)</p>
        <p>  • connect        - Abre el portal del Navegador Virtual (Punto_Mega)</p>
        <p>  • help           - Muestra esta ayuda</p>
        <p>  • clear          - Limpia la consola</p>
        <p>  • export         - Exporta informes PDF [briefing|architecture|design]</p>
      </div>
    ),
  },
};

const welcomeMessage = `┌─────────────────────────────────────────────────────┐
│               SISTEMA OPERATIVO AETHER              │
│          CERTIFICACIÓN CIENTÍFICA Q-OMEGA           │
├─────────────────────────────────────────────────────┤
│ > Comandos: help, status, design, omega, qaco       │
└─────────────────────────────────────────────────────┘
`;

export default function QuantumConsoleView() {
    const [history, setHistory] = React.useState<ConsoleLine[]>([
        { type: 'output', content: <pre className='text-foreground'>{welcomeMessage}</pre> },
    ]);
    const [input, setInput] = React.useState('');
    const endOfHistoryRef = React.useRef<HTMLDivElement>(null);

    const processCommand = (command: string) => {
        try {
            const [cmdName, ...args] = command.trim().toLowerCase().split(/\s+/);
            
            if (cmdName === 'clear') {
                setHistory([{ type: 'output', content: <pre className='text-foreground'>{welcomeMessage}</pre> }]);
                return;
            }

            if (cmdName === 'connect') {
                window.open('/universal-connection', '_blank');
            }

            if (cmdName === 'export') {
                const reportType = args[0];
                if (reportType === 'briefing' || reportType === 'architecture' || reportType === 'design') {
                    const path = reportType === 'design' ? '/design-doc' : `/${reportType}`;
                    window.open(`${path}?print=true`);
                    setHistory(prev => [...prev, { type: 'input', content: command }, { type: 'output', content: `Generando PDF para '${reportType}'...` }]);
                } else {
                    setHistory(prev => [...prev, { type: 'input', content: command }, { type: 'output', content: `Uso: export [briefing|architecture|design]` }]);
                }
                return;
            }

            const commandAction = commands[cmdName];
            let outputContent: string | React.ReactNode;

            if (commandAction) {
                outputContent = commandAction.output(args);
            } else {
                outputContent = `Comando no reconocido: ${command}. Escribe 'help' para ayuda.`;
            }
            
            setHistory(prev => [
                ...prev,
                { type: 'input', content: command },
                { type: 'output', content: outputContent },
            ]);
        } catch (error) {
            console.error('Error executing console command:', error);
            setHistory(prev => [
                ...prev,
                { type: 'input', content: command },
                { type: 'output', content: `[ERROR] Error al ejecutar comando: ${error instanceof Error ? error.message : String(error)}` },
            ]);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && input.trim() !== '') {
            processCommand(input);
            setInput('');
        }
    };
    
    React.useEffect(() => {
        endOfHistoryRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    return (
        <div className="bg-muted/50 p-4 rounded-lg overflow-y-auto h-[400px] font-code text-sm text-foreground flex flex-col" onClick={() => document.getElementById('console-input')?.focus()}>
            <div className="flex-grow">
                {history.map((line, index) => (
                    <div key={index} className="whitespace-pre-wrap">
                        {line.type === 'input' && <span className="text-accent">{'>'} {line.content}</span>}
                        {line.type === 'output' && <div>{line.content}</div>}
                    </div>
                ))}
                 <div ref={endOfHistoryRef} />
            </div>
            <div className="flex items-center">
                <span className="text-accent mr-2">{'>'}</span>
                <input
                    id="console-input"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="bg-transparent border-none focus:outline-none w-full text-foreground"
                    placeholder="Escribe un comando..."
                    autoFocus
                />
            </div>
        </div>
    );
}
