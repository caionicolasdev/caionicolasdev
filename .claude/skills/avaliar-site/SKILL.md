---
name: avaliar-site
description: Avalia um site ou landing page com notas de 0 a 10 por critério (design, IA, textos, navegação, planos/conversão, celular, acessibilidade, SEO/desempenho, confiança), compara com sites de referência do mesmo nicho, cria uma versão melhorada e repete a comparação até chegar o mais perto possível de 10, separando o que depende do dono do site. Use sempre que o usuário mandar um link ou arquivos de um site e pedir nota, avaliação, auditoria, crítica, "o que melhorar", "deixa nota 10", comparação com concorrentes ou uma versão nova da página, mesmo que não use a palavra "avaliar".
---

# Avaliar site

Objetivo: dar ao dono um diagnóstico honesto, com nota, e entregar uma versão melhor que ele possa publicar. Escreva tudo na língua do usuário (normalmente português do Brasil) e em palavras simples: o dono pode não ser programador.

## 1. Ver o site inteiro

- Baixe a página e os arquivos dela (HTML, CSS, JS, imagens) para uma pasta de trabalho, como espelho do original. Se o host for bloqueado pela rede, peça para liberar o domínio antes de seguir.
- Tire capturas com Playwright em computador (1280×800) e celular (390×844), página inteira. Abra e olhe cada captura: nota sem olhar não vale.
- Clique em tudo que for interativo (menus, abas, demos, formulários, downloads, links do rodapé) e anote o que quebra, erros no console e rolagem horizontal no celular.
- Leia todos os textos. Entenda o produto, para quem é e quanto custa antes de julgar.

## 2. Dar as notas

Use os critérios de `references/criterios.md` (o que vale 10 em cada um). Ajuste a lista ao tipo de site: tire "IA" se o produto não tem IA, troque "Planos" por "Contato" num site institucional etc.

Para cada critério dê nota com uma casa decimal e, abaixo de 10, diga **o que está faltando** e **o que mudar**, citando o trecho ou a seção. Seja rigoroso: 10 significa que um especialista não teria o que corrigir.

## 3. Buscar referências

Escolha de 5 a 10 sites do mesmo nicho: os que o usuário citar e outros que você encontrar, incluindo concorrentes menores e independentes, não só os gigantes. Se a skill `deep-research` estiver disponível, use-a para essa etapa. Para cada padrão bom (hero, prova social, preço, download, demonstração, privacidade), anote quem faz, como faz e **se cabe neste site**. Um padrão de empresa grande pode não servir a um produto de uma pessoa só; diga isso.

Confira se as referências ainda existem e mudaram (produtos encerram, mudam de foco). Cite a data em que olhou.

## 4. Criar a versão melhorada

- Parta do código original e preserve o que já funciona: marca, cores, fontes, demos, integrações. O dono deve reconhecer o próprio site.
- Aplique as mudanças da etapa 2 e os padrões aprovados da etapa 3.
- **Nunca invente fatos**: depoimentos, números de usuários, preços, prêmios, nomes da equipe, certificações. Onde faltar, deixe um espaço claro para o dono preencher ou retire o bloco, e liste na etapa 6. Exemplos de demonstração devem ser marcados como exemplo.
- Mantenha acessível (contraste, foco visível, textos alternativos, navegação por teclado, `prefers-reduced-motion`) e leve (imagens otimizadas, sem bibliotecas desnecessárias).

## 5. Comparar e repetir

Avalie a versão nova com os mesmos critérios e capturas. Enquanto houver nota abaixo de 10 que **você** consiga resolver, corrija e avalie de novo. Antes de encerrar, se estiverem disponíveis:

- `code-review` para achar bugs no código novo, e `simplify` para limpá-lo;
- `artifact-emulator` para ver a página como o usuário vai ver depois de publicada.

Pare quando o que falta depender só do dono. Não suba notas para fingir que chegou a 10.

## 6. Entregar

1. Tabela antes → depois por critério, com a média. Um relatório visual (gráfico de halteres antes/depois) ajuda; use a skill `dataviz` para fazê-lo.
2. O que mudou e por quê, ligando cada mudança a uma referência ou a um problema encontrado.
3. **O que depende do dono** para chegar a 10: informações reais (quem faz, depoimentos, preço fixo, página de privacidade, changelog etc.), em ordem de impacto.
4. Os arquivos da versão nova (e, se possível, publicada como artefato para o dono ver) e as skills usadas.
