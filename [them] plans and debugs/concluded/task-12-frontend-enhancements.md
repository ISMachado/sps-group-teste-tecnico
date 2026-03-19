# Task 12 – Melhorias do Front-End (UX UI Nível Sênior)

**Status:** planning  
**Prioridade:** Alta  
**Área:** Front-End (React.js)

---

## Objetivo

Causar um forte impacto visual nas interações e navegação focando em Feedback e Usabilidade moderna (Micro-interações).

---

## Requisitos e Ferramentas

- **Popups de Sucesso/Erro (Toast):** Usar `react-hot-toast` para dar feedback na tela (ao criar, editar, logar e dar erro).
- **Olho "Mostrar Senha":** Um botão no input de `password` mudando o type de `password` para `text`.
- **Filtro Rápido:** Uma barra Input na tela de Usuários que ao digitar filtra a tabela de renderização em tempo pseudo-real.
- **Animações (Transições):** Ajustar o CSS e adicionar animação *fadeIn* entre a troca das telas na navegação reativa (React-router).

---

## Passos

- [ ] Instalar `react-hot-toast` para ter popups globais lindos sem muita verbosidade.
- [ ] Injetar `<Toaster />` no `App` ou `Layout.js`
- [ ] Substituir os `{error && <div className="form-error">}` por logs de Toast nos forms (SignUp e Edit).
- [ ] Criar o Hook visual pro Input de Senha no Login e Formulários.
- [ ] Adicionar barra `<input type="search">` amarrada a um state de controle no `Users.js`.
- [ ] Ajustar o `styles.css` pros novos elementos (lupa de buscar, ícone de olho da senha).
- [ ] Atualizar `README.md` mencionando a barra de buscas e feedbacks.

---

## Critério de Conclusão

Visualmente impecável. Nenhum alerta saltador ou mensagens verbosas presas na UI, tabela viva com filtro instântaneo, password com show/hide.
