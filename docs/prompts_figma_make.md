# Prompts usados no Figma Make — "Delivery Já"

Histórico de prompts enviados à IA do Figma Make (05 e 07 de maio), na ordem em que foram usados, com o resumo do que a IA alterou em cada etapa.

---

## 1. Criação do protótipo (05/mai)

> Crie um protótipo mobile de aplicativo de delivery chamado "Delivery Já", com design de alta qualidade inspirado em apps modernos como iFood, Uber Eats e padrões visuais da Apple.
>
> O fluxo deve permitir exploração sem login. O usuário pode navegar, buscar restaurantes, visualizar cardápios, adicionar itens ao carrinho e revisar o pedido livremente. O login deve aparecer apenas no momento do pagamento.
>
> O design deve ser altamente refinado, com foco em clareza, estética e usabilidade:
> - Estilo clean e sofisticado (Apple-like)
> - Uso de espaço em branco bem distribuído
> - Tipografia moderna (estilo SF Pro / Inter)
> - Hierarquia visual forte
> - Cards com bordas arredondadas (16–24px)
> - Sombras suaves e realistas
> - Ícones simples e elegantes
> - Microinterações implícitas (feedback visual ao toque)
> - Botões bem destacados com cores consistentes
>
> Paleta:
> - Cor principal: vermelho moderno (#FF3B30 ou similar)
> - Fundo: branco ou cinza muito claro
> - Texto: preto/cinza escuro
> - Secundário: cinza suave
> - Sucesso: verde
> - Destaque de ação: vermelho ou laranja
>
> Considere três perfis de usuário:
> - Usuário rápido: quer finalizar em poucos passos
> - Usuário analítico: compara opções antes de decidir
> - Usuário visual: valoriza organização e estética
>
> Crie 6 telas consistentes com navegação inferior fixa:
> - **Home** — Campo de busca destacado, categorias em chips modernos e lista de restaurantes com imagens grandes, avaliações, tempo e preço. Design visual atrativo e escaneável.
> - **Busca** — Campo ativo com filtros em chips elegantes (com estados selecionados). Lista organizada e fácil de comparar.
> - **Restaurante** — Imagem de destaque grande, informações claras e lista de itens com layout limpo. Botões "Adicionar" com forte affordance e feedback visual imediato.
> - **Carrinho** — Itens com controle de quantidade bem visível, resumo financeiro claro e botão principal destacado.
> - **Pagamento** — Layout simples e confiável, com campos organizados e indicação clara de que o login só é necessário neste momento. Opções de login discretas e modernas.
> - **Pedido** — Tela de acompanhamento com timeline vertical elegante, status destacado, previsão de entrega e botão de ajuda.
>
> Use componentes reutilizáveis, mantenha consistência visual entre telas e priorize uma experiência fluida, intuitiva e visualmente agradável.

**Resultado:** app React com 6 telas (Home, Busca, Restaurante, Carrinho, Pagamento, Pedidos) + Perfil, componentes reutilizáveis (`BottomNav`, `RestaurantCard`, `MenuItem`, `CartItem`), navegação com `react-router-dom` e tema com cor principal #FF3B30.

---

## 2. Refinamento com IHC e heurísticas de Nielsen (05/mai)

> Refine o protótipo mobile do aplicativo "Delivery Já", melhorando a experiência com base em princípios de Interação Humano-Computador, heurísticas de Nielsen, affordance e hierarquia visual.
>
> O objetivo é transformar o design atual em uma interface mais clara, consistente, intuitiva e com aparência profissional, corrigindo problemas de hierarquia, feedback e organização.
>
> Aplique as seguintes melhorias:
>
> **Hierarquia visual:** Destaque claramente os elementos mais importantes em cada tela.
> - Nome de restaurantes e produtos devem ter maior peso visual
> - Preços e botão principal devem ser altamente visíveis
> - Informações secundárias (tempo, categoria, descrição) devem ter menor contraste
>
> **Affordance:** Melhore a aparência dos elementos interativos:
> - Botões devem ter cor sólida, contraste forte e aparência claramente clicável
> - Chips de filtro devem ter estados bem definidos (ativo/inativo)
> - Cards devem indicar que são clicáveis com leve sombra ou elevação
>
> **Espaçamento e organização:** Padronize margens e espaçamentos entre elementos:
> - Use espaçamento consistente entre seções
> - Evite blocos visuais muito próximos ou desalinhados
> - Aumente o respiro em áreas densas como carrinho e lista
>
> **Consistência visual:** Padronize completamente: cards de restaurante, botões primários e secundários, controles de quantidade, ícones e tipografia.
>
> **Feedback do sistema:** Adicione feedback visual claro para ações do usuário:
> - Mostrar confirmação ao adicionar item ao carrinho
> - Destacar alteração de quantidade
> - Atualizar valores com feedback visual perceptível
>
> **Carrinho:** Destaque o total da compra; torne os botões de quantidade mais visíveis; separe melhor os itens do resumo.
>
> **Pagamento:** Reduza aparência de alerta no login; use abordagem mais suave e progressiva; destaque que esta é a etapa final da compra.
>
> **Acompanhamento do pedido:** Destaque fortemente o status atual; use cores com mais equilíbrio (evitar excesso de vermelho); facilite leitura rápida da previsão e progresso.
>
> **Design geral:** Refine o uso de cores, contraste, tipografia e espaçamento para criar um visual mais moderno, limpo e equilibrado, inspirado em aplicativos como iFood e Uber Eats.
>
> O resultado deve ser um protótipo mais profissional, com melhor usabilidade, maior clareza visual e experiência mais fluida.

**Resultado:** nomes e preços em destaque, chips com estado ativo/inativo, cards com sombra e animação ao toque, toast verde ao adicionar item, total do carrinho em destaque, checkout com login suave ("Quase lá!") e acompanhamento com status atual em verde.

---

## 3. Ajustes e correções (07/mai)

| # | Prompt | O que mudou |
|---|--------|-------------|
| 3 | "na aba pedidos está escrito: 'Seu pedido está a caminho! O entregador chegará em breve.' eu quero que você mude a fonte para preto" | Texto em preto e fundo mais opaco para legibilidade (`Orders.tsx`) |
| 4 | "No início há vários restaurantes diferentes (...) porém somente o Burger House tem cardápio, crie um cardápio coerente para cada um dos restaurantes" | Cardápios próprios para Burger House, Pizza Bella, Sushi Master, Pasta & Vino e Feijoada da Casa (`Restaurant.tsx`) |
| 5 | "no início, os filtros lanches, pizza, japonês, brasileira, italiana, árabe e doce não funcionam, quero que você corrija isso" | Filtros de categoria funcionando, contador de resultados e estado vazio com botão "voltar a Todos" (`Home.tsx`) |
| 6 | "os filtros da aba buscar também não estão funcionando e a barra de pesquisa não pesquisa" | Busca em tempo real por nome/categoria + filtros combináveis: entrega grátis, avaliação 4.5+, mais rápido, promoções (`SearchScreen.tsx`) |
| 7 | "você adicionou mais restaurantes do que tem no início, deixe somente os mesmos restaurantes" | Busca passou a usar exatamente os 5 restaurantes da Home (`SearchScreen.tsx`) |
| 8 | "quero que os filtros na aba buscar abram somente quando você clicar no ícone ao lado da barra de busca" | Filtros escondidos por padrão, abrem pelo ícone, que fica vermelho quando há filtro ativo (`SearchScreen.tsx`) |

> Observação: os prompts 3–8 foram levemente corrigidos na ortografia; o sentido é o original.
