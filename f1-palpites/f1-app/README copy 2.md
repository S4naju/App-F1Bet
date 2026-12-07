# 🏁 Palpites F1

Aplicativo mobile (React Native + Expo) para organizar **palpites entre amigos antes de cada GP de Fórmula 1**, sem depender de planilhas bagunçadas no WhatsApp.

Temporada **2027**: 24 GPs, 10 com Sprint, 11 equipes e 22 pilotos.

## Proposta

Antes de cada GP, cada participante registra seu palpite:

- Pole position
- Pódio (1º, 2º e 3º)
- Volta mais rápida
- Piloto do Dia
- Vencedor da Sprint (nos fins de semana com Sprint)
- **Nível de confiança** (baixa ×1, média ×1,5, alta ×2)

Quando o resultado oficial é lançado, o app apura os palpites e atualiza o **ranking do bolão**.

### Pontuação

| Acerto | Pontos |
| --- | --- |
| Pole position | 5 |
| Pódio – posição exata | 5 (cada) |
| Pódio – piloto no pódio, posição errada | 2 (cada) |
| Volta mais rápida | 3 |
| Piloto do Dia | 3 |
| Vencedor da Sprint | 3 |

O total base é multiplicado pela confiança. Com confiança **alta**, quem faz menos de 5 pontos base perde 3 pontos (risco calculado).

## Funcionalidades (requisitos do trabalho)

| Requisito | Onde está |
| --- | --- |
| Login com validação e feedback visual | `src/app/(auth)/login.tsx` |
| Cadastro de usuário | `src/app/(auth)/register.tsx` |
| Persistência de sessão | `src/services/authService.ts` (AsyncStorage) + restauração em `AuthContext` |
| Proteção de rotas e logout | `src/app/(app)/_layout.tsx` (`Redirect`) e tela Perfil |
| Navegação (Stack + Tabs) | `(auth)` e `(app)` em Stack; `(tabs)` com 5 abas; detalhes em Stack |
| Estado global | Context API: `AuthContext` e `PalpitesContext` |
| CRUD completo | Palpites: criar, listar, editar e excluir (`palpiteService.ts`) |
| Loading e tratamento de erros | `Loading`, `ErrorBanner`, `try/catch` nos serviços e telas |
| Recursos nativos | `expo-image-picker` (foto de perfil), `expo-notifications` (lembrete do GP), `expo-haptics` |
| Listas performáticas | `FlatList` (calendário, ranking) e `SectionList` (meus palpites) |
| UI responsiva | `SafeAreaView`, `KeyboardAvoidingView`, Flexbox |

## Tecnologias e bibliotecas

- React Native + Expo (SDK atualizado) + TypeScript
- Expo Router (navegação baseada em arquivos)
- `@react-native-async-storage/async-storage` (persistência local)
- `expo-crypto` (hash SHA-256 das senhas)
- `expo-notifications`, `expo-image-picker`, `expo-haptics`
- `react-native-safe-area-context`, `@expo/vector-icons`

## Estrutura

```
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
  hooks/          useRanking
  services/       auth, palpites, pontuação, notificações, storage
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
npx expo install @react-native-async-storage/async-storage expo-crypto expo-notifications expo-image-picker expo-haptics
npx expo start
```

O `tsconfig.json` do template precisa ter o atalho `"@/*": ["./src/*"]` (já vem configurado nos templates atuais).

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
5. Lançar o **resultado oficial** do GP → ver os pontos no detalhe do palpite e o **Ranking** atualizado.
6. Perfil → trocar foto (câmera/galeria).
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
