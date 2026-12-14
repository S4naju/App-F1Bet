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
- **Modo demonstração (data simulada):** como o calendário é o de 2027, o Perfil tem uma chave que faz o app usar uma data simulada na véspera do próximo GP (aviso no Início). O botão **Simular corrida** lança um resultado para esse GP, avança a data para depois da corrida e abre o detalhe com a pontuação. A data simulada fica salva no aparelho; o calendário real não é alterado.
- **Palpites do bolão:** na tela de cada GP aparecem os palpites dos outros participantes (pódio, pole, volta rápida, confiança e pontos). No **Ranking**, tocar em um participante abre todos os palpites dele.
- **Vibração (haptics)** ao escolher piloto, equipe e confiança, ao salvar ou excluir palpite, ao simular a corrida e em erros de validação.

- **Ícones do Google (Material Icons)** em abas, botões, listas e formulários. Catálogo: https://fonts.google.com/icons
- **Bandeira de cada país** (imagem) e **traçado dos 24 circuitos** (mapa colorido na tela do GP, traçado branco nos cartões do calendário, no estilo do site da F1). A bandeira usa o emoji como reserva se estiver sem internet.

### Como trocar/adicionar imagens dos circuitos

1. Salve a imagem em `assets/circuits/<nome>.png` (jpg e webp também funcionam). O nome do arquivo é o `slug` do GP:
   `bahrein`, `arabia-saudita`, `australia`, `japao`, `china`, `miami`, `canada`, `monaco`, `portugal`, `gra-bretanha`, `austria`, `belgica`, `hungria`, `italia`, `espanha`, `azerbaijao`, `turquia`, `singapura`, `estados-unidos`, `mexico`, `brasil`, `las-vegas`, `catar`, `abu-dhabi`.
2. Rode `node scripts/generate-circuits.js`. Ele atualiza `src/data/circuitImages.ts`.
3. Reinicie com `npx expo start -c`.

Já incluído: `abu-dhabi.png`.

## Funcionalidades (requisitos do trabalho)

| Requisito | Onde está |
| --- | --- |
| Login com validação e feedback visual | `src/app/(auth)/login.tsx` |
| Cadastro de usuário | `src/app/(auth)/register.tsx` |
| Persistência de sessão | `src/services/authService.ts` (AsyncStorage) + restauração em `AuthContext` |
| Proteção de rotas e logout | `src/app/(app)/_layout.tsx` (`Redirect`) e tela Perfil |
| Navegação (Stack + Tabs) | `(auth)` e `(app)` em Stack; `(tabs)` com 5 abas; detalhes em Stack |
| Estado global | Context API: `AuthContext` e `PalpitesContext` |
| Hooks próprios | `useRanking`, `useAccent`, `useGoldenChips` |
| CRUD completo | Palpites: criar, listar, editar e excluir (`palpiteService.ts`) |
| Loading e tratamento de erros | `Loading`, `ErrorBanner`, `try/catch` nos serviços e telas |
| Recursos nativos | `expo-image-picker` (foto de perfil pela câmera ou galeria), `expo-haptics` (vibração de resposta) |
| Listas performáticas | `FlatList` (calendário, ranking) e `SectionList` (meus palpites) |
| UI responsiva | `SafeAreaView`, `KeyboardAvoidingView`, Flexbox |

## Tecnologias e bibliotecas

- React Native + Expo (SDK atualizado) + TypeScript
- Expo Router (navegação baseada em arquivos)
- `@react-native-async-storage/async-storage` (persistência local)
- `expo-crypto` (hash SHA-256 das senhas)
- `expo-image-picker`, `expo-haptics`
- `react-native-safe-area-context`, `@expo/vector-icons`

## Estrutura

```
src/
  app/            rotas (Expo Router)
    (auth)/       login e cadastro
    (app)/        área protegida
      (tabs)/     Início, Calendário, Palpites, Ranking, Perfil
      gp/[round]  palpite do GP (criar/editar/excluir + palpites do bolão)
      resultado/  lançamento do resultado oficial
      jogador/[id] palpites de um participante (aberto pelo Ranking)
  components/     Button, TextField, DriverSelect, GpCard, ...
  constants/      tema
  contexts/       AuthContext, PalpitesContext, ClockContext (data real ou simulada)
  data/           equipes, pilotos e calendário 2027
  hooks/          useRanking, useAccent, useGoldenChips
  services/       auth, palpites, pontuação, storage, demoClock
  types/          tipos TypeScript
  utils/          helpers e validação de formulário
```

## Como rodar

Pré-requisitos: Node.js 20+ e o app **Expo Go** no celular (mesma rede Wi-Fi do computador).

```bash
npm install
npx expo start
```

Escaneie o QR code com o Expo Go.

### Montando o projeto do zero (caso esteja copiando apenas a pasta `src/`)

```bash
npx create-expo-app@latest f1-palpites
cd f1-palpites
npm run reset-project          # limpa os arquivos de exemplo
# copie a pasta src/ deste repositório para dentro do projeto (substituindo a src/ criada)
npx expo install @expo/vector-icons @react-native-async-storage/async-storage expo-crypto expo-image-picker expo-haptics
npx expo start -c
```

O `tsconfig.json` do template precisa ter o atalho `"@/*": ["./src/*"]` (já vem configurado nos templates atuais).

Copie também as pastas `assets/circuits/` e `scripts/` para a raiz do projeto.

## Credenciais de teste

| E-mail | Senha |
| --- | --- |
| `aluno@f1.com` | `123456` |

Amigos de exemplo (mesma senha): `ana@f1.com`, `bruno@f1.com`, `carla@f1.com`. Eles já têm palpites nas etapas 1 e 2.

## Roteiro de demonstração

1. Login com a conta de teste. Perfil → ligar o **Modo demonstração** (o app passa a estar na véspera do GP do Bahrein).
2. Calendário → abrir o GP do Bahrein → preencher e salvar o palpite (o celular vibra ao escolher pilotos e ao salvar).
3. Aba Palpites → editar e excluir.
4. Perfil → **Simular corrida: GP Bahrein** → ver os pontos no detalhe do palpite, os **palpites dos amigos** logo abaixo e o **Ranking** atualizado (o resultado pode ser editado ou removido em *Editar resultado oficial*).
5. Ranking → tocar em um amigo para ver todos os palpites dele.
6. Perfil → trocar foto (câmera/galeria) e escuderia favorita (o app muda de cor).
7. Fechar e reabrir o app: a sessão continua ativa.
8. Sair da conta.

## Capturas de tela

> Adicione aqui as capturas reais tiradas do smartphone (pasta `docs/screenshots/`).

| Login | Início | Palpite | Ranking |
| --- | --- | --- | --- |
| ![login](docs/screenshots/login.png) | ![inicio](docs/screenshots/inicio.png) | ![palpite](docs/screenshots/palpite.png) | ![ranking](docs/screenshots/ranking.png) |

## Observações

- Os dados ficam no aparelho (AsyncStorage). O ranking compara os usuários cadastrados no mesmo aparelho; para um bolão em vários celulares, o próximo passo é trocar `src/services/` por um BaaS (Firebase/Supabase).
- Os palpites fecham quando o fim de semana do GP começa (sexta, 00h) ou quando o resultado oficial é lançado.
- O GP da Turquia está sujeito à homologação do circuito pela FIA.
- Em Settings → Perfil há um botão para restaurar os dados de demonstração.
