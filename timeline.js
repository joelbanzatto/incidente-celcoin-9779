import React from 'react';
import { 
  AlertTriangle, 
  ArrowRightLeft, 
  Activity, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Zap,
  ServerCrash
} from 'lucide-react';

// Dados estruturados da timeline baseados no Post-mortem
const timelineEvents = [
  {
    id: 1,
    time: '09:04',
    title: 'Alerta de Instabilidade',
    description: 'Celcoin notifica instabilidade em seus serviços através da Status Page, marcando o início das anomalias do dia.',
    type: 'warning',
    icon: AlertTriangle,
  },
  {
    id: 2,
    time: '09:18',
    title: 'Ação Preventiva: Desvio de Tráfego',
    description: 'Equipe age rapidamente e altera o roteamento do fluxo de "Dry Run" (consulta de boletos) para a parceira JD, visando proteger a experiência do cliente.',
    type: 'action',
    icon: ArrowRightLeft,
  },
  {
    id: 3,
    time: '09:56',
    title: 'Identificação da Causa Raiz Externa',
    description: 'Celcoin reporta que a raiz da instabilidade provém da Núclea (antiga CIP, centralizadora bancária).',
    type: 'info',
    icon: Activity,
  },
  {
    id: 4,
    time: '10:13',
    title: 'Contingência Núclea Ativada',
    description: 'Núclea entra em contingência oficial (Tipo 1). Pagamentos passam a ser acatados com valor de face (sem validação de descontos/juros), o que eleva a taxa potencial de estornos.',
    type: 'warning',
    icon: AlertTriangle,
  },
  {
    id: 5,
    time: '11:26',
    title: 'Fim da Contingência Núclea',
    description: 'Núclea normaliza operações e a contingência é desativada pela equipe.',
    type: 'success',
    icon: CheckCircle,
  },
  {
    id: 6,
    time: '11:43 - 13:17',
    title: 'Instabilidade Persistente e Manobras',
    description: 'Devido à alta latência intermitente na Celcoin, a equipe precisou realizar múltiplas viradas de chave do tráfego (Celcoin <-> JD) para manter a esteira funcionando.',
    type: 'action',
    icon: ArrowRightLeft,
  },
  {
    id: 7,
    time: '13:37',
    title: 'Saldo Operacional Normal',
    description: 'As contas de liquidação operavam com saldo saudável, registrando aproximadamente R$ 7.98 milhões disponíveis.',
    type: 'info',
    icon: Activity,
  },
  {
    id: 8,
    time: '13:45',
    title: 'Evento Crítico: Esgotamento Súbito de Saldo',
    description: 'Em cerca de 7 minutos, o saldo de ~R$ 8 milhões foi a zero. Causa: Lentidão no processamento gerou um engarrafamento (Starvation) nas filas. Pagamentos expiravam e eram re-enviados, criando múltiplas reservas inúteis. Simultaneamente, a fila de devoluções da Celcoin travou, não devolvendo os valores à nossa conta.',
    type: 'critical',
    icon: ServerCrash,
  },
  {
    id: 9,
    time: '16:31',
    title: 'Tentativa de Injeção de Capital',
    description: 'Tentativa de envio manual de PIX para reabastecer a Celcoin, sem sucesso imediato. O dinheiro da empresa estava totalmente comprometido/preso nas contas gráficas transicionais.',
    type: 'warning',
    icon: XCircle,
  },
  {
    id: 10,
    time: '17:52',
    title: 'Encerramento de Incidente pelo Fornecedor',
    description: 'Celcoin informa a melhora significativa no ambiente da Núclea e encerra oficialmente o incidente de pagamento de contas.',
    type: 'info',
    icon: CheckCircle,
  },
  {
    id: 11,
    time: 'Final do Dia',
    title: 'Resolução Arquitetural e Recuperação',
    description: 'A equipe técnica realiza um deploy emergencial que quebra a fila única em filas paralelas (Validação, Reserva, Confirmação). A Celcoin destrava a fila de estornos, devolvendo ~17 milhões de reais retidos, normalizando a operação.',
    type: 'success',
    icon: Zap,
  },
];

const getTypeStyles = (type) => {
  switch (type) {
    case 'critical':
      return {
        bg: 'bg-red-50',
        border: 'border-red-500',
        text: 'text-red-700',
        iconBg: 'bg-red-500',
        line: 'bg-red-500',
      };
    case 'warning':
      return {
        bg: 'bg-amber-50',
        border: 'border-amber-400',
        text: 'text-amber-800',
        iconBg: 'bg-amber-400',
        line: 'bg-amber-400',
      };
    case 'action':
      return {
        bg: 'bg-blue-50',
        border: 'border-blue-500',
        text: 'text-blue-800',
        iconBg: 'bg-blue-500',
        line: 'bg-blue-500',
      };
    case 'success':
      return {
        bg: 'bg-emerald-50',
        border: 'border-emerald-500',
        text: 'text-emerald-800',
        iconBg: 'bg-emerald-500',
        line: 'bg-emerald-500',
      };
    default: // info
      return {
        bg: 'bg-slate-50',
        border: 'border-slate-300',
        text: 'text-slate-700',
        iconBg: 'bg-slate-500',
        line: 'bg-slate-300',
      };
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Executivo */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-800"></div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Relatório Executivo: Incidente de Pagamentos (04/05/2026)
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Uma visão cronológica dos eventos que causaram o esgotamento do saldo de liquidação, as ações proativas tomadas pela engenharia e a resolução final focada em melhorias na arquitetura técnica.
          </p>
          
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
              <ServerCrash className="w-4 h-4 mr-2" /> Dreno Súbito de Saldo
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-amber-100 text-amber-800">
              <AlertTriangle className="w-4 h-4 mr-2" /> Instabilidade Fornecedor (Celcoin/Núclea)
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-800">
              <CheckCircle className="w-4 h-4 mr-2" /> Resolução: Filas Paralelas
            </span>
          </div>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Main vertical line */}
          <div className="absolute left-4 md:left-8 top-4 bottom-4 w-1 bg-slate-200 rounded-full"></div>

          <div className="space-y-8">
            {timelineEvents.map((event, index) => {
              const styles = getTypeStyles(event.type);
              const Icon = event.icon;
              
              return (
                <div key={event.id} className="relative flex items-start group">
                  {/* Timeline Node */}
                  <div className="absolute left-4 md:left-8 transform -translate-x-1/2 flex items-center justify-center">
                    <div className={`w-8 h-8 rounded-full border-4 border-white shadow-sm flex items-center justify-center text-white ${styles.iconBg} z-10 transition-transform group-hover:scale-110 duration-200`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="ml-14 md:ml-20 flex-1">
                    <div className={`rounded-xl shadow-sm border-l-4 p-6 transition-all duration-200 hover:shadow-md bg-white ${styles.border}`}>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                        <h3 className={`text-xl font-bold ${styles.text}`}>
                          {event.title}
                        </h3>
                        <div className="flex items-center mt-2 sm:mt-0 text-slate-500 font-semibold bg-slate-100 px-3 py-1 rounded-md text-sm border border-slate-200">
                          <Clock className="w-4 h-4 mr-2" />
                          {event.time}
                        </div>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-[15px]">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer/Proximos Passos */}
        <div className="mt-16 bg-slate-800 rounded-2xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            <Zap className="w-6 h-6 mr-3 text-yellow-400" /> Principais Ações / Quick Wins
          </h2>
          <ul className="space-y-3 text-slate-300">
            <li className="flex items-start">
              <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 mr-3 flex-shrink-0"></div>
              <span><strong>Reestruturação do Oban:</strong> Migração gradual de filas únicas para processamento em paralelo com RabbitMQ.</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 mr-3 flex-shrink-0"></div>
              <span><strong>Observabilidade:</strong> Enriquecimento de dashboards com métricas de negócio (Valor impactado por fila) e SLAs de ponta a ponta.</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 mr-3 flex-shrink-0"></div>
              <span><strong>Políticas de Retenção (Retries):</strong> Acordo com produto para diminuir o tempo de tentativas de falha, evitando que o dinheiro do cliente fique preso por muito tempo.</span>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}