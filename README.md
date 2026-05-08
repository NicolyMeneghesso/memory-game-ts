# 🎮 Jogo da Memória - Memory Game

Um jogo de memória interativo desenvolvido com **TypeScript**. O jogo desafia os jogadores a encontrar pares de cartas idênticas em um tabuleiro embaralhado, com sistema de pontuação, ranking persistente e controle de tempo.

---

## 📸 Screenshots

### Tela Principal do Jogo
![Tela do Jogo](img/page.png)

### Modal de Vitória
![Modal de Vitória](img/modal.png)

---

## ✨ Características

- ✅ **Jogo Clássico de Memória**: Encontre todos os pares de cartas
- ⏱️ **Cronômetro em Tempo Real**: Acompanhe quanto tempo você leva para vencer
- 🏆 **Sistema de Pontuação**: Ganhe pontos ao encontrar pares corretamente
- 📊 **Ranking Persistente**: Histórico de melhores resultados salvo em LocalStorage
- 🎨 **Interface Responsiva**: Funciona perfeitamente em desktop e tablet
- 🔀 **Embaralhamento Aleatório**: Cada jogo é diferente
- 📱 **Design Moderno**: Estilização com Bootstrap 5 e CSS personalizado
- 🚀 **Desenvolvimento com TypeScript**: Código tipado e seguro
- 🐳 **Suporte a Docker**: Rode o projeto facilmente com Docker e Docker Compose

---

## 🛠️ Tecnologias Utilizadas

- **TypeScript 5.4**: Linguagem principal com tipagem estática
- **HTML5**: Estrutura da aplicação
- **CSS3**: Estilização avançada com animações
- **Bootstrap 5.3**: Framework CSS para responsividade
- **Google Fonts**: Tipografia customizada
- **Node.js + npm**: Gerenciamento de dependências
- **Live Server**: Servidor de desenvolvimento
- **Docker & Docker Compose**: Containerização

---

## 📁 Estrutura do Projeto

```
memory-game-ts/
├── src/
│   ├── cards/
│   │   └── card.ts              # Lógica e interface das cartas
│   ├── core/
│   │   ├── timer.ts             # Controlador de cronômetro
│   │   └── score.ts             # Controlador de pontuação
│   ├── game/
│   │   └── game.ts              # Lógica principal do jogo
│   ├── ranking/
│   │   ├── ranking.model.ts     # Modelos de dados do ranking
│   │   ├── ranking.service.ts   # Serviço de ranking
│   │   ├── ranking.storage.ts   # Persistência em LocalStorage
│   │   └── ranking.view.ts      # Renderização do ranking
│   ├── css/
│   │   ├── index.css            # Estilos globais
│   │   ├── game.css             # Estilos do tabuleiro de jogo
│   │   ├── score.css            # Estilos da pontuação
│   │   ├── modal.css            # Estilos do modal de vitória
│   │   └── ranking.css          # Estilos do ranking
│   └── js/
│       └── index.ts             # Ponto de entrada da aplicação
├── img/
│   ├── 01.png - 08.png          # Imagens das cartas do jogo
│   ├── back.png                 # Verso das cartas
│   ├── fundo.png                # Imagem de fundo
│   ├── page.png                 # Screenshot da tela principal
│   └── modal.png                # Screenshot do modal de vitória
├── dist/                        # Arquivos compilados (gerado pelo TypeScript)
├── index.html                   # HTML principal
├── package.json                 # Dependências do projeto
├── tsconfig.json                # Configuração do TypeScript
├── Dockerfile                   # Configuração do Docker
├── docker-compose.yml           # Orquestração do Docker
└── README.md                    # Este arquivo
```

---

## 🚀 Como Usar

### Opção 1: Com Docker (Recomendado) 🐳

#### Pré-requisitos
- Docker e Docker Compose instalados

#### Executar o projeto

```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/memory-game-ts.git
cd memory-game-ts

# Iniciar com Docker Compose
docker-compose up

# Acessar no navegador
# http://localhost:5500
```

O servidor estará rodando em tempo real e qualquer alteração nos arquivos será automaticamente compilada e recarregada.

---

### Opção 2: Localmente (sem Docker)

#### Pré-requisitos
- Node.js (v18 ou superior)
- npm ou yarn

#### Instalação

```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/memory-game-ts.git
cd memory-game-ts

# Instalar dependências
npm install

# Compilar TypeScript
npm run build

# (Opcional) Modo watch para recompilar automaticamente
npm run watch

# Iniciar servidor de desenvolvimento
npm run dev

# Acessar no navegador
# http://localhost:5500
```

---

## 🎮 Como Jogar

1. **Digite seu nome** e seu resultado será salvo no ranking
2. **Clique em "Iniciar"** para começar um novo jogo 
3. **Encontre os pares idênticos** de cartas
4. **Ganhe pontos** quando encontrar um par correto
5. **Complete todos os pares** para vencer o jogo
6. **Clique em "Reiniciar"** para jogar novamente

### Sistema de Pontuação
- ✅ **+10 pontos** por par encontrado corretamente
- ❌ **-2 pontos** por errar um par (mínimo de 0 pontos)

---

## 💾 Persistência de Dados

O projeto utiliza **LocalStorage** para salvar os rankings de forma persistente:

```typescript
// Salva automaticamente após cada jogo
ranking.addGame(playerName, time, score);
saveRanking(ranking);

// Carrega ao iniciar a aplicação
const ranking = loadRanking();
```

Todos os dados são armazenados no navegador do usuário e não são compartilhados com servidores externos.

---

## 📋 Scripts Disponíveis

```bash
npm run build       # Compila TypeScript → JavaScript
npm run watch       # Compila e observa mudanças
npm run dev         # Inicia servidor de desenvolvimento na porta 5500
```

---

## 🐳 Docker Commands

```bash
# Construir imagem
docker build -t memory-game-ts .

# Rodar container
docker run -p 5500:5500 memory-game-ts