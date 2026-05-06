import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Server, 
  BarChart3, 
  Briefcase, 
  Handshake, 
  FileText,
  AlertCircle,
  Clock,
  ArrowUpCircle,
  User
} from 'lucide-react';

// Dados dos acionáveis extraídos do documento de Post-mortem
const initialActions = [
  // ARQUITETURA & ENGENHARIA
  {
    id: 1,
    title: 'Desacoplar Fila Celcoin',
    description: 'Criar Pull Request para desacoplar a lógica de negócio dos jobs Celcoin faltantes da arquitetura atual (Oban).',
    category: 'Arquitetura',
    assignee: 'Ricardo Carvalho',
    priority: 'high',
    status: 'in_progress',
  },
  {
    id: 2,
    title: 'Migração para RabbitMQ',
    description: 'Iniciar plano arquitetural para extrair lógica de negócio dos jobs Oban e migrar para consumidores no RabbitMQ de forma incremental.',
    category: 'Arquitetura',
    assignee: 'Ramon Lemos',
    priority: 'high',
    status: 'todo',
  },
  {
    id: 3,
    title: 'Ajustar Auto Scale',
    description: 'Remover o limite estático de 6 e ajustar o scale da aplicação. Definir triggers corretos para o auto scale funcionar.',
    category: 'Arquitetura',
    assignee: 'Equipe',
    priority: 'high',
    status: 'todo',
  },
  {
    id: 4,
    title: 'Implementar Rate Limit Interno',
    description: 'Implementar política de rate limit na camada de integração para controlar vazão e concorrência, evitando bater no limite do fornecedor.',
    category: 'Arquitetura',
    assignee: 'Equipe',
    priority: 'high',
    status: 'todo',
  },
  {
    id: 5,
    title: 'Ferramentas Operacionais (Sem GDM)',
    description: 'Implementar ferramenta ou API administrativa para envio de saldo Celcoin e pausa de filas sem depender de chamados no GDM.',
    category: 'Arquitetura',
    assignee: 'Equipe',
    priority: 'medium',
    status: 'todo',
  },
  {
    id: 6,
    title: 'Otimizar Pipeline CI/CD',
    description: 'Revisar e otimizar o pipeline. Ajustar probes de Liveness e Readiness, removendo delays excessivos para acelerar deploies.',
    category: 'Arquitetura',
    assignee: 'Ramon Lemos',
    priority: 'medium',
    status: 'todo',
  },
  
  // OBSERVABILIDADE
  {
    id: 7,
    title: 'Enriquecer Dashboards Existentes',
    description: 'Adicionar informações de latência, throughput e taxa de erro por endpoint. Incluir tamanho e profundidade das filas separadas.',
    category: 'Observabilidade',
    assignee: 'Ricardo Carvalho',
    priority: 'high',
    status: 'todo',
  },
  {
    id: 8,
    title: 'Dashboard de Métricas de Negócio',
    description: 'Criar visibilidade do valor em R$ preso em conta gráfica, quantidade de clientes impactados e separar métricas por subproduto.',
    category: 'Observabilidade',
    assignee: 'Equipe',
    priority: 'high',
    status: 'todo',
  },
  {
    id: 9,
    title: 'Definir SLO/SLA da Saga',
    description: 'Definir e implementar métricas SLO/SLA capturando o tempo total da saga de pagamento ponta a ponta (Pixelit generalizado).',
    category: 'Observabilidade',
    assignee: 'Equipe',
    priority: 'high',
    status: 'todo',
  },

  // PRODUTO & NEGÓCIO
  {
    id: 10,
    title: 'Reduzir Retries (Política de Hold)',
    description: 'Quick Win: Discutir com Produto redução do tempo máximo de retries. Estornar cliente mais rápido para não prender o saldo dele.',
    category: 'Produto',
    assignee: 'Guilherme Pereira',
    priority: 'high',
    status: 'todo',
  },
  {
    id: 11,
    title: 'Notificação Proativa ao Cliente',
    description: 'Implementar envio de push/comunicação para clientes sobre pagamentos devolvidos/não liquidados, permitindo que paguem em outro local.',
    category: 'Produto',
    assignee: 'Ramon Lemos',
    priority: 'medium',
    status: 'todo',
  },
  {
    id: 12,
    title: 'Avaliar Fallback JD',
    description: 'Estudar e avaliar alternativas viáveis de fallback à JD, visto os problemas históricos de vazão e falta de idempotência.',
    category: 'Produto',
    assignee: 'Equipe',
    priority: 'medium',
    status: 'todo',
  },
  {
    id: 13,
    title: 'Aviso de Contingência no Front',
    description: 'Verificar como o aviso de contingência (manutenção programada) está aparecendo no front-end para gerenciar expectativa do cliente.',
    category: 'Produto',
    assignee: 'Guilherme Pereira',
    priority: 'low',
    status: 'todo',
  },

  // FORNECEDORES
  {
    id: 14,
    title: 'Cobrar Celcoin (Erros e Saldo)',
    description: 'Abrir ação junto à Celcoin sobre lentidão na devolução de saldo de estorno e reclamar sobre códigos de erro (999) não documentados.',
    category: 'Fornecedores',
    assignee: 'Equipe',
    priority: 'high',
    status: 'todo',
  },
  {
    id: 15,
    title: 'Negociar Plano de Contingência',
    description: 'Preparar pauta para reunião Celcoin sobre planos de contingência e aumento de crédito temporário (bolsão automático) em crises.',
    category: 'Fornecedores',
    assignee: 'Guilherme Pereira',
    priority: 'high',
    status: 'todo',
  },
  {
    id: 16,
    title: 'Cobrar JD (Idempotência)',
    description: 'Entrar em contato com a JD para tratar o risco crônico de falta de idempotência que gera duplicidade de pagamentos.',
    category: 'Fornecedores',
    assignee: 'Equipe',
    priority: 'high',
    status: 'todo',
  },
  {
    id: 17,
    title: 'Visibilidade da Fila de Estorno',
    description: 'Solicitar à Celcoin visibilidade/monitoramento ou Webhooks da fila de estorno deles, para não dependermos de olhar o saldo zerar.',
    category: 'Fornecedores',
    assignee: 'Ramon Lemos',
    priority: 'medium',
    status: 'todo',
  },
];

const categories = [
  { id: 'Todos', icon: FileText },
  { id: 'Arquitetura', icon: Server },
  { id: 'Observabilidade', icon: BarChart3 },
  { id: 'Produto', icon: Briefcase },
  { id: 'Fornecedores', icon: Handshake },
];

export default function ActionPlan() {
  const [actions, setActions] = useState(initialActions);
  const [activeTab, setActiveTab] = useState('Todos');

  const toggleStatus = (id) => {
    setActions(actions.map(action => {
      if (action.id === id) {
        return { ...action, status: action.status === 'todo' || action.status === 'in_progress' ? 'done' : 'todo' };
      }
      return action;
    }));
  };

  const filteredActions = activeTab === 'Todos' 
    ? actions 
    : actions.filter(a => a.category === activeTab);

  const stats = {
    total: actions.length,
    done: actions.filter(a => a.status === 'done').length,
    high: actions.filter(a => a.priority === 'high' && a.status !== 'done').length,
  };

  const getPriorityColors = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'low': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return <AlertCircle className="w-3 h-3 mr-1" />;
      case 'medium': return <ArrowUpCircle className="w-3 h-3 mr-1" />;
      case 'low': return <ArrowUpCircle className="w-3 h-3 mr-1 transform rotate-180" />;
      default: return null;
    }
  };

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'high': return 'Alta';
      case 'medium': return 'Média';
      case 'low': return 'Baixa';
      default: return 'Normal';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Dashboard */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Painel de Acionáveis</h1>
              <p className="text-slate-500 mt-2 text-lg">Próximos passos e resoluções do Post-mortem (04/05)</p>
            </div>
            
            {/* Quick Stats */}
            <div className="flex gap-4 w-full md:w-auto">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex-1 text-center">
                <div className="text-2xl font-bold text-slate-800">{stats.total}</div>
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mt-1">Total</div>
              </div>
              <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex-1 text-center">
                <div className="text-2xl font-bold text-red-600">{stats.high}</div>
                <div className="text-xs font-medium text-red-500 uppercase tracking-wider mt-1">Alta Prio</div>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex-1 text-center">
                <div className="text-2xl font-bold text-emerald-600">{stats.done}</div>
                <div className="text-xs font-medium text-emerald-500 uppercase tracking-wider mt-1">Concluídos</div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-8 flex overflow-x-auto pb-2 hide-scrollbar gap-2">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap
                    ${isActive 
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                >
                  <Icon className={`w-4 h-4 mr-2 ${isActive ? 'text-indigo-200' : 'text-slate-400'}`} />
                  {cat.id}
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs
                    ${isActive ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-100 text-slate-500'}
                  `}>
                    {cat.id === 'Todos' ? actions.length : actions.filter(a => a.category === cat.id).length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredActions.map((action) => {
            const isDone = action.status === 'done';
            return (
              <div 
                key={action.id} 
                className={`bg-white rounded-xl border transition-all duration-200 flex flex-col h-full
                  ${isDone ? 'border-emerald-200 bg-emerald-50/30 opacity-75' : 'border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-300'}`}
              >
                {/* Card Header */}
                <div className="p-5 border-b border-slate-100 flex justify-between items-start">
                  <div className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider flex items-center border ${getPriorityColors(action.priority)} ${isDone ? 'grayscale opacity-50' : ''}`}>
                    {getPriorityIcon(action.priority)}
                    {getPriorityLabel(action.priority)}
                  </div>
                  
                  <button 
                    onClick={() => toggleStatus(action.id)}
                    className="focus:outline-none transition-colors"
                    title={isDone ? "Marcar como pendente" : "Marcar como concluído"}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-300 hover:text-indigo-400" />
                    )}
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center text-xs font-medium text-indigo-600 mb-2">
                    {action.category}
                  </div>
                  <h3 className={`text-lg font-bold mb-3 ${isDone ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                    {action.title}
                  </h3>
                  <p className={`text-sm leading-relaxed flex-1 ${isDone ? 'text-slate-400' : 'text-slate-600'}`}>
                    {action.description}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 rounded-b-xl flex items-center justify-between">
                  <div className="flex items-center text-sm font-medium text-slate-700">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center mr-2 border border-indigo-200">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    {action.assignee}
                  </div>
                  {action.status === 'in_progress' && !isDone && (
                    <span className="flex items-center text-xs font-semibold text-amber-600 bg-amber-100 px-2 py-1 rounded-md">
                      <Clock className="w-3 h-3 mr-1" /> Em progresso
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        
        {filteredActions.length === 0 && (
          <div className="text-center py-20">
            <CheckCircle2 className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-600">Nenhum acionável encontrado nesta categoria.</h3>
          </div>
        )}

      </div>
    </div>
  );
}