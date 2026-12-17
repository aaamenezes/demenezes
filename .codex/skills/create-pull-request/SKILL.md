---
name: create-pull-request
description: Cria pull requests em draft para a branch main, com título padronizado e descrição baseada na issue do Linear e nas alterações.
---

# Criar pull request

Confira a branch atual antes de qualquer criação. Se estiver na `main` ou não houver uma branch atual identificável, recuse a abertura e explique que é necessário estar em outra branch. A base do PR é sempre `main` e o PR deve ser criado inicialmente como draft.

Identifique a issue correspondente no Linear usando o contexto disponível, como a conversa e a branch, e consulte sua descrição. Se não for possível identificar a issue ou obter informações necessárias para o título e a descrição, peça os dados faltantes; não invente informações. Analise as alterações que entrarão no PR em relação à `main` para descrever a solução e identificar avisos relevantes.

Use o título `[<tipo>/<id>] <titulo>`, preenchendo tipo, identificador e título com base no contexto e na issue. Se algum campo for ambíguo e não puder ser inferido com segurança, pergunte ao usuário.

Na descrição, use headings Markdown a partir do nível 1, aumentando o nível para subseções quando necessário. Inclua a descrição da issue no Linear, a solução adotada e avisos importantes pertinentes. Reserve uma seção vazia ao final chamada `# Evidências` para que imagens e vídeos sejam adicionados depois. Não invente avisos ou evidências.

Crie o PR usando as ferramentas disponíveis, com a branch atual como origem, `main` como base e estado draft. Informe o link do PR criado.
