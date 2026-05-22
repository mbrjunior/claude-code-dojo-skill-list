# IDEAS — Sementes de features

Este arquivo lista problemas do usuário que o projeto **ainda não resolve**. São sementes para brainstormar, não roadmap.

Use `/superpowers:brainstorming` para refinar uma dessas ideias em design, depois `/superpowers:writing-plans` para gerar o plano.

---

## 1. Histórico de uso

**Problema:** O usuário tem várias skills cadastradas mas perde a noção de quais ele usa de fato e quais ficaram esquecidas. Sem um sinal de "última utilização", o catálogo fica plano.

## 2. Notas internas por skill

**Problema:** O usuário quer guardar pensamentos sobre a skill (por que cadastrou, quando ajustar, observações de uso) sem misturar com o campo `content` que é o conteúdo público da skill. Hoje não há onde escrever.

## 3. Página de detalhe com preview markdown

**Problema:** A lista mostra cards resumidos, mas algumas skills têm `content` longo (markdown). O usuário quer abrir uma página dedicada que renderize o markdown de forma legível. Hoje só existe `/skills`.

## 4. Dashboard de skills por categoria/tag

**Problema:** O usuário quer entender a distribuição do catálogo — quantas skills por tag, quais tags são mais usadas, quantas foram adicionadas na semana. Nada disso é visível hoje.

## 5. Import de SKILL.md

**Problema:** Skills existem como arquivos `SKILL.md` no filesystem. O usuário quer arrastar/colar um arquivo e ter os campos `name`, `description`, `content` populados automaticamente via parse do frontmatter. Hoje precisa digitar tudo manualmente.

## 6. Marcar favoritas

**Problema:** Com muitas skills, o usuário quer destacar as 5–10 que usa todo dia. Hoje todas têm o mesmo peso visual.

## 7. Validador de SKILL.md

**Problema:** Antes de publicar uma skill, o usuário quer colar o conteúdo bruto e ver se o frontmatter está correto (campos obrigatórios, sem erro de YAML, name no formato esperado). Hoje só descobre o erro quando tenta usar.

---

> **Lembrete:** toda implementação tem que vir com testes. Ver `CONTRIBUTING.md`.
