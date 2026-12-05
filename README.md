# ParkControl — Sistema de controle de estacionamento

Projeto acadêmico para o **Desafio 2 — Desenvolvimento Web (SENAI)**, desenvolvido com React.

## Telas

1. **Listar vagas (`/`)** — mostra as 20 vagas do estacionamento, identifica visualmente as vagas livres e ocupadas, apresenta indicadores de ocupação e lista as reservas cadastradas. É possível pesquisar reservas, abrir os detalhes e remover um cadastro.
2. **Cadastro de reserva (`/cadastro`)** — formulário para cadastrar os dados do proprietário, apartamento e veículo, com seleção de uma vaga livre.

## Requisitos implementados

- React em todas as telas.
- Componentes reutilizáveis (`Layout` e `ReservationModal`).
- Gerenciamento de estado com `useState`, `useEffect`, `useMemo` e Context API.
- Navegação entre telas com React Router.
- Métodos para listar, salvar e remover reservas.
- Validação de campos obrigatórios, formato de placa, placa duplicada e vaga já ocupada.
- Mensagem de confirmação após salvar e exibição dos dados no console do navegador.
- Persistência no `localStorage` para manter os registros ao atualizar a página.
- Organização por páginas, componentes e contexto.

## Dados do formulário

- Placa do veículo;
- Nome do proprietário;
- Número do apartamento;
- Bloco do apartamento;
- Modelo do veículo;
- Cor do veículo;
- Número da vaga de estacionamento.

## Tecnologias

- React 18
- Vite
- React Router DOM
- Lucide React
- JavaScript, HTML e CSS

## Como executar

É necessário instalar o Node.js (versão LTS recomendada).

1. Extraia o arquivo ZIP.
2. Abra o terminal dentro da pasta `parkcontrol-react`.
3. Execute:

```bash
npm install
npm run dev
```

4. Abra no navegador o endereço local apresentado pelo Vite (normalmente `http://localhost:5173`).

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## Estrutura

```text
parkcontrol-react/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── src/
    ├── components/
    │   ├── Layout.jsx
    │   └── ReservationModal.jsx
    ├── context/
    │   └── ParkingContext.jsx
    ├── pages/
    │   ├── Dashboard.jsx
    │   └── NewReservation.jsx
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Observação sobre armazenamento

O desafio não exige um back-end. Por isso, os registros são persistidos no `localStorage` do navegador. Os dados ficam disponíveis no mesmo navegador e dispositivo em que foram cadastrados; não são compartilhados automaticamente entre computadores.

O estacionamento foi configurado com 20 vagas demonstrativas. Se o professor indicar outra quantidade, altere `TOTAL_SPOTS` em `src/pages/Dashboard.jsx` e o limite correspondente em `src/pages/NewReservation.jsx`.

## Publicar no GitHub

Crie um repositório vazio no GitHub e, no terminal dentro da pasta do projeto, execute (substituindo o endereço pelo endereço do seu repositório):

```bash
git init
git add .
git commit -m "Entrega do desafio ParkControl em React"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
git push -u origin main
```
