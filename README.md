# 🎫 Discord Ticket Bot

Um bot de tickets para Discord desenvolvido em **JavaScript (Node.js)**, criado para facilitar o gerenciamento de atendimentos em servidores. O sistema permite que usuários abram tickets de suporte enquanto a equipe administra os atendimentos de forma organizada e segura através de permissões por cargo.

---

## 🚧 Status do Projeto

✅ Concluído

---

## ✨ Funcionalidades

- 🎟️ **Sistema de Tickets**
  - Criação de tickets de suporte.
  - Organização dos atendimentos em canais dedicados.

- 👥 **Permissões por Cargo**
  - Controle de acesso baseado em cargos do Discord.
  - Apenas membros autorizados podem visualizar e gerenciar tickets.

- 🛠️ **Gerenciamento de Tickets**
  - Fechamento de tickets.
  - Controle do fluxo de atendimento.
  - Organização dos canais de suporte.

- ⚡ **Automação**
  - Criação automática dos canais de atendimento.
  - Gerenciamento simplificado para moderadores e equipe de suporte.

---

## 🛠️ Tecnologias Utilizadas

- JavaScript (Node.js)
- Discord.js
- Discord API

---

## 🚀 Como Executar o Projeto

### 1. Clone o repositório

```bash
git clone <URL_DO_REPOSITORIO>
```

### 2. Acesse a pasta do projeto

```bash
cd nome-do-projeto
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto e configure as informações necessárias.

Exemplo:

```env
TOKEN=SEU_TOKEN_DO_BOT
CLIENT_ID=SEU_CLIENT_ID
GUILD_ID=ID_DO_SERVIDOR
```

> Caso o projeto utilize outras variáveis de ambiente, adicione-as ao arquivo `.env`.

### 5. Execute o bot

```bash
npm start
```

ou, caso utilize o Nodemon:

```bash
npm run dev
```

---

## 📂 Estrutura do Projeto

```text
📦 discord-ticket-bot
├── commands/
├── events/
├── handlers/
├── utils/
├── .env
├── index.js
├── package.json
└── README.md
```

> A estrutura pode variar de acordo com a organização do projeto.

---

## 🤝 Contribuições

Contribuições são bem-vindas!

Caso encontre algum problema ou tenha sugestões de melhorias, fique à vontade para abrir uma **Issue** ou enviar um **Pull Request**.

---

## 👨‍💻 Autor

Desenvolvido por **Enzo**.
