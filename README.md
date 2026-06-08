# 🌿 Recycle The World

Site educativo e interativo sobre **reciclagem de materiais e ferramentas agrícolas**, promovendo sustentabilidade, reutilização de recursos e conscientização sobre o descarte correto de equipamentos utilizados no campo.

---

## 📋 Sobre o Projeto

**Recycle The World** é um site estático desenvolvido com HTML, CSS e JavaScript puros — sem frameworks, bibliotecas externas ou dependências de terceiros. O projeto foi pensado para estudantes e visitantes que desejam aprender sobre práticas sustentáveis no meio rural de forma acessível e interativa.

O site aborda temas como:

- O impacto ambiental dos resíduos gerados pela atividade agrícola
- Tipos de materiais recicláveis presentes no campo (metal, plástico, borracha, madeira, equipamentos antigos e óleos)
- Benefícios ambientais e econômicos da reciclagem
- Curiosidades e dados reais sobre sustentabilidade rural
- Quiz interativo para testar e fixar o conhecimento adquirido

---

## 🎯 Objetivos

- Educar sobre o descarte correto de resíduos agrícolas
- Apresentar alternativas sustentáveis de reaproveitamento de materiais
- Estimular a consciência ambiental em produtores rurais, estudantes e comunidades
- Oferecer uma experiência interativa e visualmente agradável, sem necessidade de internet após o carregamento inicial

---

## 🗂️ Estrutura de Arquivos

```
recycle-the-world/
├── index.html    # Estrutura semântica do site (header, main, sections, footer)
├── style.css     # Estilo visual completo (paleta, layout, animações, responsividade)
└── script.js     # Interatividade (menu, animações de entrada, contadores, quiz)
```

Nenhum arquivo adicional é necessário. Não há dependências externas.

---

## ⚙️ Como Executar

Por ser um projeto estático, a execução é simples:

1. Faça o download ou clone os três arquivos (`index.html`, `style.css`, `script.js`) para a mesma pasta.
2. Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Firefox, Edge, Safari).
3. O site estará totalmente funcional, sem necessidade de servidor ou conexão com a internet.

> ⚠️ Os três arquivos **devem estar na mesma pasta** para que o CSS e o JavaScript sejam carregados corretamente pelo HTML.

---

## 🖥️ Funcionalidades

### Navegação
- Menu fixo no topo com links de âncora para cada seção
- Menu hamburguer responsivo para dispositivos móveis
- Rolagem suave entre seções com compensação automática para o header fixo

### Hero (Tela Inicial)
- Título animado com folhas flutuantes decorativas
- **Contador animado** que exibe estatísticas de impacto ao entrar na tela:
  - Tipos de materiais recicláveis
  - Percentual de lixo agrícola reaproveitável
  - Litros de água economizados por tonelada reciclada

### Seções Informativas
| Seção | Conteúdo |
|---|---|
| Introdução | O problema, a solução e a missão do projeto |
| Materiais Recicláveis | 6 cartões detalhados: Metal, Plástico, Borracha, Madeira, Equipamentos Antigos, Óleos e Fluidos |
| Benefícios | Lista de impactos ambientais e econômicos + diagrama de ciclo sustentável animado |
| Curiosidades | 6 fatos relevantes com dados reais sobre reciclagem agrícola |

### Quiz Interativo
- 10 perguntas de múltipla escolha sobre reciclagem, sustentabilidade e agricultura
- Exibição de uma pergunta por vez
- Barra de progresso visual
- Feedback imediato após cada resposta (com explicação educativa)
- Pontuação calculada automaticamente
- Resultado final personalizado em três níveis:

| Pontuação | Nível |
|---|---|
| 0 – 4 acertos | 🌱 Iniciante Verde |
| 5 – 7 acertos | ♻️ Consciente Ambiental |
| 8 – 10 acertos | 🌳 Guardião da Sustentabilidade |

- Botão para reiniciar o quiz a qualquer momento

### Animações de Entrada
- Elementos surgem suavemente ao rolar a página, usando `IntersectionObserver`
- Cartões com efeito `hover` de elevação
- Diagrama de ciclo com pulso animado via CSS

---

## 🎨 Design

- **Paleta de cores:** verde escuro, verde claro, azul, branco e tons terrosos
- **Layout:** Flexbox e CSS Grid, totalmente responsivo
- **Tipografia:** fontes nativas do sistema (sem importações externas)
- **Compatibilidade:** celulares (≥ 320px), tablets e desktops
- **Ícones:** emojis nativos — sem ícones de bibliotecas externas

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| HTML5 semântico | Estrutura do conteúdo (`header`, `main`, `section`, `article`, `footer`) |
| CSS3 | Estilo, layout (Flexbox + Grid), animações e responsividade |
| JavaScript (Vanilla) | Manipulação do DOM, quiz, contadores animados, IntersectionObserver |

**Nenhuma biblioteca ou framework externo foi utilizado.**

---

## ♿ Acessibilidade

- Atributos `aria-label` e `aria-expanded` no menu mobile
- Estrutura HTML semântica para leitores de tela
- Contraste de cores adequado em todas as seções
- Navegação possível apenas pelo teclado

---

## 📄 Licença

Este projeto é de caráter educativo e de uso livre para fins não comerciais.  
Sinta-se à vontade para estudar, adaptar e compartilhar o código.

---
