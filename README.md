# Podium Club - Bolão de Palpites de Fórmula 1

### Sobre o projeto:
Este projeto foi desenvolvido como parte da disciplina **Programação IV** no IFRJ - Niterói, com o objetivo de aplicar na prática o desenvolvimento mobile com **React Native e Expo**.

**Pergunta do projeto:** como organizar um bolão de F1 entre amigos sem planilha e sem confusão?

- **Palpites espalhados:** os palpites vão por mensagem no grupo, se perdem e ninguém acha o palpite antigo.
- **Planilha bagunçada:** alguém confere o resultado e soma os pontos na mão, o que dá erro, demora e gera discussão.
- **Prazo esquecido:** são 24 GPs (10 com Sprint), e é fácil esquecer de palpitar antes do fim de semana começar.

O **Podium Club** resolve isso: cada participante registra seu palpite no app, e os pontos e o ranking são calculados automaticamente quando o resultado oficial é lançado.

---

### Funcionalidades:

- **Palpite por GP:** pole, pódio, volta rápida, Piloto do Dia e Sprint. Criar, editar e excluir até o GP começar.
- **Apuração automática:** com o resultado oficial, o app calcula os pontos e atualiza o ranking.
- **Palpites do bolão:** veja o palpite de cada amigo na tela do GP ou tocando no nome dele no Ranking.
- **Ficha Dourada:** confiança ×1, ×1,5 ou ×2. Só 3 fichas douradas (×2) por temporada, e quem fizer menos de 5 pontos com ela perde 3.
- **Recursos nativos:** foto de perfil pela câmera ou galeria e vibração ao escolher pilotos, salvar palpites e simular a corrida.
- **Modo demonstração:** data simulada e botão "Simular corrida" para mostrar a apuração ao vivo fora da temporada.
- **Login e sessão:** quem não fez login não entra no app, e a sessão continua ao fechar e abrir.

---

### Tecnologias utilizadas:

- **React Native + Expo (SDK 58):** para rodar em Android e iPhone
- **TypeScript:** JavaScript que avisa os erros antes
- **Expo Router:** navegação com Stack e Tabs
- **Context API e AsyncStorage:** estado global e dados salvos no próprio celular
- **expo-image-picker e expo-haptics:** câmera e vibração do celular

---

### Organização do código:

- `src/app/` - telas do aplicativo
- `src/components/` - peças reutilizáveis (botão, seletor de piloto, menu…)
- `src/contexts/` - dados que o app todo usa (como o login)
- `src/services/` - a lógica (salvar os palpites e calcular os pontos)
- `src/hooks/` - funções prontas, como a do ranking

---

### Visualização do App:

A versão web do aplicativo está publicada no GitHub Pages e pode ser acessada de qualquer rede, sem precisar rodar nada:

🔗 **https://s4naju.github.io/AppPodiumClub/**

> Na versão web, a vibração (expo-haptics) não funciona e a câmera é substituída pela escolha de arquivo. Para a experiência completa, rode o app no celular pelo Expo Go, seguindo o passo a passo abaixo.

---

### Como rodar o projeto:

**Pré-requisitos:**
- Node.js (versão LTS) instalado no computador
- Aplicativo **Expo Go** no celular (Play Store ou App Store)

**Passo a passo:**
1. Baixe ou clone este repositório e abra a pasta que tem o `package.json`
2. Rode `npm install`
3. Rode `npx expo start`
4. Escaneie o QR code com o Expo Go (Android) ou com a câmera (iPhone)

O computador e o celular precisam estar na mesma rede Wi-Fi. Para acessar de qualquer rede, use `npx expo start --tunnel`.

> No Windows, se o PowerShell bloquear o npm, rode antes `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

---

### Credenciais de teste:

| E-mail | Senha |
| --- | --- |
| `aluno@f1.com` | `123456` |

Também existem os amigos de exemplo `ana@f1.com`, `bruno@f1.com` e `carla@f1.com`, com a mesma senha.

---

### Capturas de tela:

| Login | Cadastro | Início | Calendário | Meus palpites |
| :---: | :---: | :---: | :---: | :---: |
| <img src="docs/prints/login.jpeg" width="160"> | <img src="docs/prints/cadastro.jpeg" width="160"> | <img src="docs/prints/inicio.jpeg" width="160"> | <img src="docs/prints/calendario.jpeg" width="160"> | <img src="docs/prints/palpites.jpeg" width="160"> |

| Pontuação do GP | Ranking | Regras de pontuação | Perfil | Perfil e logout |
| :---: | :---: | :---: | :---: | :---: |
| <img src="docs/prints/palpites2.jpeg" width="160"> | <img src="docs/prints/ranking.jpeg" width="160"> | <img src="docs/prints/ranking2.jpeg" width="160"> | <img src="docs/prints/perfil.jpeg" width="160"> | <img src="docs/prints/perfil2.jpeg" width="160"> |

---

### Observações:

Os dados ficam salvos no próprio aparelho. Como próximo passo, a ideia é usar um banco online (como o Supabase) para o bolão funcionar entre vários celulares.

---

### Autora:
**Ana Julia Sampaio Monteiro**

Disciplina: **Programação IV**

Instituto Federal do Rio de Janeiro – **Campus Niterói**
