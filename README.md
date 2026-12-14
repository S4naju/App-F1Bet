# Podium Club - Bolão de Palpites de Fórmula 1

### Sobre o projeto:
Este projeto foi desenvolvido como parte da disciplina **Programação IV** no IFRJ - Niterói, com o objetivo de aplicar na prática os conceitos de desenvolvimento mobile com **React Native e Expo**, criando uma aplicação autoral funcional, responsiva e bem organizada.

O **Podium Club** é um aplicativo para organizar **palpites entre amigos antes de cada GP de Fórmula 1**, sem depender de mensagens perdidas no grupo ou de planilhas bagunçadas. Cada participante registra seu palpite, o app apura os pontos automaticamente quando o resultado oficial é lançado e atualiza o ranking do bolão. O app usa a temporada **2027**: 24 GPs (10 com Sprint), 11 equipes e 22 pilotos.

---

### Estrutura do sistema:

O aplicativo foi organizado nas seguintes partes:

1. **Usuários**  
   Armazena as contas cadastradas no aparelho.
   **Campos principais:**
   - Nome
   - E-mail
   - Senha (guardada com hash SHA-256)
   - Escuderia favorita
   - Foto de perfil

2. **Palpites** (entidade principal do CRUD)  
   Registra o palpite de cada participante para um GP.
   **Campos principais:**
   - GP relacionado
   - Pole position
   - Pódio (1º, 2º e 3º)
   - Volta mais rápida
   - Piloto do Dia
   - Pole e pódio da Sprint (nos fins de semana com Sprint)
   - Nível de confiança (×1, ×1,5 ou ×2)

3. **Resultados oficiais**  
   Guarda o resultado de cada GP, usado para calcular os pontos.
   **Campos principais:**
   - GP relacionado
   - Pole, pódio, volta mais rápida e Piloto do Dia
   - Pole e pódio da Sprint

4. **Dados da temporada**  
   Calendário de 2027, equipes e pilotos, com bandeiras e traçado dos circuitos.

---

### Funcionalidades:

O sistema possui um CRUD completo de palpites, permitindo:

- Fazer login (com validação dos campos e aviso de erro) e cadastrar novos usuários
- Manter a sessão ativa ao fechar e reabrir o app
- Bloquear as telas internas para quem não está logado e sair da conta pelo Perfil
- Criar, listar, editar e excluir palpites até o GP começar
- Calcular os pontos automaticamente e mostrar o ranking do bolão
- Ver os palpites dos amigos na tela de cada GP ou tocando no nome deles no Ranking
- Usar a **Ficha Dourada** (confiança ×2), limitada a 3 por temporada
- Escolher uma escuderia favorita, que muda a cor do app
- Tirar ou escolher uma foto de perfil (câmera ou galeria)
- Sentir uma vibração ao escolher pilotos, salvar palpites e simular a corrida
- Usar o **Modo demonstração**, que simula a data e a corrida para mostrar a apuração ao vivo

**Pontuação:**

| Acerto | Pontos |
| --- | --- |
| Pole position | 5 |
| Pódio – posição exata | 5 (cada) |
| Pódio – piloto no pódio, posição errada | 2 (cada) |
| Volta mais rápida | 3 |
| Piloto do Dia | 3 |
| Pole da Sprint | 3 |
| Pódio da Sprint – posição exata | 3 (cada) |
| Pódio da Sprint – piloto no pódio, posição errada | 1 (cada) |

O total é multiplicado pela confiança. Com a Ficha Dourada, quem faz menos de 5 pontos base perde 3 pontos.

---

### Tecnologias utilizadas:

**Mobile:**
- React Native
- Expo (SDK 58)
- TypeScript
- Expo Router (navegação por arquivos, com Stack e Tabs)

**Dados e estado:**
- Context API (`AuthContext`, `PalpitesContext`, `ClockContext`)
- AsyncStorage (persistência local)
- expo-crypto (hash das senhas)

**Recursos nativos:**
- expo-image-picker (foto de perfil pela câmera ou galeria)
- expo-haptics (vibração)

**Interface:**
- react-native-safe-area-context
- @expo/vector-icons (Material Icons)
- FlatList e SectionList

---

### Estrutura de pastas:

O projeto contém as seguintes pastas dentro de `src/`:

- `app/` - Telas e rotas (login, cadastro, abas e telas de detalhe)
- `components/` - Componentes reutilizáveis (botões, campos, cartões, seletor de piloto)
- `contexts/` - Estado global (sessão do usuário, palpites e data)
- `services/` - Lógica do app (login, palpites, pontuação e armazenamento)
- `hooks/` - Hooks próprios (`useRanking`, `useAccent`, `useGoldenChips`)
- `data/` - Calendário, equipes e pilotos de 2027
- `types/` - Tipos TypeScript
- `utils/` - Funções auxiliares e validação de formulários
- `constants/` - Cores e tema

---

### Como rodar o projeto

Pré-requisitos: **Node.js 20+** e o app **Expo Go** instalado no celular, conectado na mesma rede Wi-Fi do computador.

1. Baixe este repositório
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o projeto:
   ```bash
   npx expo start
   ```
4. Escaneie o QR code com o Expo Go

---

### Credenciais de teste

| E-mail | Senha |
| --- | --- |
| `aluno@f1.com` | `123456` |

Amigos de exemplo (mesma senha): `ana@f1.com`, `bruno@f1.com` e `carla@f1.com`. Eles já têm palpites nas etapas 1 e 2.

---

### Capturas de tela

| Login | Início | Palpite | Ranking |
| --- | --- | --- | --- |
| ![login](docs/screenshots/login.png) | ![inicio](docs/screenshots/inicio.png) | ![palpite](docs/screenshots/palpite.png) | ![ranking](docs/screenshots/ranking.png) |

---

### Observações

Os dados ficam salvos no próprio aparelho, então o ranking compara os usuários cadastrados no mesmo celular. Como próximo passo, a ideia é trocar o armazenamento local por um banco online (como Supabase ou Firebase), permitindo que o bolão funcione entre vários celulares.

Como o calendário usado é o de 2027, o app tem um **Modo demonstração** no Perfil, que simula a véspera do próximo GP e permite lançar um resultado para mostrar a apuração e o ranking ao vivo.

O desenvolvimento foi realizado em dupla, com a participação de **Guilherme Alves** na criação do aplicativo.

---

### Autora:
**Ana Julia Sampaio Monteiro**

Disciplina: **Programação IV**

Professor: **Francisco Soares Lima Filho**

Instituto Federal do Rio de Janeiro – **Campus Niterói**
