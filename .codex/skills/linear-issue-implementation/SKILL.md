---
name: linear-issue-implementation
description: Iniciar a implementação de uma issue do Linear neste repositório ou retomá-la na mesma conversa, com planejamento e aprovação.
---

# Implementar issue do Linear

## Objetivo e quando usar

Use esta skill para iniciar uma tarefa ainda não iniciada ou retomar, a pedido do usuário, a execução da mesma issue, desde que a branch e/ou o plano tenham sido criados nesta conversa. Ao iniciar a implementação ou retomar, qualquer alteração staged, unstaged ou arquivo não rastreado, e qualquer commit na branch feature à frente da branch principal local, interrompem o fluxo, mesmo quando feitos pelo agente; preserve-os e informe ao usuário. Após o início da implementação, as alterações produzidas pelo agente fazem parte do trabalho normal desta execução.

Receba uma URL HTTPS de issue em `linear.app` ou um identificador como `DEM-123`. Antes de operar o Git, confirme pela integração do Linear que a issue existe e está acessível. Se a entrada for inválida ou a issue não puder ser confirmada, interrompa e esclareça se houve falha de conexão ou se a issue não existe ou está inacessível.

## Retomada na mesma sessão

Se o usuário pedir para retomar a mesma issue nesta conversa, use o contexto da sessão para reconhecer a execução e seus recursos. Reutilize o nome da branch feature e o nome do arquivo do plano registrados no contexto da conversa. Identifique-os pelos nomes exatos; se um nome mudar, considere o recurso de nome diferente como uma implementação nova. Se o plano existir e tiver sido aprovado, releia-o e verifique se corresponde à versão aprovada no contexto, usando hash se necessário; se não puder confirmar ou houver mudança, peça nova aprovação.

Confirme a branch ativa e verifique alterações staged, unstaged e arquivos não rastreados: se houver qualquer um, interrompa e informe a branch ativa, preservando integralmente o diff e os arquivos. Atualize as referências das branches remotas e procure a branch feature pelo nome exato, localmente e no remoto. Compare seus commits com a branch principal local: se a branch feature tiver commits à frente, interrompa; se apenas a branch principal local estiver à frente, prossiga sem rebase. A branch feature local é obrigatória: faça checkout dela se existir; se existir apenas no remoto, interrompa e informe ao usuário. Se não existir localmente nem no remoto, crie a branch feature local a partir da branch principal local. Confirme que a branch feature está ativa antes de trabalhar. Se o plano de nome esperado não existir, crie-o e peça aprovação.

Releia a issue e seus comentários, analise novamente o projeto associado e verifique novamente as skills solicitadas conforme a seção Linear e análise da tarefa. Compare requisitos e código atual ao plano. Apresente discrepâncias concretas ao usuário, incorpore-as ao mesmo plano e salve-o antes de pedir nova aprovação. Se o plano foi cancelado, reapresente-o e aguarde aprovação explícita ou alterações antes de implementar. Em outra interrupção, prossiga dentro da aprovação já dada; se houver dúvida sobre a aprovação ou mudança no plano, peça nova aprovação. Salve cada alteração solicitada no mesmo arquivo antes de reapresentá-lo. Uma branch principal local mais recente, por si só, não exige atualizar ou aprovar novamente o plano.

## Git: preparar a branch principal

Identifique a branch principal e sua correspondente remota. Verifique alterações staged, unstaged e arquivos não rastreados: se houver qualquer alteração, interrompa sem descartá-la ou usar stash. Se a branch principal não estiver ativa, ative-a; se o Git bloquear a troca, interrompa e informe ao usuário. Atualize a branch principal ativa a partir da correspondente remota usando `git pull --ff-only`. Se a atualização simples não for possível, interrompa e informe o bloqueio.

## Linear e análise da tarefa

Leia a descrição da issue, seus comentários, relações e anexos relevantes e analise também o projeto ao qual a issue pertence, quando houver. Se a integração não conseguir ler o projeto associado, interrompa e informe o bloqueio. Investigue o repositório na branch principal atualizada e avalie requisitos, critérios de aceite, dependências e bloqueios antes de criar a branch feature. Identifique, quando houver, as skills solicitadas pela issue, informando nome, caminho e existência. Aceite apenas skills em `.codex/skills/` deste projeto; se uma skill solicitada estiver fora desse diretório ou não for encontrada, interrompa e informe o usuário. Antes do plano, leia o `SKILL.md` das skills necessárias para planejá-lo. Interrompa e explique os demais bloqueios concretos.

## Label para o tipo da branch

Leia as labels atuais da issue no Linear. As labels válidas para o tipo são `fix`, `performance`, `feature`, `improvement`, `docs`, `test`, `ci`, `build`, `style`, `refactor` e `chore`, comparadas sem diferenciar maiúsculas e minúsculas. Deve haver exatamente uma label válida; ignore labels que não estejam nessa lista ao contar. Se não houver nenhuma ou houver mais de uma label válida, interrompa e informe o erro e as labels encontradas. Use a label válida em minúsculas como tipo da branch feature, sem escolhê-lo por julgamento ou por Conventional Commits. O tipo de uma issue é fixo durante toda a execução. Registre no contexto o tipo obtido inicialmente e, ao retomar, confira novamente as labels e compare o tipo atual com o registrado e com o prefixo da branch feature. Se o tipo tiver mudado, interrompa e informe ao usuário que isso não é permitido e que deve ser criada uma nova issue com o tipo correto.

O fluxograma abaixo documenta os objetivos associados às labels; a label efetivamente atribuída no Linear determina o tipo.

```mermaid
flowchart TD
    A[Qual é o objetivo da tarefa?] --> B{Impacta a experiência do usuário?}

    B -->|Sim| C{Corrige um comportamento incorreto?}
    C -->|Sim| FIX[fix]
    C -->|Não| D{O objetivo é melhorar a performance?}
    D -->|Sim| PERF[performance]
    D -->|Não| E{Adiciona uma nova funcionalidade?}
    E -->|Sim| FEAT[feature]
    E -->|Não| IMP[improvement]

    B -->|Não| F{Altera a documentação?}
    F -->|Sim| DOCS[docs]
    F -->|Não| G{Adiciona ou modifica testes?}
    G -->|Sim| TEST[test]
    G -->|Não| H{Altera processos de CI/CD?}
    H -->|Sim| CI[ci]
    H -->|Não| I{Altera o build ou dependências?}
    I -->|Sim| BUILD[build]
    I -->|Não| K{Altera apenas a formatação do código?}

    K -->|Sim| STYLE[style]
    K -->|Não| L{Melhora a estrutura do código?}
    L -->|Sim| REFACTOR[refactor]
    L -->|Não| CHORE[chore]

    classDef userImpact fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef internal fill:#dbeafe,stroke:#2563eb,color:#1e3a8a

    class FIX,PERF,FEAT,IMP userImpact
    class DOCS,TEST,CI,BUILD,STYLE,REFACTOR,CHORE internal
```

## Git: branch feature

Após concluir que a tarefa pode ser iniciada, defina o nome da branch feature como `<tipo>/<id>-<titulo>`, com o tipo obtido exclusivamente da label válida da issue no Linear, ID minúsculo e título em minúsculas e sem acentos. Converta pontuação, espaços e outros separadores em hífens simples e reduza sequências de hífens a um só. Exemplo: `feature/dem-123-adicionar-pagina-de-contato`. O título normalizado deve ser não vazio e válido por si só como nome de branch Git; valide também o nome completo. Se algum nome for inválido, interrompa e informe ao usuário.

Antes de verificar planos, crie `~/.codex/plans` se ainda não existir; interrompa se não for possível criar ou acessar o diretório. Atualize as referências das branches remotas antes de procurar a branch feature pelo nome exato, localmente e no remoto, e o plano pelo nome exato do arquivo em `~/.codex/plans`. Se o nome de um deles mudar, considere o nome diferente uma implementação nova. Se não puder consultar as branches remotas, interrompa e informe ao usuário. Se houver plano preexistente não criado nesta execução, interrompa e informe ao usuário.

A branch feature pode existir, mas se tiver commits à frente da branch principal local, inclusive em caso de históricos divergentes, interrompa e informe o motivo. Se apenas a branch principal local estiver à frente, prossiga sem rebase. A branch feature local é obrigatória: faça checkout dela se existir; se existir apenas no remoto, interrompa e informe ao usuário. Se não houver branch feature local nem remota para a issue, crie a branch feature local a partir da branch principal atualizada. Confirme que a branch feature está ativa antes de trabalhar.

## Plano e aprovação

O plano fica em `~/.codex/plans/<tipo>-<id>-<titulo>.md`, usando o nome da branch feature com a barra `/` substituída por hífen `-`; por exemplo, `~/.codex/plans/feature-dem-123-adicionar-pagina-de-contato.md`. Se `~/.codex/plans` não existir, tente criá-lo; se não conseguir criar ou acessar o local, interrompa e informe o usuário. A verificação de plano preexistente ocorre antes de criar a branch feature. Um plano criado nesta execução pode ser sobrescrito nas iterações solicitadas pelo usuário.

Crie o plano após investigar o código, sem alterar código. Inclua, conforme aplicável, arquivos a alterar, criar ou remover; tipos, contratos, APIs, fluxo de dados, alterações de fluxos e respostas de terceiros; verificações; e pendências além do código. Indique incertezas e decisões em aberto.

Salve o plano em um único arquivo na pasta pessoal do usuário (`~/.codex/plans/`), fora do repositório. Sobrescreva esse mesmo arquivo a cada iteração solicitada pelo usuário, antes de apresentar a versão atualizada; não versione o plano no Git nem crie arquivos separados por versão. Exiba o conteúdo integral do plano em Markdown no terminal, junto com as demais respostas, a cada apresentação ou reapresentação. Ofereça a opção de abri-lo como um novo arquivo na IDE, caso o usuário queira. Apresente o plano para que o usuário escolha: (a) aprovar a implementação; (b) solicitar alterações (e quais); ou (c) cancelar. Aguarde resposta explícita. Em (b), atualize e salve o plano, apresente-o novamente e peça a escolha A, B ou C novamente; em (c), encerre sem implementar e mantenha o plano salvo; em (a), registre no contexto a aprovação do plano e inicie a implementação. Se não puder salvar o plano, interrompa e informe o motivo, inclusive restrições de permissão.

## Implementação e entrega

Após aprovação e imediatamente antes de implementar, consulte novamente as labels da issue no Linear. Confirme que há exatamente uma label válida e que seu tipo corresponde ao tipo registrado inicialmente e ao prefixo da branch feature; se não houver nenhuma, houver mais de uma ou o tipo tiver mudado, interrompa e informe o erro, seguindo a regra de tipo fixo da issue. Se não conseguir consultar as labels, interrompa e informe o bloqueio. Antes de iniciar a implementação, consulte os status da equipe da issue e mova a issue para In Progress no Linear; se já estiver nesse status, prossiga. Se o status não existir ou a atualização falhar, interrompa e informe o bloqueio. Quando necessário e houver skills aplicáveis, leia seus arquivos `SKILL.md` e aplique suas instruções; a implementação não exige uma skill adicional quando nenhuma for necessária. Siga os padrões do repositório. Implemente os critérios de aceite e os requisitos aplicáveis da descrição, dos comentários e do projeto da issue, mesmo quando não estiverem repetidos nos critérios de aceite. Execute as verificações pertinentes, como lint, formatação, tipagem e ordenação de imports. Se algum critério não puder ser verificado, informe a limitação e não declare conclusão completa.

Revise toda a mudança contra os critérios de aceite e os requisitos aplicáveis da descrição, dos comentários e do projeto da issue: alterações staged e unstaged em arquivos rastreados, conteúdo de arquivos não rastreados e commits da branch feature em comparação com o estado atual da branch principal local, sem atualizá-la durante a revisão. Identifique alterações de outra origem sem descartá-las. Limite a revisão aos critérios de aceite, aos requisitos aplicáveis da issue e do projeto e aos problemas introduzidos pela implementação. Corrija os pontos em aberto identificados nesse escopo e repita a revisão e as verificações pertinentes até não haver pontos faltantes. Para o mesmo problema na implementação de código, faça até três tentativas distintas de correção, com investigação antes de cada tentativa; se continuar impedindo a implementação correta após as três, encerre e relate o que faltou, sem declarar a implementação completa. Para outros bloqueios descritos nesta skill, interrompa na primeira ocorrência; também interrompa imediatamente se não for possível prosseguir com segurança. Mantenha o trabalho no diff da branch feature; não crie commits, faça push ou abra PR sem solicitação explícita.

Informe ao usuário a conclusão, a branch feature, as alterações e as verificações. Se não conseguir concluir, explique o que falta e os bloqueios.

## Bloqueios e limites

Ao identificar requisito ou informação essencial faltante, pendência impeditiva relacionada ao código ou à demanda, arquivo necessário inexistente, skill solicitada ausente ou fora de `.codex/skills/`, bloqueio do Git, problema de acesso na pasta pessoal de planos `~/.codex/plans/`, conflito que não possa ser resolvido com segurança ou outro bloqueio concreto fora das tentativas de correção de código descritas acima, interrompa na primeira ocorrência e informe o problema e o necessário para prosseguir. Não trate como bloqueio um arquivo que o próprio plano prevê criar nem a ausência da branch feature e/ou do plano que a retomada autoriza criar.

Pendências além do código, como configuração posterior de variável de ambiente, devem constar no plano e na conclusão e não bloqueiam o desenvolvimento. Se forem necessárias para verificar um critério de aceite, registre que a verificação está bloqueada e não declare conclusão completa até realizá-la.

