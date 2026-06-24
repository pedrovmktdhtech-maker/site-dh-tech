# Guia de Otimizações de SEO - DH Tech Iluminação

## Resumo das Melhorias Implementadas

Este documento descreve todas as otimizações de SEO implementadas no site da DH Tech Iluminação para melhorar o ranqueamento no Google e outras buscadores.

---

## 1. Meta Tags e Títulos Otimizados

### Palavras-chave Principais (Keywords)
- Iluminação LED
- Perfis de LED / Perfis de alumínio
- Fitas LED (12v, 120 leds/m)
- Difusores LED
- Luminárias LED / Luminárias comerciais
- Lentes LED
- Acessórios LED

### Melhorias Implementadas por Página:

#### 🏠 **index.html** (Página Inicial)
- **Título:** "Iluminação LED | Perfis de LED, Fitas LED e Difusores | DH Tech"
- **Keywords:** iluminação LED, perfis de LED, fitas LED, difusores LED, lentes LED, luminárias LED
- **Description:** Otimizada com informações sobre produtos e WhatsApp
- **Schema:** Organization + LocalBusiness

#### 📦 **produtos.html**
- **Título:** "Produtos LED | Perfis, Fitas, Difusores e Luminárias | DH Tech"
- **Keywords:** perfis de LED, fitas LED, difusores, luminárias, acessórios iluminação
- **Schema:** CollectionPage

#### 📋 **catalogo.html**
- **Título:** "Catálogo Completo de LED | Perfis, Fitas, Difusores | DH Tech"
- **Keywords:** catálogo LED, perfis de alumínio, fitas LED, difusores
- **Destaque:** "33+ produtos"

#### ℹ️ **sobre.html**
- **Título:** "Sobre DH Tech | Especialistas em Iluminação LED e Perfis"
- **Keywords:** DH Tech, iluminação LED, especialista LED
- **Schema:** AboutPage

#### 📞 **contato.html**
- **Título:** "Contato DH Tech | Orçamento LED via WhatsApp"
- **Keywords:** contato LED, orçamento LED, WhatsApp
- **Schema:** ContactPage
- **Inclui:** Telefone e horário de atendimento

#### 🖼️ **galeria.html**
- **Título:** "Galeria de Produtos e Projetos LED | DH Tech"
- **Keywords:** galeria LED, fotos iluminação, projetos LED

#### ⭐ **depoimentos.html**
- **Título:** "Depoimentos de Clientes | Avaliações LED | DH Tech"
- **Keywords:** depoimentos LED, avaliações, clientes satisfeitos

---

## 2. Schema Markup (JSON-LD)

Implementado Schema.org para melhor entendimento pelos buscadores:

### Tipos de Schema Adicionados:
1. **Organization** - Informações da empresa
2. **LocalBusiness** - Negócio local com horário de funcionamento
3. **CollectionPage** - Página de produtos
4. **AboutPage** - Página sobre
5. **ContactPage** - Página de contato

### Exemplo de Schema:
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "DH Tech Iluminação",
  "url": "https://site-dh-tech.com/",
  "telephone": "+5511948603053",
  "sameAs": [
    "https://www.instagram.com/dhtech_iluminacao/",
    "https://www.mercadolivre.com.br/pagina/dhtechsbc"
  ]
}
```

---

## 3. Open Graph e Meta Tags Sociais

Adicionado suporte completo para redes sociais:
- **og:title** - Título personalizado para cada rede
- **og:description** - Descrição otimizada
- **og:image** - Imagens para preview (recomendado: 1200x630px)
- **og:url** - URL canônica completa
- **twitter:card** - Cards do Twitter

### Nota Importante:
⚠️ **As imagens og:image devem ser criadas:**
- og-image-home.jpg (1200x630px)
- og-produtos.jpg
- og-catalogo.jpg
- og-sobre.jpg
- og-contato.jpg
- og-galeria.jpg
- og-depoimentos.jpg

Coloque-as na pasta `/images/`

---

## 4. URLs Canônicas

Todos os arquivos agora possuem canonical tags com URLs completas:

```html
<link rel="canonical" href="https://site-dh-tech.com/index.html">
<link rel="canonical" href="https://site-dh-tech.com/produtos.html">
<!-- etc -->
```

---

## 5. Arquivos de Rastreamento

### ✅ **sitemap.xml**
- Criado com todas as 7 páginas do site
- Prioridades atribuídas (1.0 para home, 0.9 para produtos, etc.)
- Frequência de atualização definida por página

### ✅ **robots.txt**
- Permite rastreamento completo
- Bloqueia pastas desnecessárias (/admin, /temp, /backup)
- Inclui referência ao sitemap

### ✅ **.htaccess**
- Compressão Gzip habilitada
- Cache de navegador otimizado
- Redirecionamento de www
- Headers de segurança

---

## 6. Melhorias Técnicas de SEO

### Performance:
- ✅ Compressão Gzip ativada (.htaccess)
- ✅ Caching de browser configurado
- ✅ Minificação recomendada (CSS e JS)

### Segurança (Impacta SEO):
- ✅ Headers de segurança adicionados
- ✅ HTTPS recomendado (usar certificado SSL/TLS)
- ✅ X-Frame-Options e X-XSS-Protection ativados

### Estrutura:
- ✅ HTML semântico com H1 único por página
- ✅ Meta charset UTF-8
- ✅ Viewport meta tag para mobile

---

## 7. Próximos Passos Recomendados

### 🔴 CRÍTICO:
1. **Certificado HTTPS/SSL** - Implementar HTTPS no servidor
   - Google prioriza sites HTTPS
   - Essencial para E-commerce
   
2. **Imagens Open Graph** - Criar/adicionar as imagens og:image
   - Dimensões: 1200x630px
   - Pasta: `/images/og-*.jpg`

3. **Domain Name** - Usar domínio próprio
   - Alterar de "site-dh-tech.com" para domínio real
   - Exemplo: "dhtech-iluminacao.com.br"

### 🟡 IMPORTANTE:
4. **Google Search Console**
   - Cadastrar sitemap em GSC
   - Validar propriedade do site
   - Monitorar erros de rastreamento

5. **Google Analytics** - Adicionar GA4
   - Monitorar tráfego
   - Entender comportamento do usuário

6. **Pagespeed Insights**
   - Otimizar imagens (usar WebP)
   - Minificar CSS/JS
   - Lazy loading em imagens

7. **Bing Webmaster Tools**
   - Cadastrar sitemap
   - Validar propriedade

8. **Schema.org Microdata**
   - Adicionar AggregateRating para avaliações
   - Adicionar Product schema para cada produto
   - Adicionar LocalBusiness com endereço completo

### 🟢 RECOMENDADO:
9. **Conteúdo Adicional**
   - Blog com artigos sobre LED (guides, tips)
   - FAQ estruturado com schema
   - Reviews de clientes com schema

10. **Mobile Optimization**
    - Testar em Google Mobile-Friendly Test
    - Verificar velocidade no mobile

11. **Link Building**
    - Conseguir backlinks de sites relevantes
    - Diretórios locais (Google My Business)
    - Redes sociais (Instagram, Facebook)

12. **Estrutura de URLs**
    - Considerar adicionar extensões semânticas
    - Ex: `/perfis-led`, `/fitas-led-12v`, `/difusores-acrílicos`

---

## 8. Palavras-chave por Tipo de Busca

### Busca Informacional:
- "o que é iluminação LED"
- "como instalar fita LED"
- "tipos de perfil de LED"
- "diferença entre LED e fluorescente"

### Busca Comercial:
- "comprar perfil de alumínio LED"
- "fita LED 12v à venda"
- "difusor LED preço"
- "luminária comercial LED"

### Busca Local:
- "iluminação LED São Paulo"
- "fornecedor LED SP"
- "loja LED perto de mim"

---

## 9. Checklist de SEO

- ✅ Meta title otimizado (50-60 caracteres)
- ✅ Meta description otimizado (150-160 caracteres)
- ✅ Keywords relevantes incluídas
- ✅ H1 único por página
- ✅ URLs com canonical
- ✅ Open Graph tags
- ✅ Schema JSON-LD
- ✅ sitemap.xml criado
- ✅ robots.txt criado
- ⚠️ HTTPS não verificado
- ⚠️ Imagens og: ainda precisam ser criadas
- ⚠️ Google Search Console: não cadastrado
- ⚠️ Google Analytics: não adicionado

---

## 10. Métricas SEO a Monitorar

1. **Rankings de Keywords** - Posição no Google para keywords principais
2. **Traffic Orgânico** - Visitantes via Google
3. **CTR (Click-Through Rate)** - % de cliques nos resultados de busca
4. **Impressões** - Vezes que apareceu nos resultados
5. **Bounce Rate** - Taxa de rejeição
6. **Tempo na página** - Tempo médio na página
7. **Conversões** - Leads ou vendas originados do SEO

---

## Documentação de Referência

- [Google Search Central](https://developers.google.com/search)
- [Schema.org](https://schema.org)
- [Google PageSpeed Insights](https://pagespeed.web.dev)
- [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- [Google Search Console](https://search.google.com/search-console)

---

**Data de Implementação:** 23 de junho de 2026  
**Responsável:** GitHub Copilot  
**Versão:** 1.0
