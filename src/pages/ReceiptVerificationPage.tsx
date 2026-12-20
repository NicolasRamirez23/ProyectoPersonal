import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { supabase } from '../services/supabaseClient';

const messages = {
  cargando: ['Verificando recibo', 'Consultando el registro de AvTech…'],
  registrado: ['Recibo registrado', 'El comprobante existe en el sistema AvTech.'],
  cancelado: ['Recibo cancelado', 'El comprobante existe y fue cancelado.'],
  no_encontrado: ['Recibo no encontrado', 'Revisa el enlace o escanea nuevamente el código QR.'],
  error: ['Verificación no disponible', 'Intenta abrir el enlace de nuevo en unos minutos.'],
} as const;

export function ReceiptVerificationPage() {
  const { codigo } = useParams();
  const [resultado, setResultado] = useState<keyof typeof messages>('cargando');

  useEffect(() => {
    const consulta = new AbortController();
    setResultado('cargando');
    if (!codigo || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(codigo)) {
      setResultado('no_encontrado');
      return;
    }
    void (async () => {
      try {
        const { data, error } = await supabase.rpc('verificar_recibo_programacion', { codigo }).abortSignal(consulta.signal);
        if (consulta.signal.aborted) return;
        if (!error && (data === 'registrado' || data === 'cancelado' || data === 'no_encontrado')) setResultado(data);
        else setResultado('error');
      } catch {
        if (!consulta.signal.aborted) setResultado('error');
      }
    })();
    return () => consulta.abort();
  }, [codigo]);

  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-5 py-12">
      <section className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm" aria-live="polite">
        <div className="mb-8 flex items-center gap-3 font-bold text-slate-900"><ShieldCheck aria-hidden="true" className="text-blue-700" /> AvTech</div>
        <h1 className="text-2xl font-bold text-slate-900">{messages[resultado][0]}</h1>
        <p className="mt-3 text-slate-600">{messages[resultado][1]}</p>
      </section>
    </main>
  );
}
