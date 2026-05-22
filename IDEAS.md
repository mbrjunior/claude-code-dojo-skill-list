# IDEAS — Sementes de features

Este arquivo lista problemas do usuário que o projeto **ainda não resolve**. São sementes para brainstormar, não roadmap.

Use `/superpowers:brainstorming` para refinar uma dessas ideias em design, depois `/superpowers:writing-plans` para gerar o plano.

---

## 1. Status de leitura

**Problema:** O usuário adiciona muito link e perde de vista o que ele já leu, o que está lendo e o que falta. Hoje a lista é plana, sem estado.

## 2. Busca e filtros

**Problema:** Quando a lista cresce, encontrar um bookmark específico ou ver só os que combinam com um critério (tag, palavra-chave, status) fica difícil. A lista mostra tudo, em ordem fixa.

## 3. Notas pessoais por bookmark

**Problema:** O usuário quer guardar pensamentos, citações ou destaques sobre o que leu — mas hoje só dá pra guardar URL, título, descrição curta e tags. Não há onde escrever um parágrafo livre.

## 4. Página de detalhe do bookmark

**Problema:** A lista exibe tudo em cards, mas alguns bookmarks merecem uma página própria com mais espaço — pra ler descrição longa, ver notas, abrir ações secundárias. Hoje só existe a rota `/bookmarks`.

## 5. Dashboard de stats

**Problema:** O usuário quer entender seu padrão de leitura — quantos bookmarks por tag, quantos adicionou na semana, quais tags são as mais usadas. Nada disso é visível hoje.

## 6. Import / Export JSON

**Problema:** Tudo está só em LocalStorage. Se o usuário trocar de browser, perde tudo. Não dá pra fazer backup ou migrar.

## 7. Ordenação customizável

**Problema:** A lista sempre vem ordenada por data de criação descendente. Usuário pode querer ordenar por título, ou ver mais antigos primeiro.

---

> **Lembrete:** toda implementação tem que vir com testes. Ver `CONTRIBUTING.md`.
