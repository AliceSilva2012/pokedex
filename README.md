# Pokédex Web ⚡🔴

<img width="1440" height="762" alt="image" src="https://github.com/user-attachments/assets/fd314031-744a-45ab-a3f6-28ae59a00f4f" />

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![PokéAPI](https://img.shields.io/badge/Pok%C3%A9API-EF5350?style=for-the-badge&logo=pokemon&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini%20Pro-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)

> Uma **Pokédex** clássica e interativa refatorada para uma arquitetura full-stack com **Node.js** e **Express.js**, integrando a **PokéAPI** com cache em memória no servidor, sprites animados, gritos originais (`latest` e `legacy` 8 bits), modal de detalhes com barras de status base e gerenciamento de **Meu Time** (até 6 Pokémon) salvo no `localStorage`.

---

## 💻 Sobre o Projeto

O projeto **Pokédex Web** (`pokedex`) nasceu como uma aplicação front-end em HTML, CSS e JavaScript puro e foi evoluído para uma arquitetura **full-stack** com **Node.js** e **Express.js**.

A aplicação preserva o visual clássico da Pokédex na tela principal, agora apoiada por um servidor proxy em Express que consulta a **PokéAPI**, organiza os dados relevantes e mantém um **cache em memória** (`Map`) para deixar a navegação entre Pokémon muito mais rápida.

Além da busca por nome ou número e dos botões de navegação (`Anterior` / `Próximo`), o projeto conta com um **modal de detalhes** completo (badges de tipos, altura, peso, habilidades, barras de status base e arte oficial), reprodução de **gritos** (com alternância entre o som moderno e o retrô 8 bits pela tecla `L`) e um sistema de **Meu Time Pokémon** salvo localmente no navegador.

---

## ⚙️ Funcionalidades

- **Proxy da PokéAPI com Cache em Memória:** Rota dedicada no Express (`GET /api/pokemon/:nomeOuId`) que busca e formata os dados da **PokéAPI**, armazenando cada Pokémon em cache (`Map`) tanto pelo `id` quanto pelo `name`.
- **Visual Clássico com Sprites Animados:** Mantém o layout tradicional da Pokédex com sprite animado da 5ª geração (e fallback automático para sprite estático ou arte oficial).
- **Busca por Nome ou Número + Navegação:** Pesquisa instantânea ignorando letras maiúsculas/minúsculas (`toLowerCase()`) e botões **Anterior** / **Próximo** para percorrer a Pokédex.
- **Gritos dos Pokémon (`latest` e `legacy`):** Ao clicar no sprite na tela da Pokédex ou no botão **🔊 Ouvir Grito** dentro do modal, o áudio original é reproduzido sem sobrepor sons anteriores. A tecla **`L`** alterna entre o modo moderno (`latest`) e o retrô 8 bits (`legacy`).
- **Modal de Detalhes Completo:** Exibe arte oficial, número formatado (`#001`), badges coloridos por tipo, altura, peso, habilidades e barras visuais de **Status Base** (`HP`, `Attack`, `Defense`, `Sp. Atk`, `Sp. Def`, `Speed`).
- **⭐ Meu Time Pokémon (`localStorage`):** Permite montar e salvar um time de até **6 Pokémon** diretamente no navegador, com visualização em grade, atalho clicável para abrir qualquer Pokémon do time na Pokédex e remoção rápida.

---

## 🏗️ Arquitetura

O projeto utiliza uma arquitetura dividida em duas camadas principais:

- **Front-end (`public/`):** responsável pela interface clássica da Pokédex, reprodução dos gritos, renderização do modal de detalhes, barras de status, gerenciamento do **Meu Time** (`localStorage`) e comunicação assíncrona com o back-end via Fetch API.
- **Back-end (`server.js`):** responsável por servir os arquivos estáticos, intermediar as requisições para a **PokéAPI**, formatar o JSON de resposta e gerenciar o cache em memória (`Map`).

---

## 🧠 Fluxo da Arquitetura

```mermaid
flowchart LR
    A[⚡ Usuário / Navegador] -->|Fetch API| B[💻 Front-End]
    B <-->|Meu Time - até 6 Pokémon| E[(🗂️ localStorage)]
    B -->|GET /api/pokemon/:nomeOuId| C[⚙️ Servidor Express]
    C -->|Hit| D[(⚡ Cache em Memória - Map)]
    C -->|Miss| F[🌐 PokéAPI]
    F -->|Dados + Sprites + Cries| D
    B -->|Clique no Sprite / Tecla L| G[🔊 Áudio: Latest / Legacy]
```

---

## 🔌 Endpoints da API REST

O servidor Express expõe uma rota dedicada para consulta otimizada de Pokémon:

| Método | Rota | Descrição | Parâmetro / Retorno |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/pokemon/:nomeOuId` | Busca o Pokémon na PokéAPI (com cache em memória por `id` e `name`) e retorna os dados formatados. | Params: `nomeOuId` (ex.: `25` ou `pikachu`) → `JSON` |

---

## 📸 Demonstração das Funcionalidades

### 1. Pokédex Clássica & Navegação
A tela principal mantém o visual nostálgico da Pokédex com o sprite animado dentro da tela, campo de busca por nome ou número e botões de navegação (**Anterior**, **Detalhes** e **Próximo**).

<img width="1440" height="761" alt="image" src="https://github.com/user-attachments/assets/d9c7ad15-71b7-4f80-8b35-5e32fdda5e3f" />

### 2. Modal de Detalhes & Barras de Status Base
Ao clicar em **Detalhes**, o modal exibe a arte oficial do Pokémon, número formatado, badges coloridos dos tipos, altura, peso, habilidades e as barras visuais de **Status Base**.

<img width="1437" height="523" alt="image" src="https://github.com/user-attachments/assets/faa89f44-8642-4431-b119-4bbb8952b4c1" />

### 3. ⭐ Meu Time Pokémon (`localStorage`)
Pelo botão no topo da tela, o usuário acompanha seu time de até **6 Pokémon** salvo localmente no navegador, podendo adicionar/remover pelo modal de detalhes ou clicar em qualquer membro do time para carregá-lo direto na Pokédex.

<img width="1439" height="430" alt="image" src="https://github.com/user-attachments/assets/f3524036-87d0-4059-99ea-a8f2c99da3a7" />

---

## 🌎 Teste meu projeto no seu navegador!

- **🔗 Pokédex Web:** [VEJA ESTE PROJETO NO SEU NAVEGADOR!](https://pokedex-one-coral-58.vercel.app)

---

## 🚀 Como Executar o Projeto Localmente

Caso queira clonar o projeto e rodar o código diretamente na sua máquina, siga os passos abaixo:

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado (versão 18.x ou superior recomendada).
- [Git](https://git-scm.com) instalado na máquina.
- Um editor de código como o [VS Code](https://code.visualstudio.com/).

### ☕ Passo a Passo

1. **Clone este repositório:**
   ```bash
   git clone https://github.com/AliceSilva2012/pokedex.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd pokedex
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Execute o servidor (Back-end):**
   ```bash
   npm start
   ```
   *(Caso encontre erro de certificado TLS local no seu ambiente de desenvolvimento, use `npm run dev`.)*

5. **Acesse no navegador:**
   ```text
   http://localhost:2800
   ```

---

### 🧪 Como Testar o Endpoint (`curl`)

Com o servidor rodando localmente na porta `2800`, você pode testar a rota diretamente pelo terminal:

<details>
<summary><b>⚡️ Ver comandos <code>curl</code> para testar a API</b></summary>

```bash
# Buscar Pokémon pelo nome
curl http://localhost:3000/api/pokemon/pikachu

# Buscar Pokémon pelo ID da Pokédex
curl http://localhost:2800/api/pokemon/25
```

</details>

---

## 🛠️ Tecnologias Utilizadas

- **Node.js & Express.js:** Servidor HTTP, rota REST proxy (`GET /api/pokemon/:nomeOuId`), CORS, middleware `express.static` e módulo nativo `path`.
- **JavaScript (ES6+):**
  - Requisições assíncronas com `fetch` e `async/await`.
  - Cache em memória no servidor com `Map`.
  - Reprodução de áudio dinâmico via `new Audio()` com controle de sobreposição e alternância de modo (`L`).
  - Manipulação do DOM, modais interativos e barras de status dinâmicas.
  - Persistência do **Meu Time** no cliente via **Web Storage API** (`localStorage`).
- **HTML5 & CSS3:** Posicionamento responsivo sobre a moldura clássica da Pokédex, Flexbox, Grid para o time, badges coloridos por tipo e tema escuro.
- **API Externa:** PokéAPI (`pokeapi.co`).
- **Git & GitHub:** Versionamento de código e organização do repositório.

| Categoria | Tecnologias |
|---|---|
| **Back-end** | Node.js, Express.js, CORS |
| **Front-end** | HTML5, CSS3, JavaScript (ES6+) |
| **API Externa** | PokéAPI |
| **Persistência / Cache** | `Map` (memória no servidor), `localStorage` |
| **Versionamento** | Git, GitHub |

---

## 🤝 Desenvolvimento & Mentoria com IA

Este projeto foi desenvolvido com o auxílio do **Google Gemini Pro**, atuando como tutor técnico e *pair programmer* durante a refatoração para Node.js/Express, criação do proxy com cache em memória, construção do modal de detalhes e implementação do sistema de **Meu Time**.

---

## 📁 Estrutura de Arquivos

```text
pokedex/
├── public/
│   ├── index.html
│   ├── scripts.js
│   └── styles.css
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

---

<div align="center">
  <p>Gostou? Deixa uma estrela no repositório! ⭐️</p>
</div>
