
# 💅 Doll House Beauty — Sistema de Gestão & Autoatendimento para Salão de Beleza

Sistema web completo desenvolvido para gerenciar a operação diária do salão de beleza **Doll House Beauty**, unindo uma Landing Page institucional, um Portal de Autoagendamento para clientes e um painel interno completo para profissionais, recepção e gerência.

---

## ✨ Principais Funcionalidades

- **Portal do Cliente (Autoatendimento):** Escolha de serviços e profissionais, visualização em tempo real apenas de horários livres, histórico de atendimentos e cancelamento respeitando a política de antecedência.
- **Agenda do Profissional:** Visualização diária/semanal exclusiva, bloqueio de horários (folgas, almoço, imprevistos) e proteção contra alterações na agenda de colegas.
- **Gestão de Clientes & Ficha de Anamnese:** Cadastro de contatos e histórico químico detalhado (alergias e compatibilidade de produtos) com controle de permissão restrito a profissionais e gerentes.
- **Gestão de Estoque:** Separação entre produtos de **Consumo Interno** (lavatório) e **Revenda**, com alertas automáticos de estoque baixo.
- **Financeiro, PDV & Comissionamento:** Fechamento de comanda unificada, rateio de pagamentos (PIX, Cartão, Dinheiro), cálculo automático de comissão por profissional e fluxo de caixa diário.
- **Clube de Assinatura / Pacotes:** Venda e controle de pacotes de sessões com abate automático e verificação de validade.
- **Painel da Recepção:** Gestão centralizada de marcações e alertas imediatos em caso de conflito de agenda ou imprevistos.

---

## 🛠️ Tecnologias Utilizadas

### **Back-end**
- **Node.js** & **Express**
- **TypeScript** & **TSX**
- **PostgreSQL** & **Knex.js** (Query Builder)
- **JWT (JSON Web Token)** & **Bcrypt** (Autenticação e criptografia de senhas)
- **Dotenv**

### **Front-end & Landing Page**
- **React** & **Vite**
- **TypeScript**
- **Tailwind CSS v4**
- **React Icons**

### **Infraestrutura & Banco de Dados**
- **Docker** & **Docker Compose** (Container PostgreSQL)

---

## 📂 Estrutura do Repositório

```text
-Doll-House-Beauty-lp/
├── backend/                  # API RESTful em Node.js + Express + Knex
│   └── src/
│       ├── controller/       # Controle das requisições e respostas HTTP
│       ├── database/         # Configuração de conexão com o PostgreSQL
│       ├── middleware/       # Autenticação JWT e controle de permissões
│       ├── repositories/     # Queries e acesso direto ao banco de dados
│       ├── routes/           # Definição dos endpoints da API
│       ├── services/         # Regras de negócio da aplicação
│       ├── types/            # Interfaces e tipagens TypeScript
│       └── server.ts         # Ponto de entrada do servidor
├── frontend/                 # Aplicação Web (Portal do Cliente & Painel Interno)
│   └── src/
│       ├── features/         # Módulos (auth, dashboard, register, etc.)
│       ├── lib/              # Configurações de clientes HTTP e utilitários
│       └── routes/           # Roteamento e proteção de rotas
├── landing-page/             # Página institucional e catálogo de serviços
│   └── src/
│       ├── components/       # Componentes reutilizáveis (Buttons, Cards, NavBar)
│       └── layout/           # Seções da página (hero, servicos, equipe, contact, footer)
└── docker-compose.yml        # Orquestração do banco de dados PostgreSQL

```

## 🚀 Como Executar o Projeto

### Passo 1: Subir o Banco de Dados (Docker)
Na raiz do projeto, execute o Docker Compose para iniciar o container do PostgreSQL:
```
docker-compose up -d
```

### Passo 2: Configurar e Executar o Back-end

1. Acesse a pasta do backend:
```
cd backend
```

2. Instale as dependências:
```
npm install
```

3. Crie um arquivo `.env` na raiz da pasta `backend` com as seguintes credenciais:
```env
PORT=sua port
JWT_KEY=sua_chave_secreta_gerada
BCRYPT_SALT=
PGPORT=sua porta
PGHOST=seu host
PGUSER=seu user
PGPASSWORD=sua senha
PGDATABASE=seu database
```
4. Execute o script SQL de criação das tabelas (`backend/src/database/Banco.sql`) no seu banco PostgreSQL (utilizando uma ferramenta como DBeaver ou pgAdmin).

5. Aplique as migrations (seguras para rodar mais de uma vez) e crie o administrador inicial:
```
npm run db:migrate
npm run db:seed
npm run db:seed:demo   # opcional: procedimentos e 2 especialistas de exemplo
```
> O admin é criado com `ADMIN_EMAIL` / `ADMIN_SENHA` do `.env` (padrão: `admin@dollhouse.com` / `admin123`).
> O cadastro público (`/register`) cria apenas contas de **cliente**; profissionais e recepcionistas são cadastrados pelo admin.

6. Inicie o servidor em modo de desenvolvimento:
```
npm run dev
```
*(A API estará rodando em `http://localhost:5000`)*

### Passo 3: Executar a Landing Page e o Front-end
Abra um novo terminal para cada uma das pastas de interface (`landing-page` e `frontend`), instale as dependências e inicie o ambiente de desenvolvimento:

* **Para a Landing Page:**
```
cd landing-page
npm install
npm run dev
```

* **Para o Front-end:**
```
cd frontend
npm install
npm run dev
```
## 👩‍💻 Autoria
Desenvolvido por **Gabrieli V. Duarte** — Projeto Full Stack *Doll House Beauty*.
