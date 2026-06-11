---
name: diagnosticar-lead
description: >
  Analisa um potencial cliente a partir de contexto coletado, site, redes,
  Google Meu Negocio, reputacao, anuncios, SEO local e materiais enviados.
  Gera diagnostico comercial, oportunidades, gargalos e uma proposta inicial
  de oferta. Use quando o usuario disser "diagnosticar lead", "analisar essa
  clinica", "mapear gargalos", "preparar proposta", "potencial cliente",
  "auditoria da empresa" ou /diagnosticar-lead.
---

# /diagnosticar-lead - Diagnostico de potencial cliente

Skill para transformar informacoes soltas sobre uma empresa em diagnostico,
prioridades e proposta. Ideal para clinicas, negocios locais e prestadores de
servico que dependem de Google, reputacao, WhatsApp, site e trafego pago.

## Dependencias

- Contexto do seu negocio: `_memoria/empresa.md`
- Tom e estilo: `_memoria/preferencias.md`
- Estrategia atual: `_memoria/estrategia.md`
- Dados do lead: `prospectos/<nome>/`, `dados/` ou informacoes coladas no chat
- Quando necessario, pesquisa atual via web para site, Google, concorrentes e mercado

## Workflow

### Passo 1 - Organizar o lead

Se ainda nao existir pasta, criar:

```text
prospectos/<slug-do-lead>/
  briefing.md
  diagnostico.md
  proposta.md
  site/
```

Registrar em `briefing.md`:

- Nome da empresa
- Segmento
- Cidade/regiao
- Site e redes conhecidas
- Fonte do lead
- O que ja foi observado
- Hipoteses iniciais
- Pendencias de informacao

### Passo 2 - Coletar evidencias

Analisar o que estiver disponivel:

- Site atual: clareza da oferta, CTA, WhatsApp, velocidade percebida, mobile,
  estrutura de paginas, prova social e formularios.
- Google Meu Negocio: categoria, fotos, avaliacoes, respostas, posts,
  horarios, servicos, descricao e consistencia NAP.
- SEO local: termos provaveis, paginas necessarias, concorrentes locais,
  conteudo existente e lacunas.
- Reputacao: reviews, reclamacoes, depoimentos, antes/depois quando aplicavel.
- Redes sociais: frequencia, clareza, tipo de conteudo, CTA e consistencia.
- Anuncios: sinais de trafego pago, landing pages, criativos e tracking.
- Jornada comercial: como o lead chega, para onde e enviado, o que trava a
  conversao, como o dono mede resultado.

Separar:

- **Fato observado:** tem evidencia direta.
- **Inferencia:** faz sentido, mas precisa validar.
- **Pergunta aberta:** depende do dono ou de acesso a ferramenta.

### Passo 3 - Diagnostico

Gerar `diagnostico.md` com:

```markdown
# Diagnostico - [Nome do lead]

## Resumo executivo
[3-5 paragrafos: situacao atual, gargalo principal e oportunidade]

## Evidencias observadas
| Area | Evidencia | Impacto provavel |
|------|-----------|------------------|

## Gargalos prioritarios
1. [gargalo] - por que importa
2. [gargalo] - por que importa
3. [gargalo] - por que importa

## Oportunidades
- [acao concreta]
- [acao concreta]
- [acao concreta]

## Perguntas para validar com o dono
- [pergunta]
- [pergunta]
- [pergunta]
```

### Passo 4 - Oferta recomendada

Definir uma proposta por fases:

1. **Impacto rapido:** ajustes que podem ser apresentados e executados logo.
2. **Base comercial:** site/landing page, WhatsApp, GMB, tracking e prova social.
3. **Crescimento:** SEO local, conteudo, Google Ads, remarketing e relatorios.
4. **Operacao com IA:** rotinas, respostas, relatorios, conteudo e automacoes.

Evitar proposta grande demais quando o lead ainda nao confia. Priorizar uma
entrega visual e demonstravel: auditoria + landing page/prototipo + plano de
90 dias.

### Passo 5 - Proposta

Gerar `proposta.md` com:

```markdown
# Proposta inicial - [Nome do lead]

## O que percebemos
[diagnostico em linguagem simples para o dono]

## O que sugerimos fazer primeiro
[entrega principal]

## Entregaveis
- [entregavel]
- [entregavel]
- [entregavel]

## Plano de 30/60/90 dias
| Periodo | Foco | Entregas |
|---------|------|----------|

## O que precisamos validar
- [pergunta]
```

### Passo 6 - Ponte para landing page

Se o usuario quiser criar site ou landing page, preparar um briefing em
`prospectos/<slug>/site/briefing-site.md` com:

- Objetivo da pagina
- Publico
- Oferta principal
- Secoes recomendadas
- CTAs
- Provas sociais disponiveis
- Assets necessarios
- Diferenciais a destacar
- Tom visual

## Regras

- Nao inventar dados de avaliacao, volume de busca, concorrencia, CPC ou
  faturamento.
- Para informacao atual ou publica, pesquisar antes de afirmar.
- Em saude, evitar promessas de resultado clinico.
- Nunca criar comunicacao que pareca diagnostico medico ou garantia de cura.
- Proposta deve ser compreensivel para o dono do negocio, nao para outro
  profissional de marketing.
- Sempre fechar com proximas acoes claras.


