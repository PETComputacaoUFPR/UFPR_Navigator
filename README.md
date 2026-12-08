
# UFPR Navigator

Projeto desenvolvido em **React + TypeScript**, utilizando **Vite** como bundler.

---

## 📋 Pré-requisitos

Para executar o projeto em ambiente de desenvolvimento:

- **Node.js** (versão 18 ou superior)
- **npm** (incluso com o Node.js)
- **Git**

Para executar com Docker:

- **Docker**
- **Docker Compose** (incluído no Docker Desktop e nas instalações modernas do Docker Engine)

Para verificar as instalações:

```bash
node -v
npm -v
git --version
docker --version
docker compose version
```

## 📦 Clonando o projeto

```bash
git clone https://github.com/PETComputacaoUFPR/UFPR_Navigator.git
cd UFPR_Navigator
```

## ▶️ Execução em ambiente de desenvolvimento

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Nesse modo, o roteamento utiliza o servidor público do OSRM.

## 🐳 Execução com Docker

O projeto também pode ser executado integralmente com Docker Compose. Nesse modo, o frontend é servido pelo Nginx e o roteamento é realizado por uma instância local do OSRM, construída a partir dos dados geográficos do campus.

Na raiz do projeto, execute:

```bash
docker compose up --build -d
```

Após a inicialização, a aplicação estará disponível em:

```text
http://localhost:8000
```

Para interromper os serviços:

```bash
docker compose down
```

**Observações:**

- A primeira construção pode demorar mais, pois inclui o processamento dos dados geográficos pelo OSRM.
- Após alterações no frontend, no Dockerfile ou na configuração do serviço OSRM que exijam reconstrução, execute novamente `docker compose up --build -d`.
- A execução com Docker utiliza o serviço OSRM local, sem depender do servidor público de roteamento.

## 🗺️ Dados geográficos e atribuição

O UFPR Navigator utiliza dados geográficos do
[OpenStreetMap](https://www.openstreetmap.org/), disponibilizados
sob a licença [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/).

Os dados utilizados pelo serviço de roteamento OSRM foram obtidos
por meio da ferramenta de exportação do próprio OpenStreetMap,
com seleção da região do Centro Politécnico da UFPR.

- Arquivo: `politecnico.osm.pbf`
- Data de extração: 08/12/2026
- Fonte: [OpenStreetMap – Exportar](https://www.openstreetmap.org/export)
- Licença: ODbL 1.0

© OpenStreetMap contributors.
