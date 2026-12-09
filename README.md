# Delivery Já — protótipo de app de delivery

Protótipo mobile navegável de um aplicativo de delivery, criado a partir de uma **pesquisa com usuários** e desenvolvido com o **Figma Make** (ferramenta de IA do Figma), que gerou o app em React + TypeScript.

Projeto em grupo da disciplina **Ciência, Tecnologia e Sociedade nas Engenharias** — Engenharia da Computação, Universidade Presbiteriana Mackenzie (2026). Equipe: Enzo Bindão, Afonso Quintale, Gabriel Furlan e Felipe Costa.

<p align="center">
  <img src="docs/prints/1_inicio.png" width="200" alt="Tela inicial">
  <img src="docs/prints/3_restaurante.png" width="200" alt="Cardápio do restaurante">
  <img src="docs/prints/4_carrinho.png" width="200" alt="Carrinho">
  <img src="docs/prints/6_pedido.png" width="200" alt="Acompanhamento do pedido">
</p>

## Destaques

- **Design orientado por dados:** cada decisão de interface vem de uma pesquisa com usuários reais de apps de delivery.
- **IHC na prática:** refinamento guiado pelas heurísticas de Nielsen (visibilidade do status, prevenção de erros, consistência, feedback).
- **IA como ferramenta, com revisão humana:** 8 iterações de prompts no Figma Make, testando o protótipo e corrigindo falhas encontradas.
- **Protótipo funcional, não só imagens:** 7 telas navegáveis em React + TypeScript, com busca, filtros e carrinho funcionando.

## Do problema ao protótipo

1. **Pesquisa:** levantamos com usuários de apps de delivery o que eles valorizam, o que consideram necessário e o que consideram inútil nesses aplicativos.
2. **Requisitos:** transformamos os resultados em decisões de design — explorar sem login (o login só aparece no pagamento), poucos passos até finalizar o pedido, filtros para comparar opções e uma interface limpa e organizada.
3. **Perfis de usuário** considerados no projeto:
   - **Rápido:** quer finalizar o pedido em poucos passos.
   - **Analítico:** compara opções (avaliação, tempo, taxa de entrega) antes de decidir.
   - **Visual:** valoriza organização e estética.
4. **Prototipação com IA:** descrevemos as telas, a paleta e os perfis em prompts para o Figma Make e refinamos o resultado aplicando **heurísticas de Nielsen**, affordance e hierarquia visual. Todos os prompts estão em [`docs/prompts_figma_make.md`](docs/prompts_figma_make.md).
5. **Testes e correções:** navegamos pelo protótipo, encontramos falhas (filtros e busca que não funcionavam, restaurantes sem cardápio, texto com pouco contraste) e pedimos as correções uma a uma.

## Funcionalidades

- **Início:** endereço de entrega, busca e filtro por categoria (Lanches, Pizza, Japonês, Italiana, Brasileira...), com contador de resultados e aviso quando não há restaurantes.
- **Busca:** pesquisa em tempo real por nome ou categoria e filtros combináveis (entrega grátis, avaliação 4.5+, mais rápido, promoções).
- **Restaurante:** cardápio próprio para cada um dos 5 restaurantes, separado por seções, com confirmação ao adicionar item.
- **Carrinho:** controle de quantidade, resumo do pedido e total em destaque.
- **Pagamento:** cartão, PIX ou carteira digital; o login é pedido só nesta etapa.
- **Pedido:** linha do tempo do status da entrega e previsão de chegada.

| Busca | Pagamento | Perfil |
|:---:|:---:|:---:|
| <img src="docs/prints/2_busca.png" width="200"> | <img src="docs/prints/5_pagamento.png" width="200"> | <img src="docs/prints/7_perfil.png" width="200"> |

## Tecnologias

- **Figma Make** — geração do protótipo a partir de prompts
- **React 18 + TypeScript** — telas e componentes
- **React Router** — navegação entre as telas
- **Tailwind CSS** — estilos
- **Vite** — servidor de desenvolvimento e build
- **lucide-react** (ícones) e **sonner** (notificações)

## Como rodar

Requer [Node.js](https://nodejs.org/) 18 ou superior.

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`). O app foi feito para celular: no navegador, use o modo de dispositivo móvel (F12 → ícone de celular) para ver como no protótipo.

## Estrutura

```
src/
├── main.tsx                 # ponto de entrada
├── app/
│   ├── App.tsx              # rotas e navegação
│   ├── components/          # BottomNav, RestaurantCard, MenuItem, CartItem
│   └── screens/             # Home, SearchScreen, Restaurant, Cart, Payment, Orders, Profile
└── styles/                  # tema (cores, fontes) e Tailwind
docs/
├── prints/                  # capturas das telas
└── prompts_figma_make.md    # prompts usados na criação
```

## Limitações

É um **protótipo**: os dados (restaurantes, cardápios, carrinho e pedido) são fixos no código, não há back-end, login real nem pagamento. O objetivo é validar o fluxo e a experiência do usuário.

## O que aprendi

- Começar pelo usuário: transformar respostas de uma pesquisa em requisitos de interface.
- Aplicar heurísticas de Nielsen e conceitos de IHC (hierarquia visual, affordance, feedback do sistema).
- Escrever prompts claros e específicos para uma IA, e revisar o resultado com senso crítico em vez de aceitar a primeira versão.
- Ler e entender o código gerado (componentes React, rotas e estado).

## Equipe

Projeto desenvolvido em grupo por:

- **Enzo Bindão** — [GitHub](https://github.com/EnzoBindao) · [LinkedIn](https://www.linkedin.com/in/enzobindao)
- **Afonso Quintale**
- **Gabriel Furlan**
- **Felipe Costa**

## Uso de inteligência artificial

O código do app foi gerado pelo **Figma Make**, a partir dos prompts escritos pelo grupo (disponíveis em `docs/`). A organização deste repositório, a limpeza das dependências e este README foram feitos com a ajuda do **Claude**, assistente de IA da Anthropic.

## Créditos

Fotos dos pratos e restaurantes: [Unsplash](https://unsplash.com).
