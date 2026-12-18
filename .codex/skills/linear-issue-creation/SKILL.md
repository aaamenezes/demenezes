---
name: linear-issue-creation
description: Criar uma issue no Linear a partir de perguntas sobre objetivo, comportamento, detalhes técnicos e testes manuais.
---

# Criar issue no Linear

Conduza a conversa em português, salvo preferência diferente do usuário. Peça uma informação por vez e aguarde a resposta antes de fazer a próxima pergunta. Aproveite informações já fornecidas e não peça novamente respostas já claras. Use a integração do Linear para consultar dados atuais e criar a issue.

## Levantamento

Pergunte o título e obtenha informações para cada seção da descrição:

- **Resumo:** pergunte exatamente: "Qual o resumo em poucas palavras?"
- **Comportamento atual:** como a aplicação funciona com o código atual, antes de qualquer alteração. Investigue o código pertinente quando acessível; diferencie fatos verificados de informações fornecidas e esclareça lacunas sem inventar comportamento.
- **Comportamento desejado:** como a aplicação deverá funcionar quando a issue estiver concluída.
- **Especificações técnicas:** pastas, arquivos, funções, componentes, tipagens, skills e outros detalhes relevantes. Investigue o repositório quando pertinente; indique nome completo e caminho das skills mencionadas, verificando sua existência quando possível. Não invente caminhos ou imponha uma solução não solicitada.
- **Cenários de teste:** proponha cenários manuais verificáveis, com passos e resultados esperados, que cubram o comportamento desejado. Peça esclarecimentos quando necessário.

Consulte e liste os projetos existentes e acessíveis no Linear, incluindo todas as páginas dos resultados, para o usuário escolher. Identifique a equipe a partir do projeto e do contexto; se houver ambiguidade, pergunte. Verifique os estados e labels disponíveis para essa equipe.

Pergunte também:

- **Prioridade:** sugira Medium como padrão, permitindo outra escolha.
- **Responsável:** sugira o usuário autenticado (`me`) como padrão, permitindo outra escolha.
- **Status:** ofereça Planning ou Todo, conforme os estados reais da equipe; peça escolha. Se algum não existir, informe e peça uma alternativa disponível, sem criar ou trocar estados por conta própria.
- **Label de tipo:** sugira a mais adequada entre `fix`, `performance`, `feature`, `improvement`, `docs`, `test`, `ci`, `build`, `style`, `refactor` e `chore`, com base nas informações obtidas, e permita que o usuário escolha. Verifique se a label escolhida está disponível para a equipe; se não estiver, informe e peça uma alternativa, sem criar labels.

Trate os padrões como escolhas propostas e aceite as preferências explícitas do usuário. Se os dados do Linear estiverem inacessíveis ou não for possível identificar a equipe ou um campo necessário, explique o bloqueio e peça o dado ou a ação necessária.

## Criação

Redija a descrição em Markdown com as cinco seções acima, mantendo as especificações úteis para quem implementará a issue. Antes de criar, pesquise possíveis issues duplicadas no Linear. Caso encontre uma possível duplicata relevante, mostre-a ao usuário e pergunte se ainda deseja criar outra.

Quando os dados necessários e as escolhas estiverem definidos, apresente ao usuário uma revisão completa com título, descrição integral, equipe, projeto, prioridade, responsável, status e label. Peça uma confirmação final explícita e aguarde a resposta antes de criar a issue. Se o usuário solicitar alterações, aplique-as e apresente novamente os dados atualizados para confirmação. Crie a issue somente após a aprovação explícita da versão final. Se a criação retornar resultado incerto, verifique se a issue existe antes de tentar novamente para evitar duplicatas. Informe o identificador e o link da issue criada.
