# 🚀 PDI Quest — DevEx, Platform Engineering & SRE Journey

![Deploy Status](https://img.shields.io/github/actions/workflow/status/SEU-USUARIO/pdi-quest/deploy.yml?label=GitHub%20Pages%20CD&logo=github)
![Stack](https://img.shields.io/badge/Stack-React%20%7C%20Vite%20%7C%20TailwindCSS-blue?logo=react)
![Focus](https://img.shields.io/badge/Focus-Platform%20Engineering%20%26%20SRE-emerald?logo=kubernetes)
![Cycle](https://img.shields.io/badge/Ciclo-2026%2F2027%20(Rotation%20Prep)-purple)

> **Internal Developer Portal (IDP) pessoal & Plataforma Gamificada** desenvolvida para acompanhar, praticar e evidenciar minha jornada de 12 meses rumo à atuação como **Engenheira Júnior em DevEx / Platform Engineering** (Mentoria Técnica com Thalles Costa).

🔗 **Acesse a plataforma online:** `https://SEU-USUARIO.github.io/pdi-quest/` *(substitua `SEU-USUARIO` pelo seu handle do GitHub)*

---

## 🎯 Objetivo & Mentalidade de Engenharia

Este projeto nasceu da aplicação prática dos princípios de **Developer Experience (DevEx)**: substituir planilhas estáticas e anotações dispersas por uma interface única, interativa e automatizada (*self-service*). 

O foco da trilha não é apenas estudar ferramentas isoladas, mas construir:
- **Autonomia operacional** e capacidade investigativa (*troubleshooting*);
- **Visão sistêmica** de como o software sai do código e chega em produção com confiabilidade;
- **Redução de carga cognitiva** e atrito operacional por meio de automação e *Golden Paths*.

---

## ✨ Funcionalidades da Plataforma

1. **🗺️ Trilha Interativa Q4 (`rd-sre-stg-01`):** Sincronização das 35 entregas técnicas (GCP, GKE, Workloads Kubernetes, Observabilidade e SRE) com sistema de XP, patentes e validação de respostas.
2. **📟 Simulador Plantão SRE (`kubectl` Terminal):** Ambiente interativo de linha de comando para investigar incidentes reais (ex: `OOMKilled Exit Code 137`, `CrashLoopBackOff`, falhas de `Liveness/Readiness Probes` e `ImagePullBackOff`) antes de aplicar a mitigação.
3. **🔐 Cofre do Projeto Longitudinal:** Desbloqueio progressivo dos manifestos e configurações de produção da API longitudinal (`Dockerfile` non-root, `Deployment` com probes, `HPA`, `SLO` e template `Backstage`).
4. **🤖 Mentor IA Integrado:** Avaliação de raciocínio arquitetural, revisão de manifestos YAML e geração de cenários de diagnóstico.

---

## 🧭 Roadmap da Mentoria (12 Meses)

| Fase | Período | Pilares Técnicos | Entregas & Foco Prático |
| :--- | :--- | :--- | :--- |
| **Fase 1** | Mai – Jul 2026 | **Fundamentos Operacionais** | Linux, Git flow, Redes/APIs, Bash e pipelines iniciais de CI/CD. |
| **Fase 2** | Ago – Out 2026 | **Containers, K8s & Observabilidade** | Docker, GCP/GKE (`rd-stg-cluster-01`), Workloads, Probes, HPA, Logs e Métricas. |
| **Fase 3** | Nov 2026 – Jan 2027 | **Platform Engineering & DevEx** | Internal Developer Platforms (IDP), Golden Paths, Backstage, TechDocs e métricas DX. |
| **Fase 4** | Fev – Abr 2027 | **SRE, GitOps & Produção** | SLI/SLO/Error Budget, ArgoCD, mitigação de incidentes e Postmortems (RCA). |

---

## 🏗️ Arquitetura de Entrega (CI/CD & DevEx)

O repositório utiliza **Continuous Deployment (CD)** via **GitHub Actions** com princípio do menor privilégio (`permissions` explícitas):

```text
git push (main) ──▶ GitHub Actions (npm ci + vite build) ──▶ Upload Artifact ──▶ GitHub Pages