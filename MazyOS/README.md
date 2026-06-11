# MazyOS para Codex

> Um sistema operacional de prospeccao, diagnostico e entrega usando Codex.

Este workspace adapta a ideia original do MazyOS para trabalhar com Codex.
Ele serve para dar memoria ao projeto, organizar leads, analisar gargalos de
negocio e transformar diagnosticos em propostas, sites, landing pages, SEO,
conteudo e campanhas.

## Para que usar

Este projeto e especialmente util quando voce tem um lead em maos e quer:

- organizar tudo que sabe sobre a empresa;
- mapear problemas de site, SEO, Google Meu Negocio, reputacao e anuncios;
- criar uma proposta com base em gargalos reais;
- produzir uma landing page ou site de apresentacao;
- montar plano de conteudo, SEO local e Google Ads;
- transformar tarefas repetidas em skills locais.

## Como o sistema pensa

`_memoria/` e o cerebro. Guarda quem e o seu negocio, como voce vende, como
voce escreve e qual e o foco atual.

`prospectos/` e a area de leads. Cada empresa pode ter uma pasta propria com
briefing, auditoria, diagnostico, proposta e materiais de apresentacao.

`identidade/` e o rosto. Guarda cores, fontes, logo e regras visuais usadas em
sites, carrosseis, slides e propostas.

`.codex/skills/` e a caixa de ferramentas. Cada `SKILL.md` descreve um fluxo de
trabalho que o Codex deve seguir quando aquele tipo de tarefa aparecer.

`marketing/`, `site/`, `dados/` e `saidas/` guardam os artefatos produzidos.

## Primeiro uso

Use `/instalar` para preencher a memoria inicial do seu negocio ou do projeto.
Depois use `/abrir` no comeco das sessoes para carregar o contexto.

Para o caso de prospeccao de uma clinica, o caminho recomendado e:

1. Colocar as informacoes coletadas em `prospectos/<nome-da-clinica>/`.
2. Rodar `/diagnosticar-lead` para analisar oportunidades e gargalos.
3. Usar `/seo` se precisar aprofundar Google, GMB, concorrencia e GEO.
4. Usar `/anuncio-google` se a proposta incluir trafego pago.
5. Criar a landing page ou site em `site/`.
6. Salvar a proposta e os materiais finais em `prospectos/<nome-da-clinica>/`.

## Skills principais

**Nucleo**

- `/instalar` - configura a memoria inicial
- `/abrir` - abre a sessao com contexto
- `/atualizar` - reconcilia memoria e estado real do workspace
- `/salvar` - commit e push no GitHub
- `/mapear-rotinas` - transforma tarefas repetidas em skills

**Prospecção e proposta**

- `/diagnosticar-lead` - analisa um potencial cliente e monta plano de oferta
- `/novo-projeto` - cria pasta isolada para cliente, lead ou iniciativa
- `/analisar-dados` - le planilhas, CSVs, PDFs e relatorios

**Marketing e crescimento**

- `/seo` - pesquisa demanda, concorrencia, GMB, on-page, conteudo, ads e GEO
- `/anuncio-google` - monta campanha de Google Ads em CSV
- `/relatorio-ads` - analisa exports de Google e Meta Ads
- `/responder-avaliacoes` - cria respostas humanas para reviews

**Conteudo e site**

- `/carrossel` - cria carrosseis e posts visuais
- `/publicar-tema` - cria blog post, carrossel e legendas
- `/email-profissional` - rascunha emails com contexto
- `/aprovar-post` - fluxo de publicacao quando as integracoes existirem

## Regra de ouro

O Codex nao deve vender "IA" como fim. O objetivo e usar IA para revelar
gargalos, organizar a operacao e apresentar uma oferta concreta que o dono do
negocio entenda: mais clareza, mais leads, melhor presenca digital e melhor
conversao.


