import React from 'react';
import { Layers, GitBranch, Cpu, AlertTriangle, CheckCircle } from 'lucide-react';

const queues = [
  {
    name: 'Fila Única Oban (estado original)',
    color: 'bg-red-50 border-red-200',
    headerColor: 'bg-red-100 text-red-800',
    icon: AlertTriangle,
    iconColor: 'text-red-500',
    description: 'Fila compartilhada entre todos os workers. Durante o incidente, os Validate Workers acumularam jobs de Dry Run e causaram starvation — Payment e Confirmation Workers ficavam bloqueados aguardando vez na mesma fila.',
    workers: [
      {
        name: 'Validate Worker',
        role: 'Consulta / Dry Run',
        detail: 'Consultava boletos na Celcoin. Com a lentidão (~10 s/job), acumulou centenas de jobs e dominou a fila única.',
      },
      {
        name: 'Payment Worker',
        role: 'Reserva de Saldo',
        detail: 'Responsável por executar a reserva do valor na Celcoin (débito na conta gráfica). Ficava preso na fila atrás dos Validate Workers.',
      },
      {
        name: 'Confirmation Worker',
        role: 'Confirmação de Pagamento',
        detail: 'Deveria confirmar a reserva para efetivar o pagamento. Com a espera >30 min, os jobs expiravam antes de serem processados.',
      },
    ],
  },
  {
    name: 'Filas Paralelas Oban (pós-mitigação)',
    color: 'bg-emerald-50 border-emerald-200',
    headerColor: 'bg-emerald-100 text-emerald-800',
    icon: CheckCircle,
    iconColor: 'text-emerald-500',
    description: 'Solução aplicada pela equipe: separação da fila única em três filas independentes. Cada worker passou a ter sua própria fila, eliminando a contenção e garantindo que Confirmações não fossem bloqueadas por Dry Runs.',
    workers: [
      {
        name: 'Fila Dry Run',
        role: 'Validate Worker exclusivo',
        detail: 'Dry Runs isolados em fila dedicada. Lentidão da Celcoin só impacta essa fila sem transbordar para pagamentos.',
      },
      {
        name: 'Fila Reserva',
        role: 'Payment Worker exclusivo',
        detail: 'Reservas de saldo processadas sem bloqueio. Worker avança independente do estado da fila de Dry Run.',
      },
      {
        name: 'Fila Confirmação',
        role: 'Confirmation Worker exclusivo',
        detail: 'Confirmações processadas imediatamente após a reserva, sem aguardar jobs de outras categorias. SLA de confirmação mantido.',
      },
    ],
  },
];

const steps = [
  { num: 1, label: 'Cliente inicia pagamento', detail: 'Saldo retirado da conta do cliente na Conta Gráfica interna.' },
  { num: 2, label: 'Agenda Dry Run', detail: 'Job enfileirado no Validate Worker para consulta do boleto na Celcoin.' },
  { num: 3, label: 'Executa Consulta / Dry Run', detail: 'Validate Worker consulta a Celcoin. Durante o incidente, cada job levava ~10 s devido à instabilidade da Celcoin/Núclea.' },
  { num: 4, label: 'Timeout / Lentidão', detail: 'Jobs acumulam. Validate Workers dominam a fila única, bloqueando Payment e Confirmation Workers (starvation).' },
  { num: 5, label: 'Executa Reserva', detail: 'Payment Worker debita o valor na Celcoin (conta gráfica interna). Saldo reservado.' },
  { num: 6, label: 'Agenda Confirmação', detail: 'Confirmation Worker é enfileirado — porém no fim da fila única, atrás de centenas de Dry Runs acumulados.' },
  { num: 7, label: 'Tenta Confirmar', detail: 'Após >30 min de espera, job já expirou. A confirmação falha.' },
  { num: 8, label: 'Operação falha → Estorno', detail: 'Sistema aciona devolução. Fila de estorno da Celcoin sofre sobrecarga. Estorno demora, deixando saldo preso.' },
  { num: 9, label: 'Ciclo se repete', detail: 'Jobs re-executam. Novas reservas são geradas. ~R$ 8 milhões reservados em minutos. Saldo zerado para clientes.' },
  { num: 10, label: 'Mitigação: Filas Paralelas', detail: 'Equipe separa fila única em Dry Run, Reserva e Confirmação. Starvation eliminado.' },
  { num: 11, label: 'Nova Reserva (Fila Paralela)', detail: 'Payment Worker opera sem bloqueio.' },
  { num: 12, label: 'Confirmação Rápida', detail: 'Confirmation Worker confirma em segundos, sem aguardar Dry Runs.' },
  { num: 13, label: 'Pagamento confirmado', detail: 'Fluxo normalizado.' },
  { num: 14, label: 'Celcoin normaliza estornos', detail: 'Celcoin devolve R$ 17 milhões de fundos retidos após normalização da fila de estorno.' },
];

export default function Flow() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">

      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 uppercase tracking-widest">
          <GitBranch className="w-4 h-4" />
          Arquitetura de Filas
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Fluxo de Pagamento e Causa do Incidente</h1>
        <p className="text-slate-500 text-sm leading-relaxed max-w-3xl">
          O incidente teve como causa-raiz técnica a <strong>fila única compartilhada do Oban</strong>. A lentidão da Celcoin/Núclea fez os Validate Workers acumularem jobs de Dry Run, gerando <em>starvation</em> nos workers de confirmação e criando um ciclo de reservas sem confirmação que zerou saldos e travou ~R$&nbsp;17&nbsp;milhões em estornos.
        </p>
      </div>

      {/* Fluxo passo a passo */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Layers className="w-4 h-4 text-slate-500" />
          <h2 className="text-base font-semibold text-slate-700">Fluxo Detalhado (passo a passo)</h2>
        </div>
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-200" />
          <div className="space-y-3">
            {steps.map((step) => {
              const isCritical = step.num >= 4 && step.num <= 9;
              const isMitigation = step.num === 10;
              const isResolved = step.num >= 11;
              return (
                <div key={step.num} className="relative flex gap-4 pl-12">
                  <div
                    className={`absolute left-0 w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 shrink-0
                      ${isMitigation ? 'bg-indigo-600 border-indigo-600 text-white' :
                        isCritical ? 'bg-red-100 border-red-400 text-red-700' :
                        isResolved ? 'bg-emerald-100 border-emerald-400 text-emerald-700' :
                        'bg-white border-slate-300 text-slate-600'}`}
                  >
                    {step.num}
                  </div>
                  <div className={`flex-1 rounded-lg border px-4 py-3 text-sm
                    ${isMitigation ? 'bg-indigo-50 border-indigo-200' :
                      isCritical ? 'bg-red-50 border-red-200' :
                      isResolved ? 'bg-emerald-50 border-emerald-200' :
                      'bg-white border-slate-200'}`}
                  >
                    <p className={`font-semibold ${isMitigation ? 'text-indigo-800' : isCritical ? 'text-red-800' : isResolved ? 'text-emerald-800' : 'text-slate-800'}`}>
                      {step.label}
                    </p>
                    <p className="text-slate-600 mt-0.5 leading-relaxed">{step.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filas e Workers */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Cpu className="w-4 h-4 text-slate-500" />
          <h2 className="text-base font-semibold text-slate-700">Filas e Workers</h2>
        </div>
        <div className="space-y-6">
          {queues.map((queue) => {
            const Icon = queue.icon;
            return (
              <div key={queue.name} className={`rounded-xl border-2 overflow-hidden ${queue.color}`}>
                <div className={`flex items-center gap-2 px-5 py-3 ${queue.headerColor}`}>
                  <Icon className={`w-4 h-4 ${queue.iconColor}`} />
                  <span className="font-semibold text-sm">{queue.name}</span>
                </div>
                <div className="px-5 py-4 space-y-4">
                  <p className="text-sm text-slate-600 leading-relaxed">{queue.description}</p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {queue.workers.map((w) => (
                      <div key={w.name} className="bg-white rounded-lg border border-slate-200 p-3">
                        <p className="font-semibold text-slate-800 text-sm">{w.name}</p>
                        <p className="text-xs text-indigo-600 font-medium mt-0.5">{w.role}</p>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{w.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Diagrama */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <GitBranch className="w-4 h-4 text-slate-500" />
          <h2 className="text-base font-semibold text-slate-700">Diagrama de Sequência</h2>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 overflow-auto">
          <img
            src="/flow.svg"
            alt="Diagrama de sequência do fluxo de pagamento e incidente Celcoin"
            className="w-full h-auto"
          />
        </div>
      </section>

    </div>
  );
}
