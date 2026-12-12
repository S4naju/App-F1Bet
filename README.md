<img src="podium-club-update/assets/images/icon.png" width="96" alt="Ícone do Podium Club" />

# 🏆 Podium Club

**Podium Club** é um aplicativo mobile (React Native + Expo) para organizar **palpites entre amigos antes de cada GP de Fórmula 1**, sem depender de planilhas bagunçadas no WhatsApp.

Temporada **2027**: 24 GPs, 10 com Sprint, 11 equipes e 22 pilotos.

## Proposta

Antes de cada GP, cada participante registra seu palpite:

- Pole position
- Pódio (1º, 2º e 3º)
- Volta mais rápida
- Piloto do Dia
- **Fins de semana de Sprint (10 em 2027):** pole da Sprint (definida no Sprint Qualifying, sábado) e os 3 primeiros da Sprint, além da pole e do pódio da corrida (Qualifying de sábado e GP de domingo)
- **Nível de confiança** (baixa ×1, média ×1,5, alta ×2). A confiança alta é a **★ Ficha Dourada**: cada participante tem só **3 por temporada**

Quando o resultado oficial é lançado, o app apura os palpites e atualiza o **ranking do bolão**.

### Pontuação

| Acerto | Pontos |
| --- | --- |
| Pole position | 5 |
| Pódio – posição exata | 5 (cada) |
| Pódio – piloto no pódio, posição errada | 2 (cada) |
| Volta mais rápida | 3 |
| Piloto do Dia | 3 |
| Pole da Sprint (Sprint Qualifying) | 3 |
| Pódio da Sprint – posição exata | 3 (cada) |
| Pódio da Sprint – piloto no pódio, posição errada | 1 (cada) |

O total base é multiplicado pela confiança. Com a **Ficha Dourada** (×2), quem faz menos de 5 pontos base perde 3 pontos (risco calculado). O limite de 3 fichas por temporada é validado no app.

## Diferenciais

- **Escuderia favorita:** escolhida no cadastro e editável no Perfil. A cor da equipe vira a cor de destaque do app (botões, abas, barras) e aparece no ranking.
- **Ficha Dourada:** contador de fichas restantes no Início e no Perfil, com bloqueio ao acabar.
- **Seletor de piloto:** busca por nome, sigla ou equipe (sem diferenciar acentos) e filtro por equipe. Escolher um piloto que já está no pódio troca as posições dos dois.
- **Pódio visual** (2º – 1º – 3º) nos cartões de palpite, com a cor da equipe de cada piloto.
- **Calendário** com barra de progresso da temporada e filtros (Todos, Abertos, Palpitados, Apurados).
- **Modo apresentação:** na tela de resultado oficial, botões para preencher um resultado aleatório ou copiar o seu palpite (acerto total), para mostrar a apuração e o ranking ao vivo.
- **Notificações** no tom "Box, Box!".

- **Ícones do Google (Material Icons)** em abas, botões, listas e formulários. Catálogo: https://fonts.google.com/icons
- **Ícone do app** feito com o símbolo `sports_score` (bandeira quadriculada) do Google Material Symbols, com ícone adaptativo no Android e tela de abertura (splash). Os desenhos de origem estão em `podium-club-update/assets/branding/`.
- **Visual F1:** cabeçalho com faixas de velocidade, detalhes de bandeira quadriculada, pódio do ranking e campos com ícone que acendem na cor da sua escuderia.
- **Bandeira de cada país** (imagem) e **traçado dos 24 circuitos** (mapa colorido na tela do GP, traçado branco nos cartões do calendário, no estilo do site da F1). A bandeira usa o emoji como reserva se estiver sem internet.

### Como trocar/adicionar imagens dos circuitos

1. Salve a imagem em `podium-club-update/assets/circuits/<nome>.png` (jpg e webp também funcionam). O nome do arquivo é o `slug` do GP:
   `bahrein`, `arabia-saudita`, `australia`, `japao`, `china`, `miami`, `canada`, `monaco`, `portugal`, `gra-bretanha`, `austria`, `belgica`, `hungria`, `italia`, `espanha`, `azerbaijao`, `turquia`, `singapura`, `estados-unidos`, `mexico`, `brasil`, `las-vegas`, `catar`, `abu-dhabi`.
2. Dentro de `podium-club-update/`, rode `node scripts/generate-circuits.js`. Ele atualiza `src/data/circuitImages.ts`.
3. Reinicie com `npx expo start -c`.

Já incluídos: os 24 circuitos (mapa colorido e traçado em linha).

## Funcionalidades (requisitos do trabalho)

| Requisito | Onde está |
| --- | --- |
| Login com validação e feedback visual | `src/app/(auth)/login.tsx` |
| Cadastro de usuário | `src/app/(auth)/register.tsx` |
| Persistência de sessão | `src/services/authService.ts` (AsyncStorage) + restauração em `AuthContext` |
| Proteção de rotas e logout | `src/app/(app)/_layout.tsx` (`Redirect`) e tela Perfil (com confirmação) |
| Navegação (Stack + Tabs) | `(auth)` e `(app)` em Stack; `(tabs)` com 5 abas; detalhes em Stack |
| Estado global | Context API: `AuthContext` e `PalpitesContext` |
| Hooks próprios | `useRanking`, `useAccent`, `useGoldenChips` |
| CRUD completo | Palpites: criar, listar, editar e excluir (`palpiteService.ts`) |
| Loading e tratamento de erros | `ActivityIndicator` em `Loading` e nos botões, `ErrorBanner` com "Tentar de novo", `try/catch` nos serviços e telas |
| Recursos nativos | `expo-image-picker` (foto de perfil), `expo-notifications` (lembrete do GP), `expo-haptics` |
| Listas performáticas | `FlatList` (calendário, ranking) e `SectionList` (meus palpites) |
| UI responsiva | `SafeAreaView`, `KeyboardAvoidingView`, Flexbox, grade do calendário que se adapta à largura da tela |
| Componentização | `src/components/` (Button, TextField, ScreenTitle, GpCard, PodiumView, RankingPodium...) |

## Tecnologias e bibliotecas

- React Native 0.88 + Expo SDK 58 + TypeScript
- Expo Router (navegação baseada em arquivos)
- `@react-native-async-storage/async-storage` (persistência local)
- `expo-crypto` (hash SHA-256 das senhas)
- `expo-notifications`, `expo-image-picker`, `expo-haptics`
- `react-native-safe-area-context`, `@expo/vector-icons` (Material Icons do Google)

## Estrutura

O app fica na pasta `podium-club-update/`:

```
assets/           ícone, splash, ícone adaptativo e traçados dos circuitos
src/
  app/            rotas (Expo Router)
    (auth)/       login e cadastro
    (app)/        área protegida
      (tabs)/     Início, Calendário, Palpites, Ranking, Perfil
      gp/[round]  palpite do GP (criar/editar/excluir + lembrete)
      resultado/  lançamento do resultado oficial
  components/     Button, TextField, DriverSelect, GpCard, ...
  constants/      tema
  contexts/       AuthContext, PalpitesContext
  data/           equipes, pilotos e calendário 2027
  hooks/          useRanking, useAccent, useGoldenChips
  services/       auth, palpites, pontuação, notificações, storage
  types/          tipos TypeScript
  utils/          helpers e validação de formulário
```

## Como rodar

Pré-requisitos: Node.js 20+ e o app **Expo Go** atualizado no celular (mesma rede Wi-Fi do computador).

```bash
git clone https://github.com/S4naju/App-F1Bet.git
cd App-F1Bet/podium-club-update
npm install
npx expo start
```

Escaneie o QR code com o Expo Go (Android) ou com a câmera (iPhone).

> Se o celular não conectar, rode `npx expo start --tunnel`. Para limpar o cache: `npx expo start -c`.

## Credenciais de teste

| E-mail | Senha |
| --- | --- |
| `aluno@f1.com` | `123456` |

Amigos de exemplo (mesma senha): `ana@f1.com`, `bruno@f1.com`, `carla@f1.com`. Eles já têm palpites nas etapas 1 e 2.

## Roteiro de demonstração

1. Login com a conta de teste.
2. Calendário → abrir o GP do Bahrein → preencher e salvar o palpite (haptics).
3. Ativar o lembrete e usar **Testar notificação (5 s)**.
4. Aba Palpites → editar e excluir.
5. Lançar o **resultado oficial** do GP (use o *Modo apresentação*) → ver os pontos no detalhe do palpite e o **Ranking** atualizado.
6. Perfil → trocar foto (câmera/galeria) e escuderia favorita (o app muda de cor).
7. Fechar e reabrir o app: a sessão continua ativa.
8. Sair da conta.

## Capturas de tela

Capturas reais tiradas do smartphone (pasta `docs/screenshots/`).

| Login | Início | Palpite | Ranking |
| --- | --- | --- | --- |
| ![login](docs/screenshots/login.png) | ![inicio](docs/screenshots/inicio.png) | ![palpite](docs/screenshots/palpite.png) | ![ranking](docs/screenshots/ranking.png) |

## Observações

- Os dados ficam no aparelho (AsyncStorage). O ranking compara os usuários cadastrados no mesmo aparelho; para um bolão em vários celulares, o próximo passo é trocar `src/services/` por um BaaS (Firebase/Supabase).
- Os palpites fecham quando o fim de semana do GP começa (sexta, 00h) ou quando o resultado oficial é lançado.
- O GP da Turquia está sujeito à homologação do circuito pela FIA.
- Na aba Perfil há um botão para restaurar os dados de demonstração.
