import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Terminal,
  ShieldAlert,
  CheckCircle2,
  Circle,
  Clock,
  Award,
  Flame,
  Cpu,
  Layers,
  BookOpen,
  Code2,
  Sparkles,
  ChevronRight,
  Play,
  RotateCcw,
  Copy,
  Check,
  Search,
  Send,
  Server,
  Activity,
  Lock,
  Unlock,
  AlertTriangle,
  X,
  Compass,
  FileCode,
  Zap,
  HelpCircle,
  ArrowUpRight
} from 'lucide-react';

// ============================================================================
// DADOS REAIS DO PDI Q4 (35 ITENS DA PLANILHA: OUTUBRO - DEZEMBRO 2026)
// ============================================================================
const INITIAL_PDI_TASKS = [
  // MÊS 1: OUTUBRO (GCP & GKE) - 10/10 Concluídos
  {
    id: '2001-01-01',
    month: 'Outubro',
    monthNum: 1,
    type: 'Teoria / Conceitual',
    title: 'Arquitetura GCP & Hierarquia de Recursos',
    details: 'Organização, Pastas, Projetos (rd-sre-stg-01), IAM, Service Accounts e Princípio do Menor Privilégio',
    domain: 'GCP Core & IAM',
    status: 'Concluído',
    dueDate: '2026-10-05',
    deliverable: 'Mapa mental da hierarquia GCP e papéis IAM',
    xp: 100,
    mentorNote: 'Dominar Service Accounts e IAM evita que desenvolvedores precisem de permissões de Owner/Editor nos clusters — pilar essencial de segurança em Platform Engineering.',
    challenge: 'Explique por que usar Workload Identity no GKE é superior a exportar chaves JSON de Service Accounts para dentro dos Pods.'
  },
  {
    id: '2002-01-01',
    month: 'Outubro',
    monthNum: 1,
    type: 'Teoria / Conceitual',
    title: 'Redes na GCP (VPC, Subnets & Firewall)',
    details: 'VPC Shared vs Standalone, Subnets regionais, Cloud NAT, Cloud Router e regras de Firewall',
    domain: 'GCP Networking',
    status: 'Concluído',
    dueDate: '2026-10-08',
    deliverable: 'Diagrama de tráfego de entrada e saída da VPC',
    xp: 100,
    mentorNote: 'Entender como um Pod privado acessa a internet via Cloud NAT sem expor IP público reduz drasticamente a superfície de ataque.',
    challenge: 'Como um cluster GKE privado baixa imagens externas sem possuir IPs públicos nos Nodes?'
  },
  {
    id: '2001-02-01',
    month: 'Outubro',
    monthNum: 1,
    type: 'Mão na Massa',
    title: 'Setup CLI & Autenticação GCP/K8s',
    details: 'Instalação e configuração de gcloud CLI, kubectl, kubectx/kubens e autenticação no projeto rd-sre-stg-01',
    domain: 'Developer Tooling',
    status: 'Concluído',
    dueDate: '2026-10-12',
    deliverable: 'Ambiente local configurado e validado via terminal',
    xp: 120,
    mentorNote: 'Ferramentas como kubectx e kubens eliminam o atrito diário e evitam o erro clássico de rodar comandos no cluster ou namespace errado.',
    challenge: 'Qual comando conecta seu kubeconfig local ao cluster rd-stg-cluster-01 na GCP?'
  },
  {
    id: '2003-01-01',
    month: 'Outubro',
    monthNum: 1,
    type: 'Teoria / Conceitual',
    title: 'Arquitetura Kubernetes & GKE',
    details: 'Control Plane (API Server, etcd, Scheduler, Controller Manager) vs Worker Nodes (kubelet, kube-proxy, containerd)',
    domain: 'GKE Architecture',
    status: 'Concluído',
    dueDate: '2026-10-15',
    deliverable: 'Resumo da comunicação entre Control Plane e Nodes',
    xp: 100,
    mentorNote: 'No GKE, o Google gerencia o Control Plane, mas entender o papel do kube-scheduler e do kubelet é o que permite diagnosticar Pods travados.',
    challenge: 'Qual componente do Control Plane decide em qual Node um novo Pod será executado?'
  },
  {
    id: '2004-01-01',
    month: 'Outubro',
    monthNum: 1,
    type: 'Teoria / Conceitual',
    title: 'GKE Autopilot vs Standard & Node Pools',
    details: 'Diferenças operacionais, autoscaling de nodes, Spot VMs, taints e tolerations',
    domain: 'GKE Operations',
    status: 'Concluído',
    dueDate: '2026-10-18',
    deliverable: 'Comparativo de custos e responsabilidade operacional',
    xp: 100,
    mentorNote: 'Autopilot reduz a carga cognitiva operacional para times enxutos, enquanto Standard dá controle fino para plataformas customizadas.',
    challenge: 'Quando vale a pena usar Node Pools com Spot VMs e como proteger workloads críticos deles?'
  },
  {
    id: '2002-02-01',
    month: 'Outubro',
    monthNum: 1,
    type: 'Mão na Massa',
    title: 'Acesso e Exploração do Cluster rd-stg-cluster-01',
    details: 'Inspeção de nodes, namespaces de sistema (kube-system), versões e capacidade computacional',
    domain: 'GKE Hands-on',
    status: 'Concluído',
    dueDate: '2026-10-21',
    deliverable: 'Relatório técnico do estado atual do cluster stg',
    xp: 130,
    mentorNote: 'Conhecer o baseline saudável do seu cluster antes de um incidente acontecer é regra de ouro em SRE.',
    challenge: 'Quais comandos você usa para verificar a saúde dos Nodes e o consumo atual de CPU/RAM do cluster?'
  },
  {
    id: '2005-01-01',
    month: 'Outubro',
    monthNum: 1,
    type: 'Teoria / Conceitual',
    title: 'Container Registry & Artifact Registry',
    details: 'Armazenamento de imagens Docker, tags imutáveis, vulnerability scanning e políticas de limpeza',
    domain: 'Supply Chain',
    status: 'Concluído',
    dueDate: '2026-10-24',
    deliverable: 'Boas práticas de versionamento de imagens',
    xp: 100,
    mentorNote: 'Nunca use a tag :latest em produção! Imutabilidade com SHA256 ou SemVer garante rollbacks previsíveis.',
    challenge: 'Por que usar :latest em um Deployment quebra a reprodutibilidade e dificulta rollbacks?'
  },
  {
    id: '2003-02-01',
    month: 'Outubro',
    monthNum: 1,
    type: 'Mão na Massa',
    title: 'Containerização da API (Projeto Longitudinal)',
    details: 'Criação de Dockerfile multi-stage otimizado, usuário non-root e build/push para Artifact Registry',
    domain: 'Containers & DX',
    status: 'Concluído',
    dueDate: '2026-10-27',
    deliverable: 'Imagem publicada no Artifact Registry < 100MB',
    xp: 150,
    mentorNote: 'Multi-stage builds aceleram o CI/CD e reduzem vulnerabilidades de segurança por remover compiladores da imagem final.',
    challenge: 'Quais duas vantagens imediatas de rodar o container com usuário non-root no Kubernetes?'
  },
  {
    id: '2006-01-01',
    month: 'Outubro',
    monthNum: 1,
    type: 'Teoria / Conceitual',
    title: 'Namespaces, RBAC & Governança Multi-tenant',
    details: 'Isolamento lógico, Roles, ClusterRoles, RoleBindings e ResourceQuotas por time/aplicação',
    domain: 'Platform Governance',
    status: 'Concluído',
    dueDate: '2026-10-29',
    deliverable: 'Matriz de permissões RBAC para devs vs SREs',
    xp: 100,
    mentorNote: 'Em uma Internal Developer Platform, cada squad ganha seu Namespace com ResourceQuota pré-configurada — self-service com guardrails.',
    challenge: 'Qual a diferença entre Role/RoleBinding e ClusterRole/ClusterRoleBinding?'
  },
  {
    id: '2000-03-01',
    month: 'Outubro',
    monthNum: 1,
    type: 'Marco / Entregável',
    title: 'MARCO MÊS 1: Cluster Mapeado & Imagem da API Pronta',
    details: 'Consolidação do acesso ao rd-stg-cluster-01, namespace criado e primeira imagem da API no registry',
    domain: 'Milestone M1',
    status: 'Concluído',
    dueDate: '2026-10-31',
    deliverable: 'Checklist Mês 1 validado com Mentor',
    xp: 250,
    mentorNote: 'Excelente fechamento do Mês 1! Você construiu a fundação operacional na GCP.',
    challenge: 'Marco concluído: sua imagem está pronta para ser orquestrada no GKE.'
  },

  // MÊS 2: NOVEMBRO (WORKLOADS & KUBERNETES) - 2 Concluídos, 2 Em Andamento, 8 Não Iniciados
  {
    id: '2001-01-02',
    month: 'Novembro',
    monthNum: 2,
    type: 'Teoria / Conceitual',
    title: 'Ciclo de Vida de Pods e Controladores K8s',
    details: 'Pods, Deployments, ReplicaSets, StatefulSets e DaemonSets em profundidade',
    domain: 'Workload Controllers',
    status: 'Concluído',
    dueDate: '2026-11-04',
    deliverable: 'Comparativo de casos de uso e persistência',
    xp: 120,
    mentorNote: 'Validado na mentoria! Deployments para workloads stateless (sua API), StatefulSets para bancos com identidade/disco único e DaemonSets para agentes por Node.',
    challenge: 'Concluído: Diferença entre Deployment, StatefulSet e DaemonSet dominada.'
  },
  {
    id: '2002-01-02',
    month: 'Novembro',
    monthNum: 2,
    type: 'Teoria / Conceitual',
    title: 'Gestão de Recursos: Requests vs Limits',
    details: 'Dimensionamento de CPU e Memória, QoS Classes (Guaranteed, Burstable, BestEffort)',
    domain: 'Resource Management',
    status: 'Concluído',
    dueDate: '2026-11-07',
    deliverable: 'Evitar problemas de OOMKilled e throttling',
    xp: 120,
    mentorNote: 'CPU é compressível (gera throttling/lentidão); Memória não é compressível (gera OOMKilled Exit Code 137).',
    challenge: 'Concluído: Dimensionamento e QoS Classes compreendidos.'
  },
  {
    id: '2003-01-02',
    month: 'Novembro',
    monthNum: 2,
    type: 'Teoria / Conceitual',
    title: 'Health Checks: Liveness, Readiness & Startup Probes',
    details: 'Mecanismos de recuperação de containers, grace periods e drains seguros na aplicação',
    domain: 'Container Lifecycle',
    status: 'Em Andamento',
    dueDate: '2026-11-10',
    deliverable: 'Padrões recomendados para APIs HTTP',
    xp: 140,
    mentorNote: 'MISSÃO ATUAL: Nunca coloque checagem de banco de dados na Liveness Probe (/livez), ou uma lentidão no banco reiniciará todos os Pods em cascata! Use Readiness (/readyz) para dependências.',
    challenge: 'Explique a diferença de ação do kubelet quando falha uma Readiness Probe versus uma Liveness Probe, e como o preStop + terminationGracePeriodSeconds evita erros 502 no deploy.'
  },
  {
    id: '2004-01-02',
    month: 'Novembro',
    monthNum: 2,
    type: 'Teoria / Conceitual',
    title: 'Services, Ingress & Networking no GKE',
    details: 'ClusterIP, NodePort, LoadBalancer, GKE Ingress Controller, DNS interno (CoreDNS) e NetworkPolicies',
    domain: 'K8s Networking',
    status: 'Em Andamento',
    dueDate: '2026-11-14',
    deliverable: 'Arquitetura de exposição segura da API',
    xp: 140,
    mentorNote: 'MISSÃO ATUAL: O Service conecta aos Pods via Label Selectors. Se uma letra da label divergir entre o Deployment e o Service, o Endpoints fica vazio e o Ingress retorna 502!',
    challenge: 'Como você diagnostica via kubectl se um Service realmente encontrou os Pods de destino da sua API?'
  },
  {
    id: '2001-02-02',
    month: 'Novembro',
    monthNum: 2,
    type: 'Mão na Massa',
    title: 'Manifestos Base da API (Deployment & Service)',
    details: 'Escrita declarativa de Deployment com probes, requests/limits e Service ClusterIP para a API longitudinal',
    domain: 'Manifest Authoring',
    status: 'Não Iniciado',
    dueDate: '2026-11-18',
    deliverable: 'Arquivos deployment.yaml e service.yaml versionados',
    xp: 160,
    mentorNote: 'Prática pura: aplique tudo que aprendeu em 2001-01-02, 2002-01-02 e 2003-01-02 nos manifestos reais da sua API.',
    challenge: 'Escreva um bloco YAML de readinessProbe HTTP na porta 8080 checando /readyz a cada 5 segundos.'
  },
  {
    id: '2005-01-02',
    month: 'Novembro',
    monthNum: 2,
    type: 'Teoria / Conceitual',
    title: 'Configuração & Segredos: ConfigMaps, Secrets & External Secrets',
    details: 'Injeção de variáveis de ambiente, montagem de volumes, Base64 vs criptografia real (GCP Secret Manager)',
    domain: 'Configuration & Security',
    status: 'Não Iniciado',
    dueDate: '2026-11-21',
    deliverable: 'Fluxo seguro de injeção de credenciais sem commit no Git',
    xp: 130,
    mentorNote: 'Secret padrão do Kubernetes é apenas codificado em Base64 (não criptografado!). Em plataformas maduras, integramos com GCP Secret Manager.',
    challenge: 'Por que nunca devemos commitar manifests de Kubernetes Secret com valores reais em repositórios Git?'
  },
  {
    id: '2002-02-02',
    month: 'Novembro',
    monthNum: 2,
    type: 'Mão na Massa',
    title: 'Parametrizando a API com ConfigMap & Secret',
    details: 'Separar configurações de ambiente (porta, log level) de segredos (API keys, DB URL) no cluster stg',
    domain: '12-Factor App',
    status: 'Não Iniciado',
    dueDate: '2026-11-23',
    deliverable: 'API consumindo envFrom de ConfigMap e Secret',
    xp: 150,
    mentorNote: 'Seguir o 12-Factor App permite promover exatamente a mesma imagem Docker de Staging para Produção mudando apenas a configuração.',
    challenge: 'Como você força um Deployment a recarregar variáveis atualizadas de um ConfigMap?'
  },
  {
    id: '2006-01-02',
    month: 'Novembro',
    monthNum: 2,
    type: 'Teoria / Conceitual',
    title: 'Autoscaling no Kubernetes: HPA, VPA & Cluster Autoscaler',
    details: 'Horizontal Pod Autoscaler (métricas de CPU/RAM/Custom), Vertical Pod Autoscaler e escalabilidade de Nodes',
    domain: 'Elasticity & Scaling',
    status: 'Não Iniciado',
    dueDate: '2026-11-25',
    deliverable: 'Estratégia de escalabilidade horizontal para APIs',
    xp: 130,
    mentorNote: 'Regra de ouro: o HPA só funciona se o container tiver `resources.requests` definidos! Sem request, o K8s não sabe calcular o percentual de uso.',
    challenge: 'O que acontece com o HPA se você esquecer de definir `resources.requests.cpu` no Pod?'
  },
  {
    id: '2003-02-02',
    month: 'Novembro',
    monthNum: 2,
    type: 'Mão na Massa',
    title: 'Configurando HPA & Teste de Carga na API',
    details: 'Criar HorizontalPodAutoscaler (min: 2, max: 6, targetCPU: 70%) e simular carga para observar scale-out',
    domain: 'Autoscaling Lab',
    status: 'Não Iniciado',
    dueDate: '2026-11-27',
    deliverable: 'Evidência do HPA escalando réplicas sob carga',
    xp: 170,
    mentorNote: 'Ter no mínimo 2 réplicas em produção garante alta disponibilidade mesmo durante atualizações ou falha de um Node.',
    challenge: 'Quais comandos você usa para acompanhar o HPA escalando os Pods em tempo real?'
  },
  {
    id: '2007-01-02',
    month: 'Novembro',
    monthNum: 2,
    type: 'Teoria / Conceitual',
    title: 'Estratégias de Deploy & Rollout Seguro',
    details: 'RollingUpdate (maxSurge, maxUnavailable), Recreate, Blue/Green e Canary Deployments',
    domain: 'Release Engineering',
    status: 'Não Iniciado',
    dueDate: '2026-11-28',
    deliverable: 'Parâmetros de RollingUpdate sem downtime',
    xp: 130,
    mentorNote: 'Configurar `maxUnavailable: 0` e `maxSurge: 1` garante que a capacidade total da API nunca caia durante um deploy.',
    challenge: 'Qual comando kubectl reverte imediatamente um Deployment para a revisão anterior saudável?'
  },
  {
    id: '2004-02-02',
    month: 'Novembro',
    monthNum: 2,
    type: 'Mão na Massa',
    title: 'Simulação de Rollout Quebrado & Rollback',
    details: 'Publicar imagem com bug proposital, observar proteção das Probes e executar kubectl rollout undo',
    domain: 'Resilience Lab',
    status: 'Não Iniciado',
    dueDate: '2026-11-29',
    deliverable: 'Log de rollout histórico e rollback executado com sucesso',
    xp: 160,
    mentorNote: 'Treinar rollback em ambiente controlado tira o pânico quando um incidente real acontecer às 3h da manhã.',
    challenge: 'Como verificar o histórico de revisões de um Deployment antes de fazer rollback?'
  },
  {
    id: '2000-03-02',
    month: 'Novembro',
    monthNum: 2,
    type: 'Marco / Entregável',
    title: 'BOSS MÊS 2: API em Produção no GKE com Auto-Healing & HPA',
    details: 'API longitudinal rodando no rd-stg-cluster-01 com Probes, ConfigMap/Secret, Ingress e HPA ativos',
    domain: 'Milestone M2',
    status: 'Não Iniciado',
    dueDate: '2026-11-30',
    deliverable: 'URL funcional da API + Manifestos completos validados',
    xp: 300,
    mentorNote: 'Grande marco da Fase 2! Sua aplicação agora vive e respira no Kubernetes com resiliência real.',
    challenge: 'Desbloqueia o pacote completo de manifestos K8s no Cofre do Projeto Longitudinal!'
  },

  // MÊS 3: DEZEMBRO (OBSERVABILIDADE, TROUBLESHOOTING & SRE) - 0/13
  {
    id: '2001-01-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Teoria / Conceitual',
    title: 'Os 3 Pilares da Observabilidade & Golden Signals',
    details: 'Logs estruturados, Métricas, Traces distribuídos e os 4 Sinais de Ouro do SRE (Latência, Tráfego, Erros, Saturação)',
    domain: 'Observability Core',
    status: 'Não Iniciado',
    dueDate: '2026-12-03',
    deliverable: 'Definição dos 4 Golden Signals aplicados à API',
    xp: 130,
    mentorNote: 'Monitoramento diz SE o sistema está quebrado; Observabilidade permite descobrir POR QUE ele quebrou sem precisar deployar código novo.',
    challenge: 'Cite os 4 Golden Signals do Google SRE e um exemplo prático de cada na sua API.'
  },
  {
    id: '2002-01-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Teoria / Conceitual',
    title: 'Cloud Logging & Cloud Monitoring no GKE',
    details: 'Coleta automática de stdout/stderr, Log Explorer queries, GKE Managed Prometheus e Dashboards',
    domain: 'GCP Observability',
    status: 'Não Iniciado',
    dueDate: '2026-12-06',
    deliverable: 'Queries salvas no Cloud Logging para filtrar erros 5xx',
    xp: 130,
    mentorNote: 'Logs em formato JSON estruturado (com trace_id, level, latency_ms) transformam horas de debug em segundos de filtro.',
    challenge: 'Por que aplicações em containers devem escrever logs em stdout/stderr em vez de arquivos locais no disco?'
  },
  {
    id: '2001-02-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Mão na Massa',
    title: 'Instrumentação & Dashboard da API no GKE',
    details: 'Expor endpoint /metrics (Prometheus) ou logs JSON na API e montar dashboard com Golden Signals',
    domain: 'Telemetry Lab',
    status: 'Não Iniciado',
    dueDate: '2026-12-09',
    deliverable: 'Dashboard operacional com latência p95, taxa de erro e CPU/Memória',
    xp: 170,
    mentorNote: 'Medir latência média engana! Sempre olhe para percentis (p95 e p99) para enxergar a dor real dos usuários.',
    challenge: 'Por que a latência p99 é muito mais reveladora que a latência média em APIs web?'
  },
  {
    id: '2003-01-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Teoria / Conceitual',
    title: 'Playbook de Troubleshooting Sistemático em K8s',
    details: 'Metodologia estruturada para Pending, ImagePullBackOff, CrashLoopBackOff, OOMKilled, CreateContainerConfigError e DNS',
    domain: 'Troubleshooting',
    status: 'Não Iniciado',
    dueDate: '2026-12-12',
    deliverable: 'Árvore de decisão de diagnóstico rápido',
    xp: 140,
    mentorNote: 'Engenheiros Júnior chutam causas; Engenheiros de Plataforma seguem evidências: Status -> Events -> Logs -> Rede/Recursos.',
    challenge: 'Qual a diferença de causa raiz entre `CrashLoopBackOff` e `CreateContainerConfigError`?'
  },
  {
    id: '2002-02-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Mão na Massa',
    title: 'Game Day: Caos Controlado & Debugging no Cluster',
    details: 'Diagnosticar e corrigir 4 falhas injetadas (OOMKilled, Secret ausente, Selector quebrado e Probe agressiva)',
    domain: 'Chaos & Debug Lab',
    status: 'Não Iniciado',
    dueDate: '2026-12-15',
    deliverable: 'Relatório de RCA (Root Cause Analysis) dos 4 cenários',
    xp: 200,
    mentorNote: 'Use o Simulador Plantão SRE aqui na plataforma para treinar esses 4 cenários antes de rodar no cluster!',
    challenge: 'Complete pelo menos 3 incidentes no Simulador Plantão SRE para dominar este módulo.'
  },
  {
    id: '2004-01-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Teoria / Conceitual',
    title: 'Fundamentos SRE: SLI, SLO, SLA & Error Budget',
    details: 'Como traduzir confiabilidade em métricas de negócio, calcular orçamento de erros e equilibrar velocidade vs estabilidade',
    domain: 'SRE Principles',
    status: 'Não Iniciado',
    dueDate: '2026-12-18',
    deliverable: 'Documento de definição de SLIs e SLOs da API',
    xp: 140,
    mentorNote: '100% de disponibilidade é a meta errada. O Error Budget cria um acordo objetivo entre Devs (querem lançar features) e SREs (querem estabilidade).',
    challenge: 'Se o SLO de disponibilidade mensal é 99.9%, quantos minutos de indisponibilidade (Error Budget) a API tem em 30 dias?'
  },
  {
    id: '2003-02-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Mão na Massa',
    title: 'Configurando Alertas Baseados em SLO & Burn Rate',
    details: 'Criar políticas de alerta no Cloud Monitoring que notificam apenas sintomas acionáveis (evitando fadiga de alerta)',
    domain: 'Alerting & SLOs',
    status: 'Não Iniciado',
    dueDate: '2026-12-20',
    deliverable: 'Alerta configurado + Runbook linkado na notificação',
    xp: 160,
    mentorNote: 'Todo alerta que acorda alguém precisa ser acionável e ter um link direto para um Runbook claro.',
    challenge: 'Por que alertar sobre "CPU em 85%" costuma gerar fadiga de alertas em comparação a alertar sobre "Taxa de erro > 1%"?'
  },
  {
    id: '2005-01-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Teoria / Conceitual',
    title: 'Gestão de Incidentes & Cultura Blameless Postmortem',
    details: 'Papéis (Incident Commander, Comms, Ops), mitigação rápida antes de RCA e escrita de postmortem sem culpa',
    domain: 'Incident Response',
    status: 'Não Iniciado',
    dueDate: '2026-12-22',
    deliverable: 'Template de Postmortem e Runbook de mitigação',
    xp: 130,
    mentorNote: 'Em cultura blameless, não perguntamos "quem quebrou?", mas "como nosso sistema/plataforma permitiu que um erro humano chegasse em produção?".',
    challenge: 'Por que a mitigação (ex: rollback) vem antes da investigação profunda da causa raiz durante um incidente ativo?'
  },
  {
    id: '2004-02-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Mão na Massa',
    title: 'Escrita de Postmortem Fictício & Runbook da API',
    details: 'Documentar um incidente completo com linha do tempo, impacto, causa raiz, lições aprendidas e ações preventivas',
    domain: 'SRE Documentation',
    status: 'Não Iniciado',
    dueDate: '2026-12-24',
    deliverable: 'Postmortem markdown completo no repositório da API',
    xp: 160,
    mentorNote: 'Comunicação técnica clara sob pressão é um dos critérios principais de avaliação da sua ementa de mentoria.',
    challenge: 'Quais são as 5 seções indispensáveis de um Postmortem de engenharia?'
  },
  {
    id: '2006-01-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Teoria / Conceitual',
    title: 'Ponte para Fase 3 & 4: Golden Paths, Backstage & GitOps',
    details: 'Como transformar os manifestos K8s, SLOs e observabilidade da API em um template self-service (ArgoCD + Backstage)',
    domain: 'Platform & DevEx Bridge',
    status: 'Não Iniciado',
    dueDate: '2026-12-27',
    deliverable: 'Desenho do Golden Path ideal para novos microsserviços',
    xp: 150,
    mentorNote: 'Aqui tudo se conecta: o que você fez manualmente neste trimestre vira o produto interno que você entregará aos desenvolvedores na Fase 3!',
    challenge: 'Como um Golden Path reduz a carga cognitiva de um desenvolvedor que precisa colocar uma nova API no ar?'
  },
  {
    id: '2005-02-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Mão na Massa',
    title: 'Empacotando o Golden Path (Helm/Kustomize + GitOps)',
    details: 'Estruturar manifestos parametrizados prontos para sincronização declarativa via ArgoCD',
    domain: 'GitOps & Templating',
    status: 'Não Iniciado',
    dueDate: '2026-12-29',
    deliverable: 'Chart/Overlay estruturado com valores padrão seguros',
    xp: 180,
    mentorNote: 'Abstrair complexidade sem esconder o que importa: o dev preenche apenas nome, imagem e porta; a plataforma injeta probes, limits e SLOs.',
    challenge: 'O que significa "Configuration Drift" no contexto de GitOps com ArgoCD?'
  },
  {
    id: '2007-01-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Teoria / Conceitual',
    title: 'Métricas DevEx (DORA & SPACE) & Revisão de Portfólio',
    details: 'Deployment Frequency, Lead Time for Changes, Change Failure Rate, MTTR e preparação para Rotation',
    domain: 'DevEx Strategy',
    status: 'Não Iniciado',
    dueDate: '2026-12-30',
    deliverable: 'Autoavaliação técnica baseada nos critérios da ementa',
    xp: 140,
    mentorNote: 'Métricas DORA provam com dados o valor do trabalho de Platform Engineering para o negócio.',
    challenge: 'Cite as 4 métricas DORA e como automação de CI/CD + GitOps impacta cada uma.'
  },
  {
    id: '2000-03-03',
    month: 'Dezembro',
    monthNum: 3,
    type: 'Marco / Entregável',
    title: 'BOSS FINAL Q4: Demo Completa & Prontidão para Rotation',
    details: 'Apresentação end-to-end da API rodando no GKE com Observabilidade, SLOs, Runbook e visão de Golden Path',
    domain: 'Milestone M3 / Final',
    status: 'Não Iniciado',
    dueDate: '2026-12-31',
    deliverable: 'Apresentação técnica e repositório portfólio concluído',
    xp: 400,
    mentorNote: 'Parabéns! Concluir este marco consolida sua base operacional para atuar como Júnior em DevEx / Platform Engineering.',
    challenge: 'Apresente sua arquitetura completa do código ao alerta em produção!'
  }
];

// ============================================================================
// CENÁRIOS DO SIMULADOR PLANTÃO SRE (TERMINAL INTERATIVO KUBECTL)
// ============================================================================
const INCIDENT_SCENARIOS = [
  {
    id: 'inc-01',
    pdiRef: '2003-01-02',
    severity: 'P1 — CRÍTICO',
    title: 'API Longitudinal em CrashLoopBackOff após pico no Banco',
    xpReward: 250,
    symptom: 'O alerta "API-High-Restart-Rate" disparou no namespace `api-longitudinal`. Os Pods estão reiniciando a cada 30 segundos, causando erro 503 intermitente para os clientes.',
    hint: 'Investigue o status dos pods, os eventos com `kubectl describe pod` e os logs do container anterior com `kubectl logs`.',
    commands: {
      'kubectl get pods': `NAME                                READY   STATUS             RESTARTS      AGE
api-longitudinal-7d9f8b6c4-k9x2p    0/1     CrashLoopBackOff   6 (24s ago)   5m
api-longitudinal-7d9f8b6c4-m4v8q    0/1     CrashLoopBackOff   6 (19s ago)   5m
postgres-db-0                       1/1     Running            0             14d`,
      'kubectl describe pod api-longitudinal-7d9f8b6c4-k9x2p': `Name:         api-longitudinal-7d9f8b6c4-k9x2p
Namespace:    api-longitudinal
Status:       Running
Containers:
  minha-api:
    Image:          us-central1-docker.pkg.dev/rd-sre-stg-01/apps/minha-api:v1.4.2
    Port:           8080/TCP
    State:          Waiting
      Reason:       CrashLoopBackOff
    Last State:     Terminated
      Reason:       Error
      Exit Code:    137
    Liveness:       http-get http://:8080/health-deep delay=5s timeout=1s period=5s #success=1 #failure=3
    Readiness:      http-get http://:8080/health-deep delay=5s timeout=1s period=5s #success=1 #failure=3
Events:
  Type     Reason     Age                   From               Message
  ----     ------     ----                  ----               -------
  Normal   Scheduled  5m                    default-scheduler  Successfully assigned api-longitudinal/api-longitudinal-7d9f8b6c4-k9x2p to gke-rd-stg-pool-1
  Normal   Pulled     2m (x5 over 5m)       kubelet            Container image already present on machine
  Warning  Unhealthy  1m (x15 over 4m40s)   kubelet            Liveness probe failed: Get "http://10.48.2.19:8080/health-deep": context deadline exceeded (Client.Timeout exceeded while awaiting headers)
  Normal   Killing    1m (x5 over 4m30s)    kubelet            Container minha-api failed liveness probe, will be restarted`,
      'kubectl logs api-longitudinal-7d9f8b6c4-k9x2p': `{"level":"info","msg":"Server listening on :8080","time":"2026-11-26T14:01:10Z"}
{"level":"warn","msg":"GET /health-deep - DB query SELECT pg_sleep(2) took 2140ms (pool saturated)","time":"2026-11-26T14:01:16Z"}
{"level":"warn","msg":"GET /health-deep - DB query took 2410ms","time":"2026-11-26T14:01:21Z"}
{"level":"info","msg":"Received SIGTERM, shutting down process...","time":"2026-11-26T14:01:26Z"}`,
      'kubectl get events': `LAST SEEN   TYPE      REASON      OBJECT                                  MESSAGE
1m          Warning   Unhealthy   pod/api-longitudinal-7d9f8b6c4-k9x2p    Liveness probe failed: context deadline exceeded
1m          Normal    Killing     pod/api-longitudinal-7d9f8b6c4-k9x2p    Container minha-api failed liveness probe, will be restarted`
    },
    options: [
      {
        id: 'opt-a',
        text: 'Aumentar a memória RAM do Pod para 4Gi e dobrar o número de réplicas para 10.',
        correct: false,
        feedback: 'Incorreto! O problema não é falta de memória. Aumentar réplicas vai gerar ainda mais conexões simultâneas no banco lento e piorar a cascata de reinicializações.'
      },
      {
        id: 'opt-b',
        text: 'Separar as probes: configurar Liveness (/livez) checando apenas o processo HTTP local (sem DB) e manter a checagem de dependências apenas na Readiness Probe (/readyz) com timeout adequado.',
        correct: true,
        feedback: 'Causa raiz eliminada com maestria! Como `/health-deep` consultava o banco lento, a Liveness Probe matava os Pods saudáveis em cascata. Separando `/livez` (processo) de `/readyz` (dependências), o K8s apenas tira o Pod do Service temporariamente sem reiniciá-lo.'
      },
      {
        id: 'opt-c',
        text: 'Remover todas as Health Checks (Liveness e Readiness) do Deployment para evitar reinicializações.',
        correct: false,
        feedback: 'Incorreto! Sem probes, o Kubernetes não detecta processos travados (deadlock) nem evita enviar tráfego para Pods que ainda estão iniciando.'
      }
    ]
  },
  {
    id: 'inc-02',
    pdiRef: '2002-01-02',
    severity: 'P1 — CRÍTICO',
    title: 'Processamento de Relatórios Derrubando API (Exit Code 137)',
    xpReward: 250,
    symptom: 'Sempre que um cliente exporta um CSV grande na API, a conexão cai abruptamente (`Empty reply from server`) e o Pod reinicia.',
    hint: 'Verifique `kubectl get pods`, `kubectl describe pod` (olhe o Last State / Reason) e `kubectl top pods`.',
    commands: {
      'kubectl get pods': `NAME                                READY   STATUS    RESTARTS      AGE
api-longitudinal-5c8b9d7f2-p2l9x    1/1     Running   4 (1m ago)    18m`,
      'kubectl describe pod api-longitudinal-5c8b9d7f2-p2l9x': `Name:         api-longitudinal-5c8b9d7f2-p2l9x
Namespace:    api-longitudinal
Containers:
  minha-api:
    Limits:
      cpu:     500m
      memory:  128Mi
    Requests:
      cpu:     250m
      memory:  128Mi
    State:          Running
    Last State:     Terminated
      Reason:       OOMKilled
      Exit Code:    137
Events:
  Type     Reason     Age                From     Message
  ----     ------     ----               ----     -------
  Warning  BackOff    2m (x3 over 10m)   kubelet  Back-off restarting failed container`,
      'kubectl top pods': `NAME                                CPU(cores)   MEMORY(bytes)
api-longitudinal-5c8b9d7f2-p2l9x    145m         126Mi`,
      'kubectl logs api-longitudinal-5c8b9d7f2-p2l9x --previous': `{"level":"info","msg":"Starting CSV export for 250.000 rows in memory buffer..."}
{"level":"info","msg":"Allocating slice buffer: 118MB..."}`
    },
    options: [
      {
        id: 'opt-a',
        text: 'Aumentar `resources.limits.memory` (ex: 512Mi) e otimizar o endpoint da API para fazer streaming do CSV em vez de carregar tudo na RAM.',
        correct: true,
        feedback: 'Diagnóstico perfeito! O Exit Code 137 + Reason `OOMKilled` prova que o container estourou o teto rígido de `128Mi` de RAM e foi morto pelo kernel Linux. Aumentar o limit e usar streaming resolve tanto na infraestrutura quanto na arquitetura.'
      },
      {
        id: 'opt-b',
        text: 'Aumentar apenas `resources.limits.cpu` para 2000m, pois o processamento do CSV está demorando muito.',
        correct: false,
        feedback: 'Incorreto! CPU é compressível e causa lentidão (throttling), nunca OOMKilled (Exit Code 137). O gargalo observado no describe e top pods é memória RAM (126Mi/128Mi).'
      },
      {
        id: 'opt-c',
        text: 'Aumentar o `initialDelaySeconds` da Liveness Probe para 60 segundos.',
        correct: false,
        feedback: 'Incorreto! O Pod não morreu na inicialização por probe; o kernel Linux matou o processo imediatamente ao ultrapassar 128Mi de RAM.'
      }
    ]
  },
  {
    id: 'inc-03',
    pdiRef: '2004-01-02',
    severity: 'P2 — ALTO',
    title: 'Erro 502 Bad Gateway no GKE Ingress após Refatoração',
    xpReward: 250,
    symptom: 'Os Pods da API estão `1/1 Running` com `0` restarts, mas qualquer requisição externa pela URL do Ingress retorna `502 Server Error / Bad Gateway`.',
    hint: 'Inspecione `kubectl get svc`, `kubectl get endpoints` e compare as labels com `kubectl get pods --show-labels`.',
    commands: {
      'kubectl get pods --show-labels': `NAME                                READY   STATUS    RESTARTS   AGE   LABELS
api-longitudinal-6f7d8c9b1-x8z1a    1/1     Running   0          12m   app=minha-api,tier=backend,version=v2`,
      'kubectl get svc': `NAME                TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)   AGE
api-service         ClusterIP   10.52.14.88     <none>        80/TCP    14d`,
      'kubectl describe svc api-service': `Name:              api-service
Namespace:         api-longitudinal
Labels:            app=minha-api
Selector:          app=minha-api-v1
Type:              ClusterIP
IP:                10.52.14.88
Port:              http  80/TCP
TargetPort:        8080/TCP
Endpoints:         <none>
Session Affinity:  None`,
      'kubectl get endpoints': `NAME          ENDPOINTS   AGE
api-service   <none>      14d`
    },
    options: [
      {
        id: 'opt-a',
        text: 'Reiniciar os Nodes do cluster GKE para limpar a tabela de roteamento do kube-proxy.',
        correct: false,
        feedback: 'Incorreto! Nunca reinicie Nodes sem investigar os objetos do K8s. O `kubectl get endpoints` já mostrou a causa exata.'
      },
      {
        id: 'opt-b',
        text: 'Corrigir o `spec.selector` do Service `api-service` de `app: minha-api-v1` para `app: minha-api` para casar com as labels dos Pods ativos.',
        correct: true,
        feedback: 'Na mosca! `Endpoints: <none>` é a assinatura clássica de descasamento de Label Selector. O Deployment atualizou a label dos Pods para `app=minha-api`, mas o Service ainda buscava `app=minha-api-v1`, deixando o Load Balancer sem destino.'
      },
      {
        id: 'opt-c',
        text: 'Mudar a porta do container de 8080 para 80 dentro do Dockerfile.',
        correct: false,
        feedback: 'Incorreto! O Service já mapeia corretamente `Port: 80 -> TargetPort: 8080`. O problema é que o Service não seleciona nenhum Pod (`Endpoints: <none>`).'
      }
    ]
  },
  {
    id: 'inc-04',
    pdiRef: '2006-01-03',
    severity: 'P2 — DEVEX / GITOPS',
    title: 'Configuration Drift & Alta Carga Cognitiva no Deploy',
    xpReward: 300,
    symptom: 'Um desenvolvedor alterou manualmente o número de réplicas e a imagem via `kubectl edit deployment` direto em produção para apagar um incêndio. Minutos depois, o ArgoCD reverteu tudo e derrubou a correção.',
    hint: 'Inspecione o status da aplicação no GitOps (`kubectl get application` / eventos) e pense sob a ótica de Platform Engineering & GitOps.',
    commands: {
      'kubectl get pods': `NAME                                READY   STATUS             RESTARTS   AGE
api-longitudinal-9a8b7c6d5-q1w2e    0/1     ImagePullBackOff   0          2m`,
      'kubectl describe pod api-longitudinal-9a8b7c6d5-q1w2e': `Events:
  Type     Reason     Age   From     Message
  ----     ------     ----  ----     -------
  Normal   Pulling    1m    kubelet  Pulling image "us-central1-docker.pkg.dev/rd-sre-stg-01/apps/minha-api:v1.5.0-broken"
  Warning  Failed     1m    kubelet  Failed to pull image: rpc error: code = NotFound: manifest unknown`,
      'kubectl get events': `LAST SEEN   TYPE     REASON            OBJECT                        MESSAGE
2m          Normal   SyncSuccessful    application/api-longitudinal  ArgoCD self-heal reverted manual kubectl edit drift to match Git commit 8f3a1c`
    },
    options: [
      {
        id: 'opt-a',
        text: 'Desativar permanentemente o ArgoCD e pedir para todos os desenvolvedores editarem YAMLs direto em produção com `kubectl edit`.',
        correct: false,
        feedback: 'Incorreto! Isso destrói a auditabilidade, gera snowflakes em produção e aumenta drasticamente a carga cognitiva e o risco operacional.'
      },
      {
        id: 'opt-b',
        text: 'Promover a correção via Pull Request / Revert no repositório Git (fonte única da verdade) e evoluir o Golden Path no Backstage para que deploys e rollbacks sejam self-service sem edição manual no cluster.',
        correct: true,
        feedback: 'Visão pura de Platform Engineering & GitOps! Em GitOps, o Git é a única fonte da verdade — o ArgoCD fez exatamente o trabalho dele ao corrigir o Drift. A solução estrutural é corrigir no Git e oferecer um Golden Path self-service seguro para os devs.'
      },
      {
        id: 'opt-c',
        text: 'Dar permissão de ClusterAdmin para todos os desenvolvedores.',
        correct: false,
        feedback: 'Incorreto! Mais permissão manual sem guardrails aumenta o atrito e a chance de incidentes graves.'
      }
    ]
  }
];

// ============================================================================
// DADOS DO ROADMAP DE 12 MESES (EMENTA.MD) & COFRE DO PROJETO LONGITUDINAL
// ============================================================================
const ROADMAP_PHASES = [
  {
    phase: 1,
    title: 'Fase 1 — Fundamentos Operacionais',
    period: 'Maio a Julho 2026',
    status: 'Concluída',
    progress: 100,
    goal: 'Construir base técnica sólida (Linux, Redes, Git e CI/CD inicial) para evitar aprendizado superficial.',
    topics: ['Linux & Filesystem/Processos', 'Git Flow, Rebase & Conflitos', 'HTTP/HTTPS, DNS, REST & YAML', 'Pipelines CI/CD Iniciais'],
    handsOn: 'Resolver conflitos Git, consumir APIs via curl, criar scripts bash e pipeline básico.'
  },
  {
    phase: 2,
    title: 'Fase 2 — Containers, Kubernetes e Observabilidade',
    period: 'Agosto a Outubro 2026 (+ Extensão Q4 GKE)',
    status: 'Em Foco Atual',
    progress: 68,
    goal: 'Entender como aplicações modernas executam em produção, deploy declarativo, observabilidade e troubleshooting.',
    topics: ['Docker Multi-stage & Registry', 'Pods, Deployments, Probes & HPA', 'Services, Ingress & ConfigMaps/Secrets', 'Logs, Métricas, Golden Signals & Debug'],
    handsOn: 'Containerizar API, deployar no GKE (rd-stg-cluster-01), investigar pods quebrados e criar dashboards.'
  },
  {
    phase: 3,
    title: 'Fase 3 — Platform Engineering & DevEx',
    period: 'Novembro 2026 a Janeiro 2027',
    status: 'Próxima Etapa',
    progress: 15,
    goal: 'Reduzir carga cognitiva e atrito operacional criando jornadas self-service e Golden Paths.',
    topics: ['Internal Developer Platform (IDP)', 'Carga Cognitiva & Self-Service', 'Golden Paths & Templates', 'Backstage (Catálogo, Scaffolder, TechDocs) & Métricas DX'],
    handsOn: 'Subir Backstage localmente, criar Software Template para APIs e mapear gargalos de DX.'
  },
  {
    phase: 4,
    title: 'Fase 4 — SRE, GitOps e Operação de Produção',
    period: 'Fevereiro a Abril 2027',
    status: 'Planejada',
    progress: 0,
    goal: 'Conectar confiabilidade, operação de produção real, automação GitOps e resposta a incidentes.',
    topics: ['SLI, SLO, SLA & Error Budget', 'GitOps com ArgoCD & Drift Detection', 'Gestão de Incidentes & Blameless Postmortem', 'Escalabilidade, Resiliência & Trade-offs'],
    handsOn: 'Criar fluxo GitOps completo, configurar SLOs, executar rollback e escrever Postmortem.'
  }
];

const LONGITUDINAL_ARTIFACTS = [
  {
    id: 'art-dockerfile',
    title: '1. Dockerfile Multi-Stage Seguro',
    unlockTaskId: '2003-02-01',
    phaseTag: 'Fase 2 • Outubro',
    filename: 'Dockerfile',
    description: 'Imagem otimizada (< 80MB), cache de dependências eficiente e execução com usuário non-root.',
    code: `# Stage 1: Build
FROM golang:1.22-alpine AS builder
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /api-server ./cmd/api

# Stage 2: Runtime Mínimo & Seguro
FROM gcr.io/distroless/static-debian12:nonroot
WORKDIR /
COPY --from=builder /api-server /api-server
USER nonroot:nonroot
EXPOSE 8080
ENTRYPOINT ["/api-server"]`
  },
  {
    id: 'art-deployment',
    title: '2. Deployment K8s com Probes & Limits',
    unlockTaskId: '2003-01-02',
    phaseTag: 'Fase 2 • Novembro (Missão Atual)',
    filename: 'k8s/deployment.yaml',
    description: 'Manifesto de produção com RollingUpdate sem downtime, QoS Burstable controlada e Health Checks separados.',
    code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-longitudinal
  namespace: api-longitudinal
  labels:
    app: minha-api
spec:
  replicas: 2
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 0
      maxSurge: 1
  selector:
    matchLabels:
      app: minha-api
  template:
    metadata:
      labels:
        app: minha-api
    spec:
      terminationGracePeriodSeconds: 30
      containers:
        - name: minha-api
          image: us-central1-docker.pkg.dev/rd-sre-stg-01/apps/minha-api:v1.0.0
          ports:
            - containerPort: 8080
          resources:
            requests:
              cpu: "250m"
              memory: "256Mi"
            limits:
              cpu: "500m"
              memory: "512Mi"
          startupProbe:
            httpGet:
              path: /livez
              port: 8080
            failureThreshold: 30
            periodSeconds: 2
          readinessProbe:
            httpGet:
              path: /readyz
              port: 8080
            periodSeconds: 5
            failureThreshold: 3
          livenessProbe:
            httpGet:
              path: /livez
              port: 8080
            periodSeconds: 10
            failureThreshold: 3
          lifecycle:
            preStop:
              exec:
                command: ["/bin/sh", "-c", "sleep 5"]`
  },
  {
    id: 'art-hpa',
    title: '3. Horizontal Pod Autoscaler (HPA)',
    unlockTaskId: '2003-02-02',
    phaseTag: 'Fase 2 • Novembro',
    filename: 'k8s/hpa.yaml',
    description: 'Escalabilidade horizontal automática baseada em utilização de CPU com proteção contra flapping.',
    code: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-longitudinal-hpa
  namespace: api-longitudinal
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api-longitudinal
  minReplicas: 2
  maxReplicas: 6
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70`
  },
  {
    id: 'art-slo',
    title: '4. Definição de SLO & Error Budget (SRE)',
    unlockTaskId: '2004-01-03',
    phaseTag: 'Fase 4 • Dezembro',
    filename: 'sre/slo-policy.yaml',
    description: 'Acordo objetivo de confiabilidade (99.9% disponibilidade, p95 < 250ms) para governar deploys.',
    code: `apiVersion: monitoring.googleapis.com/v1
kind: ServiceLevelObjective
metadata:
  name: api-availability-slo-99-9
spec:
  displayName: "99.9% Availability (Rolling 28d)"
  goal: 0.999
  rollingPeriod: 2419200s # 28 dias (Error Budget = 40.3 min)
  serviceLevelIndicator:
    requestBased:
      goodTotalRatio:
        goodServiceFilter: 'metric.type="loadbalancing.googleapis.com/https/request_count" AND metric.label.response_code_class="200"'
        totalServiceFilter: 'metric.type="loadbalancing.googleapis.com/https/request_count"'`
  },
  {
    id: 'art-backstage',
    title: '5. Golden Path Template (Backstage)',
    unlockTaskId: '2006-01-03',
    phaseTag: 'Fase 3 • Platform & DevEx',
    filename: 'backstage/template.yaml',
    description: 'Abstração self-service para desenvolvedores criarem novas APIs já com GKE, Probes, ArgoCD e SLOs.',
    code: `apiVersion: scaffolder.backstage.io/v1beta3
kind: Template
metadata:
  name: golden-path-go-api
  title: API REST Padrão (GKE + GitOps + Observabilidade)
  description: Cria repositório, Dockerfile non-root, manifestos K8s com Probes/HPA e pipeline ArgoCD.
spec:
  owner: platform-engineering
  type: service
  parameters:
    - title: Informações do Serviço
      required: [name, owner]
      properties:
        name:
          title: Nome da API
          type: string
        owner:
          title: Squad Responsável
          type: string
  steps:
    - id: fetch-base
      name: Gerar Repositório & Manifestos Golden Path
      action: fetch:template
      input:
        url: ./skeleton
        values:
          name: \${{ parameters.name }}
          owner: \${{ parameters.owner }}`
  }
];

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================
export default function App() {
  // Persistência em localStorage para o progresso real da Lis
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('pdi_quest_tasks_v1');
      return saved ? JSON.parse(saved) : INITIAL_PDI_TASKS;
    } catch {
      return INITIAL_PDI_TASKS;
    }
  });

  const [solvedIncidents, setSolvedIncidents] = useState(() => {
    try {
      const saved = localStorage.getItem('pdi_quest_incidents_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bonusXp, setBonusXp] = useState(() => {
    try {
      const saved = localStorage.getItem('pdi_quest_bonus_xp_v1');
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  const [activeTab, setActiveTab] = useState('trilha');
  const [selectedTask, setSelectedTask] = useState(null);
  const [challengeAnswer, setChallengeAnswer] = useState('');
  const [aiFeedback, setAiFeedback] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);

  // Filtros da Trilha
  const [monthFilter, setMonthFilter] = useState('Todos');
  const [statusFilter, setStatusFilter] = useState('Todos');

  // Toast Notification (Zero alert/confirm)
  const [toast, setToast] = useState(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Estado do Simulador Plantão SRE
  const [activeIncidentIdx, setActiveIncidentIdx] = useState(0);
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'system', text: 'Conectado ao cluster rd-stg-cluster-01 (projeto: rd-sre-stg-01).' },
    { type: 'system', text: 'Digite `help` ou clique nos comandos rápidos abaixo para investigar o incidente.' }
  ]);
  const [terminalInput, setTerminalInput] = useState('');
  const [selectedOption, setSelectedOption] = useState(null);
  const terminalEndRef = useRef(null);

  // Estado do Cofre Longitudinal
  const [copiedId, setCopiedId] = useState(null);

  // Estado do Mentor IA (Aba 4)
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'mentor',
      text: 'Olá, Lis! Bem-vinda ao seu Centro de Comando do PDI. Você está com 34.3% da planilha Q4 concluída (12/35 entregas) e atualmente focada nos itens `2003-01-02` (Health Checks) e `2004-01-02` (Services & Ingress). Quer gerar um desafio surpresa ou validar algum manifesto YAML da sua API?'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Salvar progresso
  useEffect(() => {
    try {
      localStorage.setItem('pdi_quest_tasks_v1', JSON.stringify(tasks));
      localStorage.setItem('pdi_quest_incidents_v1', JSON.stringify(solvedIncidents));
      localStorage.setItem('pdi_quest_bonus_xp_v1', String(bonusXp));
    } catch (e) {
      // ignore storage errors
    }
  }, [tasks, solvedIncidents, bonusXp]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalHistory]);

  const showToast = (message, xpGain = null) => {
    setToast({ message, xpGain });
    setTimeout(() => setToast(null), 3800);
  };

  // Cálculos de Gamificação & Métricas da Planilha
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'Concluído').length;
    const inProgress = tasks.filter((t) => t.status === 'Em Andamento').length;
    const notStarted = tasks.filter((t) => t.status === 'Não Iniciado').length;
    const pct = ((completed / total) * 100).toFixed(1);

    const taskXp = tasks
      .filter((t) => t.status === 'Concluído')
      .reduce((acc, t) => acc + t.xp, 0);
    const incidentXp = solvedIncidents.length * 250;
    const totalXp = taskXp + incidentXp + bonusXp;

    const level = Math.floor(totalXp / 500) + 1;
    const xpInCurrentLevel = totalXp % 500;
    const levelProgress = (xpInCurrentLevel / 500) * 100;

    let rank = 'Cloud Apprentice';
    if (totalXp >= 4500) rank = 'SRE & Platform Rotation Ready';
    else if (totalXp >= 3000) rank = 'Platform Builder (IDP & GitOps)';
    else if (totalXp >= 1500) rank = 'GKE Workload Specialist';
    else if (totalXp >= 1000) rank = 'GKE Operator';

    return {
      total,
      completed,
      inProgress,
      notStarted,
      pct,
      totalXp,
      level,
      xpInCurrentLevel,
      levelProgress,
      rank
    };
  }, [tasks, solvedIncidents, bonusXp]);

  // Chamada à API Gemini para Mentoria Dinâmica
  const callGeminiMentor = async (systemPrompt, userPrompt) => {
    const apiKey = '';
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{ parts: [{ text: userPrompt }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] }
    };

    const delays = [1000, 2000, 4000];
    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('API error');
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return text;
      } catch (err) {
        if (attempt === delays.length) {
          return 'O Mentor IA está offline no momento, mas sua resposta foi registrada! Dica prática: valide sempre se sua solução reduz a carga cognitiva do time e protege a disponibilidade em produção.';
        }
        await new Promise((r) => setTimeout(r, delays[attempt]));
      }
    }
  };

  // Alternar status da tarefa
  const updateTaskStatus = (taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          if (t.status !== 'Concluído' && newStatus === 'Concluído') {
            showToast(`Missão ${t.id} concluída!`, `+${t.xp} XP`);
          } else if (newStatus === 'Em Andamento') {
            showToast(`Missão ${t.id} iniciada!`);
          }
          return { ...t, status: newStatus };
        }
        return t;
      })
    );
    if (selectedTask && selectedTask.id === taskId) {
      setSelectedTask((prev) => ({ ...prev, status: newStatus }));
    }
  };

  // Avaliar resposta do desafio da tarefa com IA
  const handleEvaluateTaskChallenge = async () => {
    if (!challengeAnswer.trim() || !selectedTask) return;
    setIsEvaluating(true);
    setAiFeedback('');

    const sysPrompt = `Você é o Mentor DevEx & Platform Engineering da Lis Amaral (transição para nível Júnior em Platform/SRE, cluster GKE rd-stg-cluster-01). Avalie a resposta técnica dela de forma empática, direta e prática (máx 4 parágrafos curtos). Elogie o que acertou, corrija qualquer imprecisão técnica com clareza e conecte ao impacto em produção ou Developer Experience.`;
    const usrPrompt = `Tópico do PDI (${selectedTask.id}): ${selectedTask.title} (${selectedTask.details}).
Pergunta do Desafio: ${selectedTask.challenge}
Resposta da Lis: ${challengeAnswer}`;

    const feedback = await callGeminiMentor(sysPrompt, usrPrompt);
    setAiFeedback(feedback);
    setIsEvaluating(false);
    setBonusXp((prev) => prev + 50);
    showToast('Diagnóstico avaliado pelo Mentor IA!', '+50 XP');
  };

  // Resetar progresso
  const handleResetAll = () => {
    setTasks(INITIAL_PDI_TASKS);
    setSolvedIncidents([]);
    setBonusXp(0);
    localStorage.removeItem('pdi_quest_tasks_v1');
    localStorage.removeItem('pdi_quest_incidents_v1');
    localStorage.removeItem('pdi_quest_bonus_xp_v1');
    setShowResetConfirm(false);
    showToast('Progresso restaurado para o estado inicial da planilha (12/35).');
  };

  // Terminal SRE: Executar comando
  const currentIncident = INCIDENT_SCENARIOS[activeIncidentIdx];

  const runTerminalCommand = (rawCmd) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    const newEntries = [{ type: 'cmd', text: `lis@rd-stg-cluster-01:~$ ${cmd}` }];

    if (cmd === 'clear') {
      setTerminalHistory([]);
      setTerminalInput('');
      return;
    }

    if (cmd === 'help') {
      newEntries.push({
        type: 'output',
        text: `Comandos disponíveis neste cenário:\n${Object.keys(currentIncident.commands)
          .map((c) => `  • ${c}`)
          .join('\n')}\n  • clear (limpa o terminal)`
      });
    } else if (currentIncident.commands[cmd]) {
      newEntries.push({ type: 'output', text: currentIncident.commands[cmd] });
    } else {
      // Busca aproximada
      const matchedKey = Object.keys(currentIncident.commands).find(
        (k) => cmd.startsWith(k.split(' ')[0] + ' ' + k.split(' ')[1])
      );
      if (matchedKey) {
        newEntries.push({
          type: 'output',
          text: `[Dica CLI] Tente exatamente: ${matchedKey}\n\n${currentIncident.commands[matchedKey]}`
        });
      } else {
        newEntries.push({
          type: 'error',
          text: `bash: comando não encontrado ou sem saída relevante neste contexto. Digite 'help' para ver os comandos de investigação.`
        });
      }
    }

    setTerminalHistory((prev) => [...prev, ...newEntries]);
    setTerminalInput('');
  };

  const selectIncident = (idx) => {
    setActiveIncidentIdx(idx);
    setSelectedOption(null);
    setTerminalHistory([
      { type: 'system', text: `[ALERTA DISPARADO] ${INCIDENT_SCENARIOS[idx].title}` },
      { type: 'system', text: 'Use os comandos kubectl para investigar antes de aplicar a correção.' }
    ]);
  };

  const handleIncidentOption = (opt) => {
    setSelectedOption(opt);
    if (opt.correct && !solvedIncidents.includes(currentIncident.id)) {
      setSolvedIncidents((prev) => [...prev, currentIncident.id]);
      showToast(`Incidente ${currentIncident.id.toUpperCase()} mitigado!`, `+${currentIncident.xpReward} XP`);
    }
  };

  // Chat do Mentor IA (Aba 4)
  const handleSendChat = async (customPrompt = null) => {
    const msgToSend = customPrompt || chatInput;
    if (!msgToSend.trim() || isChatLoading) return;

    setChatMessages((prev) => [...prev, { role: 'user', text: msgToSend }]);
    if (!customPrompt) setChatInput('');
    setIsChatLoading(true);

    const sysPrompt = `Você é o "Mentor DevEx & Platform", especialista em Platform Engineering, DevEx, Kubernetes (GKE), SRE e CI/CD. Você mentora Lis Amaral em sua transição de 12 meses para nível Júnior.
Contexto atual da Lis:
- Cluster alvo: rd-stg-cluster-01 (projeto rd-sre-stg-01)
- Progresso Q4: ${stats.completed}/35 tarefas concluídas (${stats.pct}%), XP: ${stats.totalXp} (${stats.rank}).
- Foco atual: Health Checks (Liveness/Readiness/Startup Probes - 2003-01-02) e Services/Ingress (2004-01-02), evoluindo a API do Projeto Longitudinal.
Postura: Didática, empática, direta, usando listas e blocos de código quando útil. Sempre conecte ferramentas ao PORQUÊ (redução de carga cognitiva, resiliência, DX).`;

    const reply = await callGeminiMentor(sysPrompt, msgToSend);
    setChatMessages((prev) => [...prev, { role: 'mentor', text: reply }]);
    setIsChatLoading(false);
  };

  // Filtragem de Tarefas
  const filteredTasks = tasks.filter((t) => {
    const matchMonth = monthFilter === 'Todos' || t.month === monthFilter;
    const matchStatus = statusFilter === 'Todos' || t.status === statusFilter;
    return matchMonth && matchStatus;
  });

  const copyToClipboard = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    showToast('Manifesto copiado para a área de transferência!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 flex flex-col">
      {/* TOAST DE XP & FEEDBACK */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-slate-900 border border-emerald-500/50 shadow-2xl shadow-emerald-950/60 px-4 py-3 rounded-xl animate-bounce">
          <div className="bg-emerald-500/20 p-2 rounded-lg text-emerald-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-100">{toast.message}</p>
            {toast.xpGain && (
              <p className="text-xs font-mono font-bold text-emerald-400">{toast.xpGain}</p>
            )}
          </div>
        </div>
      )}

      {/* TOP COMMAND BAR (GAMIFICATION HUD) */}
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Identidade & Cluster */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-900/40">
                <Terminal className="w-5 h-5 text-slate-950 stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-bold text-base sm:text-lg tracking-tight text-white">
                    PDI Quest <span className="text-emerald-400 font-mono text-xs px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full">DevEx & Platform</span>
                  </h1>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono mt-0.5">
                  <span className="text-slate-200 font-semibold">Lis Amaral</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-cyan-400">
                    <Server className="w-3 h-3" /> rd-sre-stg-01
                  </span>
                  <span className="hidden sm:inline text-slate-600">|</span>
                  <span className="hidden sm:inline text-slate-400">gke: rd-stg-cluster-01</span>
                </div>
              </div>
            </div>

            {/* Botão Reset discreto no mobile */}
            <button
              onClick={() => setShowResetConfirm(true)}
              title="Resetar progresso para o estado inicial"
              className="lg:hidden p-2 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-900 transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* HUD de XP, Patente & Progresso Q4 */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-5 bg-slate-900/90 border border-slate-800 px-3.5 py-2 rounded-xl">
            {/* Patente */}
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Patente Atual</p>
                <p className="text-xs font-bold text-amber-300">{stats.rank}</p>
              </div>
            </div>

            <div className="h-7 w-px bg-slate-800 hidden sm:block" />

            {/* Barra de Nível & XP */}
            <div className="min-w-[130px] sm:min-w-[160px]">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-mono font-bold text-emerald-400">LVL {stats.level}</span>
                <span className="font-mono text-slate-300">{stats.totalXp} XP</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-500"
                  style={{ width: `${stats.levelProgress}%` }}
                />
              </div>
            </div>

            <div className="h-7 w-px bg-slate-800 hidden sm:block" />

            {/* Progresso Planilha Q4 */}
            <div className="flex items-center gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Planilha Q4</p>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-mono font-bold text-cyan-400">{stats.pct}%</span>
                  <span className="text-xs text-slate-400 font-mono">({stats.completed}/{stats.total})</span>
                </div>
              </div>

              <div className="flex items-center gap-1 bg-orange-500/10 border border-orange-500/30 text-orange-400 px-2 py-1 rounded-lg text-xs font-mono font-bold" title="Incidentes SRE Mitigados">
                <Flame className="w-3.5 h-3.5 fill-orange-400" />
                <span>{solvedIncidents.length}/4</span>
              </div>

              <button
                onClick={() => setShowResetConfirm(true)}
                title="Resetar progresso para o estado inicial"
                className="hidden lg:flex p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* NAVEGAÇÃO PRINCIPAL (4 ABAS) */}
        <nav className="max-w-7xl mx-auto px-4 flex overflow-x-auto no-scrollbar gap-1 border-t border-slate-800/50">
          {[
            { id: 'trilha', label: 'Trilha Q4 (Planilha PDI)', icon: Layers, badge: `${stats.completed}/${stats.total}` },
            { id: 'simulador', label: 'Simulador Plantão SRE', icon: Terminal, badge: `${solvedIncidents.length}/4` },
            { id: 'roadmap', label: 'Roadmap 12m & Cofre API', icon: Code2, badge: '4 Fases' },
            { id: 'mentor', label: 'Mentor IA (Desafio Dinâmico)', icon: Sparkles, badge: 'Gemini' }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 whitespace-nowrap transition-all ${
                  isActive
                    ? 'border-emerald-400 text-emerald-300 bg-emerald-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                    isActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* MODAL DE CONFIRMAÇÃO DE RESET */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 text-amber-400 mb-3">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="font-bold text-lg text-white">Resetar Progresso do PDI?</h3>
            </div>
            <p className="text-sm text-slate-300 mb-5 leading-relaxed">
              Isso restaurará as 35 tarefas ao status exato da planilha (12 Concluídas, 2 Em Andamento e 21 Não Iniciadas) e zerará os incidentes resolvidos no simulador.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 rounded-xl transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleResetAll}
                className="px-4 py-2 text-sm font-bold bg-rose-600 hover:bg-rose-500 text-white rounded-xl transition"
              >
                Confirmar Reset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {/* =====================================================================
            ABA 1: TRILHA Q4 (PLANILHA PDI INTERATIVA)
           ===================================================================== */}
        {activeTab === 'trilha' && (
          <div className="space-y-6">
            {/* Banner de Foco Atual (Pós-Férias) */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/40 border border-emerald-500/30 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    <Clock className="w-3.5 h-3.5" /> Missões Ativas (Novembro)
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Recesso 03/11–17/11 recalibrado</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  Próximas Entregas: <span className="text-emerald-400 font-mono">2003-01-02</span> (Health Checks) & <span className="text-cyan-400 font-mono">2004-01-02</span> (Services/Ingress)
                </h2>
                <p className="text-sm text-slate-300">
                  Clique em qualquer card abaixo para abrir o briefing técnico do Mentor DevEx, responder ao desafio prático e ganhar XP.
                </p>
              </div>
              <button
                onClick={() => {
                  const active = tasks.find((t) => t.id === '2003-01-02') || tasks[12];
                  setSelectedTask(active);
                  setChallengeAnswer('');
                  setAiFeedback('');
                }}
                className="shrink-0 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm px-5 py-3 rounded-xl shadow-lg shadow-emerald-900/40 transition"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>Continuar Missão 2003-01-02</span>
              </button>
            </div>

            {/* Cards de Resumo por Mês */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { m: 'Outubro', sub: 'GCP Core, IAM, VPC & Cluster Setup', color: 'emerald' },
                { m: 'Novembro', sub: 'Workloads K8s, Probes, Services & HPA', color: 'cyan' },
                { m: 'Dezembro', sub: 'Observabilidade, Troubleshooting & SRE', color: 'violet' }
              ].map((item) => {
                const mTasks = tasks.filter((t) => t.month === item.m);
                const mDone = mTasks.filter((t) => t.status === 'Concluído').length;
                const mPct = Math.round((mDone / mTasks.length) * 100);
                return (
                  <div
                    key={item.m}
                    onClick={() => setMonthFilter(monthFilter === item.m ? 'Todos' : item.m)}
                    className={`cursor-pointer rounded-2xl p-4 border transition-all ${
                      monthFilter === item.m
                        ? 'bg-slate-900 border-emerald-400 ring-1 ring-emerald-400/40'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-base text-white">{item.m} 2026</span>
                      <span className="font-mono text-xs font-bold text-emerald-400">
                        {mDone}/{mTasks.length} ({mPct}%)
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mb-3">{item.sub}</p>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-500"
                        style={{ width: `${mPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Filtros */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/50 p-3 rounded-xl border border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-400 mr-1">Mês:</span>
                {['Todos', 'Outubro', 'Novembro', 'Dezembro'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMonthFilter(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      monthFilter === m
                        ? 'bg-emerald-500 text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-400 mr-1">Status:</span>
                {['Todos', 'Em Andamento', 'Não Iniciado', 'Concluído'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      statusFilter === st
                        ? 'bg-cyan-500 text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid de Cards das Missões */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTasks.map((task) => {
                const isDone = task.status === 'Concluído';
                const isActive = task.status === 'Em Andamento';
                const isBoss = task.type === 'Marco / Entregável';

                return (
                  <div
                    key={task.id}
                    onClick={() => {
                      setSelectedTask(task);
                      setChallengeAnswer('');
                      setAiFeedback('');
                    }}
                    className={`group cursor-pointer rounded-2xl p-4 border flex flex-col justify-between transition-all hover:-translate-y-0.5 ${
                      isBoss
                        ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 border-amber-500/40 hover:border-amber-400'
                        : isActive
                        ? 'bg-slate-900 border-cyan-500/60 shadow-lg shadow-cyan-950/30 hover:border-cyan-400'
                        : isDone
                        ? 'bg-slate-900/40 border-emerald-500/20 hover:border-emerald-500/50'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div>
                      {/* Top badges */}
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                          {task.id}
                        </span>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                            isDone
                              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                              : isActive
                              ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 animate-pulse'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : isActive ? (
                            <Clock className="w-3 h-3" />
                          ) : (
                            <Circle className="w-3 h-3" />
                          )}
                          {task.status}
                        </span>
                      </div>

                      {/* Tipo & Mês */}
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-1.5">
                        <span className="font-semibold text-slate-300">{task.month}</span>
                        <span>•</span>
                        <span
                          className={
                            isBoss
                              ? 'text-amber-400 font-bold'
                              : task.type === 'Mão na Massa'
                              ? 'text-emerald-400 font-medium'
                              : 'text-violet-400 font-medium'
                          }
                        >
                          {task.type}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-emerald-300 transition mb-2 leading-snug">
                        {task.title}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-2 mb-3 leading-relaxed">
                        {task.details}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                      <span className="font-mono text-slate-400 truncate max-w-[65%]">
                        {task.domain}
                      </span>
                      <span className="font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                        +{task.xp} XP
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =====================================================================
            ABA 2: SIMULADOR PLANTÃO SRE (TERMINAL INTERATIVO KUBECTL)
           ===================================================================== */}
        {activeTab === 'simulador' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Lista de Incidentes */}
            <div className="lg:col-span-4 space-y-3">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-sm mb-1">
                  <ShieldAlert className="w-5 h-5" />
                  <span>Fila de Incidentes (On-Call)</span>
                </div>
                <p className="text-xs text-slate-400 mb-4">
                  Investigue as evidências no terminal `kubectl` antes de aplicar o RCA. Cada incidente mitigado rende +250 XP.
                </p>

                <div className="space-y-2.5">
                  {INCIDENT_SCENARIOS.map((inc, idx) => {
                    const isSolved = solvedIncidents.includes(inc.id);
                    const isCurrent = activeIncidentIdx === idx;
                    return (
                      <button
                        key={inc.id}
                        onClick={() => selectIncident(idx)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                          isCurrent
                            ? 'bg-slate-800/90 border-emerald-400 shadow-md'
                            : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/15 text-rose-400 border border-rose-500/30">
                            {inc.severity}
                          </span>
                          {isSolved ? (
                            <span className="flex items-center gap-1 text-xs font-mono font-bold text-emerald-400">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Mitigado
                            </span>
                          ) : (
                            <span className="text-xs font-mono text-slate-400">+{inc.xpReward} XP</span>
                          )}
                        </div>
                        <p className="text-sm font-bold text-white leading-snug mt-1">{inc.title}</p>
                        <p className="text-[11px] font-mono text-cyan-400 mt-1">Ref PDI: {inc.pdiRef}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Console de Investigação & Mitigação */}
            <div className="lg:col-span-8 space-y-4">
              {/* Briefing do Incidente */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-rose-400 font-bold uppercase">
                    Incidente Ativo • Ref PDI {currentIncident.pdiRef}
                  </span>
                  <span className="text-xs font-mono text-slate-400">Namespace: api-longitudinal</span>
                </div>
                <h2 className="text-lg font-bold text-white mb-2">{currentIncident.title}</h2>
                <p className="text-sm text-slate-300 bg-slate-950/80 border border-slate-800 p-3.5 rounded-xl leading-relaxed">
                  <strong className="text-amber-400">Sintoma Reportado:</strong> {currentIncident.symptom}
                </p>
              </div>

              {/* Terminal Kubectl Simulado */}
              <div className="bg-black border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-xs font-mono text-slate-400">
                      kubectl — rd-stg-cluster-01 (api-longitudinal)
                    </span>
                  </div>
                  <button
                    onClick={() => setTerminalHistory([])}
                    className="text-xs font-mono text-slate-400 hover:text-white"
                  >
                    clear
                  </button>
                </div>

                {/* Comandos Rápidos Clicáveis */}
                <div className="bg-slate-950 px-3 py-2 border-b border-slate-800/80 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-mono text-slate-500 mr-1">Comandos Rápidos:</span>
                  {Object.keys(currentIncident.commands).map((cmd) => (
                    <button
                      key={cmd}
                      onClick={() => runTerminalCommand(cmd)}
                      className="text-[11px] font-mono bg-slate-900 hover:bg-emerald-950 text-emerald-400 border border-slate-800 hover:border-emerald-500/40 px-2.5 py-1 rounded-lg transition"
                    >
                      $ {cmd}
                    </button>
                  ))}
                </div>

                {/* Saída do Terminal */}
                <div className="p-4 h-64 overflow-y-auto font-mono text-xs space-y-2.5">
                  {terminalHistory.map((item, i) => (
                    <div
                      key={i}
                      className={`whitespace-pre-wrap leading-relaxed ${
                        item.type === 'cmd'
                          ? 'text-emerald-400 font-bold'
                          : item.type === 'error'
                          ? 'text-rose-400'
                          : item.type === 'system'
                          ? 'text-cyan-400'
                          : 'text-slate-300'
                      }`}
                    >
                      {item.text}
                    </div>
                  ))}
                  <div ref={terminalEndRef} />
                </div>

                {/* Input CLI */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runTerminalCommand(terminalInput);
                  }}
                  className="border-t border-slate-800 bg-slate-950 px-4 py-2.5 flex items-center gap-2"
                >
                  <span className="font-mono text-xs text-emerald-400 font-bold">$</span>
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    placeholder="Digite um comando kubectl (ex: kubectl get pods) ou 'help'..."
                    className="flex-1 bg-transparent text-xs font-mono text-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="text-xs font-mono bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 px-3 py-1 rounded-lg"
                  >
                    Executar
                  </button>
                </form>
              </div>

              {/* Ação de Mitigação / RCA */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="font-bold text-sm text-white mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Qual ação definitiva mitiga a causa raiz deste incidente?</span>
                </h3>
                <div className="space-y-2.5">
                  {currentIncident.options.map((opt) => {
                    const isPicked = selectedOption?.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleIncidentOption(opt)}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition ${
                          isPicked
                            ? opt.correct
                              ? 'bg-emerald-950/60 border-emerald-500 text-emerald-100'
                              : 'bg-rose-950/60 border-rose-500 text-rose-100'
                            : 'bg-slate-950/70 border-slate-800 hover:border-slate-600 text-slate-200'
                        }`}
                      >
                        {opt.text}
                      </button>
                    );
                  })}
                </div>

                {selectedOption && (
                  <div
                    className={`mt-4 p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                      selectedOption.correct
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
                        : 'bg-rose-500/10 border-rose-500/40 text-rose-200'
                    }`}
                  >
                    <strong className="block mb-1 font-bold">
                      {selectedOption.correct ? '✅ Mitigação Aprovada pelo Mentor SRE:' : '❌ Atenção na Análise:'}
                    </strong>
                    {selectedOption.feedback}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            ABA 3: ROADMAP 12 MESES (EMENTA) & COFRE DO PROJETO LONGITUDINAL
           ===================================================================== */}
        {activeTab === 'roadmap' && (
          <div className="space-y-8">
            {/* 4 Fases da Ementa */}
            <div>
              <div className="mb-4">
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  Roadmap de Transição (12 Meses) — DevEx & Platform Engineering
                </h2>
                <p className="text-sm text-slate-400">
                  Jornada estruturada para construir autonomia operacional, capacidade investigativa e visão sistêmica de plataformas.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ROADMAP_PHASES.map((ph) => (
                  <div
                    key={ph.phase}
                    className={`rounded-2xl p-5 border ${
                      ph.phase === 2
                        ? 'bg-slate-900 border-emerald-500/50 shadow-lg shadow-emerald-950/20'
                        : 'bg-slate-900/60 border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-cyan-400 font-bold">{ph.period}</span>
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          ph.status === 'Concluída'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : ph.status === 'Em Foco Atual'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {ph.status}
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-white mb-1">{ph.title}</h3>
                    <p className="text-xs text-slate-300 mb-3 leading-relaxed">{ph.goal}</p>

                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {ph.topics.map((tp) => (
                        <span
                          key={tp}
                          className="text-[11px] bg-slate-950 border border-slate-800 text-slate-300 px-2.5 py-1 rounded-lg"
                        >
                          {tp}
                        </span>
                      ))}
                    </div>

                    <div className="text-xs text-slate-400 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80">
                      <strong className="text-emerald-400">Hands-on Esperado:</strong> {ph.handsOn}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cofre do Projeto Longitudinal */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <FileCode className="w-5 h-5 text-emerald-400" />
                    <span>Cofre do Projeto Longitudinal (Sua API em Produção)</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Conclua as missões correspondentes na Trilha Q4 para desbloquear os artefatos reais da sua API e copiá-los para o seu repositório.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {LONGITUDINAL_ARTIFACTS.map((art) => {
                  const reqTask = tasks.find((t) => t.id === art.unlockTaskId);
                  const isUnlocked = reqTask?.status === 'Concluído';

                  return (
                    <div
                      key={art.id}
                      className={`rounded-xl border overflow-hidden ${
                        isUnlocked
                          ? 'bg-slate-950 border-emerald-500/30'
                          : 'bg-slate-950/40 border-slate-800'
                      }`}
                    >
                      <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div
                            className={`p-2 rounded-lg mt-0.5 ${
                              isUnlocked
                                ? 'bg-emerald-500/15 text-emerald-400'
                                : 'bg-slate-800 text-slate-500'
                            }`}
                          >
                            {isUnlocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-bold text-sm text-white">{art.title}</h4>
                              <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                                {art.filename}
                              </span>
                              <span className="text-[11px] text-slate-400">{art.phaseTag}</span>
                            </div>
                            <p className="text-xs text-slate-400 mt-1">{art.description}</p>
                          </div>
                        </div>

                        {isUnlocked ? (
                          <button
                            onClick={() => copyToClipboard(art.id, art.code)}
                            className="shrink-0 flex items-center gap-1.5 text-xs font-mono bg-slate-800 hover:bg-slate-700 text-emerald-300 px-3 py-2 rounded-lg border border-slate-700 transition"
                          >
                            {copiedId === art.id ? (
                              <>
                                <Check className="w-3.5 h-3.5" /> Copiado
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" /> Copiar YAML
                              </>
                            )}
                          </button>
                        ) : (
                          <span className="shrink-0 text-xs font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg">
                            Conclua {art.unlockTaskId} para desbloquear
                          </span>
                        )}
                      </div>

                      {isUnlocked && (
                        <pre className="p-4 bg-black/80 border-t border-slate-800/80 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
                          <code>{art.code}</code>
                        </pre>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            ABA 4: MENTOR IA (DESAFIO DINÂMICO & REVISÃO TÉCNICA)
           ===================================================================== */}
        {activeTab === 'mentor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Atalhos de Mentoria */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="font-bold text-base text-white flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-emerald-400" />
                  <span>Gerador de Desafios & Revisão</span>
                </h3>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                  Use o Mentor IA conectado ao seu PDI para simular entrevistas de Rotation, revisar manifestos YAML ou testar seu raciocínio SRE.
                </p>

                <div className="space-y-2">
                  {[
                    {
                      label: '🎯 Desafio Relâmpago: Probes & Graceful Shutdown',
                      prompt:
                        'Me faça uma pergunta prática de cenário real sobre Liveness, Readiness e Startup Probes (item 2003-01-02 do meu PDI) para eu responder e testar meu raciocínio antes de concluir a tarefa.'
                    },
                    {
                      label: '🌐 Cenário GKE: Services, Ingress & CoreDNS',
                      prompt:
                        'Crie um desafio prático sobre Services, Ingress e DNS interno no GKE (item 2004-01-02) aplicado à minha API longitudinal.'
                    },
                    {
                      label: '🚀 Visão Platform Engineering: Golden Path',
                      prompt:
                        'Explique como transformar o Deployment + Probes + HPA da minha API em um Golden Path no Backstage (Fase 3) e como isso reduz a carga cognitiva dos desenvolvedores.'
                    },
                    {
                      label: '🔥 Simulado de Entrevista para Rotation Júnior',
                      prompt:
                        'Faça uma pergunta comportamental-técnica estilo entrevista de Rotation Júnior em Platform Engineering/SRE avaliando minha capacidade de troubleshooting e comunicação em incidentes.'
                    }
                  ].map((btn, i) => (
                    <button
                      key={i}
                      onClick={() => handleSendChat(btn.prompt)}
                      disabled={isChatLoading}
                      className="w-full text-left p-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 text-xs text-slate-200 transition flex items-center justify-between gap-2"
                    >
                      <span>{btn.label}</span>
                      <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Janela de Chat com Mentor */}
            <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-[560px]">
              <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-bold text-sm text-white">Mentor DevEx & Platform Eng</span>
                </div>
                <span className="text-xs font-mono text-slate-400">Contexto: PDI Q4 + Ementa 12m</span>
              </div>

              <div className="flex-1 p-5 overflow-y-auto space-y-4">
                {chatMessages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                        m.role === 'user'
                          ? 'bg-emerald-600 text-white font-medium'
                          : 'bg-slate-950 border border-slate-800 text-slate-200'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
                {isChatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-xs font-mono text-emerald-400 animate-pulse">
                      Analisando contexto do PDI e formulando resposta técnica...
                    </div>
                  </div>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendChat();
                }}
                className="p-3.5 border-t border-slate-800 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Cole seu YAML, responda um desafio ou tire uma dúvida sobre GKE/SRE..."
                  className="flex-1 bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isChatLoading || !chatInput.trim()}
                  className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 text-xs sm:text-sm transition"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* =====================================================================
          DRAWER LATERAL DE DETALHES DA MISSÃO (TASK BRIEFING & CHECK-IN)
         ===================================================================== */}
      {selectedTask && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end">
          <div className="bg-slate-900 border-l border-slate-800 w-full max-w-xl h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl">
            <div className="space-y-5">
              {/* Header Drawer */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-slate-800 text-emerald-400 border border-slate-700">
                      {selectedTask.id}
                    </span>
                    <span className="text-xs text-slate-400">
                      {selectedTask.month} • Prazo Planilha: {selectedTask.dueDate}
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-white">{selectedTask.title}</h2>
                </div>
                <button
                  onClick={() => setSelectedTask(null)}
                  className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Escopo & Entregável */}
              <div className="space-y-3">
                <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Escopo Técnico
                  </p>
                  <p className="text-sm text-slate-200 leading-relaxed">{selectedTask.details}</p>
                </div>

                <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
                      Entregável Esperado na Planilha
                    </p>
                    <p className="text-sm font-medium text-cyan-300">{selectedTask.deliverable}</p>
                  </div>
                  <span className="font-mono text-sm font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                    +{selectedTask.xp} XP
                  </span>
                </div>
              </div>

              {/* Visão Mentor DevEx */}
              <div className="bg-emerald-950/30 border border-emerald-500/30 p-4 rounded-xl">
                <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Compass className="w-4 h-4" /> Visão Platform Engineering & DX
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {selectedTask.mentorNote}
                </p>
              </div>

              {/* Desafio Prático com Avaliação IA */}
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-3">
                <p className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Terminal className="w-4 h-4" /> Checkpoint de Raciocínio Prático
                </p>
                <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
                  {selectedTask.challenge}
                </p>

                <textarea
                  rows={3}
                  value={challengeAnswer}
                  onChange={(e) => setChallengeAnswer(e.target.value)}
                  placeholder="Escreva sua resposta técnica ou comando kubectl aqui para validar com o Mentor IA (+50 XP bônus)..."
                  className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl p-3 text-xs sm:text-sm text-white focus:outline-none"
                />

                <button
                  onClick={handleEvaluateTaskChallenge}
                  disabled={isEvaluating || !challengeAnswer.trim()}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-emerald-300 border border-emerald-500/30 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {isEvaluating ? 'Avaliando resposta...' : 'Validar Resposta com Mentor IA (+50 XP)'}
                  </span>
                </button>

                {aiFeedback && (
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-cyan-500/30 text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
                    {aiFeedback}
                  </div>
                )}
              </div>
            </div>

            {/* Ações de Status da Planilha */}
            <div className="pt-5 mt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {selectedTask.status !== 'Em Andamento' && selectedTask.status !== 'Concluído' && (
                  <button
                    onClick={() => updateTaskStatus(selectedTask.id, 'Em Andamento')}
                    className="px-4 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-semibold text-xs sm:text-sm transition"
                  >
                    Marcar Em Andamento
                  </button>
                )}
                {selectedTask.status === 'Concluído' && (
                  <button
                    onClick={() => updateTaskStatus(selectedTask.id, 'Em Andamento')}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition"
                  >
                    Reabrir Missão
                  </button>
                )}
              </div>

              {selectedTask.status !== 'Concluído' ? (
                <button
                  onClick={() => updateTaskStatus(selectedTask.id, 'Concluído')}
                  className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Concluir Missão (+{selectedTask.xp} XP)</span>
                </button>
              ) : (
                <span className="px-4 py-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Missão Concluída!
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}