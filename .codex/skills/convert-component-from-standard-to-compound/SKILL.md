name: convert-component-from-standard-to-compound
description: Converte um componente React da sua forma padrão para o formato de compound component, seguindo o padrão do projeto.

---

- [Objetivo](#objetivo)
- [Pré-requisitos](#pré-requisitos)
- [Fluxo](#fluxo)
- [Definição de compound](#definição-de-compound)
- [Restrições](#restrições)
- [Plano](#plano)
  - [Estrutura de pasta](#estrutura-de-pasta)
  - [Estrutura do arquivo `Component/index.ts`](#estrutura-do-arquivo-componentindexts)
  - [Estrutura do arquivo `Component/context.ts`](#estrutura-do-arquivo-componentcontextts)
  - [Estrutura do arquivo `Component/story.tsx`](#estrutura-do-arquivo-componentstorytsx)
  - [Responsabilidade da pasta `Component/Root`](#responsabilidade-da-pasta-componentroot)
  - [Estrutura dos arquivos `index.tsx`](#estrutura-dos-arquivos-indextsx)
    - [Root](#root)
  - [Estrutura dos arquivos `types.ts`](#estrutura-dos-arquivos-typests)
  - [Estrutura dos arquivos `styles.module.css`](#estrutura-dos-arquivos-stylesmodulecss)
  - [Responsabilidades dos sub components](#responsabilidades-dos-sub-components)
  - [Responsabilidades dos aux components](#responsabilidades-dos-aux-components)
- [Finalização](#finalização)
- [Quando usar](#quando-usar)

# Objetivo

Converter um componente React da sua forma padrão para o formato de compound component, seguindo o padrão do projeto.

Esta skill altera:

- A implementação do componente
- A API do componente
- O story do componente

Essa skill não altera:

- Os locais onde o componente é consumido. 
- A migração dos consumidores para a nova API Compound Component

# Pré-requisitos

- O usuário informou o nome do componente no prompt
- O componente informado existe
- O nome do componente é claro e objetivo, ou seja, não há dúvidas sobre qual componente o usuário se refere
- O componente não está no formato de compound component ainda

# Fluxo
 
1. Se algum pré-requisito não foi atendido, interrompa e informe o motivo de não ter prosseguido
2. Localize e leia completamente o componente alvo, sua API pública e responsabilidades atuais
3. Analise o padrão predominante de componentes já convertidos, como Figure, BlockQuote, PostCard e Table
4. Defina a decomposição proposta
5. Identifique breaking changes e consumidores afetados
6. Monte um plano para fazer a alteração no componente desejado
7. Aplique alterações no plano, caso seja solicitado
8. Aguarde aprovação do plano
9. Após aprovação, implemente
10. Valide a implementação

# Definição de compound

Considere que o componente está no padrão Compound Component quando sua API pública expõe componentes relacionados através de uma API como:

```tsx
<Component>
  <Component.SubComponent> </Component.SubComponent>
</Component>
```

Não considere apenas a estrutura de pastas para determinar se o componente utiliza o padrão.

# Restrições

Os únicos arquivos que podem ser alterados são aqueles dentro da pasta do componente mencionado.

Se algum arquivo auxiliar que estiver em outra pasta precisar de alteração, deixe isso bem claro no plano, e aguarde aprovação para implementar.

Não altere outros componentes não mencionados. Não crie novos componentes independentes. Não corrija bugs encontrados. Não altere:

- Estilos
- Comportamentos
- Semântica HTML
- Acessibilidade
- Regras de negócio
- Eventos

Essa skill deve apenas refatorar o componente, é apenas uma alteração de código.

A implementação não deve introduzir imports não utilizados, variáveis não utilizadas, erros de TypeScript ou erros de lint. Os únicos erros aceitáveis são aqueles gerados por breaking changes na API pública do componente, que devem ser informados no plano.

Respeite o estilo já adotado pelo projeto. Não introduza novas convenções de nomenclatura, organização ou formatação.

Comentários no código são totalmente desnecessários. Introduza apenas se for extremamente necessário, justifique no próprio comentário o motivo de ele estar ali, e o que preciso fazer para considerar ele "resolvido", para que eu possa removê-lo no futuro.

# Plano

Leia completamente o componente e todos os arquivos necessários para compreender sua API pública (types, interfaces, constantes e utilitários utilizados).

Antes de definir a nova estrutura, identifique as responsabilidades existentes no componente.

Não converta automaticamente cada elemento ou bloco JSX em um componente separado.

O plano deve conter:

- Componente encontrado, nome, path e uma breve descrição dele
- API pública atual, com um pequeno exemplo de uso
- API Compound Component proposta, mostrando como o mesmo exemplo será escrito após a conversão
- Detalhes do Root que será criado
- SubComponents públicos que serão criados e a responsabilidade de cada um
- AuxComponents internos que serão criados e a justificativa de cada um
- Necessidade ou não de Context, com justificativa
- Arquivos que serão criados, movidos ou alterados
- Nova estrutura de pasta do componente
- Breaking changes identificadas, com nomes de arquivos e paths de lugares que chamam o componente da forma antiga

Exemplo de antes e depois da API pública do componente:

```tsx
// Antes
<PostCard
  title="..."
  description="..."
  image="..."
/>

// Depois
<PostCard>
  <PostCard.Image src="..." />
  <PostCard.Title>...</PostCard.Title>
  <PostCard.Description>...</PostCard.Description>
</PostCard>
```

Informe explicitamente no plano onde a conversão introduzirá breaking changes na API pública atual do componente. Isso servirá para consulta futura da pessoa desenvolvedora, e não fará parte da implementação do plano.

Prefira manter elementos simples dentro do componente responsável quando sua extração não trouxer benefício estrutural.

A quantidade de SubComponents e AuxComponents deve ser determinada pelas responsabilidades do componente, não pelo tamanho do JSX.

## Estrutura de pasta

A nova estrutura deve seguir essa linha:

└── Component/
    ├── SubComponent1/
    │   ├── index.tsx
    │   ├── styles.module.css (opcional)
    │   └── types.ts (opcional)
    ├── SubComponent2/
    │   ├── index.tsx
    │   ├── styles.module.css (opcional)
    │   └── types.ts (opcional)
    ├── AuxComponent1/ (opcional)
    │   ├── index.tsx
    │   ├── styles.module.css (opcional)
    │   └── types.ts (opcional)
    ├── AuxComponent2/ (opcional)
    │   ├── index.tsx
    │   ├── styles.module.css (opcional)
    │   └── types.ts (opcional)
    ├── Root/
    │   ├── index.tsx
    │   ├── styles.module.css (opcional)
    │   └── types.ts (opcional)
    ├── context.ts (opcional)
    ├── index.ts
    ├── story.tsx
    └── types.ts (opcional)

Siga os padrões de:

- Estrutura do arquivo
- Convenções de import
- Nomenclatura
- Organização das seções
- Padrão de export
- Estilo de escrita

## Estrutura do arquivo `Component/index.ts`

O `index.ts` principal é responsável por compor e exportar a API pública do Compound Component.

Siga o padrão identificado nos Compound Components existentes no projeto.

- Importa o root e sub-componentes
- Criar uma `const` com o nome do componente
- Passar para ela um `Object.assign` que recebe como primeiro parâmetro o `Root`, como segundo parâmetro um objeto com os subcomponentes
- Exporta essa `const`

Apenas `Root` e os SubComponents públicos devem fazer parte da API composta.

AuxComponents nunca devem ser expostos.

## Estrutura do arquivo `Component/context.ts`

- Imports
- Export da `const` do context
- Export do hook utilizado para resgatar dados do contexto

A `const` do contexto recebe `createContext` e usa `ComponentContextValue | null` no generics. `ComponentContextValue` é importado do `types.ts`.

Dentro do hook, use o contexto criado anteriormente, lance um erro se ele for falsy com uma mensagem informando que o uso do hook exige que ele esteja dentro de um provider, e retorne-o ao final.

Utilize Context somente quando houver estado ou dados compartilhados entre partes do Compound Component, ou quando seu uso evitar prop drilling sem necessidade. O Context deve expor apenas os valores necessários aos componentes consumidores. Não replique todas as props do Root no Context por conveniência.

Não utilize Context quando a prop pertence naturalmente a apenas um componente e pode ser fornecida diretamente a ele.

- Exemplo de componente que não precisa de context: Figure, BlockQuote, Table
- Exemplo de componente que precisa de context: PostCard

Não utilize export default aqui.

## Estrutura do arquivo `Component/story.tsx`

Se existir um `story.tsx` dentro da pasta do componente, atualize-o para utilizar a nova API Compound Component.

Não adicione novos exemplos ou altere o objetivo do story. Faça apenas as adaptações necessárias para preservar as demonstrações existentes.

## Responsabilidade da pasta `Component/Root`

Essa pasta armazena o componente principal, que agrupa todos subcomponentes.

## Estrutura dos arquivos `index.tsx`

Esse arquivo é formado por:

- Imports
- Declaração do function component
- As props:
  - Usam destructuring
  - São tipadas com uma `interface` (preferencialmente) ou `type` (opcionalmente) importado de `types.ts` do mesmo diretório
- Retorno do JSX
- Atribuição da propriedade `displayName` do componente criado no padrão:
  - `'Component'` para o Root
  - `'Component.SubComponent'` para os subcomponents
- Export default do component

### Root

Se esse arquivo estiver dentro da pasta `Root`, a função criada nesse arquivo deve se chamar `Root`.

Faz parte da API pública. É exportado no `index.ts` e acessível via `<Component>`.

Se esse componente precisou de context, o provider do contexto deve ser declarado aqui, envolvendo o JSX retornado.

Exemplo:

```tsx
function Root() {
  const contextValue: ComponentContextValue = { /* ... */ };

  return (
    <ComponentContext.Provider value={contextValue}>
      <div>
        {/* ... */}
      </div>
    </ComponentContext.Provider>
  );
}

Root.displayName = 'Component';

export default Root;
```

## Estrutura dos arquivos `types.ts`

- Imports
- Interfaces e types auxiliares
- Export da interface (preferencialmente) ou type (opcionalmente) principal ao final do arquivo, aquela que será usada para tipar as props do componente dessa pasta

Interfaces e types auxiliares não precisam de export, a menos que precisem ser usados em outro local.

Não utilize export default aqui.

## Estrutura dos arquivos `styles.module.css`

Os componentes convertidos não devem alterar seu visual, essa operação é apenas uma refatoração. Provavelmente será necessário mover pequenos blocos de CSS do arquivo `styles.module.css` da raiz do componente para o novo `styles.module.css` dos subcomponentes ou componentes auxiliares.

As classes devem usar o padrão camelCase, e os seletores devem seguir o máximo possível a mesma ordem que os elementos são declarados no `index.tsx`, para facilitar a leitura e manutenção do CSS.

Breakpoints devem seguir a escala definida no capítulo **Breakpoints** do arquivo `styles/variables.css`.

## Responsabilidades dos sub components

Eles representam uma parte semanticamente relevante do componente, devem ser expostos na API pública do componente e devem permitir que o consumidor controle sua composição.

São exportados no `index.ts` da raiz do componente e acessíveis via `<Component.Subcomponent>`.

São componentes que fazem parte da composição pública do componente e são utilizados explicitamente pelo consumidor.

Em Table, os subcomponents são:

- Header
- Body
- Footer

## Responsabilidades dos aux components

Eles representam uma responsabilidade interna relevante, são utilizados apenas pela implementação interna e não fazer parte da API pública.

São os componentes auxiliares de algum subcomponent ou do Root. O usuário do componente não sabe que ele existe, mas é usado internamente.

Nem todo bloco interno deve virar um AuxComponent.

Crie um AuxComponent quando houver uma responsabilidade interna relevante que justifique sua extração, seja por reutilização, complexidade ou separação de responsabilidades.

Em Table, o aux component é:

- Cell

Aux componentes são opcionais em um compound component.

# Finalização

Ao final, apresente o plano de conversão do componente ao usuário, conforme estrutura definida no capítulo **Plano**, aguarde pedidos de refinamento (caso necessários) e sua aprovação para implementar.

Após implementar, aplique o comando Organize Imports e Format Document em todos arquivos alterados, revise os arquivos criados para garantir que todas as restrições e critérios desta skill foram respeitados antes de concluir a tarefa.

# Quando usar

Use essa skill quando o usuário solicitar para converter um componente da sua forma padrão para compound component.
