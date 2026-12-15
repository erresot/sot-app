# PLANO — SOT APP

Situação em **15/12/2026 — v136 pronta (Visita geral: visita com os chefes, tela + impresso); v135 publicada (data solta no cabeçalho também manda); v134 publicada (data do cabeçalho manda; colete 90-120 dias); v133 publicada (folha em pé, opcional); v132 publicada (evoluidor: linguagem real, visita sem colar repetido, tocar em trecho); v131 publicada (folha de visita: várias fotos de uma vez); v130 publicada (papel ondulado); v129 publicada. Testes v114–v128 perdidos na troca de ambiente: refazer**. Regra: uma etapa por vez; ideia nova entra aqui (seção 3) antes de ser feita.

## 1. Agora — testar no plantão (prioridade combinada em 27/11)

**✅ 07/12/2026: o usuário testou tudo desta lista (v88 a v120) — "ok testado".** A v121 também foi considerada testada pelo usuário (07/12).
- [ ] **v136:** Visita geral — testar no tablet/TV com os chefes; ver se o impresso (2–3 pacientes por folha com o texto completo) está bom ou se precisa compactar.
- [ ] **v135:** data solta no cabeçalho = data do trauma (regra confirmada: "usa a data de cima sempre").
- [ ] Folha: `t_folha130` falhava ao acaso (~40%) — o ruído da foto simulada não tinha semente; em papel ondulado + ruído, às vezes 1 bolinha (EVA/força) perdida ou a mais. Semente fixada no teste; conferir com fotos reais se isso acontece.
- [ ] **v134:** contador e prazo da imobilização pela data do cabeçalho (outra data do texto vira aviso); prazo em faixa mostra as duas datas.
- [ ] **v133:** folha de visita — botão "Folha: deitada / em pé (prancheta)"; imprimir em pé, fotografar sem tirar do prendedor; conferir se a leitura das fotos reais em pé bate.
- [ ] **v132:** evoluidor — visita troca no lugar (não cola o que já está escrito; "conferir"/aviso de contradição); tocar em qualquer trecho de texto → campo com sugestões; curativo "não retirado devido ao tempo cirúrgico" → "ao retirar, …" no 1º PO+.
- [ ] **v131:** folha de visita — escolher várias fotos de uma vez; "+ Mais fotos" na revisão.
- [ ] **v130:** folha de visita — foto de folha ondulada: código e caixinhas lidos (testar com a folha amassada/curvada).
- [ ] **v129:** Mapa — "Captar dados" com texto de evolução/atendimento (cabeçalho nD → diagnóstico / cirurgia prévia; AP "NEGA …"); enfermaria — "🧪 pedir lab hoje (rotina dd/mm)" na véspera da coleta (último exame + rotina).
- [ ] **v128:** Relatório — corretor ortográfico e maiúsculas ao sair do campo (com desfazer).
- [ ] **v127:** evoluidor — "Montar Avalio" com exame "# EF" insere a linha antes do exame; Relatório — "↺ Novo paciente".
- [ ] **v126:** Relatório — "Copiar texto" começa em "O paciente…" (sem o cabeçalho); evoluidor — "+ RX de hoje" troca o achado ("09/12/26: MANTENDO PADRÃO", sem repetir o antigo).
- [ ] **v125:** evoluidor do ambulatório — colar atendimento do PS → "Montar 1º retorno" (cabeçalho, HMA, AP, Avalio, EF, RX, só a conduta final).
- [ ] **v124:** evoluidor — "GESSO 4F EM 7 DIAS" não aparece mais como prazo de gesso (é retorno); TALA 3-4 SEMANAS continua; "Copiar evolução" copia direto, sem a trava de campos não revisados.
- [ ] **v123:** achados novos nas Condutas (epifisiólise, periprotética, cuboide/cuneiforme, Hill-Sachs, Pipkin).
- [ ] **v122:** revisão de ATQ — cefazolina, escolha de culturas no intraoperatório e aviso; Pós-op com trava com ATB 7 dias.
- [x] **v121:** contagem "nD" de fratura/internação/genérico com o dia do evento = 0 (avisos de concordância nas evoluções antigas escritas com D1).

Tudo da v88 à v102 está publicado e espera o uso real. Anotar o que falhar e trazer print.
- [x] Mini-kanban em 2 aparelhos (quadro + Drive, Atendimento ↔ quadro, print do kanban do hospital).
- [x] Impressão (folha de visita e relatórios).
- [x] Atendimento do PS completo (Anamnese → Exame → Condutas, um Copiar só) e o molde para a 1ª evolução.
- [x] Material externo (FK, fixadores, trações, transarticular) no Exame do PS, no Montar evolução e no molde.
- [x] Luxações no PS (incluindo "sem sucesso" → centro cirúrgico na urgência).
- [x] Assinatura (ASS DR / ASS DRA / ASS EQUIPE).
- [x] Edema em cruzes e frases do Exame do PS iguais às do Evoluir.
- [x] Ícones novos (claro e escuro) e barra "Ver texto · Copiar".
- [x] v99: internação nova (cirurgia pelo nome, ordem, NO OPERA, UTI sugerida, R1/R2); Mapa com Dx sem as cirurgias prévias; colar linhas dos ambulatoriais com linhas vazias antes.
- [x] v100–v101: conduta em blocos por região ("Separar em blocos" na internação, alta e retorno; Copiar do Atendimento; Novo Paciente/AMB/Enfermaria com 2+ cirurgias); datas com traço.
- [x] **v104:** Pós-op com o retorno no padrão do PS; Evolução Ambulatorial (retirada de pontos, linha do retorno, chegada/acompanhante); AMB Internação sem "deambulando, desacompanhado" escondido; Anamnese com muletas/andador/bengala/cadeira; faixa "Cirurgias de hoje" no Pós-op e na Descrição; **teclas e combos no Atendimento (computador)**.
- [x] **v120:** topo sem "sincronizando…"; ATB no 1º momento; APA "no sistema" e pré-op em duas linhas no AMB/mapa; POT só em Cir. prévias.
- [x] **v118–v119:** contagens (cirurgia em nD = PO; 3 dígitos), linguagem dos atendimentos (frases e corretor), "Montar Avalio paciente", RX no formato da última linha, prazo da imobilização, ano incompleto e frase repetida.
- [x] **v117:** Exames Updater com laudo do HC (urina tipo I separada do hemograma, DHL, CA-125/15-3/19-9, AFP); "35D … (19/10)" conta pela data; "↺ Novo paciente" na Evolução Ambulatorial.
  - ✅ Resolvido (07/12): "nD" conta com o dia do evento = 0 (v121); urina EAS-LEUCO/HEM/NIT ok; fígado/pâncreas/cálcio continuam desligados.
- [x] **v116:** Exames Updater — "copiar" com os alterados em vermelho no internograma; "Fechar" do Montar evolução de enfermaria; "Limpar" no topo da Descrição.
- [x] **v111–v115:** Descrição sem garrote "não se aplica", sem "sem drenagem" e sem imobilização; halo revisado; **Guia de Fios** (sugestão, edição, impressão A4, avulso, hoje/amanhã); sugestões na faixa da Descrição e do Pós-op; nome certo de paciente ambulatorial na faixa.
- [x] **v110:** Exame da coluna → abrir "Mapa dos dermátomos", tocar nas faixas e conferir o texto; no celular, Frente/Costas.
- [x] **v109:** combos com internação / eletiva / conservador (tíbia, tornozelo, supra, joelho, Bennett); exposta F/O/A; entorse B/R/A; membro normal sem "força grau 5"; Pós-op com convênio e modelo sínfise + sacroilíaca.
- [x] **v108:** combos com o tempo do serviço (falanges, metatarso, tornozelo, metacarpo/Bennett, rádio, coluna com TC, úmero); colar Philadelphia na cervical com suspeita ou alarme.
- [x] **v106:** no celular — deslizar entre abas, voltar pela borda/botão (fecha o de dentro primeiro), arrastar janelas para baixo, puxar para atualizar; barra de teclas como folha embaixo.
- [x] **v105:** escrever do jeito de sempre (abreviado, minúsculo) e ver se o retorno, a chegada e a faixa "Cirurgias de hoje" acertam; digitar rápido na barra de teclas.
- [x] v103: palavras que trocam — ver se aparece frase marcada que não deveria, ou frase comum que ainda não vira campo (mandar print).
- [x] v102: marcador de exames no card/ficha ("🧪 exames há N d", vigiados fora da referência, rotina por paciente) e último exame certo quando há várias coletas na mesma linha.
- [x] Atualizador de Internograma no uso real
- [x] Mapa: botão "Atualizar da Agenda, internograma e AMB Internação"; AMB Internação lendo pré-ops com erro de digitação ou exames entre parênteses (reler a ficha do 30/11 com "Ler") (v67–v70; 1º uso pode pedir a Google Docs API).

## 2. Aprovado — aguardando a vez

- Nada no momento — as 5 etapas aprovadas em 30/11 entraram na **v104** (ver seção 8). Antes: (29/11: a programação pós-op do Orienta → pendências/ficha já estava feita na v65; a eletiva não terá texto para o paciente — **só o retorno é entregue**; feriados: **ignorar**, a instituição tem feriados próprios — a véspera útil segue pulando só fim de semana e feriados nacionais fixos.)

## 3. Em discussão — decidir antes de fazer

### Dermátomos no Exame da coluna — ✅ v110 (desenho aprovado em 01/12; Keegan e Garrett)

### Gestos no celular — ✅ v106 + v107 (4 opções aprovadas em 30/11)
- ✅ v107: abas e janelas de Mapa, Novo paciente, Exames, Descrição e Evoluir. Os demais programas não têm abas internas nem janelas próprias (só o voltar geral).

### Exames de rotina
- Já feito (v66): regra rotina × urgência e avisos "pedir hoje na rotina" / "atrasado: pedir na urgência?".
- **Decidido (29/11):**
  - intervalo padrão **48 h**; intervalos especiais (24 h, 72 h, semanal, sem rotina) o usuário escolhe por paciente;
  - **corte = o internograma**: o app considera o que está escrito nele (atualizado à mão), não um horário;
  - pacotes: **não fazer** (o sistema hospitalar já tem o botão de pedido certo);
  - **marcar valores fora da referência**: **já existe desde a v14** (`app/22-exames-ref.js`: valores fora da faixa em vermelho na ficha; etiqueta no card só para Hb ≤ 10 com cirurgia proposta). ✅ **v102:** todos os exames vigiados fora da referência ganham etiqueta 🧪 no card (conferido 01/12);
  - ✅ **ler a data do último exame no internograma:** estudo dos internogramas reais feito (v101/v102, várias coletas por linha).
  - ✅ **v102:** leitura de várias coletas na mesma linha (último exame atrasado em 26% das fichas → corrigido) e marcador feito (alerta 48 h sem pedido, rotina por paciente, vigiados fora da referência). Estudo: `treino/exames/` (só no ambiente de trabalho).
  - **Marcador conferido pelo usuário (30/11): OK como está — 48 h padrão e PCR no card.**
  - **Regra do marcador (30/11):** exame **sem "Solicitar"** no internograma e **48 h sem resultado** → alerta ("ficar esperto"). Exames vigiados: **Hb, Ht, Plq, INR, TAP/TP, TTPA, PCR, Na, K, Cr** (cirúrgicos e coagulação). Os mesmos ganham marca de fora da referência.

### Atualização da manhã
- **Já coberta pelo Atualizador (conferido 29/11):** lista por paciente dos números que mudam hoje, "Para você resolver", alta prevista (os avisos de exames saíram na v96), paciente repetido ala + ALTAS. Não vira programa novo.
- **Divisão combinada (29/11):**
  - **Atualizador** = só os números do dia: DIH e dias das coisas (PO, POI → 1 PO, dias de fratura/queda/déficit) e cabeçalho.
  - **Enfermaria** = marcador (flag) de exames no paciente: intervalo 48 h padrão (especiais por paciente), "pedir hoje na rotina" / "atrasado", valores fora da referência.
  - ✅ Data do último exame lida melhor no internograma (v101/v102).
  - ✅ v96: os avisos de exames saíram do Atualizador (ficam só na Enfermaria).

### Atualizador de Internograma — próximos passos
- **Decidido (29/11): por enquanto o app/Claude não atualiza nada sozinho** — só mostra, o usuário corrige à mão.
- **30/11: o Atualizador fica como está.** O internograma real anda muito divergente (preenchimento dos colegas); não ajustar o app para acompanhar isso agora.
- Aplicar as correções direto no Doc (Apps Script ou app) — hoje a conta do app só lê; só se um dia ganhar permissão (decisão do usuário).
- ✅ Aviso de PDF sem texto (v73). Memória do app para contadores sem data e separar fichas juntadas no PDF: **parados** (30/11: o Atualizador fica como está).

### Agilidade e padronização (ideias de 29/11 — **futuro**; conferido 01/12: (4) e (5) já existem em parte no Atendimento do PS)
- **(1) Expansor de texto com lacunas** (o "Espanso do serviço"), motor `sot-atalhos.js` carregado em todos os campos de texto, como o `sot-icones.js`:
  - gatilho `..` (no celular o `;` fica na 2ª página do teclado), listinha que filtra enquanto digita; "Desfeito? ↶" / Ctrl+Z;
  - lacunas: escolha `{DIREITO|ESQUERDO}`, texto livre, número, data; variáveis automáticas `{hoje}`, `{ass}` (escala), `{leito}`, `{dih}`, `{po}`;
  - lado e nível **nunca** pré-preenchidos (lacuna obrigatória, entra no contador "lacuna em branco");
  - fora de senha, busca e campos numéricos;
  - oficiais = lidos dos motores que já existem (`SOTFRASES`, `SOTIMOB`, `SOTMEC`), sem duplicar; pessoais no aparelho + Drive (Ajustes › Meus atalhos), com "propor para o serviço";
  - não muda o texto gerado pelos programas: só escreve onde hoje se escreve à mão.
- **(2) Atalhos no ícone + "Compartilhar para o SOT"** (só Android/Chrome com app instalado; iPhone não tem):
  - segurar o ícone → Condutas PS, Ler foto da folha, Leitos, Mapa (manifesto + `?abrir=…` ao iniciar);
  - `share_target`: o `sw.js` recebe imagem/texto, guarda no aparelho e pergunta o destino (OCR da folha, Novo paciente, anexar ao leito X, Mapa, Exames Updater, colar na evolução). Nada sai do celular.
- **(3) Fila de colagem** no computador do hospital (sem instalar nada): texto em blocos (HMA → exame → conduta), "próximo" a cada colagem. Exportar atalhos para Espanso/AutoHotkey/teclado do celular (conferir aparelho por aparelho). **Não** fazer script que preencha o prontuário sozinho (exige TI e mexe com dado de paciente).
- **(4) Busca de comandos + combos de caso típico:** — ✅ em parte: no Atendimento do PS já há 25 combos com busca `/` (v104–v109). Falta a busca geral do app (Ctrl+K) e "Salvar como combo".
  - campo único (lupa no topo / Ctrl+K), sem acento e com sinônimos dos motores (regiões, mecanismos, apelidos das luxações): `lux ombro`, `1260`, `evo 1260`, `imprimir`, `noturno`, `rx joelho`; cada resultado diz o que vai fazer; paciente só pelo que está no aparelho;
  - combos = sequência de toques gravada ("Salvar como combo", só as escolhas, sem dados do paciente). Ex.: fx distal do rádio · redução + gesso · alta; entorse de tornozelo · bota · alta; fx de colo de fêmur · internação;
  - texto continua o do serviço (o combo aperta os mesmos botões); itens marcados "veio do combo — conferir"; lado e exame físico sempre em branco.
- **(5) Hotkeys dentro do app**, motor `sot-teclas.js` + tela de ajuda (`?`): — ✅ em parte: barra de teclas do Atendimento do PS (v104, `hub/teclas-ps.js`). Falta o resto do app.
  - gerais: Ctrl+K busca; Alt+1…5 Leitos/Pendências/Evoluções/Agenda/Ajustes; Alt+H OrthoHub; Esc fecha/volta;
  - lista: ↑↓ (J/K), Enter abre, V/E/P marca visitado/evoluído/prescrito, C copia a evolução;
  - programas de texto: Ctrl+Enter copiar; Alt+L próxima lacuna; Alt+→/← seção; Ctrl+Shift+C fila de colagem;
  - sem modificador não age enquanto digita; não usar Ctrl+N/T/W; testar Alt+letra no Windows (menu do Chrome).
- **Outras:** gestos no card (direita = visitado, esquerda = evoluído, segurar = copiar), ~~"igual a ontem" a um toque~~ (✅ já existe: "Restante igual a ontem" na ficha → o Evoluir mantém os campos), ditado nos campos livres (incerto: internet e termos médicos — testar antes).
- **Ordem sugerida:** expansor → busca + combos → hotkeys → ícone/compartilhar. Para o protótipo: o usuário manda 10–15 frases do plantão e os 3 casos mais comuns do PS.

### Teclas e combos no Atendimento do PS — ✅ no app desde a v104 (protótipo fiel de 30/11)
- **Onde:** no app desde a v104 (`hub/teclas-ps.js`); o protótipo de 30/11 (`proto/fiel/`) ficou só como histórico. Na cópia: trava desligada, `__condutas.proto` (gancho só da barra).
- **Como funciona:** barra à direita por cima do Atendimento real; as teclas apertam os botões da Anamnese, do Exame do PS e das Condutas, e o texto continua o do app. Dois momentos como no serviço:
  - **1º momento:** lado (D/E, C = coluna) → região (letras; a mesma letra tira) → queixa → mecanismo → hoje/ontem + EVA → antecedentes (N = nega todos) → exame 1–6 + **ponto da dor** (lista do próprio Exame; edema/equimose seguem o lado do 1º ponto) → conduta inicial (⏎ solicito RX + analgesia · A alta sem RX).
  - **Em tempo:** ficha anterior (ou região já vinda do 1º momento) → RX (achados da região; 0 = sem fratura) → conduta (I/A/R).
  - **⌫ desfaz** a última tecla (Anamnese, Exame e Condutas voltam como estavam; um combo inteiro de uma vez); Esc volta o passo; lista "Marcado" com × por região; Novo paciente (2º toque) zera a barra junto.
  - `/` = busca de combos (o que bate no nome vem antes); no Em tempo o combo do 1º momento aparece primeiro.
- **25 combos** (situação em 01/12, v109). O combo preenche anamnese + exame + conduta inicial; **dor (EVA) e antecedentes ficam para perguntar**; assistente, datas e prazos em branco (___). Onde "depende", a barra pergunta a tecla (Enter = decidir nas Condutas).

| Combo | Em tempo (final) |
|---|---|
| Contusão (região marcada antes) | RX sem fratura · alta |
| Entorse de tornozelo · Ottawa − | fecha no 1º momento · alta |
| Entorse de tornozelo · RX sem fratura | **B** tala bota + retorno · **R** robofoot + tala até chegar + retorno · **A** alta sem imobilização e sem retorno |
| Rádio distal | redução + gesso AP 3 sem + luva gessada 3 sem · retorno |
| Metacarpo | tala intrinsic plus 4 sem · retorno; base do 1º (Bennett): **4/6** spica · **I** internação · **E** eletiva |
| Falange da mão | tala metálica 21 dias · retorno |
| Metatarso | tala bota 4 sem · retorno |
| Falange do pé | esparadrapagem 21 dias · retorno |
| Úmero proximal | Velpeau 28 dias · retorno |
| Úmero diafisário | pinça de confeiteiro **4/6/8** sem · retorno |
| Clavícula | tipoia simples · retorno |
| Lombalgia sem déficits | fecha no 1º momento · alta (sem crioterapia) |
| Entorse / trauma de joelho | RX sem fratura · **T** tala IM · **B** brace · retorno |
| Fratura / luxação no joelho | **T** tala IM / **B** brace + retorno · **I** tala IM + internação · **E** eletiva |
| Fêmur proximal | internação |
| Tornozelo bi/trimaleolar | tala suropodálica · **I** internação / **E** eletiva (+ TC para programação) · **C** conservador · **L** luxado: reduz → RX de controle → depois escolhe |
| Tornozelo · conservador | tala bota **4/6** sem · retorno |
| Diáfise da tíbia | tala IM · **I** internação · **E** eletiva · **C** conservador |
| Diáfise do fêmur | tração cutânea · internação |
| Exposta | antibiótico + antitetânica · internação na urgência · **F** limpeza + fixação externa · **O** limpeza + osteossíntese · **A** amputação |
| Supracondiliana (criança) | **T** tala axilopalmar + retorno · **I** tala + internação · **E** tala + eletiva |
| Coluna cervical / torácica / lombar | **T** solicito TC (cervical: + colar Philadelphia até exames) · já com a TC: **9/1** colar ou colete 90/120 dias |
| Suspeita de fratura de coluna (RX normal) | solicito TC |


- **Pontos clínicos dos combos — ✅ todos respondidos (01/12) e feitos (v108/v109):** exposta (F/O/A); tíbia, tornozelo bi/tri, supracondiliana, joelho e Bennett com **internação / cirurgia eletiva / conservador** ("nem tudo é internação"); TC para programação no tornozelo; luxado: reduz → RX → depois decide; supracondiliana com tala até a cirurgia; joelho tala IM ou brace; lombalgia sem crioterapia; entorse: tala bota, robofoot ou alta.
- ✅ Novo paciente: **mantém 2 toques** (01/12). ✅ Força: **só na coluna**; membros = ADM, mobilidade, neurovascular, TEC (01/12, v109).
- **Feito na v104:** luva gessada liberada no punho; tração cutânea sem "COM ___ KG"; gancho `__condutas.proto`; barra liga sozinha só em tela larga (botão "⌨ Teclas"). ~~Ainda em revisão: exposta sem nome de cirurgia, tíbia sem tala, goteira ulnar só no 5º metacarpo~~ → ✅ resolvidos na v108/v109. 
- **Fora dos combos (de propósito):** "Ottawa negativo" e diagnósticos (contusão, lombalgia mecânica) não vão para o texto (decisão da v83: só a suspeita clínica); força: só na coluna (decidido 01/12).

### Agilidade fora do PS (conversa de 30/11, nada feito)
- **Evoluir (enfermaria):** nada a fazer — a visita (app ou folha lida pela foto) já troca os campos do dia; combo de "dia típico" inventaria o que a visita registra. Ideia guardada e **não pedida**: "fila" (copiou → abre o próximo paciente).
- **Evolução Ambulatorial (retorno)** — o demorado é trocar datas e palavras genéricas (e o sistema do hospital, que não é nosso). Combinado:
  1. **Palavras genéricas viram campos de toque** (mesmas teclas 1–9/M do Evoluir): acompanhado/desacompanhado, sem dor/com dor, gesso/tala em bom/mau estado, pontos íntegros / levemente hiperemiados sem deiscência, RX mantendo padrão.
  2. **Botão "Retirada de pontos"** como o "+ RX de hoje": um clique põe no fim do exame físico `RETIRADA DE PONTOS EM dd/mm/aaaa` (padrão do serviço: **21 dias** após a cirurgia, quando os pontos estão ok; data editável).
  3. **Conduta continua protegida** (o serviço mantém e muda só o necessário), mas a **linha do RETORNO vira campo**: ambulatório, dia da semana (2ª–6ª), em N semanas, "PARA REAVALIAÇÃO" sempre + a lista do "PARA" das Condutas (RX de controle, partes moles, troca/retirada de imobilização, retirada de pontos, avaliar TC/RM/USG/labs/punção/cultura, discutir com assistente/equipe, discutir conduta cirúrgica…). **Data entre parênteses opcional.**
- **Retorno igual em tudo ("verificar em tudo"):** padrão = o das Condutas do PS (`RETORNO ÀS 3ª FEIRAS EM AMBULATÓRIO ORTOPEDIA GESSO (dd/mm/aaaa) PARA REAVALIAÇÃO + …`, data opcional). O Pós-op passa a escrever igual (hoje: `RETORNO EM AMBULATÓRIO DE CURATIVO EM 14 DIAS ÀS TERÇAS-FEIRAS PARA …`). Regra num **motor só** (`sot-retorno.js`: ambulatórios, dias, lista do PARA, formato, data) usado por Condutas, Pós-op e Evoluir; o Solicitador de Retornos já usa a escala.
- **AMB Internação (parte 3, 30/11):** já é quase todo por toque e abre no mesmo evoluidor do ambulatório (datas, "+ RX de hoje", campos do exame) — nada específico a fazer, só:
  - **sem padrão escondido em chegada/acompanhante:** hoje, se não acha na evolução anterior (só procura no parágrafo "AVALIO PACIENTE…"), escreve "DEAMBULANDO, DESACOMPANHADO" sem avisar (teste fictício: anterior "cadeira de rodas, acompanhado pela filha" → saiu o contrário). Passa a ficar em branco com alerta "confirme chegada e acompanhante";
  - números dos pré-ops seguem a configuração do Exames Updater (vírgula/ponto; "PLAQ 230K" → "230000") — conferir a do serviço.
- **Chegada e acompanhante iguais em todos os atendimentos (aprovado 30/11):** lista única num motor, usada no PS (Anamnese/Atendimento), no AMB Internação e no retorno (no retorno a barra oferece os dois campos mesmo se a evolução anterior não falar):
  - chegada: deambulando · deambulando com dificuldade · com auxílio de muletas · com auxílio de andador · com auxílio de bengala · em cadeira de rodas · em maca · não deambula;
  - acompanhante: desacompanhado(a) · acompanhado(a) por … (texto livre opcional).
  - **Texto:** cada programa mantém o seu jeito de escrever (PS: "PACIENTE ACOMPANHADO." / "DEAMBULA COM DIFICULDADE."; AMB: "…, EM CADEIRA DE RODAS, ACOMPANHADO PELA FILHA.") — só as opções ficam iguais; as novas opções seguem a forma de cada um.
- **Centro cirúrgico (parte 4, aprovado 30/11):** os dois programas já são rápidos por dentro (Pós-op: 117 modelos + busca; Descrição: 142 procedimentos + busca de material); o demorado é o sistema do hospital e a prescrição (fora do nosso controle). Descrição e pós-op são feitos **no computador, ao sair da cirurgia**.
  - **Faixa "Cirurgias de hoje · mapa"** no topo do Pós-op e da Descrição (desenho: `proto/cc_posop_mapa.png`, `proto/cc_desc_mapa.png`): toque no paciente do mapa do dia → Pós-op escolhe o modelo pelo nome do procedimento + lado + data; Descrição abre o procedimento + lateralidade + data + equipe. Nome vago no mapa (ex.: fêmur proximal = DHS ou haste cefalomedular; tornozelo = maléolo/bi/tri) → mostra as opções, não chuta. Lado sempre conferido (a verificação de coerência continua). Sem mapa no aparelho (computador sem o app entrado) → a faixa não aparece e o programa segue como hoje.
  - Teclas: `/` busca, números para as variações (como no PS). Retorno do pós-op no formato único (parte 2).
  - Hoje os dois programas não recebem nada de fora (conferido no código): procedimento, lado, data e equipe são digitados em cada um.
- **Palavras que trocam (30/11, aprovado):** quase tudo nos textos do serviço são palavras genéricas trocadas de um dia/paciente para outro → a maior alavanca é o vocabulário do Evoluir bater com o jeito que o serviço escreve. Estudo com 119 textos reais (ambiente de trabalho, `treino/ESTUDO_TERMOS_30-11.md`): das frases clínicas mais repetidas, a maioria não é reconhecida (ex.: "sem sinais de equimose, edema ou desvios aparentes" ~63 textos, "sem crepitações" 52, TEC em 5 grafias 46, "sem déficits neurológicos" 42, "nega demais queixas" 34, "nega TCE" 24…). Sem evoluções de retorno no estudo (conferir quando houver prints).
  - **Motor único:** já existia (`sot-frases.js`, v92 — Evoluir, Montar evolução, material externo, molde). ✅ **v103 (publicada 30/11):** 139 → 223 grupos com as formas do estudo + variações (testes negativo/positivo, pré-op, retorno); nos 119 textos reais os campos de toque foram de 402 para 1054. Só reconhecimento — o texto escrito não muda. Falta conferir com evoluções reais de **retorno** quando houver prints.
- **Feito:** (0) ✅ v103 palavras que trocam; (1)–(5) ✅ **v104** (motor do retorno + Pós-op, Evolução Ambulatorial, chegada/acompanhante, faixa do mapa, teclas e combos).

### Fichas do PS que viram internação (estudo de 29/11, 50 fichas reais)
- Diferenças entre o texto real e as Condutas do app (o padrão foi combinado em 26/11; decidir item a item): **AVISO CC (NO OPERA)** (25/50 com aviso; o app só tem FAZER/OK), **cirurgia com nome e data** ("OSTEOSSÍNTESE DE FÊMUR PROXIMAL À ESQUERDA EM dd/mm/aaaa", 31/50) × "PROCEDIMENTO CIRÚRGICO (___) EM DATA A DEFINIR", ordem (DISCUTIDO → INTERNAÇÃO → CIRURGIA → PRÉ OPS → RCH → UTI → AVISO CC → SEM CARGA → ORIENTAÇÕES → CIENTE → ASS), UTI (16/50, idosos), anticoagulação/analgesia só em 12 e 17/50, "PRÉ OPS (CHECAR)", "CONDUTA COLUNA" em bloco separado no politrauma, "R1/R2" antes do ASS.
- ✅ v98: **dispositivos invasivos** na Anamnese e **TC/RM/USG "no sistema"** nas Condutas (aprovados em 29/11).
- ✅ v99 (decidido 30/11): AVISO CC (NO OPERA); cirurgia pelo nome; nova ordem (SEM CARGA depois do AVISO CC); UTI marcada com ≥ 65 anos ou cirurgia grande; R1/R2 opcional recolhido; mantidos anticoagulação/analgesia, ECG/RX/avaliações e "PRÉ-OPERATÓRIOS" por extenso. Leitores (ficha, Atendimento, Novo Paciente, AMB) já entendem "CONDUTA <REGIÃO>" e "R1 NOME".
- **Várias condutas no mesmo paciente (30/11, pedido do usuário):** cada região pode ter conduta, assistente, data da discussão, cirurgia(s), aviso CC, retorno e programação próprios — formato do usuário: `CONDUTA FÊMUR` → `DISCUTIDA E ORIENTADA POR DR X EM dd/mm` → linhas → `ASS DR X`; depois `CONDUTA JOELHO` (Dr Y)… Vale para PS (Condutas/Atendimento), evolução, visita da enfermaria, Pós-op etc.
  - **Levantamento (30/11, teste com texto fictício de 3 blocos e 3 assistentes):** o motor da ficha junta tudo num assistente só (fica o último) e o "Copiar" do Atendimento **tira os blocos JOELHO e OMBRO da conduta** (sobem para cima); o molde da 1ª evolução leva só o 1º bloco; o Novo Paciente lê a 1ª cirurgia (a 2ª vira texto) e o último assistente; o **AMB Internação perde a 2ª cirurgia**; Enfermaria (`proximaCx`/`propostaCx`) e linha do internograma pensam em uma cirurgia; Condutas, Pós-op e Retornos geram uma conduta/um procedimento/um retorno por texto.
  - **Decidido (30/11):** INTERNAÇÃO HOSPITALAR fica no 1º bloco; PRÉ-OPS e UTI vão no bloco da cirurgia que precisar deles (outra cirurgia pode pedir novo pré-op/UTI); nome do bloco livre: "CONDUTA <região>" com ou sem lado.
  - **Linha do internograma com várias condutas (decidido 30/11, opção 2 do protótipo `proto/linha_op2.png`):** coluna 4 = só a próxima cirurgia ("Dr X Orienta:" + cirurgia em negrito) e "(Depois: …)" para as seguintes; coluna 5 = um bloco por região — "Conduta Fêmur:" / "Discutido Com Dr X Em dd/mm" / "- linhas" / "- Ass Dr X", com "..." entre os blocos (como os colegas já escrevem).
  - **Etapas propostas:** (1) ✅ v100: motor da ficha entende blocos com assistente próprio (nada se perde ao copiar/colar); (2) leitores: ✅ v100 Novo Paciente (opção 2) · ✅ v100 AMB (escolha da cirurgia do retorno) · ✅ v100 Enfermaria (próxima cirurgia não feita + lista na ficha); (3) ✅ v100 (1ª versão) Condutas geram os blocos na internação; ✅ v101 também na alta e no retorno (assistente só se for outro; retorno por bloco ou geral), botão "Separar em blocos por região" — **a discutir depois do uso** (outros desfechos, retorno por bloco, etc.); (4) ~~Pós-op/Retornos com mais de um procedimento~~ — **não precisa (30/11):** duas cirurgias são em tempos diferentes (o texto do POI de cada uma vai para a evolução e é ajustado); retornos diferentes = dois papéis de retorno.
- Mesma pasta: os 11 PDFs de internograma (15–24/11) **já foram usados** na validação do Atualizador (v68–v70: seções, fichas, contadores), mas ainda **não** para o estudo das datas de exame. As 292 fotos de pós-op **já foram usadas** à parte, quando o usuário fez o programa Pós-Op (outra conversa); os padrões vieram de lá.

### Modelos prontos do PS no Atendimento (ideia de 29/11 — **futuro**, guardado em Agilidade; o app já está carregado)
- Botão discreto **"Modelos"** na linha do "Novo paciente" do Atendimento → gaveta com busca. Protótipo: `proto/modelos_ps.html` (ambiente de trabalho).
- Um toque preenche Anamnese, Exame e Conduta **com os mesmos botões** (texto do serviço não muda; reaproveita os presets das Condutas). **Nunca preenche** lado, idade, cidade, datas e assistente (vermelho, "falta"); o exame vem **"veio do modelo — conferir"** (amarelo) até ser tocado.
- Duas formas discutidas:
  - **por caso** (lista de 26: internação, politrauma, coluna, redução/imobilização, alta, fluxo do plantão; ★ das fichas reais: fêmur proximal, exposta, tornozelo/pilão, politrauma, coluna, rádio distal, antebraço, pé);
  - **por região** (~16 modelos: a região prepara anamnese + exame; o achado da lista de 93 das Condutas decide a conduta — ex.: tornozelo · maléolo lateral → alta com bota; bimaleolar/pilão → internação).
  - Sugestão: por região + 3–5 atalhos dos casos mais comuns. Antes de fazer: revisar com o usuário a conduta típica de cada achado (quadril, tornozelo, punho, coluna primeiro).
- ✅ **v123 (08/12):** achados que faltavam nas Condutas — epifisiólise, periprotética (quadril/joelho), cuboide, cuneiforme, Hill-Sachs, Pipkin. (Antes:) epifisiólise, fratura periprotética, cuboide/cuneiformes, Hill-Sachs/cabeça do úmero, Pipkin.

### ~~Descrição Cirúrgica — pontos clínicos (problema 12)~~ — ✅ v111 (decidido com o usuário em 01/12)
- Cefazolina vale para tudo (postergado só em infecção/cultura específica); periprotética do ombro → cefazolina; revisões de ATQ: cefazolina padrão, cultura decidida no intraoperatório, ATB 7 dias na alta (decidido 07/12, v122). Halo: antissepsia dos pinos, sem time-out, exame neurológico antes. Lateralidade da coluna: fica como está (depende). Pseudartrose/tipoia: imobilização saiu da descrição (é da programação pós-op). C1-C2: as duas opções de parafuso. Garrote "não se aplica" e "quando não usa, não cita".

### Guia de Fios — ✅ v112/v113/v114 (01/12; v114: hoje e amanhã)
- Feito: cirurgias do dia → lista sugerida, edição, impressão A4 (2 por folha), sugestões quando o nome não decide, pedido avulso. A folha de coluna da foto era hipotética (vale o guia).
- ✅ v115: o nome que vinha com a célula inteira do Agenda (paciente fora do internograma) foi corrigido. Ideia: lembrar as edições do Guia de Fios no aparelho.

## 4. Para depois

- Revisão programa a programa do OrthoHub — **aguardar** (ideia anotada antes: rever cada programa do OrthoHub de ponta a ponta — textos, botões, coerência entre eles — quando os projetos novos assentarem; 30/11: não é urgente).
- ~~Fotos de programação POI para treinar as Condutas Pós-Operatórias~~ — já usadas à parte na criação do Pós-Op (29/11: confirmado pelo usuário).
- Planejador Cirúrgico (programa futuro do OrthoHub: planejamento, posicionamento, passo a passo).
- Repositório privado para a fonte (possível no futuro): hoje o `erresot/sot-app` é **público** (o GitHub Pages grátis exige) e leva o app pronto; a fonte vai em zip para o Drive. Um 2º repositório **privado** guardaria a fonte com histórico de cada mudança. Opcional.

## 5. Decisões e costumes combinados

- **Exames:** rotina = pedido hoje, colhido amanhã às 6h; urgência = colhido hoje. No internograma, "dd/mm: labs" = resultado; "dd/mm Solicitar" = deve ser pedido na rotina do dia anterior. Contadores pela data: o app confere e avisa; quem atualiza é humano.
- **Paciente repetido (24/11):** fica na ala **e** em ALTAS até a alta ser certa; aí sai da ala. O Atualizador só atualiza números.
- **Data grudada no chip "Arquivo":** ignorar (exportação sem querer).
- **Fotos reais do teste de OCR:** ficam só no ambiente de trabalho; nunca no repositório (público).
- **Numeração:** uma versão por número; o número novo é sempre maior que todos (duas conversas já geraram v53).
- **Rascunhos:** artefatos e outras conversas são rascunho; o SOT APP daqui é o oficial e integra sem desfazer as correções daqui.
- **Conferência do internograma (29/11):** fica como está nos 3 lugares (Leitos, Ajustes, Atualizador). Ajustes confere pela data de hoje; o Atualizador, pela data do próprio Doc (o atraso vai para "números a mudar") — por isso os totais podem diferir quando o Doc está atrasado.
- **Sugestão de pós-op pela Agenda (29/11): cancelada.** Não ligar as cirurgias da Agenda/Mapa a modelos do Pós-op nem montar lista "Cirurgias de hoje".
- **SIGTAP:** o serviço não usa até o momento.
- **Publicar:** só quando o usuário pedir; envio direto ao GitHub e conferência (desde 24/11).

## 6. O que já está pronto

- **Enfermaria:** importação do internograma (Google Doc e PDF), lista de leitos com busca, modo compacto e prontuário; ficha com visita beira-leito por toques, fotos, pré-operatório, avaliação e notas; pendências; evoluções; agenda com dupla checagem e mapa cirúrgico; segurar alta; laudos por OCR; quem saiu do internograma (igual em todos os aparelhos); backup; contadores pela data; faixa Visita · Evolução · Prescrição.
- **Sincronização:** Drive com tempo-limite e nova tentativa, envio em fila, mescla campo a campo, backup diário com retenção, armazenamento que passa para IndexedDB quando o aparelho enche.
- **Folha de visita impressa:** impressão A4 com todo o internograma de cada paciente + leitura da foto + tela de revisão (testada pessoalmente em 24/11).
- **OrthoHub:** os programas em uso diário + Atendimento do PS (Anamnese → Exame → Condutas, molde da 1ª evolução), mini-kanban e Atualizador de Internograma.
- **Motores únicos** (`sot-*.js`): base, datas, regiões, frases, imobilização, material externo, mecanismo, pré-op, escala/assinatura, medicamentos, ficha, corpo 3D, ícones, trava (auditoria e unificação de 28/11).
- **Escala única** (`sot-escala.js`) lida por Condutas, Retornos, Novo Paciente e Pós-Op; retorno fora do dia com alerta.
- **Contagem do cabeçalho (v76):** regra do serviço (altas dentro do HC quando o cabeçalho não tem "N Altas"; RN conta; cada registro uma vez), igual no Atualizador e na conferência.
- **Interface:** tema único claro/escuro, família própria de ícones (v95), barra "Ver texto · Copiar", tela larga lado a lado, atalhos de teclado.
- **Testes automatizados:** 89 arquivos; suíte completa a cada versão.

## 7. Problemas encontrados
| # | Problema | Impacto |
|---|---|---|
| 1 | ~~Código-fonte só existia aqui~~ — a partir da v64 vai um `sot-fonte-vN.zip` a cada versão, guardado no Drive pelo usuário. Repositório privado: possível no futuro. | Resolvido |
| 2 | ~~GitHub não ligado a esta conversa~~ — desde 24/11 o Claude publica direto em `erresot/sot-app` e confere. | Resolvido |
| 3 | ~~Folha de visita sem teste real~~ — testada pessoalmente (preenchimento e leitura ok), 24/11/2026. | Resolvido |
| 4 | Duas conversas já geraram versões com o mesmo número (v53). | Médio (resolvido por regra; manter) |
| 5 | ~~`hub/relatorio.html` fora da lista offline~~ — incluído na v64. | Resolvido |
| 6 | ~~Testes desatualizados `t_amb14.py` e `t_jose.py`~~ — movidos para `tests/legado/` (23/11/2026). | Resolvido |
| 7 | ~~`ESTRUTURA.md` antigo no repositório~~ — apagado do GitHub em 24/11 (conferido em 29/11: não existe mais). | Resolvido |
| 8 | ~~Anamnese, Exame Físico e Condutas não se comunicam~~ — resolvido pelo Atendimento (v80–v86). | Resolvido |
| 9 | ~~Importação pelo PDF misturava as colunas (nome junto com diagnóstico)~~ — corrigido na v57: as bordas das colunas são lidas do próprio PDF. | Resolvido |
| 10 | ~~Exemplo do `hub/mapa.html` com dados que pareciam reais~~ — trocado por exemplo fictício na v58. | Resolvido |
| 11 | Descrição Cirúrgica — SIGTAP: 35 sem código, 63 "a confirmar", 2 pares com o mesmo código. | Baixo — o serviço **não usa SIGTAP** até o momento |
| 12 | ~~Descrição Cirúrgica — pontos clínicos a decidir~~ (✅ v111): antibiótico "postergado" em revisões/periprotéticas sem infecção; cefazolina em cirurgia de mão sem implante; procedimentos sem incisão omitem antissepsia e time-out (halo); pseudartrose com tipoia como padrão; lateralidade obrigatória na coluna; kit C1-C2 como "parafuso pedicular". | Médio — aguardar decisões futuras |
| 13 | ~~Descrição Cirúrgica — rascunhos da versão anterior~~ — rascunhos são trabalhados fora do app oficial e integrados depois. | Resolvido por regra |
| 14 | ~~Descrição Cirúrgica — correções feitas só no app~~ — o app é o oficial; o artefato é rascunho. Ao trazer novidades de rascunhos, integrar sem desfazer as correções daqui. | Resolvido por regra |

## 8. Histórico das etapas (mais recente primeiro)

- ✅ v110 (publicada 01/12): mapa dos dermátomos no Exame da coluna, ligado à tabela de raízes.
- ✅ v109 (publicada 01/12): ajustes clínicos dos combos ("nem tudo é internação"), força só na coluna, Pós-op com seguimento via convênio e modelo sínfise + sacroilíaca.
- ✅ v108 (publicada 01/12): condutas do PS com tempo nos combos (coluna: TC primeiro; Bennett: spica; falange pé/mão, metatarso, tornozelo conservador, metacarpo intrinsic plus, rádio 3+3, coluna cervical/torácica/lombar, úmero proximal 28 d, úmero diafisário 4–8 sem).
- ✅ v107 (publicada 01/12): gestos dentro dos programas — Mapa, Novo paciente, Exames, Descrição (abas por deslize; voltar fecha a janela de dentro), Evoluir (voltar fecha ajuda/janelinha).
- ✅ v106 (publicada 30/11): **gestos no celular** (motor `sot-gestos.js`: voltar pela borda e botão voltar fecham o de dentro primeiro, deslizar troca aba/passo, janelas de baixo arrastam para fechar, puxar para atualizar); barra de teclas no celular como folha embaixo (X e arrastar para baixo fecham; nunca abre sozinha no celular); lado do mapa só com palavra ortopédica; Descrição acusa procedimento do mapa não escolhido.
- ✅ v105 (publicada 30/11): reteste com texto despadronizado — retorno lido de qualquer jeito (motor), Evolução Ambulatorial acha o retorno com CD:/listas/abreviações e a data certa da cirurgia, AMB lê "c/ muletas"/"cad. de rodas"/"acomp. da mãe", "Cirurgias de hoje" entende ESQ/DIR/(E)/ATQ/OS/RAFI e não chuta (limpa o do paciente anterior), teclas do PS com fila (digitar rápido não perde tecla; segurar não repete).
- ✅ v104 (publicada 30/11): motor do retorno (`sot-retorno.js`) — Condutas e Pós-op escrevem igual (Pós-op no padrão do PS); Evolução Ambulatorial com retirada de pontos (cirurgia + 21 d), linha do RETORNO como campo e chegada/acompanhante; lista única de chegada (PS, AMB, retorno) e AMB sem padrão escondido; faixa "Cirurgias de hoje" (`sot-cirdia.js`) no Pós-op e na Descrição, sem login; teclas e combos do PS no Atendimento (`hub/teclas-ps.js`, só computador; condutas em revisão fora). Luva gessada no punho; tração cutânea sem peso.
- ✅ v103 (publicada 30/11): palavras que trocam — 139 → 223 grupos no `sot-frases.js`; nos 119 textos reais, campos de toque 402 → 1054.
- ✅ v99–v102 (publicadas 30/11): internação nova (cirurgia pelo nome, NO OPERA, UTI sugerida, R1/R2); condutas em blocos por região; datas com traço; marcador de exames.

- ✅ v98 (publicada 29/11): Novo Paciente lê melhor as fichas do PS (diagnóstico sem lixo, RX do "EM TEMPO", laudo de TC fora, conduta sem título e assinatura); Oppenheim no Exame; dispositivos invasivos na Anamnese; TC "no sistema" nas Condutas; testes sem dados reais. Estudo com 118 fotos reais de internações.
- ✅ v97 (publicada 29/11): Mapa — botão "Atualizar da Agenda, internograma e AMB Internação" busca a ficha do AMB Internação na hora. AMB Internação: linha de pré-ops lida também com erro de digitação ("PRÉO-OPS") e com os exames entre parênteses.
- ✅ v96 (publicada 29/11): Atualizador só com DIH e dias das coisas; avisos de exames só na Enfermaria; documentação revisada inteira (PLANO, CHANGELOG, SPEC, LEIAME, GUIA).

**Atendimento do PS e depois** — desenho fechado em 26/11/2026 (documento "Plano — Atendimento do PS" no Claude Docs); Condutas em 3 versões (v82–v84, combinado em 26/11):
- ✅ v95 (publicada 29/11): família própria de ícones (claro e escuro), ícones de ortopedia nos títulos das Condutas/Exame. Pendente: teste no plantão.
- ✅ v94 (publicada 29/11): molde reconhece a imobilização pelo motor sot-imob.js. Sobras da auditoria: nenhuma. Edema em cruzes e Exame do PS com as frases do Evoluir (opção B, 29/11). Anamnese só PS; Guia com exemplos gerados. Feitos (29/11): comum das telas padronizado (barra Ver texto · Copiar, botões), emojis → ícones, limpeza do modo enfermaria da Anamnese, cache próprio do 3D. Falta: testes no uso real.
- ✅ v93 (publicada 28/11): sobras da auditoria — 3D sem internet, dados dos assistentes do Pós-op na escala, alergia e mecanismo do trauma em motores.
- ✅ v92 (publicada 28/11, leva a v91): unificação dos motores após a auditoria de 28/11 — sot-base, datas, regiões, banco de frases, imobilização, pré-op, sincronização de listas, OCR do kanban e corpo 3D (Anamnese + Condutas). Textos iguais. Feitos também (28/11): assinatura padrão, Pós-op no motor 3D, cores do app em todos os programas, trava de senha num arquivo, nomes dos motores, limpeza. Ficaram: frases do Exame do PS, símbolos/emojis e Guia das Condutas gerado → **todos feitos na v94/v95**.
- ✅ v91 (publicada 28/11 na v92): luxações novas no PS (talocrural, subtalar, Lisfranc, MTF, esternoclavicular, pronação dolorosa, radioulnar distal, carpometacarpal; LAC fora), manobra "não descrever", sem sucesso → "TENTATIVA DE … SEM SUCESSO" + conduta "REDUÇÃO DE LUXAÇÃO … EM CENTRO CIRÚRGICO NA URGÊNCIA".
- ✅ v90 (publicada 28/11, leva a v89): material externo no exame físico (motor `sot-mat.js`): FK, fixadores (externo, circular, Ilizarov, Colles, Suzuki), trações esquelética e cutânea, transarticular de dois jeitos; na enfermaria (Montar evolução), no Exame do PS e no molde do retorno; o Evoluir reconhece as frases no dia a dia. Feitas também as pendências da v89: HMA do molde sem a abertura do PS e sem "HOJE"; data da radiografia = data do atendimento; opções de exame pela cirurgia. Falta: rodada de testes no uso real.
- ✅ v89 (publicada 28/11 junto com a v90): redundâncias do Atendimento (idade única, Novo paciente único, repetidos escondidos, só PS, aviso de lado, MUC uma fonte, REAV/REGIOES no motor, sacro/cóccix → pelve/bacia, SOLICITO RADIOGRAFIAS sem região, DIH segue a data). Montar evolução de enfermaria no Evoluir (com POI colado e dono sugerido). (Pendências feitas na v90.)
- ✅ v88 (publicada 27/11): aviso da data de internação, labs SOLICITADOS, lista única de medicamentos no AMB, fêmur proximal; mini-kanban etapas 1 (quadro + Drive), 2 (Atendimento ↔ quadro) e 3 (print do hospital). Próximo: rodada de testes reais e ajustes de tudo (combinado em 27/11) — seção 1.
- ✅ v87 (publicada 27/11, com v85 e v86): cirurgia eletiva na ordem do serviço + lado da imobilização (27/11).
- ✅ v86 (publicada 27/11 na v87): molde do evoluidor (botão "Molde" no Atendimento, "Moldes guardados" no evoluidor, "Apagar molde" com confirmação depois de copiar, limpeza em 30 dias, Drive moldes.json).
- ✅ v85 (publicada 27/11 na v87): idade no Atendimento (opcional, fora do texto); suspensão de medicamentos na cirurgia eletiva (sot-med.js) + situação especial; "Encurtamento de membro".
- ✅ v84 (publicada 26/11, leva v82–v83): desfechos finais (alta/retorno com carga e cuidados, internação com 4 caminhos e estados, outra equipe, transferência, cirurgia eletiva A/B). Faltas: suspensão de outros medicamentos → feita na v85; texto do paciente da eletiva e feriados de SP/Marília → **não fazer** (decisão de 29/11: só o retorno é entregue; a instituição tem feriados próprios).
- ✅ v83 (publicada 26/11 na v84): resultados + intermediária (RX em 4 graus, externos, sem "quadro clínico"/regras, ao reavaliar, interconsulta, CROSS, seriada).
- ✅ v82 (publicada 26/11 na v84): estrutura (`# CONDUTA`, `REALIZADO:`, discutido) + 1º momento (jejum, exposta sem Gustilo, seriada, coluna).
- ✅ v81 (publicada 26/11, leva a v80): tela Atendimento — 3 passos e um Copiar só; o dado desce (região/lado → Exame e pedidos; NV alterado → seriada; exposição óssea → VAT/ATB/jejum/seriada); em tempo com "Continuar atendimento" e "Ao reavaliar". Modo "Evolução enfermaria" da Anamnese ficou até a v94 (retirado em 29/11; a Anamnese é só PS).
- ✅ v80 (publicada 26/11 na v81): motor da ficha `sot-ficha.js` (escreve e lê os blocos; usado pelo Atendimento desde a v81).
- ✅ v74: data solta da 1ª coluna = internação quando nada mais está escrito; data do trauma separada; seção CC; botão "Copiar as N linhas dos ambulatoriais" na Agenda.
- ✅ v73: leitura do internograma — "Dih N" e cabeçalho no motor, PDF em branco, formatos de identificação, ficha abreviada, bordas/defesas contra mistura, conferência única. Data grudada no chip "Arquivo": **ignorar** (exportação sem querer — decisão do usuário).
- ✅ v72: leitura por bloco no motor comum (validada em 8 dias reais, localmente). Restam sem data só contadores que não têm data no internograma.
- ✅ v71: leitura refinada — rótulos da data de internação (DI…), data no fim de linha longa, aviso de data solta × DIH. Juntar linhas → motor comum (v72). "Dih N" no motor (v73).
- ✅ v70: paciente repetido (ala + ALTAS) atualizado nas duas linhas + aviso; seção visível. Docs API ligada (24/11); ensaio no Doc real: 52 trocas, 6 à mão (todas do repetido). Costume (24/11): o paciente fica na ala **e** em ALTAS até a alta ser certa; aí sai da ala. O Atualizador só atualiza números.
- ✅ v69: Atualizador lê o Doc direto, compara os 2 documentos de verdade, cabeçalho só números, referência pelo cabeçalho, ensaio só leitura. **Testar no uso real** (1º uso: talvez ligar a Google Docs API) — está na lista da seção 1.
- ✅ v68: Atualizador cria **cópia atualizada** (só números, pintados) e **compara lado a lado**. "Aplicar no oficial": a conta do app só lê o internograma (não tem edição) — só se um dia ganhar permissão; decisão do usuário.
- ✅ v67: **Atualizador de Internograma (protótipo)** no OrthoHub — testar no uso real (seção 1). Próximos passos (agora na seção 3): aplicar as correções direto no Doc (Apps Script ou app), memória do app para contadores sem data, PDF: separar fichas juntadas, aviso de PDF sem texto.
- ✅ v66 (parcial): **Regra de exames:** rotina = pedido hoje, colhido amanhã às 6h; urgência = colhido hoje. No internograma, "dd/mm: labs" = resultado; "dd/mm Solicitar" = deve ser pedido na rotina do dia anterior. App: na véspera, "pedir hoje na rotina"; no dia sem resultado, "atrasado: pedir na urgência?". Contadores pela data: conferir e avisar (quem atualiza é humano).
- ✅ v66: **Motor único de contadores pela data:** PO, POI→1 PO, dias de fratura/queda/déficit, DIH calculados para uma data-alvo. Usado em 3 lugares: (1) conferência do internograma de hoje (avisa quando o número escrito à mão está errado); (2) **mapa cirúrgico e linha de dados: o texto já sai com o número do dia da cirurgia** (ex.: mapa de 25/11 → "16 Po", "26 D Fx"), na tela, na impressão e no "Copiar"; some a etiqueta separada "· Nº PO"; (3) cards da Agenda. Com data → conta pela data; sem data → soma os dias entre o internograma e a data-alvo e marca "?" para conferir.
- ✅ v65: **Pós-op → pendências** — "alta dia X" e "alta quando sair da UTI"; marcador de transferência (leito/seção mudou de UTI para enfermaria) = pronto para alta e para passar à seção ALTAS.

**Etapas combinadas em 23/11/2026:**
- ✅ v57: leitura do internograma mais tolerante (nome/idade/cidade com vírgula; data de internação solta; cabeçalho sem altas; PDF com as bordas reais das colunas).
- ✅ v59: Respiratório (+ IOT) e hemodinâmica (estável sem DVA / em uso de DVA) na visita, na folha e na evolução.
- ✅ v63: Faixa de tarefas no card (Visita · Evolução · **Prescrição** com um toque), contadores, filtros e V E P no compacto.
- ✅ v59: Paleta **A** (marinho do serviço) no app e no OrthoHub.
- ✅ v60: Descrição Cirúrgica nova (artefato, 142 procedimentos) integrada e revisada — pendências 11 a 14.
- ✅ v62: leitura do pós-operatório no internograma (PO sem ano/sem data, "Pot" antigo, pré-op depois de operado).

**Organização inicial (Fase A/B):** zip da fonte a cada versão (v64); `relatorio.html` offline (v64); testes antigos para `tests/legado/` (23/11); dados reais tirados dos testes (v64); folha de visita testada pessoalmente (24/11); documentos `SPEC.md`, `CLAUDE.md`, `PLANO.md`, `CHANGELOG.md` criados.
- Mini-kanban (anotação de 26/11): número de aparelhos variável (não são só 4 PCs); leitura de print já validada; quadro opcional, 4 colunas, print do kanban do hospital, avisos 8 h/24 h, histórico de 21 dias.
