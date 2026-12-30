# Padaria & Confeitaria Village

**🌐 Abrir o site: https://pedinfl.github.io/padaria-village/**

Site institucional e cardápio online da Padaria & Confeitaria Village, com carrinho de pedidos enviado pelo WhatsApp.

## Funcionalidades

- Carrossel de banners com troca automática, indicadores e setas
- Cardápio com modal de produto (detalhes, opções, quantidade e observações)
- Carrinho lateral com itens, quantidades, remoção e subtotal
- Carrinho salvo no navegador (`localStorage`) e restaurado ao atualizar a página
- Pedido enviado ao WhatsApp com itens, opções, quantidades, observações e total
- Layout responsivo (Bootstrap 5)

## Estrutura

- `index.html` — estrutura da página, carrossel, modal e painel do carrinho
- `css/style.css` — identidade visual e estilos responsivos
- `js/script.js` — catálogo, opções de produtos, carrinho e WhatsApp
- `assets/` — imagens do site

## Configuração

O número de WhatsApp que recebe os pedidos fica no início de `js/script.js`, na constante `WHATSAPP_NUMBER` (DDI + DDD + número, somente dígitos).

> Preços, opções, horários e textos são demonstrativos e devem ser confirmados com o estabelecimento antes da publicação definitiva. As imagens são ilustrativas. Não há pagamento online, estoque, painel administrativo ou confirmação automática do pedido.
