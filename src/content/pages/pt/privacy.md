---
title: "Política de Privacidade — DoneAt"
description: "Como o DoneAt armazena dados localmente por padrão, oferece sincronização privada opcional do iCloud no iPhone, iPad e Mac (incluindo os estados de espírito que você escolhe no DoneAt), e lida com análises e serviços de terceiros. A partir da versão 4.0, mantém no iPhone os locais da Automação do local de trabalho e lê o sono do Apple Saúde."
heading: "Política de Privacidade"
intro: "Esta página explica como o DoneAt armazena e processa informações: o site oficial, o temporizador web e os apps no iPhone, iPad, Android, Mac e Windows."
updatedLabel: "Última atualização"
updated: "31 de dezembro de 2026"
---

## Dados armazenados pelo DoneAt

As informações que você insere são armazenadas localmente por padrão: no armazenamento local do navegador no temporizador web, e nos dados do aplicativo no iPhone, iPad, Android, Mac e Windows. O DoneAt não fornece contas de produto nem envia essas informações para servidores do DoneAt.

No iPhone, no iPad e no Mac (a partir da versão 4.1), você pode optar por ativar a sincronização com o iCloud. Com ela ativada, seus horários, registros, salário, perfil de vida, dados de Foco, os estados de espírito de fim de expediente que você escolhe no DoneAt e todos os seus ajustes, incluindo lembretes, Atividades em tempo real, o cartão de saída e os ajustes de automação, são guardados no seu banco de dados privado do iCloud, na sua Conta Apple. Ficam sempre só em cada aparelho: os locais de trabalho (nomes, coordenadas e raios), o sono e os estados de espírito lidos do Apple Saúde, se o Apple Saúde está conectado, as permissões do sistema e a proteção biométrica. Android, o temporizador web e Windows não participam dessa sincronização com o iCloud.

A contagem regressiva, o progresso e a estimativa de ganhos são calculados no seu dispositivo a partir dessas informações.

Isso normalmente inclui:

- Horários de início e fim, dias úteis e configurações de pausa ou hora extra
- Valor do salário, período de pagamento e histórico salarial
- Registros de trabalho e correções, fases de carreira e marcos de vida ou datas que você escolhe inserir
- Títulos de tarefas de foco, planos, sessões e configurações de descanso
- Preferências de notificação e lembrete
- Idioma e aparência
- Automação do local de trabalho (iPhone, a partir da versão 4.0, opcional): locais de trabalho salvos, eventos de chegada e saída e os detalhes de origem dos horários de trabalho que você adotar — veja abaixo
- Estado de espírito de fim de expediente (iPhone, iPad e Mac, a partir da versão 4.1, opcional): o emoji que você toca ao terminar o trabalho, guardado no aparelho e, com a sincronização do iCloud ativada, também sincronizado com seus outros aparelhos — veja abaixo
- Apple Saúde (iPhone e iPad, opcional): o sono é lido para ser mostrado no app (a partir da versão 4.0); estados de espírito ligados ao trabalho só são registrados e lidos se você os conectar (a partir da versão 4.1) — veja abaixo

## Sincronização opcional com o iCloud

A sincronização está desativada por padrão. Quando você a ativa no iPhone, iPad ou Mac, o serviço CloudKit da Apple armazena os dados descritos acima no banco de dados privado associado à sua Conta Apple. O DoneAt não recebe uma cópia em seus próprios servidores. Dispositivos usando a mesma Conta Apple podem recuperar e sincronizar esses dados; isso requer uma conta iCloud disponível e conexão de rede.

Ativar a sincronização requer o DoneAt Plus. A sincronização já ativada continua após o término de uma assinatura. Desativar a sincronização para a sincronização nesse dispositivo e mantém tanto sua cópia local atual quanto a cópia do iCloud existente. Desativá-la não exclui nenhuma das duas cópias.

## Automação do local de trabalho no iPhone

A partir da versão 4.0, no iPhone você pode ativar a Automação do local de trabalho. Ela é opcional, vem desativada por padrão e faz parte do DoneAt Plus. Quando você a ativa e permite o acesso à localização, o iOS monitora as áreas ao redor de até cinco locais de trabalho que você salvar e avisa o DoneAt quando você chega a um deles ou sai dele, inclusive quando o DoneAt não está aberto. O DoneAt não registra seu trajeto nem sua posição ao longo do tempo; ele recebe apenas essas chegadas e saídas. Sua posição é determinada pelos Serviços de Localização da Apple, sob as políticas da Apple. O DoneAt não envia informações de localização para servidores do DoneAt nem para qualquer outro serviço.

Os itens a seguir ficam apenas nesse iPhone, fora da sincronização com o iCloud, das exportações de backup e dos backups do dispositivo: o nome, as coordenadas e o raio de cada local de trabalho; os eventos de chegada e saída; se você está dentro de um local de trabalho no momento; os dias que você marcou como trabalho fora do escritório; e os horários detectados que aguardam sua revisão. Os horários detectados que você não adotar, e os eventos por trás deles, são apagados após 90 dias.

Para decidir se deve sugerir a Automação do local de trabalho, o DoneAt também mantém um pequeno registro no dispositivo: as datas, dentro dos 14 dias até a sua alteração mais recente desse tipo, em que você alterou manualmente um horário de início ou de fim; as datas em que a sugestão foi exibida, no máximo cinco; se você abriu ou fechou a sugestão; e se você já configurou a Automação do local de trabalho alguma vez. Ele nunca contém horários nem qualquer localização. Esse registro fica no dispositivo: não é sincronizado, não entra nas exportações de backup nem é incluído nos backups do dispositivo. Desinstalar o DoneAt o remove.

Um horário detectado só altera suas horas quando você o adota ou quando ativa a aplicação automática. Um horário adotado passa a fazer parte dos seus registros de trabalho como qualquer outra edição. O DoneAt também salva um breve resumo da origem dele: se era um início ou um fim, se veio da localização, de uma automação do app Atalhos ou da sua própria confirmação, quando foi observado, recebido e adotado, como foi adotado, e a versão da regra e os motivos usados. Esse resumo nunca contém coordenadas, nomes de locais de trabalho, endereços ou nomes de redes Wi-Fi. Ele é sincronizado com seus registros quando a sincronização com o iCloud está ativada e é incluído nas exportações de backup. Em Dias, você pode remover os detalhes de origem de um dia a partir desse próprio dia; os horários de trabalho permanecem.

“Localização verificada” significa que a localização do seu dispositivo respalda o horário de início ou de fim que você adotou. Não é uma aprovação do empregador, um horário exato de entrada nem uma prova de que você trabalhou o dia inteiro.

As ações do Atalhos para chegar ao trabalho e sair dele não usam o acesso à localização do DoneAt; é a automação do app Atalhos que você configura que decide quando executá-las. Notificações sobre chegadas, saídas e perguntas nunca incluem o nome de um local de trabalho, um endereço ou remuneração.

## Estado de espírito de fim de expediente

A partir da versão 4.1, ao terminar o trabalho você pode tocar em um emoji para anotar como foi o dia. Seus estados de espírito ficam guardados neste aparelho. Com a sincronização do iCloud ativada, os que você escolhe no DoneAt também são sincronizados com seus outros aparelhos; os que são lidos de volta do Apple Saúde não são enviados. Os estados de espírito não entram nas exportações de backup. Você pode apagar todos a qualquer momento em Eu › Cartão de saída; com a sincronização ativada, eles também são apagados do iCloud e dos seus outros aparelhos.

Se você conectar o Apple Saúde no seu primeiro cartão de saída, o estado de espírito de cada dia também é salvo no Apple Saúde — veja a próxima seção.

## Apple Saúde

No iPhone e no iPad, o DoneAt pode usar o Apple Saúde de duas formas: lendo seu sono (a partir da versão 4.0) e registrando estados de espírito ligados ao trabalho (a partir da versão 4.1). As duas são opcionais e vêm desativadas por padrão, e a tela de permissão do Saúde exibida pelo sistema pede o seu consentimento antes que o DoneAt tenha qualquer acesso.

### Sono

Você pode conectar o sono em Perfil de vida › Sono por noite.

- O sono é apenas lido. O DoneAt o usa para mostrar quanto você dormiu a cada noite, calcular suas horas acordado e, quando você não informou um horário para dormir, estimar quanto ainda resta da noite.
- O sono é calculado naquele aparelho só enquanto uma página o mostra, e não é salvo nem sincronizado: não é enviado, não é salvo nos seus registros, não faz parte da sincronização com o iCloud e não aparece em backups, arquivos de registros exportados, relatórios semanais ou mensais, imagens de compartilhamento, widgets nem no Apple Watch.
- Apenas duas coisas são sincronizadas e incluídas em backups com suas configurações: a fonte de sono que você escolheu (Apple Saúde ou seu próprio valor) e as horas por noite que você mesmo inseriu. Se você optar por usar a média de 30 noites como seu próprio valor, ela é arredondada para a meia hora e passa a ser o valor que você inseriu; a partir daí é tratada como qualquer outra configuração e não se atualiza sozinha.
- Cada dispositivo pede permissão e lê por conta própria. Um dispositivo que não consegue ler o sono do Apple Saúde usa o valor que você inseriu e o identifica como uma estimativa. No Mac, o DoneAt não lê o Apple Saúde; ele mostra as horas que você mesmo inseriu, sincronizadas com seus ajustes. O sono de cada noite e a média de 30 noites ficam só no iPhone ou iPad que os leu.

### Estado de espírito

- O DoneAt só pede acesso ao Estado de Espírito se você escolher Conectar no seu primeiro cartão de saída. Nesse momento, ele pede para ler e para registrar o Estado de Espírito.
- Depois de conectado, o DoneAt registra no Apple Saúde um estado de espírito ligado ao trabalho por dia e só lê de volta os registros ligados ao trabalho, para mostrá-los no app.
- Se você não conectar, seus estados de espírito ficam no DoneAt (inclusive nos seus outros aparelhos, com a sincronização do iCloud ativada) e não são gravados no Apple Saúde.

### Para os dois

- Nenhum servidor do DoneAt recebe seus dados de saúde, e o DoneAt não os repassa a terceiros.
- O DoneAt não usa seus dados de saúde para publicidade e não dá conselhos de saúde.

Você pode desativar o acesso do DoneAt a qualquer momento no app Saúde ou nos ajustes do sistema, ou voltar a fonte do sono para o seu próprio número no DoneAt. Estados de espírito já registrados no Apple Saúde continuam no app Saúde, onde você pode vê-los ou apagá-los.

## Android

Dados de trabalho e ajustes ficam por padrão no armazenamento privado do app, sem conta DoneAt nem análise de uso no app.

Backups do sistema e transferências de dispositivo podem incluir registros, salário, histórico profissional, perfil de vida, dados Focus e ajustes de uma configuração incompleta. Dependem do dispositivo, conta e ajustes do sistema; o DoneAt não recebe cópia no servidor. O timer ativo, registro de lembretes e comprovantes de compra são excluídos. Após restaurar, os lembretes são refeitos e as compras verificadas novamente. Não há sincronização automática com Google Drive ou iPhone. Exportações manuais são JSON legível, podem conter salário e criam cópias separadas no destino escolhido.

O Google Play processa compras e avaliações opcionais. O DoneAt não recebe dados de cartão nem sabe se você enviou uma avaliação. Comprovantes com produto e token ficam localmente fora do backup do sistema. Compras podem ser verificadas ao abrir ou voltar ao app, restaurar ou tentar confirmar novamente. Com verificação no servidor ativada, token, produto e identificador aleatório de solicitação são enviados por HTTPS a `api.doneat.app` na Cloudflare. O Google envia mudanças pelo Cloud Pub/Sub. O serviço consulta o estado e o vencimento exato no Google e retorna um comprovante assinado, sem receber dados de trabalho ou backups.

O banco guarda hash do token, produto, estado e vencimento do acesso, hora da verificação, indicador de compra de teste, hash do token substituto e revisão para verificar, restaurar e impedir o reúso de compras substituídas. IDs de notificações são deduplicados em uma janela de 30 dias; os antigos são removidos ao processar notificações posteriores. Tokens originais e respostas do Google são transitórios, sem armazenamento no banco ou logs do app. A limitação por IP é temporária; o DoneAt não guarda IPs ou seus hashes no banco. Google e Cloudflare processam o tráfego segundo suas políticas. Identificadores de compra não são usados para publicidade ou perfis de uso.

Lembretes são locais. A autenticação do dispositivo fornece só o resultado, sem biometria nem PIN. Backdrop (AndroidLiquidGlass) e Shapes desenham localmente sem enviar conteúdo ou identificadores aos autores; fontes e licenças em [Sobre](/pt/about#android).

Apague dados locais no app, limpando o armazenamento ou desinstalando. Exclua exportações e backups do sistema separadamente junto ao provedor. Para excluir um registro de compra do servidor, escreva para [hello@doneat.app](mailto:hello@doneat.app). A exclusão local não apaga automaticamente esse registro nem cancela assinatura; gerencie-a no Google Play. Exportação e exclusão continuam disponíveis sem Plus ativo.


## Exportações de backup

No iPhone e iPad, uma exportação de backup é criada apenas quando você escolhe Exportar. Um backup completo inclui seus registros, configurações sincronizadas, salário e histórico salarial, perfil de vida, e tarefas e sessões de foco. Você também pode exportar sem o perfil de vida; essa opção ainda inclui salário e histórico de carreira. A folha de compartilhamento do sistema permite que você escolha onde salvar ou compartilhar o arquivo.

A exportação é um arquivo JSON legível, não um arquivo protegido por senha. Escolha um local de armazenamento e destinatários apropriados para as informações que ele contém. Arquivos que você salva ou compartilha são cópias separadas; excluir dados no DoneAt não exclui esses arquivos.

## Compras do Plus

No iPhone e iPad, a Apple lida com assinaturas do Plus e compras vitalícias pela App Store. O DoneAt usa o StoreKit para verificar o status da compra e restaurar o acesso, e mantém um registro local do direito verificado e qualquer data de expiração. O DoneAt não recebe os dados do seu cartão de pagamento nem envia seu status de compra para um servidor de contas do DoneAt. A Apple processa informações de compra sob suas próprias políticas.

A expiração de uma assinatura não exclui seus registros existentes. Exportação e exclusão continuam disponíveis sem uma assinatura ativa.

## Site oficial

[doneat.app](https://doneat.app) é um site estático. Ele não coleta seu turno ou salário. Abrir a raiz do site, ou um caminho curto como `/privacy` ou `/download`, segue o idioma do seu navegador e te envia para esse hall ou para a página de suporte em inglês ou chinês simplificado. O idioma permanece na URL da página; este site não define um cookie de idioma.

Para hospedar as páginas, a Vercel pode processar informações de conexão comuns como endereço IP e identificador do navegador sob sua própria política de privacidade. Este projeto não armazena essas informações nem as usa para criar um perfil sobre você.

O site oficial usa as análises sem cookies da Vercel para medir visualizações de página e desempenho de carregamento, e um pequeno conjunto de contadores agregados para ver quais entradas as pessoas usam. Os eventos vêm de uma lista fixa e pública — por exemplo `hall_view`, `download_view`, `download_from_web`, `web_timer_open` ou `app_store_open` — e são incrementados por dia. A solicitação carrega apenas o nome do evento. Não inclui um identificador de usuário, sessão, idioma, horário ou salário, e não pode ser usada para identificar ou rastrear uma pessoa.

A lista completa de eventos está neste repositório em [`src/lib/analytics-events.ts`](https://github.com/ififi2017/doneat.app/blob/main/src/lib/analytics-events.ts).

## Análises do temporizador web

O temporizador web em [off.rainif.com](https://off.rainif.com) também usa as análises sem cookies da Vercel para medir visualizações de página e desempenho de carregamento. Ele usa um conjunto separado e limitado de contadores agregados para entender o uso geral de recursos.

Eventos de produto vêm de outra lista fixa e pública, como `share_open` ou `countdown_start`, e são agregados por dia. Eles não contêm identificadores de usuário, informações de sessão, horários ou dados salariais e não podem ser usados para identificar ou rastrear um indivíduo.

A lista completa de eventos de produto está disponível no repositório de código aberto do produto. Provedores de hospedagem e análise podem processar informações de conexão padrão sob suas respectivas políticas de privacidade. Este projeto não armazena essas informações separadamente nem as usa para criar perfis de usuário.

## DoneAt na web (web.doneat.app)

[web.doneat.app](https://web.doneat.app) é o DoneAt 4.0 no navegador. Seus horários, horas extras, salário e preferências ficam no armazenamento local desse navegador e não são enviados a um servidor. Não há contas, e nada é sincronizado com os apps.

Ele não define cookies e não mostra anúncios. Para ver quais recursos as pessoas usam, mantém um pequeno conjunto de contadores agregados, como o site oficial. Os eventos vêm de uma lista fixa e pública — por exemplo `now_open`, `setup_start`, `share_open` ou `share_land` — e são incrementados por dia. A solicitação carrega apenas o nome do evento. Não inclui um identificador de usuário, sessão, idioma, horários ou salário, e não pode ser usada para identificar ou rastrear uma pessoa. Se o seu navegador enviar o Controle Global de Privacidade (GPC) ou “Não rastrear” (DNT), nada é contado. A lista completa está em [`src/lib/analytics-events.ts`](https://github.com/ififi2017/doneat-web/blob/main/src/lib/analytics-events.ts).

As páginas são arquivos estáticos hospedados na Cloudflare. Um pequeno trecho de código de servidor envia você para a página no seu idioma, prepara a prévia do link para um link compartilhado, responde à verificação da Apple que permite ao app de iPhone abrir links compartilhados e soma um a esses contadores diários em um banco de dados Cloudflare D1. Além dos contadores, não armazena nada, e seu registro de logs está desativado. A Cloudflare pode processar informações de conexão comuns, como um endereço IP, sob sua própria política de privacidade.

Para excluir seus dados, limpe os dados deste site no seu navegador.

## Cookies

O temporizador web usa um cookie chamado `i18nextLng` para armazenar um código de idioma para que visitas posteriores possam abrir no idioma que você escolheu. Ele é definido na primeira visita a partir do idioma atualmente exibido, atualiza quando você muda de idioma, expira após um ano e pode ser removido no seu navegador.

Nem o site oficial nem os apps usam cookies de publicidade ou rastreamento entre sites. A única exceção é o temporizador web em off.rainif.com, que mostra anúncios do Google AdSense quando está aberto numa aba do navegador. O app web instalado, os apps de desktop e móveis e o site oficial não mostram anúncios. O Google e seus parceiros podem usar cookies ou identificadores semelhantes para exibir e medir esses anúncios. No Espaço Econômico Europeu, no Reino Unido e na Suíça, o Google pede antes a sua escolha em uma mensagem de consentimento, que você pode alterar depois. O DoneAt não envia suas horas nem seu salário ao Google. As análises descritas acima não dependem de cookies.

## Compartilhando uma contagem regressiva

A URL de um link de compartilhamento contém apenas os horários de início e fim. Não contém informações salariais. Uma pessoa que abre o link pode ver apenas os horários do turno. As imagens de contagem regressiva compartilhadas também omitem o salário. Uma exportação de backup é diferente: pode conter salário e os outros dados pessoais listados acima.

Os links compartilhados abrem em web.doneat.app. A imagem de prévia mostrada para um link é desenhada a partir dos horários de início e fim contidos no link e de nada mais. Links compartilhados criados antes em off.rainif.com são redirecionados para a mesma página.

Quando alguém abre seu link de compartilhamento em um iPhone, ele pode abrir no App Clip do DoneAt. O App Clip mostra a contagem regressiva e permite comparar os horários de saída de vocês. Ele não faz requisições de rede e não tem análises.

No Mensagens, o app de iMessage do DoneAt envia balões de contagem regressiva e figurinhas. Ele lê apenas o turno de hoje e não lê suas conversas.

Se você escolher compartilhar por um serviço social de terceiros, a política de privacidade desse serviço se aplica.

## Apps no seu celular e computador

Os apps de iPhone, iPad, Mac e Windows não coletam análises de uso.

No iPhone e no iPad, os resumos de falhas e de desempenho ficam no aparelho por até 30 dias e não são enviados para lugar nenhum. Relatar um problema pelo app só abre um rascunho de e-mail; nada é enviado a menos que você mesmo envie.

Uma versão desktop instalada do GitHub verifica ao iniciar se existe uma versão mais nova. A solicitação não contém conta, salário ou dados de uso, e um instalador só é baixado depois que você confirmar uma atualização. Se o GitHub não puder ser acessado diretamente, você pode escolher tentar novamente por um mirror de terceiros. As atualizações baixadas por qualquer canal são verificadas por assinatura antes da instalação.

Uma versão instalada da Microsoft Store não inicia verificações de atualização. As atualizações são fornecidas pela Microsoft Store.

Os lembretes são agendados e exibidos localmente pelo sistema operacional. Os apps também acessam a rede quando você abre um link externo ou escolhe compartilhar por um serviço de terceiros.

## Widgets, Atividades em tempo real e proteção do dispositivo

Widgets e Atividades em tempo real usam as informações necessárias para mostrar seu temporizador e progresso, incluindo informações de Foco quando aplicável. Só dois widgets podem mostrar o quanto você ganhou, “Ganho de hoje” e “Ganho do período”, e só depois de você tocar no olho. Os outros widgets e as Atividades em tempo real não incluem salário. As notificações locais também omitem o salário, e as notificações da Automação do local de trabalho também omitem nomes e endereços de locais de trabalho. O sono do Apple Saúde nunca aparece em widgets, Atividades em tempo real nem no Apple Watch. Essas superfícies podem ser visíveis na sua tela inicial ou de bloqueio; você pode gerenciar sua visibilidade e permissões de notificação nas configurações do app e do sistema.

Quando o DoneAt pede que você se autentique para proteger ganhos ou registros, a autenticação é tratada pelo dispositivo através do Face ID, Touch ID ou seu código. O DoneAt recebe o resultado da autenticação, não seus dados biométricos ou código. Essa proteção é configurada separadamente em cada dispositivo.

## Serviços de terceiros

O DoneAt usa os seguintes serviços para hospedar páginas, medir o site oficial e o temporizador web, distribuir apps e abrir links que você escolher:

- Vercel — hospedagem do site oficial e do temporizador web; medição de visualizações de página e desempenho em ambos
- Upstash — armazenamento de contagens de eventos agregados diários para o site oficial e o temporizador web
- GitHub — código fonte, informações de lançamento e verificações de atualização para versões desktop distribuídas pelo GitHub
- Apple — distribuição de apps, pagamentos do Plus e verificação de compras através da App Store e StoreKit, sincronização privada do iCloud quando você escolhe ativá-la no iPhone, iPad ou Mac, Serviços de Localização para a Automação do local de trabalho quando você a ativa, e Apple Saúde quando você permite que o DoneAt leia seu sono, ou leia e registre estados de espírito ligados ao trabalho
- Cloudflare — hospedagem do DoneAt na web (web.doneat.app) e armazenamento de seus contadores diários agregados de eventos
- Microsoft — distribuição e atualizações para a listagem da Microsoft Store que você abre
- Um mirror de download de terceiros, usado apenas quando você o escolhe de uma versão desktop distribuída pelo GitHub
- O serviço social de terceiros que você escolhe ao compartilhar uma contagem regressiva

## Excluindo seus dados

No temporizador web, limpe os dados deste site no seu navegador, incluindo armazenamento local e o cookie de idioma. No Mac ou Windows, desinstale o app e exclua seus dados.

No iPhone e iPad, a desinstalação remove os dados armazenados nesse dispositivo. Se você ativou a sincronização com o iCloud no iPhone, iPad ou Mac, a cópia privada do iCloud permanece disponível para seus outros dispositivos. Excluir do iCloud nas configurações de Registros e dados do DoneAt exclui a cópia do iCloud e limpa os registros sincronizados associados em dispositivos conectados a essa Conta Apple quando eles sincronizarem. Remover registros apenas deste dispositivo deixa a cópia do iCloud disponível para restaurar. Arquivos de backup que você exportou anteriormente devem ser excluídos separadamente dos lugares onde você os salvou ou compartilhou.

No iPhone, apagar um local de trabalho remove a localização dele do DoneAt. Apagar dados de automação, no final da página Automação do local de trabalho, remove do dispositivo os locais de trabalho salvos, os eventos, os horários pendentes e os dias marcados como trabalho fora do escritório, e desativa a automação. Desativar a Detecção de local interrompe o monitoramento. Os horários de trabalho adotados e seus detalhes de origem permanecem nos seus registros até você alterá-los ou apagá-los. A desinstalação remove tudo o que está armazenado no dispositivo.

O DoneAt não guarda o sono lido do Apple Saúde, então não há dados de sono para apagar no DoneAt. Você pode apagar todos os seus estados de espírito de fim de expediente em Eu › Cartão de saída. Com a sincronização ativada, eles também são apagados do iCloud e dos seus outros aparelhos. Os estados de espírito que o DoneAt registrou no Apple Saúde continuam no app Saúde, onde você os gerencia.

O DoneAt não pode acessar sua Conta Apple nem excluir seus dados privados do iCloud em seu nome. O DoneAt também não pode acessar ou excluir seus dados locais de um servidor.

## Alterações nesta política

Quando esta política for atualizada, a data de última atualização no topo da página também será revisada. Mudanças importantes serão listadas nas notas de lançamento, e versões anteriores estão disponíveis no histórico de commits do repositório de código aberto.

## Contate-nos

Perguntas sobre esta política, ou sobre como as informações são tratadas, vão para [hello@doneat.app](mailto:hello@doneat.app). Problemas de produto e sugestões também podem ser enviados através de [Issues do GitHub](https://github.com/ififi2017/Off-Work-Countdown/issues).

Se você identificar uma diferença entre esta política e o comportamento real do produto, escreva para esse endereço ou abra um issue.

<!-- Review-access draft: publish only with the verified English/Simplified Chinese supplement. -->

## Acesso opcional de revisão no Android

As versões com este acesso recolhem um identificador aleatório da instalação e dados de autenticação se optar por o utilizar. Consulte o [suplemento em inglês](/en/privacy#optional-android-review-access) sobre finalidades, conservação, revogação e eliminação.
