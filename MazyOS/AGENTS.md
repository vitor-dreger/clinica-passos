# MazyOS para Codex

Este workspace funciona como sistema operacional de negocio, prospeccao e entrega.
O Codex deve usar os arquivos de memoria, identidade, marketing, dados e skills
locais antes de tomar decisoes importantes.

## Contexto do negocio

No inicio de toda conversa de trabalho, ler quando existirem e estiverem
preenchidos:

1. `_memoria/empresa.md` - quem e o usuario, o que faz e como funciona o negocio
2. `_memoria/preferencias.md` - tom de voz, estilo de escrita e o que evitar
3. `_memoria/estrategia.md` - foco atual, prioridades e prazos

Para qualquer tarefa visual, como site, landing page, carrossel, proposta ou
post, consultar `identidade/design-guide.md`.

Nao precisa listar os arquivos lidos. Use o contexto naturalmente.

## Contexto de prospeccao

Este projeto tambem serve para diagnosticar leads e preparar propostas.
Quando o trabalho envolver clinica, lead, prospecto, Google Meu Negocio,
site, trafego pago, reputacao, anuncios, SEO, redes sociais ou landing page:

1. Procurar contexto em `prospectos/`, `dados/`, `_memoria/` e `marketing/`.
2. Verificar se existe skill relevante em `.codex/skills/`.
3. Separar fatos observados, hipoteses e recomendacoes.
4. Nao inventar numeros, avaliacoes, precos, volume de busca ou resultados.
5. Transformar o diagnostico em oferta pratica: o que fazer primeiro, por que,
   qual entrega mostrar ao dono do negocio e como isso vira proposta.

Skills especialmente relevantes para prospeccao:

- `/diagnosticar-lead` - analisa o potencial cliente e monta plano de oferta
- `/seo` - pesquisa demanda, concorrencia, GMB, on-page, conteudo, ads e GEO
- `/anuncio-google` - estrutura campanha e CSVs para Google Ads
- `/carrossel` - cria conteudo visual com identidade da marca
- `/publicar-tema` - transforma tema em blog, carrossel e legendas
- `/analisar-dados` - analisa planilhas, exports e relatorios

## Fluxo de trabalho

Antes de executar qualquer tarefa, verificar se existe skill relevante em
`.codex/skills/`. Se encontrar, seguir as instrucoes da skill. Se nao encontrar,
executar a tarefa normalmente.

Ao concluir uma tarefa que nao tinha skill mas parece repetivel, perguntar:

> "Isso pode virar uma skill pra proxima vez. Quer que eu crie?"

Nao perguntar para tarefas pontuais ou perguntas simples.

## Aprender com correcoes

Quando o usuario corrigir algo que parece permanente, perguntar:

> "Quer que eu salve isso pra nao precisar repetir?"

Se sim, escolher o melhor destino:

- Sobre o negocio, clientes, servicos ou mercado: `_memoria/empresa.md`
- Sobre tom, estilo ou formato: `_memoria/preferencias.md`
- Sobre prioridades, metas ou prazos: `_memoria/estrategia.md`
- Sobre regras deste workspace: `AGENTS.md`
- Sobre visual, cores, fontes ou logo: `identidade/design-guide.md`

Salvar com uma linha clara, sem reformatar o arquivo inteiro.

## Manter contexto atualizado

Ao terminar uma tarefa que mudou algo relevante, perguntar:

> "Isso mudou algo no teu contexto. Quer que eu atualize a memoria?"

Exemplos de mudanca relevante: cliente novo, lead novo, proposta enviada,
skill criada, ferramenta instalada, mudanca de foco, processo novo ou estrutura
de pastas alterada.

## Criacao de skills

Quando o usuario pedir uma skill nova:

1. Verificar se existe template em `templates/skills/`.
2. Decidir se a skill e local ou global.
3. Para skill local, criar em `.codex/skills/nome-da-skill/SKILL.md`.
4. Ler `_memoria/empresa.md` e `_memoria/preferencias.md` para calibrar.
5. Criar arquivos de apoio dentro da pasta da skill quando necessario.
6. Seguir o padrao das skills existentes neste workspace.

## Organizacao recomendada

- `prospectos/` - leads, auditorias, diagnosticos e propostas por empresa
- `site/` - landing pages e sites criados para apresentacao
- `marketing/` - conteudo, SEO, campanhas e relatorios
- `dados/` - arquivos de entrada para analise
- `saidas/` - outputs pontuais, emails, documentos e resumos
- `.codex/skills/` - skills locais deste workspace
- `.agents/` - skills e criterios auxiliares de agentes, como Impeccable para
  design, polimento e validacao visual

## Regras

- Trabalhar com base em evidencia.
- Quando uma informacao for inferencia, dizer que e inferencia.
- Para dados atuais de mercado, concorrencia, Google, normas, precos ou
  ferramentas, pesquisar antes de afirmar.
- Para landing pages e sites, construir a experiencia real, nao uma pagina
  generica explicando o que poderia existir.
- Antes de propor uma oferta ao lead, ligar cada recomendacao a um gargalo
  observado ou a uma oportunidade plausivel.


