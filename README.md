
# 🔴 Pokédex Full Stack 👨‍💻

> [!NOTE]
> Pokédex interativa **Full Stack**: um front-end **React + Vite** que consome uma **API REST Spring Boot**, com os dados persistidos em **MongoDB**. Permite pesquisar, filtrar, ordenar, favoritar, **cadastrar, editar e excluir** Pokémon.

<table>
  <tr>
    <td width="800px">
      <div align="justify">
        Este projeto é a <b>Atividade 04</b> da disciplina de Desenvolvimento e Integração de Aplicações Web (desenvolvida em dupla, com <i>Pair Programming</i>). Ele dá continuidade à <b>Atividade 03 (Pokédex com React + Vite)</b>, substituindo o arquivo <code>pokedex-data.json</code> por uma <b>API REST em Spring Boot</b> conectada ao <b>MongoDB</b>. Os dados iniciais (151 Pokémon, 18 tipos e 12 treinadores) vêm do <code>Script_Pokedex.sql</code>, adaptado para o <i>modelo de documentos</i> do MongoDB.
      </div>
    </td>
    <td>
      <div align="center" style="font-size:72px">🔴</div>
    </td>
  </tr>
</table>

---

## 📚 Índice
- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
  - [Fluxo de dados](#fluxo-de-dados)
  - [Modelo de dados (MongoDB)](#modelo-de-dados-mongodb)
  - [API REST](#api-rest)
- [Instalação e Execução](#-instalação-e-execução)
  - [Pré-requisitos](#pré-requisitos)
  - [Variáveis de Ambiente](#-variáveis-de-ambiente)
  - [Instalação de Dependências](#-instalação-de-dependências)
  - [Inicialização do Banco de Dados (MongoDB)](#-inicialização-do-banco-de-dados-mongodb)
  - [Como Executar a Aplicação](#-como-executar-a-aplicação)
- [Deploy](#-deploy)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [Testes](#-testes)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autores](#-autores)
- [Contribuição](#-contribuição)
- [Agradecimentos](#-agradecimentos)
- [Licença](#-licença)

---

## 🔗 Links Úteis
* 🌐 **Demo Online:** _não publicada (execução local; veja [Como Executar](#-como-executar-a-aplicação))_
* 📖 **Enunciado:** `ATIVIDADE_04.md` (Pokédex com Spring Boot + MongoDB)
* 📄 **Fonte dos dados:** [`Script_Pokedex.sql`](./Script_Pokedex.sql)

---

## 📝 Sobre o Projeto

- **Por que existe:** evoluir a Pokédex da Atividade 03, que lia um arquivo JSON estático, para uma aplicação **Full Stack** com persistência real.
- **Qual problema resolve:** com os dados em um banco, é possível **cadastrar, editar e excluir** Pokémon e manter as alterações entre execuções, em vez de depender de um arquivo fixo.
- **Contexto:** acadêmico — trabalho em dupla que exercita modelagem de dados NoSQL, APIs REST, Spring Boot e integração front-end/back-end.
- **Onde pode ser usado:** como exemplo de referência de uma arquitetura em três camadas (React → Spring Boot → MongoDB) e de migração de um modelo relacional (SQL) para documentos.

---

## ✨ Funcionalidades Principais

- 🔎 **Pesquisa** por nome ou número (`25`, `025` ou `#25`), atualizando enquanto digita.
- 🧬 **Filtro por tipo** (os tipos vêm da API).
- 📊 **Ordenação** por ID, nome e por cada atributo.
- ⭐ **Favoritos** salvos no navegador (`localStorage`).
- 📄 **Detalhes** do Pokémon com barras de atributos, total e treinadores.
- 🧑‍🚀 **Aba de treinadores** com insígnias e Pokémon de cada um.
- ➕ **Cadastrar** Pokémon (formulário em modal → `POST`).
- ✏️ **Editar** Pokémon (`PUT`).
- 🗑️ **Excluir** Pokémon, com confirmação (`DELETE`).
- ⚙️ **API REST** com validação de dados e erros padronizados em JSON.
- 🌱 **Carga inicial automática** do MongoDB a partir do `Script_Pokedex.sql`.
- 🔐 **Credenciais fora do código**: a conexão com o banco vem de variável de ambiente.
- 📱 **Layout responsivo** e navegação por teclado.
- ⏳ **Estados de carregamento e erro** (com "Tentar novamente") quando a API está indisponível.

---

## 🛠 Tecnologias Utilizadas

### 💻 Front-end

* **Framework/Biblioteca:** React 18.3
* **Linguagem:** JavaScript ES6+
* **Estilização:** CSS puro (variáveis CSS, grid responsivo)
* **Gerenciamento de Estado:** `useState`, `useEffect` e hooks personalizados (`useLocalStorage`, `useModal`)
* **Comunicação com a API:** `fetch` (`src/services/api.js`)
* **Build Tool:** Vite 7

### 🖥️ Back-end

* **Linguagem/Runtime:** Java 17 (JDK)
* **Framework:** Spring Boot 3.3.5 (Spring Web, Spring Data MongoDB, Bean Validation)
* **Banco de Dados:** MongoDB (preferencialmente MongoDB Atlas)
* **Mapeamento:** Spring Data MongoDB (`MongoRepository`)
* **Testes:** JUnit 5, Mockito e MockMvc

### ⚙️ Infraestrutura & Ferramentas

* **Build do back-end:** Maven
* **Carga de dados:** `scripts/gerar_seed.py` (Python 3) converte o SQL em JSON
* **Nuvem (banco):** MongoDB Atlas

---

## 🏗 Arquitetura

A aplicação segue uma arquitetura em **três camadas**, com o back-end organizado em **Controller → Service → Repository → Model**:

```text
React + Vite  (porta 5173)
     │  fetch (JSON)
     ▼
Spring Boot REST API  (porta 8080)
  Controller  →  Service  →  Repository  →  Model
     │
     ▼
MongoDB  (coleções: pokemons, types, trainers)
```

- **Controller:** recebe as requisições HTTP, valida o corpo (`@Valid`) e devolve JSON.
- **Service:** regras de negócio (ID automático, nome único, tipos válidos, limpeza dos treinadores ao excluir).
- **Repository:** acesso ao MongoDB (Spring Data).
- **Model:** documentos `Pokemon`, `PokemonType` e `Trainer`.
- **Exception handler global:** transforma erros em `{ "status", "message", "errors" }`.
- **DataSeeder:** na primeira execução, popula as coleções vazias com os dados do script.
- **CORS:** libera o endereço do front-end (`http://localhost:5173` por padrão).

**Decisões e trade-offs:**
- Os **tipos ficam dentro do documento do Pokémon** (`"types": ["Electric"]`), no lugar da tabela de relação `Rel_Pokemon_Type` — leitura simples e sem *join*.
- Os **treinadores guardam só os IDs** dos Pokémon (`pokemonIds`), no lugar da tabela `Rel_Trainer_Pokemon`; por isso, ao excluir um Pokémon, a API remove o ID das listas dos treinadores.
- A **pesquisa e os filtros rodam no navegador** sobre a lista recebida (resposta instantânea com 151 itens); a API também oferece `?name=` e `?type=` para consultas diretas.
- Do SQL para o MongoDB: o Mew não tem tipo no script, então fica com `types: []` (exibido como "Typeless"), e as repetições do script (ex.: os três Venonat do Koga) foram mantidas.

### Fluxo de dados

```text
Script_Pokedex.sql ──(gerar_seed.py)──► seed/*.json ──(DataSeeder, 1ª execução)──► MongoDB
MongoDB ──► Repository ──► Service ──► Controller ──► JSON ──► api.js ──► componentes React
```

### Modelo de dados (MongoDB)

Coleção `pokemons` (o número da Pokédex é o `_id`):

```json
{
  "_id": 25,
  "name": "Pikachu",
  "hp": 35, "attack": 55, "defense": 30,
  "specialAttack": 50, "specialDefense": 40, "speed": 90,
  "types": ["Electric"]
}
```

| Coleção | Documento de exemplo | Origem no SQL |
| :--- | :--- | :--- |
| `pokemons` | `{ "_id": 25, "name": "Pikachu", ..., "types": ["Electric"] }` | `Pokemon` + `Rel_Pokemon_Type` + `Types` |
| `types` | `{ "_id": 5, "name": "Electric" }` | `Types` |
| `trainers` | `{ "_id": 1, "name": "Ash", "badges": 9, "pokemonIds": [25, 3, 6, 9, 131, 143] }` | `Trainers` + `Rel_Trainer_Pokemon` |

### API REST

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/pokemons` | Lista todos os Pokémon (filtros opcionais: `?name=pika`, `?type=Electric`) |
| `GET` | `/api/pokemons/{id}` | Busca um Pokémon pelo ID (`404` se não existir) |
| `POST` | `/api/pokemons` | Cadastra um Pokémon (`201` + `Location`). O `id` é opcional: em branco, usa o próximo número |
| `PUT` | `/api/pokemons/{id}` | Atualiza um Pokémon |
| `DELETE` | `/api/pokemons/{id}` | Remove um Pokémon (`204`) |
| `GET` | `/api/types` | Lista os tipos |
| `GET` | `/api/trainers` · `/api/trainers/{id}` | Lista / busca treinadores |

**Validações:** nome obrigatório e único; atributos entre 1 e 255; no máximo 2 tipos, todos existentes em `types`; ID não repetido (`409`); `id` do corpo igual ao da URL no `PUT`.

---

## 🔧 Instalação e Execução

### Pré-requisitos

* **Java JDK:** versão **17** ou superior (**Back-end Spring Boot**). O projeto compila para Java 17 e foi executado com sucesso no **Java 25**.
* **Maven:** 3.9 ou superior (**Back-end**)
* **Node.js:** versão LTS (v18.x ou superior) e **npm** (**Front-end React**)
* **MongoDB:** conta gratuita no **MongoDB Atlas** (recomendado) ou MongoDB local/Docker
* **Sistema operacional:** testado no **Windows 10 (PowerShell)**; os comandos também funcionam em Linux e macOS (no Windows, use `copy` no lugar de `cp`)
* **Python 3** (opcional — só para regenerar os JSONs de carga a partir do SQL)

---

### 🔑 Variáveis de Ambiente

> 🔐 **As credenciais do banco NÃO são publicadas no GitHub.** Os arquivos `.env` estão no `.gitignore`.

#### 1 Back-end (Spring Boot)

Crie o arquivo **`backend/.env`** (copie de `backend/.env.example`) ou defina as variáveis no sistema. Variáveis do sistema têm prioridade sobre o `.env`.

| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `MONGODB_URI` | String de conexão do MongoDB (inclua o nome do banco `pokedex`). Padrão: `mongodb://localhost:27017/pokedex` | `mongodb+srv://USUARIO:SENHA@cluster.mongodb.net/pokedex?retryWrites=true&w=majority` |
| `PORT` | Porta da API (opcional). Padrão: `8080` | `8080` |
| `CORS_ORIGINS` | Endereços do front-end autorizados, separados por vírgula (opcional). Padrão: `http://localhost:5173` | `http://localhost:5173` |
| `SEED_ENABLED` | `false` desativa a carga inicial (opcional). Padrão: `true` | `true` |

> Se a senha tiver caracteres especiais (`@`, `:`, `/`, `#`), codifique-os na URL (ex.: `@` → `%40`).

#### 2 Front-end (React, Vite)

Opcional: crie **`frontend/.env.local`** (modelo em `frontend/.env.example`) para apontar para outra API.

| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `VITE_API_URL` | URL base da API Spring Boot. Padrão: `http://localhost:8080/api` | `http://localhost:8080/api` |

---

### 📦 Instalação de Dependências

1.  **Clone o Repositório:**

```bash
git clone <URL_DO_SEU_REPOSITÓRIO>
cd pokedex
```

#### Front-end (React)

```bash
cd frontend
npm install
cd ..
```

#### Back-end (Spring Boot)

```bash
cd backend
mvn clean install -DskipTests
cd ..
```

---

### 💾 Inicialização do Banco de Dados (MongoDB)

#### Opção A — MongoDB Atlas (recomendada)

1. Crie um cluster gratuito (**M0**) em <https://www.mongodb.com/atlas>.
2. Em **Database Access**, crie um usuário e uma senha.
3. Em **Network Access**, libere o seu IP (ou `0.0.0.0/0`, apenas para testes).
4. Em **Connect → Drivers**, copie a string de conexão e acrescente o banco `pokedex` antes do `?`.
5. Copie `backend/.env.example` para `backend/.env` e cole a string em `MONGODB_URI`:

```bash
cd backend
copy .env.example .env   # Windows (PowerShell). Em Linux/macOS: cp .env.example .env
notepad .env             # edite o .env com a sua string (Linux/macOS: nano .env)
```

O `.env` deve ficar em **`backend/`** e conter uma única linha, **sem espaços ao redor do `=` e sem aspas**:

```
MONGODB_URI=mongodb+srv://USUARIO:SENHA@cluster0.xxxxx.mongodb.net/pokedex?retryWrites=true&w=majority
```

> [!WARNING]
> No Bloco de Notas, salve com *Tipo: Todos os arquivos* para o arquivo não virar `.env.txt`. Nunca publique o `.env` nem a senha no GitHub; se a senha for exposta, troque-a em *Database & Network Access → Database Users → Edit*.

#### Opção B — MongoDB local com Docker

Sem configurar nada, a API usa `mongodb://localhost:27017/pokedex`:

```bash
docker run -d --name mongo -p 27017:27017 mongo:7
```

#### Carga dos dados

Não é necessário importar nada manualmente. Na **primeira execução**, a API popula as coleções **vazias** (`types`, `pokemons`, `trainers`) com os dados do `Script_Pokedex.sql`. Nas execuções seguintes, coleções que já têm dados **não** são alteradas. Para recarregar tudo, apague as coleções e reinicie a API.

Os JSONs de carga ficam em `backend/src/main/resources/seed/` e são gerados a partir do SQL (só é necessário rodar se o SQL mudar):

```bash
python3 scripts/gerar_seed.py
```

---

### ⚡ Como Executar a Aplicação
Execute a aplicação em **dois terminais separados**.

#### Terminal 1: Back-end (Spring Boot)

Forma validada (gera o JAR e o executa):

```bash
cd backend
mvn clean package -DskipTests
java -jar target/pokedex-api-1.0.0.jar        # Windows: java -jar target\pokedex-api-1.0.0.jar
```

Alternativa em modo de desenvolvimento: `mvn spring-boot:run`.

Na primeira execução, o log deve mostrar:

```text
Coleção 'types' populada com 18 documentos.
Coleção 'pokemons' populada com 151 documentos.
Coleção 'trainers' populada com 12 documentos.
Started PokedexApplication in ... seconds
```

🚀 *O Back-end estará disponível em **http://localhost:8080**. Teste: <http://localhost:8080/api/pokemons/25> (Pikachu).*

#### Terminal 2: Front-end (React, Vite)

```bash
cd frontend
npm run dev
```
🎨 *O Front-end estará disponível em **http://localhost:5173**.*

#### 🩺 Problemas comuns

| Sintoma | Causa provável | Solução |
| :--- | :--- | :--- |
| `NoClassDefFoundError: org/springframework/boot/SpringApplication` ao usar `mvn spring-boot:run` | Cache do Maven incompleto ou corrompido | Use `mvn clean package -DskipTests` e `java -jar target/pokedex-api-1.0.0.jar` (ou `mvn clean spring-boot:run -U`) |
| `Connection refused` para `localhost:27017` | `.env` ausente ou no lugar errado: a API caiu no MongoDB local, que não está rodando | Crie `backend/.env` com a `MONGODB_URI` do Atlas, ou suba o MongoDB com Docker |
| `Authentication failed` | Usuário ou senha incorretos na `MONGODB_URI` | Copie a senha pelo botão **Copy** do Atlas; codifique caracteres especiais (`@` → `%40`) |
| Timeout ao conectar no Atlas | IP não liberado | Adicione o IP em *Database & Network Access → IP Access List* |
| Tela "Não foi possível conectar à API" | Back-end parado | Inicie o back-end e clique em **Tentar novamente** |
| Aviso `WARNING: A restricted method in java.lang.System has been called` | Aviso do Tomcat no Java 24+ | Pode ser ignorado |

---

## 🚀 Deploy

1.  **Build do Projeto:**

```bash
# 1. Front-end (React/Vite) - gera a pasta /dist com arquivos estáticos
cd frontend
npm run build

# 2. Back-end (Spring Boot/Maven) - gera o .jar executável em /target
cd ../backend
mvn clean package
```

2.  **Configuração do ambiente de produção:** defina `MONGODB_URI` e `CORS_ORIGINS` (endereço do front publicado) no provedor do back-end, e `VITE_API_URL` (URL pública da API) **antes** de gerar o build do front-end.

3.  **Execução:**

```bash
# ☕ Back-end
java -jar backend/target/pokedex-api-1.0.0.jar

# 🟢 Front-end (arquivos estáticos servidos por um servidor web)
npx serve -s frontend/dist
```

---

## 📂 Estrutura de Pastas

```
.
├── README.md                          # 📘 Documentação principal do projeto.
├── Script_Pokedex.sql                 # 📄 Fonte dos dados (Pokémon, tipos, treinadores e relações).
├── .gitignore                         # 🧹 Ignora .env, node_modules, target, etc.
│
├── /scripts
│   └── gerar_seed.py                  # 📜 Converte o Script_Pokedex.sql nos JSONs de carga do MongoDB.
│
├── /frontend                          # 📁 Aplicação React + Vite
│   ├── .env.example                   # 🧩 Variáveis de ambiente do Front-end.
│   ├── index.html
│   ├── package.json                   # 📦 Dependências e scripts.
│   └── /src
│       ├── /components                # 🧱 Header, SearchBar, SortSelect, TypeFilter, TypeBadge,
│       │                              #    PokemonList, PokemonCard, PokemonImage, PokemonDetails,
│       │                              #    PokemonForm (cadastro/edição), TrainerList.
│       ├── /services
│       │   ├── api.js                 # 🔌 Chamadas HTTP à API REST (fetch).
│       │   ├── pokedex.js             # 🛠️ Filtrar, ordenar e relacionar treinadores e Pokémon.
│       │   └── cores.js               # 🎨 Cores dos tipos.
│       ├── /hooks                     # 🎣 useLocalStorage, useModal.
│       ├── /css                       # 🎨 Estilos dos componentes.
│       ├── App.jsx                    # 🧠 Estados, carga dos dados e montagem da tela.
│       └── main.jsx
│
└── /backend                           # 📁 Aplicação Spring Boot
    ├── .env.example                   # 🧩 Variáveis de ambiente do Back-end (MONGODB_URI).
    ├── pom.xml                        # 🛠️ Build e dependências (Maven).
    ├── /src/main/java/br/com/pokedex
    │   ├── PokedexApplication.java
    │   ├── /controller                # 🎮 PokemonController, TypeController, TrainerController.
    │   ├── /service                   # ⚙️ PokemonService (regras de negócio).
    │   ├── /repository                # 🗄️ Repositórios Spring Data MongoDB.
    │   ├── /model                     # 🧬 Pokemon, PokemonType, Trainer (documentos).
    │   ├── /config                    # 🔧 CorsConfig e DataSeeder (carga inicial).
    │   └── /exception                 # 💥 Exceções e handler global de erros.
    ├── /src/main/resources
    │   ├── application.properties     # ⚙️ Configuração (lê MONGODB_URI do ambiente).
    │   └── /seed                      # 🌱 pokemons.json, types.json, trainers.json.
    └── /src/test/java                 # 🧪 Testes unitários (Service) e de API (Controller).
```

---

## 🎥 Demonstração

> [!TIP]
> Adicione aqui os prints/GIFs da aplicação em execução (lista de Pokémon, detalhes, formulário de cadastro e aba de treinadores).

| Tela | Captura de Tela |
| :---: | :---: |
| **Lista de Pokémon** | <img src="docs/images/home.jpg" alt="Lista de Pokémon" width="500"> |
| **Detalhes do Pokémon** | <img src="docs/images/detalhes.jpg" alt="Detalhes do Pokémon" width="500"> |
| **Cadastro / Edição** | <img src="docs/images/cadastro.jpg" alt="Formulário de cadastro" width="500"> |
| **Treinadores** | <img src="docs/images/treinadores.jpg" alt="Aba de treinadores" width="500"> |

### 💻 Exemplo de Saída no Terminal (API)

#### 1. Buscar um Pokémon

```bash
curl http://localhost:8080/api/pokemons/25
```

**Saída esperada:**
```json
{
  "id": 25,
  "name": "Pikachu",
  "hp": 35,
  "attack": 55,
  "defense": 30,
  "specialAttack": 50,
  "specialDefense": 40,
  "speed": 90,
  "types": ["Electric"]
}
```

#### 2. Cadastrar um Pokémon

```bash
curl -X POST http://localhost:8080/api/pokemons \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Novomon", "hp": 60, "attack": 70, "defense": 50,
       "specialAttack": 40, "specialDefense": 45, "speed": 80,
       "types": ["Fire", "Flying"]
     }'
```

**Saída esperada:** `201 Created`, com o Pokémon salvo (`id` 152, o próximo da Pokédex).

#### 3. Erro de validação

```bash
curl -X POST http://localhost:8080/api/pokemons \
     -H "Content-Type: application/json" -d '{"name": "", "hp": 999}'
```

**Saída esperada:** `400 Bad Request`
```json
{
  "status": 400,
  "message": "Dados inválidos",
  "errors": ["attack é obrigatório", "hp deve estar entre 1 e 255", "name é obrigatório", "..."]
}
```

---

## 🧪 Testes

### Back-end (Testes Unitários e de API)
Não precisam de MongoDB (usam *mocks*):

```bash
cd backend
mvn test
```
*Ferramentas utilizadas: JUnit 5, Mockito e MockMvc (`@WebMvcTest`).*

### Front-end
O front-end não possui testes automatizados; a verificação é feita manualmente com a API rodando (pesquisa, filtros, cadastro, edição e exclusão). O build de produção pode ser validado com:

```bash
cd frontend
npm run build
```

---

## 🔗 Documentações utilizadas

* 📖 **Front-end:** [Documentação Oficial do **React**](https://react.dev/reference/react)
* 📖 **Build Tool:** [Guia de Configuração do **Vite**](https://vitejs.dev/config/)
* 📖 **Back-end:** [Documentação Oficial do **Spring Boot**](https://docs.spring.io/spring-boot/docs/current/reference/html/)
* 📖 **Banco de dados:** [**Spring Data MongoDB**](https://docs.spring.io/spring-data/mongodb/reference/) · [**MongoDB Atlas**](https://www.mongodb.com/docs/atlas/)
* 📖 **Imagens dos Pokémon:** [**PokéAPI Sprites**](https://github.com/PokeAPI/sprites)
* 📖 **Guia de Estilo:** [**Conventional Commits**](https://www.conventionalcommits.org/en/v1.0.0/)

---

## 👥 Autores

| 👤 Nome | :octocat: GitHub | 💼 LinkedIn | 📤 E-mail |
|---------|-----------------|-------------|-----------|
| _Giovanna Marques Freire Barbosa_ | [@usuario1](https://github.com/giomfb07) | [linkedin.com/in/usuario1](https://www.linkedin.com/in/giovanna-marques-freire-barbosa/) | giomfbarbosa@gmail.com |
| _Gabriela Pinheiro Pierazolli_ | [@usuario2](https://github.com/gpierazolli) | [linkedin.com/in/usuario2](https://www.linkedin.com/in/gabrielapierazolli) | gpierazolli2007@gmail.com |

> [!TIP]
> Substitua os dados acima pelos da dupla.

---

## 🤝 Contribuição

1.  Faça um `fork` do projeto.
2.  Crie uma branch para sua feature (`git checkout -b feature/minha-feature`).
3.  Commit suas mudanças (`git commit -m 'feat: adiciona nova funcionalidade X'`), seguindo os [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).
4.  Faça o `push` para a branch (`git push origin feature/minha-feature`).
5.  Abra um **Pull Request (PR)**.

---

## 🙏 Agradecimentos

* [**Engenharia de Software PUC Minas**](https://www.instagram.com/engsoftwarepucminas/) — Pelo apoio institucional e estrutura acadêmica.
* [**Prof. Dr. João Paulo Aramuni**](https://github.com/joaopauloaramuni) — Pela proposta da atividade e pelos ensinamentos da disciplina.
* [**PokéAPI**](https://pokeapi.co/) — Pelos sprites públicos usados nas imagens.

---

## 📄 Licença

Projeto desenvolvido para fins **acadêmicos**.

---