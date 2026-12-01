# Configuração do Firebase para avaliações

## Projeto e banco de dados

1. Abra o [Console do Firebase](https://console.firebase.google.com/) e crie um projeto no plano Spark. O Google Analytics é opcional para esta integração.
2. Na visão geral do projeto, clique no ícone **Web** (`</>`), dê um nome à aplicação e registre-a. O portfólio continua no GitHub Pages, portanto a opção de configurar o Firebase Hosting pode ficar desmarcada.
3. Em **Build → Firestore Database**, crie o banco `(default)` na edição Standard e inicie em modo de produção. A coleção `reviews` será criada no primeiro envio bem-sucedido.
4. Escolha a localização disponível mais adequada ao público esperado. Para um público principalmente em Portugal, considere uma região europeia. Revise a escolha antes de criar o banco, pois a localização é fixa depois da criação. Consulte [Localizações do Cloud Firestore](https://firebase.google.com/docs/firestore/locations).
5. Em **Configurações do projeto → Geral → Seus apps**, abra o objeto de configuração SDK da aplicação web e copie `apiKey`, `projectId` e `appId`. Consulte [Como adicionar o Firebase a um projeto JavaScript](https://firebase.google.com/docs/web/setup).

## Variáveis locais

Copie `.env.example` para `.env.local` na raiz do projeto e preencha as variáveis com os valores reais.

| Variável | Valor |
|---|---|
| `VITE_FIREBASE_API_KEY` | `apiKey` da aplicação web |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` da aplicação web |
| `VITE_FIREBASE_APP_ID` | `appId` da aplicação web |
| `VITE_FIRESTORE_EMULATOR` | `true` para usar somente o emulador local durante `npm run dev` |

O Vite inclui as variáveis `VITE_*` no código do navegador. Use somente configurações públicas da aplicação. Mantenha chaves de conta de serviço, tokens de depuração e o segredo do reCAPTCHA fora dos arquivos do frontend e do repositório. Reinicie o Vite depois de editar o arquivo.

## Regras

No Console, abra **Firestore Database → Regras**, cole o conteúdo de `firestore.rules` e publique. Em um banco que já atende outras funcionalidades, preserve as regras dessas coleções e incorpore o bloco de `reviews` sem permissões abrangentes que também alcancem essa coleção. Com o Firebase CLI autenticado, a alternativa é executar `firebase deploy --only firestore:rules --project ID_REAL_DO_PROJETO` após conferir o destino. Isso publica as regras, independentemente do site.

A coleção é pública para leitura. As escritas de visitantes são limitadas à criação com nome, comentário, nota inteira de 1 a 5 e data do servidor. O ID vem do documento. As regras não estabelecem cota por pessoa.

## App Check

O App Check fica desativado nesta integração. No Console Firebase, mantenha a aplicação obrigatória desativada para Cloud Firestore. Se ela tiver sido ativada anteriormente, desative-a em **App Check → APIs → Cloud Firestore** para que o site possa fazer as requisições previstas nas regras.

## Build e hospedagem

No repositório do GitHub, abra **Settings → Secrets and variables → Actions → Variables** e crie as três variáveis públicas `VITE_FIREBASE_*` obrigatórias como **Repository variables**. O workflow também aceita valores definidos como **Repository secrets** quando as variáveis correspondentes estão vazias. Ele valida os valores antes de executar o build e informa os nomes que faltam. Gere um novo build depois de alterá-los. Para compilação manual, use `.env.local` ou forneça as variáveis ao processo antes de executar `npm ci` e `npm run build`.

## Verificação local e no Console

1. Com o Firebase CLI e a versão de Java exigida pelo [Emulator Suite](https://firebase.google.com/docs/emulator-suite/install_and_configure) instalados, execute `firebase emulators:start --only firestore --project demo-portfolio` na raiz do projeto. O emulador usa `firestore.rules` e a porta 8080.
2. Em `.env.local`, configure `VITE_FIRESTORE_EMULATOR=true` e execute `npm run dev`. Use o projeto de demonstração exclusivamente para testes. O modo emulador é desativado em builds de produção.
3. Pelo atalho inicial, envie avaliações válidas e confira a leitura em uma segunda janela. Teste com 5, 6 e 10 registros. O segundo lote deve trazer até cinco avaliações distintas e o botão deve sumir ao final. Confirme que uma nova avaliação aparece no topo mesmo depois de carregar páginas anteriores.
4. Usando o SDK web contra o emulador, confirme que uma criação válida com `serverTimestamp()` passa e que notas fracionárias, campos em branco, textos longos, campos extras, timestamps fixos, edições e exclusões são rejeitados. Escreva HTML em um comentário válido e confirme que ele aparece como texto.
5. No ambiente real, envie uma avaliação de teste e abra o site em outro navegador para conferir a leitura.
6. Para remover uma avaliação, abra **Firestore Database → Dados → reviews**, selecione o documento pelo conteúdo e use **Excluir documento**. Visitantes verão a atualização na próxima leitura da página.
