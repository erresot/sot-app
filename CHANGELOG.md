# CHANGELOG — SOT APP

## v136 (15/12) — Visita geral (visita com os chefes)
- **Pedido do usuário (15/12):** "existe um momento onde imprimimos o internograma e passamos visita com os chefes" → protótipo aprovado (digital + impresso), com abas de raio X, pele e laudos. Decisões da visita **não** viram pendência e o impresso é **só para anotar à mão** (respostas do usuário).
- Botão **▶ Visita geral** em Leitos (`js/app/52-visita-geral.js`, `VG`):
  - lista por seção (busca; filtros Todos · Falta ver · Com pendência · Com imagens) + paciente aberto ao lado (tablet/computador) ou em tela cheia (celular, com ‹ voltar);
  - paciente: leito grande, DIH, nome, idade · origem · registro, etiquetas do app; **texto completo das 6 colunas do internograma, como está no Doc** (Causa e Condutas primeiro), pendências do app;
  - abas **Raio X** (rx + rx POI) · **Pele** · **Laudos** (conclusão + texto lido) com o que foi adicionado na ficha; tocar na foto abre o visualizador do app;
  - **Marcar visto** (só desta visita, neste aparelho: `localStorage sot-vg`, zera a cada dia; não vai para o Drive); Anterior/Próximo, deslizar o dedo, setas do teclado; **⛶ Tela cheia** com letra maior.
- **Imprimir** (deitada ou em pé para prancheta, escolha guardada em `sot-vg-ori`): internograma limpo por seção (faixas pretas, "(cont.)" quando a seção continua), etiquetas em preto e branco, pendências ☐ na conduta, **coluna de anotações pautada**; página quebra pela altura real.
- Teste novo `t_vg136` (27): tela, 6 colunas, abas com foto/laudo fictícios, visto, filtros, busca, tela cheia, PDF A4 nas duas orientações com todos os pacientes, celular.

## v135 (15/12) — Evoluidor: "usa a data de cima sempre"
- **Pedido do usuário (15/12):** confirmou a regra da v134 — o "nD" e as imobilizações contam pela data do cabeçalho, mesmo que a HMA tenha outra.
- Faltava um caso: data **solta** no cabeçalho ("29D FRATURA …" e, na linha de baixo, só "13/10/26") não era reconhecida como data do trauma e o app usava a da HMA. Agora data sem outro rótulo no cabeçalho conta como data do trauma.
- `t_evo134` +1 conferência (10). `t_folha130`: ruído da foto simulada com semente fixa (falhava ao acaso nos casos limite de papel ondulado; anotado no PLANO).

## v134 (14/12) — Evoluidor: data do cabeçalho manda; colete "90-120 dias" com as duas datas
- **Pedido do usuário (14/12, foto de evolução real):** "dá uma olhada na conta". O cabeçalho tinha "8D FRATURA …" + "MOTO X BARRANCO 29/10/2026" e a HDMA "ACIDENTE … EM 06/10". O contador achava duas datas, ficava "ambíguo" e só somava 1 (→ 9D); o colete contava de 06/10 (a busca da "data da fratura" não reconhecia "MOTO X BARRANCO").
- Agora a **data do cabeçalho** (antes do primeiro "---"/HDMA) vale como referência quando o texto tem outras datas do mesmo tipo: contador = 46D (29/10 → 14/12), com nota "o texto também tem 06/10 — conferir". O prazo da imobilização usa **a mesma data** do contador. Sem data no cabeçalho, nada muda.
- Prazo em faixa ("90-120 DIAS", "4-6 SEMANAS"): mostra as duas datas e quanto falta para cada; depois do mínimo: "já completou 90 dias … pode programar a retirada"; depois do máximo: vencido.
- Teste novo `t_evo134` (9).

## v133 (13/12) — Folha de visita em pé, para prancheta (opção B)
- **Pedido do usuário (13/12):** "girar folhas na prancheta no meio do corredor" — a folha deitada exigia girar a prancheta e soltar as folhas do prendedor para fotografar. Protótipos A/B/C mostrados; escolhida a **B**, como **opção** (quem quiser continua com a deitada).
- Botão novo ao lado de "Imprimir folha de visita": **"📄 Folha: deitada" ⇄ "📋 Folha: em pé (prancheta)"** — a escolha fica guardada no aparelho (`sot-folha-ori`).
- **Folha em pé (A4 retrato):** faixa de 28 mm no topo só para o prendedor (quadrados pretos e código ficam abaixo dela → **dá para fotografar sem tirar da prancheta**); o texto do internograma corre em 3 colunas equilibradas; a visita vira **lista em 3 colunas** (um item por linha, nome à esquerda), Dor (EVA) numa linha só; força em duas linhas (MMSS / MMII); rodapé com **"leitos 201A–203B"** e **"1/17"** em letra grande. Quando o próximo paciente quase cabe, a folha aperta um pouco (menos espaço em branco, letra até 6,0 pt) para caber 2 por folha — no internograma de teste: 17 folhas em pé × 16 deitadas.
- **Leitura da foto:** tenta as duas geometrias (deitada e em pé, nas 4 posições) e só aceita a que bate com a orientação guardada na folha (`job.ori`; folhas antigas = deitada). A folha deitada não mudou.
- Correção na leitura das bolinhas: com **um paciente só na página**, a referência de "bolinha vazia" era a própria bolinha marcada (EVA marcado não era lido). Agora usa o mesmo cuidado dos quadradinhos.
- Teste novo `t_folha133` (32): PDF real em pé, fotos com o **prendedor por cima da faixa do topo**, girada 180° e difícil; botão e escolha guardada; folha deitada continua igual. `t_folha52`, `t_folha130`, `t_folha131` continuam passando.

## v132 (13/12) — Evoluidor: linguagem real das evoluções, visita sem colar repetido, tocar em qualquer trecho
- **Pedido do usuário (13/12):** "senti ele muito engessado" → análise das evoluções reais do serviço (42 pacientes, 152 evoluções; só no ambiente de trabalho, nada guardado) rodadas pelo evoluidor com a visita do dia. Antes: ~58 marcas da visita **coladas no fim** (mais da metade repetia ou contradizia o texto). Feitos os itens 1, 2, 4 e 5 da proposta (o 3 — manter exames fixos — o usuário descartou: "pode mudar de acordo com a situação").
- **(1) Frases reais viram campos** (`sot-frases.js`): "nega queixas álgicas", "refere melhora das queixas álgicas", "nega demais queixas", "diurese e evacuações presentes", "eliminações fisiológicas presentes", "evacuando diariamente / sem evacuar há N dias", "sem febre aos cuidados da enfermagem", "eupneico em AA", "em TQT / BIPAP", "refere ter tido uma boa noite de sono", "curativo oclusivo, limpo e seco", "pontos de sutura íntegros", "sem saída de secreção", "amplitude de movimento prejudicada (por dor)", "edema 1/4" e "edema +/4+", "TEC <3 segundos", "estável hemodinamicamente sem uso de DVA", "acompanhado pela filha…" (o "pela filha" sai quando troca), "sem intercorrências".
- **(2) A visita troca no lugar e não cola o que o texto já diz:** se o assunto já está no texto (sem campo próprio), vira "o texto já fala disso — conferir" (com botão "Copiar frase"); se o texto **contradiz** a visita (ex.: visita "eupneico em AA" × texto "cateter nasal"), aviso amarelo. Negação não conta como contradição ("NEGA CONSTIPAÇÃO" × evacuação presente). O que precisa mesmo entrar vai **junto, numa frase só**; consciência entra logo depois do estado geral. Resultado nas evoluções reais: 74 trocas/mantém no lugar, 41 inserções (todas informação nova), 10 "para conferir", 0 aviso falso.
- **(4) Tocar em qualquer trecho de texto livre** (entre vírgulas/pontos) o transforma em campo "Trecho do texto", com sugestões do mesmo assunto (ex.: "apetite reduzido" → frases de dieta) ou para digitar.
- **(5) Curativo "não retirado devido ao tempo cirúrgico"** no 1º PO em diante: aviso "Nº PO …" e o campo oferece "ao retirar, limpo e seco, pontos íntegros, sem saída de secreção" e variações; a visita (FO limpa/secreção) já troca direto.
- Aviso de ano com 5 dígitos ("10/12/12026").
- Teste novo `t_evo132` (33).

## v131 (13/12) — Folha de visita: várias fotos de uma vez
- **Pedido do usuário (13/12):** "adicionar todas as fotos de uma vez". O botão virou **"📷 Ler fotos da folha (uma ou várias)"** (já aceitava seleção múltipla na galeria — agora diz isso) e mostra o andamento ("lendo 3 de 15 foto(s)…").
- Na revisão, botão **"+ Mais fotos"** (também várias de uma vez): lê e **soma** à mesma revisão, sem perder o que você já tinha mexido. Foto repetida da mesma folha/página é avisada ("já foi lida em outra foto") e ignorada. O topo mostra quantas folhas foram lidas.
- Teste novo `t_folha131` (7).

## v130 (13/12) — Folha de visita: leitura com papel ondulado
- **Correção do usuário (13/12, foto real: "Achei os cantos, mas não consegui ler o código da folha"):** a folha estava ondulada; os quadrados dos cantos ficam no lugar, mas o meio da folha desceu ~4 mm e os tracinhos do código saíram da janela de leitura.
  - **Código da folha:** se não lê no lugar exato, procura num raio de ±6 mm (horizontal) e −4/+9 mm (vertical) e fica com o encaixe mais nítido. As 4 posições da folha (girada) viram candidatas e vale a mais nítida **que exista de fato** (na foto real, uma posição errada achava por acaso "folha nº 5").
  - **Caixinhas:** antes de ler, cada quadrado é encaixado na borda impressa (±5 mm) e o app monta um campo de deslocamento suave da folha (quadrático + correção local pelos vizinhos, descartando encaixes que discordam); bolinhas (EVA, força) ganham ajuste fino de ±0,6 mm. **Folha plana não muda nada** (deslocamentos < 1,2 mm → leitura igual à de antes).
  - Conferido com as 15 fotos reais de 13/12 (só no ambiente de trabalho, não guardadas): o código foi lido nas 15 (antes, falhava na da folha ondulada).
- Teste novo `t_folha130` (10): folha impressa de verdade (PDF), marcada, entortada (meio desce 4,5 mm; ao contrário e girada 180°) e "fotografada"; folha plana como controle. `t_folha52` continua 23/23.

## v129 (12/12) — Mapa: "Captar dados" lê evolução/atendimento; aviso para pedir exames na véspera da rotina
- **Correção do usuário (12/12, "foi preencher o mapa e ele não leu"):** o leitor de texto do "Captar dados" só entendia rótulos (CMB:, MUC:, Alergia:, Diagnóstico:) e exames. Agora lê também o formato do serviço:
  - cabeçalho com linhas "nD …" (depois de "## PS ORTOPEDIA ##"): linhas com PO/POI/POT → **cirurgia prévia**; as outras → **diagnóstico**;
  - AP "NEGA COMORBIDADES, MUC, ALERGIAS…" → NEGA em comorbidades, MUC e alergia.
  - Só preenche o que os rótulos não acharam; texto sem cabeçalho "nD" não vira diagnóstico.
- **Fonte reconstruída:** o ambiente de trabalho foi trocado e a fonte da v128 se perdeu; foi refeita a partir do publicado (v128) + fonte v113 — o build refeito ficou **idêntico** ao publicado. Os testes criados entre a v114 e a v128 se perderam (ficam a refazer); `harness.py` tolera a falta da pasta de apoio `proto/`.
- **Rotina de exames — aviso na véspera (usuário, 12/12):** "o pedido é feito 1 dia antes". Com o último exame em 12/12 e rotina de 48 h, a coleta é 14/12 e no **dia 13/12** aparece: etiqueta **"🧪 pedir lab hoje (rotina 14/12)"** no cartão do paciente, a pendência "Pedir exames na rotina hoje (colhe 14/12 às 6h — rotina 48 h)" e o aviso em destaque na ficha. Nos outros dias a ficha mostra "Próxima coleta da rotina: 14/12 — pedir na véspera (13/12)". Some se houver pedido marcado no internograma ("14/12 Solicitado"); vale também para quem está no PS aguardando; não para alta e interconsulta. Segue a rotina escolhida (24 h, 48 h, 72 h, semanal; "sem rotina" nunca avisa).
- Testes novos `t_mapa129` (6) e `t_rotina129` (13). Testes antigos `t_desccir111` e `t_evo_datas` atualizados para as regras da v122 e da v121.

## v128 (11/12) — Relatório: corretor ortográfico e ajuste de maiúsculas
- **Pedido do usuário (11/12):** no Realizador de Relatórios, ao sair de cada campo de texto (resultado dos exames, procedimento, conduta, descrição do CID):
  - acentos e erros de digitação (mesmas listas do evoluidor) + terminações que sempre levam acento (-ção/-ções, -são, -xão, -ório, -ário): "REAVALIACAO" → "reavaliação";
  - crase: "a esquerda/a direita" → "à esquerda/à direita";
  - texto digitado em CAIXA ALTA vira normal com a 1ª letra (e início de frase) maiúscula; siglas (RX, LPFM, ATB, DHS…) e nomes (Kirschner, Velpeau…) ficam;
  - sem ponto no fim (o relatório já põe — acabou o "laboratoriais ..");
  - aparece "✓ Corrigido: … · desfazer"; depois de desfeito, o campo não é corrigido de novo até ser editado.
  - Nome do paciente: maiúsculas e espaços duplos tirados. Exame adicionado: minúsculas (fica no meio da frase). Corretor do navegador (sublinhado vermelho) ligado em pt-BR.
- **Motor novo `sot-orto.js`** (raiz, no ESSENCIAL do `sw.js`): as listas ACCENT_FIX e TYPOS saíram do `evo.html` para o motor (mesmo conteúdo); o evoluidor passa a lê-las dali.
- O aviso entra um instante depois de sair do campo, para não empurrar a página e fazer o clique seguinte (ex.: "Novo paciente") cair fora do botão.
- Teste novo `t_orto128` (14).

## v127 (11/12) — Evoluidor: "Montar Avalio" sempre insere a linha; Relatório com "↺ Novo paciente"
- **Correção do usuário (11/12, "não conseguiu jogar"):** sem linha "AVALIO PACIENTE…" no texto, o botão só sabia inserir antes de "EF"/"EXAME"/"# EXAME" — com o exame escrito "# EF" não inseria nada. Agora insere antes do exame físico (# EF, EF:, EXAME FÍSICO, AO EXAME); sem exame, antes da radiografia/conduta; sem nada disso, no fim. Aproveita o separador que já existe ("-----") e põe "---" antes do exame.
- **Relatório (pedido do usuário):** botão "↺ Novo paciente" ao lado de Imprimir — limpa todos os campos, volta exames para "físico" e "de imagem", 1 internação vazia, emissão = hoje. A data de emissão padrão passa a usar a data local (antes, depois das 21 h, vinha o dia seguinte).
- Teste novo `t_v127` (8).

## v126 (10/12) — Relatório: copiar só o que vem abaixo de "RELATÓRIO"; "+ RX de hoje" sem achado repetido
- **Correção do usuário (10/12):** "quando aperto copiar texto é pra copiar apenas abaixo de relatório". O "Copiar texto do relatório" não leva mais o cabeçalho (SECRETARIA DE ESTADO DA SAÚDE / Hospital das Clínicas… / HCFAMEMA / RELATÓRIO); começa em "O paciente…" e vai até "Assinatura e Carimbo". A folha impressa continua com o cabeçalho.
- **Evoluidor — "+ RX de hoje" (usuário, 10/12: "apenas MANTENDO PADRÃO"):** com a última linha "RX CONTROLE 18/11/26:MANTEM PADRÃO" saía "09/12/26 MANTENDO PADRAO:MANTEM PADRÃO". Agora o achado novo **substitui** o antigo: "RX CONTROLE 09/12/26: MANTENDO PADRÃO". Reconhece também "MANTEM/MANTÉM/MATEM PADRÃO"; depois de ":" ou "-" troca só o achado e mantém o que vem depois (" - VISUALIZADO POR DR …").
- Testes novos `t_relat126` (6) e `t_rx126` (7).

## v125 (09/12) — Evoluidor do ambulatório: atendimento do PS vira o 1º retorno com 1 toque
- **Pedido do usuário (09/12), modelo confirmado:** ao colar um atendimento que começa com "PS ORTOPEDIA", aparece o aviso "Parece um atendimento do PS" com a **data do PS** (para a linha de RX; vem a 1ª data do texto, editável) e o botão **Montar 1º retorno**. Monta:
  - cabeçalho `nD <diagnóstico do RX> (data do trauma)` — dia do trauma = 0; sem RX fica `___` para preencher;
  - `HMA:` com o relato do PS (sem "PS ORTOPEDIA", sem "AVALIO PACIENTE NO PS ORTOPEDIA" e sem "HOJE", regra v90);
  - AP sem os tracinhos; linha `AVALIO PACIENTE EM AMB ORTOPEDIA GESSO, EM USO DE <imobilização da conduta> EM BOM ESTADO.` e o painel do Avalio abre para completar por toques;
  - EF do PS (linha quebrada, como "TEC < 3 SEG", volta para a linha do segmento) para atualizar;
  - `RX <data do PS> - <diagnóstico>` (o "+ RX de hoje" copia esse formato);
  - **só a conduta final** (some o "CD: SOLICITO RADIOGRAFIAS / REAVALIO APÓS") + assinatura.
- "Não" esconde o aviso para aquele texto. Código em `src/evo/ps-retorno.js` (`window.__PSRET.converter`).
- Teste novo `t_psret125` (14), com texto fictício.

## v124 (09/12) — Evoluidor: "GESSO 4F EM 7 DIAS" é retorno, não tempo de gesso; copiar direto
- **Correção do usuário (09/12):** "esse GESSO 4F EM 7 DIAS não é tempo de gesso, é o retorno no ambulatório".
- O quadro do prazo da imobilização não conta mais prazo escrito como "EM N DIAS/SEMANAS" nem prazo que venha depois de RETORNO, REAVALIAÇÃO, CONTROLE, RX, CONSULTA ou AMBULATÓRIO. Se a mesma linha tiver o tempo verdadeiro ("GESSO…, RETORNO EM 7 DIAS, MANTER POR 6 SEMANAS"), conta esse. "TALA METÁLICA 3-4 SEMANAS" continua igual.
- O ícone do quadro (aparecia como um quadradinho no computador) virou o ícone SVG do app (gesso).
- **Copiar evolução sem trava (usuário, 09/12: "essa trava pra copiar precisando confirmar atrapalha muito"):** o botão (e Ctrl+Enter) copia na hora, mesmo com campos não revisados; o aviso vira só o recado "Copiado ✓ · N campo(s) não revisado(s)". Os botões "Copiar mesmo assim"/"Voltar e revisar" continuam no código, sem uso.
- Teste novo `t_imob124` (8).

## v123 (08/12) — Achados novos nas Condutas do PS
- **Conferido com o usuário (08/12):** quadril — **EPIFISIÓLISE PROXIMAL DO FÊMUR** (cirurgia sugerida "FIXAÇÃO IN SITU DA EPÍFISE FEMORAL PROXIMAL"), **FRATURA PERIPROTÉTICA DE QUADRIL**, **FRATURA-LUXAÇÃO DE QUADRIL (PIPKIN)**; joelho — **FRATURA PERIPROTÉTICA DE JOELHO**; pé — **FRATURA DE CUBOIDE**, **FRATURA DE CUNEIFORME**; ombro — **LESÃO DE HILL-SACHS**.
- Periprotética: cirurgia sugerida "OSTEOSSÍNTESE OU REVISÃO DE ARTROPLASTIA (DEFINIR COM O ASSISTENTE)"; o desfecho fica à escolha (internar ou voltar no dia da cirurgia — os dois já existem nas Condutas).
- As regiões reconhecem os nomes novos (cuboide/cuneiforme → pé; Hill-Sachs → ombro; "proximal do fêmur"/Pipkin → quadril).
- Teste novo `t_ach123` (7).

## v122 (08/12) — Revisão de ATQ: cefazolina padrão; cultura decidida no intraoperatório
- **Decisão do usuário (07/12):** "o padrão é cefazolina; na alta ATB 7 dias; exceções para cirurgias que envolvem coleta de cultura — a coleta (cultura, anatomopatológico) pode ser decidida no intraoperatório".
- **Descrição Cirúrgica — revisão de ATQ (soltura/instabilidade/desgaste) e revisão por fratura periprotética:** antibiótico padrão = cefazolina na indução (antes "postergado"). Nova escolha **"Culturas (decidir no intraoperatório)"**: sem coleta (padrão) · 5 amostras · 3 amostras, "com antibiótico após a coleta". O material de cultura não entra mais sozinho em "Material enviado para exame". Se marcar coleta e o ATB estiver na indução, a verificação avisa para conferir ("postergado até a coleta").
- Infecção (espaçador, Girdlestone, artrite séptica…) continua "postergado" (exceção).
- **Pós-op:** "Revisão de ATQ com trava de abdução" ganhou "ATB EV ATÉ ALTA + VO 7 DIAS" (igual à revisão de ATQ); na revisão de ATQ, "CHECAR CULTURA…" passou a "SE COLETADA CULTURA INTRAOPERATÓRIA, CHECAR E DISCUTIR COM CCIH EM RETORNOS".
- Teste novo `t_desccir122` (11); `t_desccir111` atualizado.

## v121 (07/12) — Contagem "nD": o dia do evento é o dia 0
- **Convenção do serviço confirmada pelo usuário (07/12):** "fratura em 07/12: hoje 0d, amanhã (08/12) 1d" — igual ao PO (operou hoje = POI). Todos os "nD" (fratura/evento, internação e o genérico) passam a contar a diferença de dias. Antes o "nD" de fratura contava o dia da data como D1 (dava 1 a mais). "79 DIAS …" já contava assim.
- Atenção: evoluções antigas escritas com o D1 (ex.: "7D … 01/12" em 07/12) aparecem com aviso de concordância e são corrigidas pela data (6D).
- Urina no Exames Updater: formato `EAS-LEUCO / EAS-HEM / EAS-NIT` aprovado. TGO, TGP, FA, GGT, amilase e cálcio continuam desligados por padrão (decisão do usuário).
- Testes `t_evo117` (8) e `t_evo_datas` atualizados para a convenção.

## v120 (07/12) — 4 correções vistas no uso (fotos do usuário, 07/12)
- **"⟳ sincronizando…" não aparece mais como linha** no topo (entrava e saía a cada 30 s e empurrava a tela). O estado fica no pontinho do ícone da nuvem (pisca enquanto sincroniza). Problemas (sem internet, erro, login) e "aguardando envio" continuam aparecendo.
- **Atendimento/Condutas — ANTIBIOTICOTERAPIA no 1º momento:** agora sempre disponível na lista (desmarcada), como a VAT; marcada sozinha só na exposta/regularização.
- **AMB Internação:** "AVALIAÇÃO PRE ANESTESICA - NO SISTEMA" (já lia) — o **mapa pelo internograma** agora também lê "AVALIAÇÃO PRÉ-ANESTÉSICA" (antes só "APA"/"AV ANEST"); **pré-op quebrado em duas linhas** ("… / HB" + "13,9 / HMT …") fica inteiro; "PRÉ OP: 10/11/2026 : CR …" sai sem o ": " na frente.
- **Mapa (vindo do AMB Internação):** as linhas de POT/PO ficam só em "Cir. prévias" — saíam repetidas no Dx (mesma regra do mapa pelo internograma, v99).
- Teste novo `t_v120` (8).

## v119 (07/12) — Evoluidor: "Avalio paciente" por toques, RX no formato da última linha, prazo da imobilização, corretor
- **"✎ Montar 'Avalio paciente'"** (passo 1 e revisão): toques para local, acompanhante (+ nome), chegada, imobilização e estado, queixas; o que já está escrito vem marcado; feminino pelo sexo do paciente. No passo 1 só troca a linha; na revisão troca e refaz a análise (avisa que o revisado volta a pendente).
- **Um só "+ RX de hoje"**, depois da última linha de RX, copiando o jeito dela ("RX CONTROLE dd/mm - MANTENDO PADRÃO - VISUALIZADO POR DR X": troca a data e o achado).
- **Prazo da imobilização da conduta** ("VELPEAU 4 SEMANAS", "COLETE JEWETT 120 DIAS", "TALA … 3 SEMANAS"…): conta da **data da fratura** (usuário, 07/12), com **início editável** ("às vezes a imobilização é feita em outro dia"); data na própria linha ("desde/em dd/mm") tem prioridade. Vermelho se venceu, amarelo se falta ≤ 7 dias. "FINALIZADO/RETIRADA" não conta.
- **Corretor:** data com ano incompleto ("07/12/206") e frase repetida na conduta ("RETORNO AO PS SE NECESSÁRIO" 2×).
- Teste novo `t_evo119` (11).

## v118 (07/12) — Evolução: contagens com os atendimentos ambulatoriais reais (11 exemplos do usuário, 07/12)
- **"nD" de cirurgia conta como PO** (convenção do serviço: operou hoje = POI, amanhã 1): "49D TRANSTROCHANTERIC SPARING + TENOTOMIA … (19/10)" em 07/12 = **49** (antes 50). Vale quando a linha é de cirurgia (palavras de cirurgia, inclusive tenotomia, osteotomia, redução cruenta, biópsia…) e não fala de fratura/trauma.
- **Fratura/evento continua como o serviço escreve** (dia da data = D1): conferido nos exemplos — "7d FRATURA DE CLAVÍCULA EM 01/12", "28d … (10/11)", "20D … 18/11" em 07/12.
- **Correção:** contagem com 3 dígitos não era lida ("121 D FRATURA DE T3, T11 E L2" — colete 120 dias). Agora até 999.
- Teste `t_evo117` ampliado (7): cirurgia em nD, fratura em D1, PO escrito, 3 dígitos com a data na linha de baixo.
- **Exame físico como vem nos atendimentos:** "DERMÁTOMO" com acento no A agora vira campo de sensibilidade (antes só "DERMATOMO"/"DERMÓTOMO"); TEC escrito "TEC<3S", "TC < 3 SEG" e "TEC MENOR QUE 3 SEGUNDOS" vira campo. Teste novo `t_amb118` (11).
- **Linguagem dos atendimentos (frases que viram campo):** "ativa e reativa" (criança), "calmo e colaborativo", "ADM passiva preservada e dolorosa", "ADM e mobilidade preservada", "mobilidade reduzida devido imobilização", "dor à tentativa de mobilização", "refere melhora de quadro álgico", "nega novos traumas", "nega intercorrências", "nega alterações de força ou sensibilidade", "sem fácies de dor".
- **Corretor:** VIZUALIZADA/O, PRESERADO, DEMIAS, INTEROCRRENCIAS, ORIETAÇÕES, CINTE, ADEQUADRO, DEFICITIS, COTEVELO, ESQUEDO, ALTERAÇÕS, SENSISTIVAS.

## v117 (07/12) — Exames: laudo do HC com marcadores, DHL, urina tipo I (motor `sot-exames.js`) + data (dd/mm) nas contagens da evolução
- **Correção:** os leucócitos da **urina tipo I** entravam como segundo leucograma ("LEUCO 5390 (0-0-0-62) → 283200"). Agora a urina é lida só dentro do próprio bloco (do título até a linha de traços, outro laudo ou outro exame).
- **Urina tipo I (EAS):** `EAS-LEUCO`, `EAS-HEM`, `EAS-NIT` — referência tirada do próprio laudo ("[Até 20.000 / mL]"); por campo usa ≤ 5.
- **Novos:** DHL (125–220), CA-125 (< 35), CA 15-3 (< 31,3), CA 19-9 (< 37), alfa-fetoproteína AFP (≤ 8,04) — ligados, mas só aparecem quando vêm no laudo (não entram em "não encontrados"); eTFG (alterado < 60) começa desligado.
- **Referências do laudo do HC por sexo** (com "Ref. por sexo/idade do laudo"): TGO 5–34; TGP F < 34 · M < 45; GGT F < 38 · M < 55. Esses continuam desligados por padrão (aparecem no aviso "desmarcados com alteração").
- "lactato desidrogenase" não é mais lido como lactato. Linha do internograma: DHL/LDH → DHL.
- Teste novo `t_exames117` (13) com laudo fictício no formato do HC (`tests/fixtures/laudo_hc_ficticio_117.txt`).
- **Evolução (Evoluir / Evolução Ambulatorial) — correção:** a contagem "nD" não via a data **(dd/mm) entre parênteses, sem ano** ("35D TRANSTROCHANTERIC … (19/10)" ficava 35). Agora conta pela data, como já fazia com dd/mm/aaaa. Continua não lendo "(1/3)" nem números depois de EVA/força/PA. Teste novo `t_evo117` (4).
- **Evolução Ambulatorial — botão "↺ Novo paciente"** (pedido do usuário, 07/12): no passo 1 e na revisão; limpa texto, revisão, rascunho da aba e o Montar evolução de enfermaria (pede confirmação se há texto). Não aparece no paciente do internograma (Evoluir). Teste novo `t_novopac117` (6).

## v116 (07/12) — Exames Updater: alterados em vermelho ao copiar + Descrição: botão "Limpar" no topo
- **Exames Updater (pedido do usuário, 07/12):** o botão **copiar** agora leva os resultados alterados em **vermelho** (#ff0000) e negrito, como aparecem na tela — para colar no internograma. O resto continua preto, Nunito 8. "copiar texto" segue texto puro, e onde só aceita texto simples o "copiar" continua pondo os alterados entre asteriscos. Teste novo `t_exames116` (7).
- **Correção — "Montar evolução de enfermaria" (Evolução Ambulatorial e Evoluir):** o botão **Fechar** não fechava (o estilo `display:flex` do quadro vencia o `hidden`). Teste novo `t_fechar116` (7).
- O botão para recomeçar só existia como "Novo caso" na aba Texto (difícil de achar). Agora há **"Limpar"** no topo, ao lado da busca, visível nas duas abas; o da aba Texto passou a se chamar "Limpar" também (igual aos outros programas). Pede confirmação; os campos voltam ao padrão e o procedimento escolhido continua.
- Teste novo `t_limpar116` (10).

## v115 (publicada 01/12) — Checagem geral do app
- **Checagem:** 16 programas do OrthoHub abertos no computador e no celular, claro e escuro — nenhum erro de página; nenhum programa passa da largura do celular (390 px); todas as referências de arquivos existem; o `sw.js` cobre todos os arquivos (letras e leitor de fotos em caches próprios; só os `.md` ficam de fora, de propósito).
- **Correção — cirurgias do dia (Descrição, Pós-op, Guia de Fios):** paciente que não está no internograma (ambulatorial) vinha com a **célula inteira do Agenda no lugar do nome** (nome, idade, prontuário, procedimento, assistente). Agora usa o nome e a idade que o Agenda já separa (`parseEvento`); o registro e o procedimento continuam como antes.
- Teste novo `t_agenda115` (4).

## v114 (publicada 01/12) — Cirurgias de hoje e de amanhã (deixar pronto na véspera)
- **Motor `sot-cirdia.js`:** a faixa agora tem os botões **hoje (n)** e **amanhã (n)** — Descrição Cirúrgica e Pós-op. Sem cirurgia hoje, abre direto em amanhã. Amanhã = dia seguinte à data do app.
- **Pós-op:** escolher uma cirurgia de amanhã já põe a **data de amanhã**.
- **Guia de Fios:** aba "Cirurgias do dia" com **Hoje (n) · Amanhã (n)**; cada dia guarda as próprias edições enquanto o programa está aberto; "Imprimir pedidos" imprime o dia que está na tela (+ avulsos).
- Teste novo `t_amanha114` (9).

## v113 (publicada 01/12) — Motor das cirurgias do dia com sugestões + pedido avulso
- **Motor `sot-cirdia.js`** (o mesmo da Descrição, do Pós-op e do Guia de Fios) ganhou `sugestoes()`: quando o nome do mapa não decide, lista até 4 parecidos (palavra no nome vale mais que no resto; compara o começo das palavras e ignora "cirurgia", "correção", "tratamento"…).
- **Descrição e Pós-op:** ao tocar num paciente com nome vago, a faixa "Cirurgias de hoje" mostra "Sugestões para …" — um toque escolhe o procedimento/modelo com o lado do mapa. A busca filtrada continua como antes.
- **Guia de Fios:** fora do guia ou "parecido" → botões de sugestão + menu "Escolher a cirurgia no guia…" (as 50), que aplicam a lista certa.
- **Pedido avulso** (Guia de Fios): botão "+ Pedido avulso" para cirurgia que não está no mapa — digita cirurgia, paciente e registro; a lista vem sugerida, edita e entra na impressão. Botão "Apagar".
- Motor tira a idade da frente do procedimento ("69, PRÓTESE …" → "PRÓTESE …").
- Guia de Fios: "descompressão de quadril" não cai mais em coluna (descompressão só é coluna com coluna/lombar/cervical/torácica/canal/raiz/nível).
- A folha da foto era um exemplo hipotético: o guia continua valendo.
- Teste novo `t_motor113` (13).

## v112 (publicada 01/12) — Guia de Fios (OrthoHub · Centro Cirúrgico)
- **Programa novo "Guia de Fios"** (`hub/fios.html`), ao lado da Descrição Cirúrgica. Base: "Fios e materiais por cirurgia – Ortopedia (SOT)", atualizado em 01/12/2026 (regras gerais, 8 listas padrão + fios de tendão, 50 cirurgias).
- **Cirurgias de hoje** (mesma fonte da faixa do Pós-op e da Descrição: Agenda guardada no aparelho + internograma): cada cirurgia vira um cartão com a lista sugerida e o motivo ("guia: Artroplastia total de quadril"). Quando só a região bate, avisa "⚠ parecido com … — confira"; fora do guia, "⚠ fora do guia — padrão: material básico".
- **Editável:** trocar a lista, − / + na quantidade, tirar item, adicionar fio/material (sugere os já programados + Abocath 14 e Portovac 4.8, ou texto livre). "Dreno (exceção)" põe **Dreno Portovac 3.2 – 1** (fixo, decidido pelo usuário).
- **Imprimir pedidos:** marca quem imprime; sai em A4, **2 pedidos por folha** com linha "✂ recortar", um por paciente, no modelo do papel do centro cirúrgico sem a coluna SAÍDA: "PROCEDIMENTO CIRÚRGICO – …", PACIENTE e REGISTRO (da Agenda), item e "NN UN".
- **Copiar:** "Cirurgia ____ – leito · paciente" e um item por linha (item – quantidade).
- Abas **Buscar cirurgia** (sem Agenda) e **Guia completo** (regras, listas e as cirurgias de cada uma).
- Decisão do Claude (o usuário deixou a critério): manguito **por artroscopia** usa a lista de artroscopia; manguito aberto e LCA seguem o guia (básico + Ethibond 2).
- Ícone novo `fio` (agulha com fio). `sw.js`: `hub/fios.html` no `RESTO`. Modo escuro do app (`HUB_TEMA_PROPRIO`).
- Teste novo `t_fios112` (12).

## v111 (publicada 01/12) — Descrição Cirúrgica: "quando não usa, não cita" (combinado com o usuário em 01/12)
- **Garrote "não se aplica"**: nova opção, agora padrão em todos os procedimentos que não usam garrote (67, ex.: prótese de quadril, coluna, halo). Com "não se aplica" ou "sem garrote", a linha do garrote **não aparece** no texto e a verificação não pede tempo de garrote. As opções de garrote pneumático continuam iguais.
- **"Sem drenagem" não vira linha.** Dreno usado continua no texto. (Radioscopia não utilizada e OPME não usado já não apareciam.) Continuam: "sem antibioticoprofilaxia", "sem intercorrências", "sem sutura (pontos de punção)".
- **Imobilização fora da descrição** (quem define é a programação pós-operatória): a linha do curativo fica só "Curativo oclusivo estéril." e o campo Imobilização saiu do formulário (a chave continua salva, nada foi apagado).
- **Cefazolina** como padrão na fratura periprotética do ombro. As revisões de ATQ (soltura/instabilidade e periprotética) **continuam "postergado até a coleta de culturas"**, porque o próprio passo a passo coleta culturas antes do antibiótico — avisar o usuário.
- **Halo revisado:** "Exame neurológico antes da colocação." como 1º passo; antissepsia dos pontos de inserção dos pinos com clorexidina alcoólica (sem time-out); radioscopia "controle radioscópico do alinhamento cervical após a montagem" (antes falava em congruência articular); destino novo "enfermaria, estável hemodinamicamente".
- **C1-C2:** catálogo de material ganhou "Parafuso poliaxial (massa lateral C1 / pedicular C2)"; "Parafuso pedicular" continua (as duas opções).
- Teste novo `t_desccir111` (17).

## v110 (publicada 01/12) — Mapa dos dermátomos no Exame da coluna (desenho aprovado em 01/12)
- **Caixa "Mapa dos dermátomos"** no Exame da coluna (Atendimento e Exame Físico), logo abaixo da tabela de raízes, nas três colunas (cervical C5–T1, torácica T2–T12, lombossacra L2–S1). Abre e fecha; fica aberta enquanto você marca.
- **Desenho próprio seguindo a distribuição de Keegan e Garrett** (referência que o usuário mandou como regra absoluta): frente e costas, faixas em espiral nas pernas, longitudinais nos braços, S2–S3 na genitália, anéis S2–S5 em volta do ânus. Aprovado pelo usuário.
- **Tocar na faixa ou no rótulo** muda a sensibilidade daquela raiz e daquele lado na **mesma tabela de raízes** (2 normal → 1 alterada → 0 ausente). O texto continua no formato de sempre ("DERMÁTOMO SENSITIVO DE L4 ESQ 2 E DIR 1"). Cores: amarelo tracejado = alterada, vermelho = ausente.
- Só as raízes do segmento respondem; as outras ficam apagadas. Embaixo aparece a raiz tocada com a região, o músculo-chave e o valor D/E.
- **Celular:** botões Frente/Costas (uma vista por vez) e o desenho recortado no segmento, para os toques ficarem grandes. Computador: as duas vistas lado a lado.
- Arquivos: `hub/dermatomos.js` (desenho, gerado por `ferramentas/gera_dermatomos.py`; entra no `RESTO` do `sw.js`).
- Teste novo `t_derm110` (12).

## v109 (publicada 01/12) — Ajustes clínicos dos combos e do Exame (usuário, 01/12)
Respostas do usuário aos pontos clínicos dos combos (barra de teclas do Atendimento), com a correção "nem tudo é internação". Onde "depende", a barra pergunta (tecla); Enter deixa para decidir nas Condutas.
| Ponto | Antes | Agora |
|---|---|---|
| Fratura exposta | cirurgia sem nome (ou "osteossíntese (haste)" sugerida) | pergunta: **F** limpeza cirúrgica + fixação externa · **O** limpeza cirúrgica + osteossíntese (condições adequadas) · **A** amputação — com a região ("… DE PERNA DIREITA NA URGÊNCIA") |
| Tíbia diáfise | internação direto, sem tala | tala inguinomaleolar + pergunta: **I** internação · **E** cirurgia eletiva (retorno AMB internação ou PS internação, escolhido nas Condutas) · **C** conservador (tala IM + retorno) |
| Tornozelo bi/trimaleolar | internação direto | tala suropodálica + pergunta: **I** internação ou **E** eletiva, as duas com "SOLICITO TC … PARA PROGRAMAÇÃO CIRÚRGICA" · **C** conservador (tala bota + retorno) · **L** luxado: redução + tala + aguardo RX de controle pós-redução (ficou bom → rodar de novo e escolher) |
| Supracondiliana | T tala + retorno / I internação | tala axilopalmar até a cirurgia: **T** tala + retorno · **I** internação · **E** cirurgia eletiva |
| Joelho (entorse, RX normal) | retorno sem imobilização | pergunta: **T** tala inguinomaleolar · **B** brace (imobilizador de joelho) |
| Joelho com fratura/luxação (patela, planalto…) | — | **combo novo**: **T** tala IM / **B** brace com retorno · **I** tala IM + internação · **E** tala IM + cirurgia eletiva |
| Metacarpo / Bennett | spica 4/6 ou internação | + **E** cirurgia eletiva |
| Lombalgia / coluna | alta com crioterapia | **sem crioterapia** quando a região é só coluna (alta e retorno) |
| Entorse com RX normal | alta | pergunta: **B** tala bota (suropodálica) + retorno · **R** robofoot ("SOLICITADA BOTA IMOBILIZADORA (PEDIDO EM RECEITA)" + "MANTER TALA SUROPODÁLICA ATÉ AQUISIÇÃO DA BOTA") + retorno · **A** alta padrão sem imobilização e sem retorno |
- **Exame — força só na coluna (usuário, 01/12):** no "Tudo normal" dos membros saiu "FORÇA: GRAU 5 EM TODOS OS GRUPOS" — não sai mais; nos membros o normal fala de amplitude de movimento/mobilidade, neurovascular e TEC < 3 s. Força continua por raiz na coluna (e nos membros só se a pessoa marcar).
- **Pós-op — seguimento via convênio (programação real enviada pelo usuário em 01/12, sem dados do paciente no código):** chip novo "AVALIAR COM PACIENTE DESEJO DE SEGUIMENTO VIA CONVÊNIO" (grupo Fluxo e equipe); com ele marcado, a linha do retorno ganha "(A DEPENDER DO DESEJO DE SEGUIMENTO DO PACIENTE)" (se o complemento do retorno estiver vazio). **Modelo novo** "Fechamento de sínfise púbica + sacroilíaca" (bacia, trauma): alta no 1º PO, cobrar RX POI, ATB conforme protocolo, sem carga 6 semanas (discutir liberação com assistente), permitido sedestar, anticoagulação profilática, curativo diário, testar neurológico antes da alta, convênio, retorno em 21 dias às 4ª feiras no ambulatório curativo para RX + reavaliação. Teste `t_posop109` (14).
- **Novo paciente:** continua com 2 toques (decisão do usuário, evita toque sem querer).
- Na escolha, "Cirurgia eletiva" já sugere o nome da cirurgia pelo achado (como a internação).
- Conferência antes de publicar (01/12): bateria completa 113/113.
- Teste novo `t_combos109` (20). Textos-modelo do `t_texto89` regravados: a única diferença é a saída de "FORÇA: GRAU 5 EM TODOS OS GRUPOS" nos membros (conferido linha a linha).

## v108 (publicada 01/12) — Condutas do PS com tempo nos combos (usuário, 01/12)
Tabela do serviço passada pelo usuário em 01/12 entrou nos combos da barra de teclas do Atendimento (o texto é o das Condutas — os combos só apertam os mesmos botões e preenchem imobilização + tempo):
| Situação | Imobilização · tempo | Combo |
|---|---|---|
| Falange do pé | esparadrapagem · 21 dias | **novo** |
| Metatarso | tala bota (suropodálica) · 4 semanas | atualizado (antes sem imobilização) |
| Tornozelo (conservador, maléolo) | tala bota · 4 ou 6 semanas (escolhe: tecla 4/6) | **novo** (o bi/trimaleolar com internação continua) |
| Falange da mão | tala metálica · 21 dias | **novo** |
| Metacarpo | tala intrinsic plus · 4 semanas; **base do 1º (Bennett) → pergunta:** spica 4 ou 6 semanas (sem desvio / redução mantida) ou **I** internação + cirurgia (desvio articular > 1 mm ou instável) — referência: Radiopaedia e AAOS OrthoInfo | atualizado (antes goteira ulnar só no 5º) |
| Rádio distal | gesso AP 3 semanas + luva gessada 3 semanas | atualizado (antes sem tempo) |
| Coluna cervical | fratura no RX → **solicito TC** (padrão, tecla T) + DDH + mov. em bloco + **colar Philadelphia até resultado de exames**; já com a TC: colar Philadelphia 90 ou 120 dias (tecla 9/1) | **novo** |
| Coluna torácica / lombar | igual: TC primeiro; depois colete de Jewett 90 ou 120 dias | **novos** (dois combos) |
| Suspeita de fratura de coluna com RX sem fratura | solicito TC (marque o segmento antes) | **novo** |
| Úmero proximal | Velpeau · 28 dias | atualizado (antes sem tempo) |
| Úmero diafisário | pinça de confeiteiro · 4, 6 ou 8 semanas (tecla 4/6/8) | **novo** |
- Onde "depende", a barra pergunta o tempo depois do achado; Enter deixa em branco (lacuna). Retorno e assistente continuam para completar nas Condutas.
- **Colar Philadelphia em toda cervical do PS (usuário, 01/12):** suspeita de fratura cervical ou sinal de alarme → colar. Nas Condutas aparece "COLAR PHILADELPHIA" logo depois do DDH + movimento em bloco sempre que a região for cervical: marcado sozinho quando o paciente fica (aguardando exames/internando) ou quando o Atendimento vê **queixa "suspeita de fratura"** ou **sinal de alarme no Exame do PS** (dor à palpação, dor à mobilização, força < 5 ou sensibilidade < 2 nas raízes, déficit neurológico); exame normal → fica desmarcado para marcar. Não repete quando a imobilização já é o colar.
- Retorno dos combos: sem mudança (usuário, 01/12: "deixa essa parte quieta").
- Teste geral antes de publicar (01/12): os 24 combos nos dois momentos sem erro nem "undefined" no texto; as 19 páginas abrem sem erro no celular e no computador, todas com o motor de gestos; bateria 111/111.
- Teste novo `t_combos108` (18: um por situação, TC da coluna, colar na cervical com e sem alarme, Bennett, metacarpo comum sem pergunta).

## v107 (publicada 01/12) — Gestos dentro dos programas do OrthoHub e do Evoluir
Continuação da v106, com o mesmo motor `sot-gestos.js` (ganhou `abasBotoes`: deslizar clica na aba vizinha).
- **Mapa cirúrgico:** deslizar troca "Mapa do dia" ↔ "Por paciente"; o voltar (borda ou botão) fecha a janela aberta (captura, fotos em lote) antes de fechar o programa.
- **Novo paciente:** deslizar passa de etapa (Entrada ↔ Revisar ↔ Conferir…); a janelinha de baixo fecha no voltar e arrastando para baixo.
- **Exames:** deslizar troca "Exames lançados" ↔ "Referências".
- **Descrição cirúrgica:** deslizar troca Formulário ↔ Texto; o voltar fecha a lista da busca antes do programa.
- **Evoluir (enfermaria e ambulatório):** o voltar fecha primeiro a ajuda e a janelinha do campo (inclusive a do retorno).
- Deslizar em cima de fileira de botões que rola para o lado ou de campo de texto não troca nada.
- Teste novo `t_gestos107` (15).

## v106 (publicada 30/11) — Gestos no celular (como app), barra de teclas no celular e dois limites da v105
1. **Barra de teclas do PS no celular** (print de 30/11: abria espremendo a tela e não fechava):
   - Nunca abre sozinha em tela estreita (antes um "ligada" guardado abria no celular); abre só pelo botão "⌨ Teclas".
   - Vira **folha embaixo** na largura toda (a tela de cima não espreme mais — a regra do computador vencia a do celular) com **X para fechar** e **arrastar para baixo fecha**, como nos apps; arrastar pouco não fecha.
   - No computador: continua à direita, abre sozinha em tela larga, X fecha e lembra.
2. **"Cirurgias de hoje":** "D"/"E" solto no fim só conta como lado quando o procedimento fala de osso, articulação ou procedimento ortopédico ("vitamina d" não vira direito).
3. **Descrição cirúrgica:** com nome vago no mapa, a verificação de coerência mostra **erro** "procedimento do mapa ainda não escolhido — o da tela é do paciente anterior" até a pessoa escolher na busca (Copiar pede confirmação); escolheu → o erro some e o lado do mapa entra.
4. **Gestos no celular em todo o app** (pedido de 30/11; as 4 opções aprovadas) — motor novo **`sot-gestos.js`** (raiz), lido pelo app, pelo Evoluir e por todos os programas do OrthoHub:
   - **Voltar pela borda:** deslizar da borda esquerda para a direita (aparece uma seta acompanhando o dedo) faz o mesmo que o botão voltar: fecha a janela de dentro do programa → o programa do OrthoHub → a ficha do paciente → volta para Leitos. Na tela inicial o gesto **não** pergunta "sair do programa?" (só o botão voltar pergunta).
   - **Botão voltar do Android dentro do OrthoHub:** antes fechava o programa inteiro; agora fecha primeiro o que está aberto dentro dele (ficha do Atendimento, barra de teclas, busca de combos).
   - **Deslizar para o lado:** troca a aba da Enfermaria (Leitos ↔ Pendências ↔ Evoluções…); no Atendimento passa de passo (Anamnese ↔ Exame ↔ Conduta), mesmo deslizando dentro do programa do passo; na ficha do paciente, deslizar para a direita volta. Rolar para cima/baixo não troca nada. Não vale em campo de texto, seletor, boneco 3D nem em fileira que rola para o lado.
   - **Janelas de baixo fecham arrastando para baixo:** janela do app (`#modal`, menos a pergunta "sair"), ficha do Atendimento, barra de teclas.
   - **Puxar para atualizar:** na Enfermaria, puxar a lista para baixo no topo sincroniza com o Google (sem login: avisa que os dados são os do aparelho). A atualização nativa do Chrome (que recarregava a página) foi desligada no app.
- Teste novo `t_v106` (8) e `t_gestos106` (15); `t_bagunca105` ganhou 4 (38).
- Fica para depois (mesmo motor, programa por programa): abas internas de outros programas do OrthoHub e as janelas que eles abrem (ex.: menu do retorno do Evoluir).

## v105 (publicada 30/11) — Teste com texto "despadronizado" (bagunça de verdade) e digitação rápida
Reteste da v104 escrevendo como se escreve no plantão: minúsculas, sem acento, abreviações, `c/`, `p/`, CRLF, prefixos, listas numeradas, palavras em outra ordem. Tudo com dados fictícios.
1. **Motor do retorno (`sot-retorno.js`)** — lê o retorno escrito de qualquer jeito: "retorno em 15 dias amb gesso c/ rx", "RETORNA 1 MÊS", "RETORNO 4 SEMANAS P/ RETIRADA DO GESSO + RX", "3 sem", data em qualquer lugar (dd/mm ou dd/mm/aaaa), ambulatório depois de "AMB./AMBUL./AMBULATÓRIO DE ORTOPEDIA". Sinônimos do "PARA" (RX → RADIOGRAFIA DE CONTROLE; tirar/retirada do gesso/tala/bota → RETIRADA DE IMOBILIZAÇÃO; retirada dos pontos…); o que não reconhece fica **como foi escrito** (ex.: "RETIRADA DE FK"). Antes perdia ambulatório, RX, data e prazo, e escrevia "1 MESE" / "EM 21 dias DIAS".
2. **Evolução Ambulatorial** — acha a linha do retorno também com "CD:/CONDUTA:/PLANO:", marcador (`-`, `•`, `*`, `>`), "1)", "RETORNA", sem "EM" ("RETORNO 15 DIAS"), dia abreviado e data; não confunde com "retornar ao PS se necessário" nem com retorno de internação. Exame físico reconhecido também como "EF", "E.F.", "EXAME FISICO ORTOPEDICO", "AO EXAME".
   - **Retirada de pontos:** a data da cirurgia é a que vem logo depois de PO/POT/POI (antes podia pegar a data da queda) e, com duas cirurgias, a mais recente; só oferece o botão quando o texto fala de cirurgia/pontos e ainda não tem "pontos retirados".
3. **AMB (chegada e acompanhante)** — lê também "c/ muletas", "CAD. DE RODAS", "restrito ao leito", "acompanhado da esposa / pela filha / com o filho / de cuidadora", "ACOMP. DA MÃE" (acento devolvido: MÃE, IRMÃ, IRMÃO), e frase de comparecimento fora do parágrafo padrão ("pcte comparece ao amb c/ muletas…"). **Não** usa o relato do trauma ("trazido em maca pelo SAMU") — aí continua em branco com o alerta.
4. **"Cirurgias de hoje" (Pós-op e Descrição)** — lado escrito de qualquer jeito: "ESQ", "DIR.", "(E)", "(D)", "LADO E", "D"/"E" no fim, "BILAT". Abreviações do mapa viram palavras: ATQ/PTQ, ATJ/PTJ, OS, RAFI, PROX, DIST, FX, LCA, RMS…
   - **Mais cuidado para não chutar:** só escolhe o modelo/procedimento sozinho quando **todas** as palavras do mapa estão no nome e não há empate (antes "RAFI rádio distal" abria "fêmur distal" na Descrição). Quando não escolhe, o Pós-op **limpa o procedimento e o lado do paciente anterior** (antes o lado do anterior ficava) e a Descrição tira o lado até a pessoa escolher.
5. **Teclas do PS** — quem digita rápido não perde tecla: enquanto um passo espera a tela, as teclas entram numa **fila** e rodam na ordem (antes "D" e logo "Q" perdia o Q). **Tecla segurada não repete.** Novo paciente e ⌫ esvaziam a fila.
- Teste novo `t_bagunca105` (34): retorno bagunçado, lado/abreviação do mapa, Evoluir com 4 textos bagunçados (retorno, pontos, texto colado sem mudar), AMB com 6 jeitos de escrever a chegada, teclas a 30 ms = mesmo texto que devagar.
- Limite conhecido: "D"/"E" solto no fim do procedimento conta como lado (no mapa é o costume; "vitamina d" seria lido como direito).

## v104 (publicada 30/11) — Retorno num motor só, retorno no ambulatório, chegada igual em tudo, "Cirurgias de hoje" e teclas do PS
As 5 etapas aprovadas em 30/11 (PLANO, seção 2), numa versão.
1. **Motor do retorno `sot-retorno.js`** (novo, raiz): a linha `RETORNO ÀS 3ª FEIRAS EM AMBULATÓRIO ORTOPEDIA GESSO (dd/mm/aaaa) PARA REAVALIAÇÃO + …` num lugar só — ambulatórios, lista do "PARA" (+ "AVALIAR RESULTADO DE ANATOMOPATOLÓGICO"), dias, data opcional, ordem do "PARA" (reavaliação primeiro) e leitura das linhas antigas (`ler`).
   - **Condutas (PS):** mesma linha de antes, agora pelo motor (testes do texto das Condutas sem mudança).
   - **Condutas Pós-Operatórias no padrão do PS** (combinado): antes `RETORNO EM AMBULATÓRIO DE ORTOPEDIA CURATIVO EM 21 DIAS ÀS QUARTAS PARA RX CONTROLE + REAVALIAÇÃO`; agora `RETORNO EM 21 DIAS ÀS 4ª FEIRAS EM AMBULATÓRIO ORTOPEDIA CURATIVO PARA REAVALIAÇÃO + RADIOGRAFIA DE CONTROLE` — reavaliação sempre; a data vai como `(dd/mm/aaaa)` só com "Datas no retorno" marcado.
2. **Evolução Ambulatorial (retorno)** — só nela (`hub/evoamb.html` abre o Evoluir com `ret=1`; a enfermaria e o AMB Internação não mudam):
   - **Botão "+ Retirada de pontos"** (tecla `P`) no fim do exame físico: `RETIRADA DE PONTOS EM dd/mm/aaaa`, data = cirurgia + **21 dias** (data editável; sem data da cirurgia no texto → `__/__/____`).
   - **A linha do RETORNO vira campo** (o resto da conduta continua protegido): menu com ambulatório, dia (2ª–6ª), prazo (dias/semanas/meses), "PARA" (reavaliação sempre) e **data opcional** (calculada pela data da evolução + prazo, no dia da semana escolhido); a linha sai no padrão do motor. "Manter como estava" (tecla 1) não muda nada.
   - **"+ Chegada e acompanhante"** quando a evolução anterior não fala disso: entra no início do relato ("PACIENTE DEAMBULANDO COM AUXÍLIO DE BENGALA, ACOMPANHADO.").
3. **Chegada e acompanhante — lista única** (`SOTFRASES.CHEGADA`/`ACOMP`): deambulando · com dificuldade · muletas · andador · bengala · cadeira de rodas · maca · não deambula / desacompanhado(a) · acompanhado(a) (por…).
   - **Anamnese do PS:** ganhou Muletas, Andador, Bengala, Cadeira de rodas (escritas no jeito do PS: "DEAMBULA COM AUXÍLIO DE MULETAS.", "ADMITIDO EM CADEIRA DE RODAS."); os 4 de antes iguais.
   - **AMB Internação:** a mesma lista; **sem padrão escondido** — antes, sem achar na evolução anterior, escrevia "DEAMBULANDO, DESACOMPANHADO"; agora fica `___, ___` com o alerta "Confirme chegada e acompanhante".
   - **Evoluir:** reconhece também "deambulando com dificuldade / com auxílio de muletas, andador, bengala / não deambula".
4. **Faixa "Cirurgias de hoje"** (motor novo `sot-cirdia.js` + `cirurgiasDoDia()` no app) no topo do **Pós-op** e da **Descrição cirúrgica**: toque no paciente → Pós-op escolhe o modelo pelo procedimento, lado e data de hoje; Descrição abre o procedimento e a lateralidade. **Não chuta:** com mais de um modelo/procedimento possível (ex.: fêmur proximal), filtra a lista/abre a busca, e na Descrição o lado só entra quando a pessoa escolhe. **Sem login funciona** (Agenda já guardada no aparelho + cirurgias do internograma); sem cirurgias do dia ou fora do app, a faixa não aparece. A Descrição não tem campos de data/equipe — só procedimento e lado.
5. **Teclas e combos do PS no Atendimento** (`hub/teclas-ps.js`, do protótipo testado): barra à direita com 1º momento (lado → região → queixa → mecanismo → quando/dor → antecedentes → exame 1–6 + ponto da dor → conduta inicial) e Em tempo (ficha anterior → RX → conduta), ⌫ desfaz (Anamnese, Exame e Condutas voltam juntos), `/` combos (16), Novo paciente zera a barra. **Liga sozinha só em tela larga** (computador); botão "⌨ Teclas" liga/desliga (lembra no aparelho); desligada, nenhuma tecla faz nada.
   - **Condutas dos combos em revisão (tabela do PLANO) ficam fora:** exposta (sem nome de cirurgia/lavagem — lacuna para escrever), tíbia (sem tala), metacarpo (goteira ulnar só no 5º). Os outros seguem o que foi combinado (rádio: redução satisfatória + gesso AP → luva; fêmur diáfise: tração cutânea; supracondiliana: T tala ou I cirurgia).
   - **Condutas:** luva gessada liberada no punho (antes era apagada sozinha); tração cutânea sem "COM ___ KG" (peso só se escrito); gancho `__condutas.proto` para a barra.
- Testes novos `t_v104` (28) e `t_teclas104` (16); `t_hub` ajustado (Evolução Ambulatorial abre o Evoluir com `ret=1`). Os 16 combos rodados no app (1º momento + Em tempo) e conferidos um a um.

## v103 (publicada 30/11) — Palavras que trocam: o Evoluir reconhece o jeito que o serviço escreve
- **Estudo (30/11, dados reais só no ambiente de trabalho):** 119 textos (118 fichas do treino de OCR — PS e AMB Internação — + 1 evolução) comparados com os 775 termos do motor `sot-frases.js`. A maioria das frases clínicas repetidas não era reconhecida (ex.: "sem sinais de equimose, edema ou desvios aparentes" ~63 textos, "sem crepitações" 52, TEC em 5 grafias 46, "sem déficits neurológicos" 42, "nega demais queixas" 34, "nega TCE" 24).
- **Motor `sot-frases.js` (o mesmo que já servia Evoluir, Montar evolução, material externo e molde):** 139 → 223 grupos (775 → 1079 frases). Novos grupos de exame (inspeção, pele, crepitação, mobilidade anormal, degrau, atitude do membro, dor à mobilização, amplitude de movimento, proeminências ósseas, musculatura paravertebral, déficit neurológico, NV, pulsos distais, sensibilidade e motricidade, reflexos, clônus, ~30 testes "negativo/positivo"), de anamnese (demais queixas, TCE, sintomas após o trauma, outros traumas, alergia, anticoagulante, vícios, deambulação após o trauma, parestesia em sela, esfíncteres), de pré-op (saúde basal, quadro gripal, piercing, postiços, intercorrências, liberação para cirurgia) e de retorno ("<gesso, tala, bota, robofoot, órtese, brace, tipoia, Velpeau, colar, colete…> em bom/regular/mau estado", consolidação clínica). Grupos antigos ganharam formas novas **no fim** (pontos sem sinais flogísticos / levemente hiperemiados; FO e ferida operatória em bom aspecto / cicatrizada); TEC: cada grafia ("< 3", "<3S", "< 3 S", "< 3S", "< 3 SEG") troca só "<" por ">".
- **Só reconhecimento:** o texto colado não muda sozinho; frases curtas que engoliriam campos vizinhos ("com edema", "com equimose") ficaram de fora.
- **Resultado nos 119 textos reais:** campos de toque 402 → 1054 (3,4 → 8,9 por texto); nenhum grupo antigo perdeu campo.
- Testes `t_termos103` (33). Bateria inteira 104/104.

## v102 (publicada 30/11) — Exames: leitura de várias coletas na mesma linha + marcador da enfermaria
- **Estudo (30/11, só leitura, dados reais só no ambiente de trabalho):** 12 internogramas em PDF (15–30/11), lidos pelo leitor do app — 268 fichas, 224 com exames. Formatos: "dd/mm/aaaa:", "dd/mm:", "dd/mm/aa:", travessão "–", "(entrada)/(noite)", linha quebrada; **várias coletas na mesma linha** em 95 de 496 linhas; colegas já marcam fora da referência com "*Hb 9.8*".
- **Correção:** o app lia só a 1ª data de cada linha da coluna de exames → o "último exame" ficava **atrasado em 53 de 203 fichas** (26%) e os avisos "sem resultado lançado" podiam sair à toa. Agora cada data que abre uma coleta vira um trecho (`trechosExames`): **218 de 224** batem com a leitura conferida; as 6 restantes são TSH/T4L (fora da rotina) e 1 caso em que o app achou uma coleta mais nova. "dd/mm: aguarda" conta como coleta feita.
- **Marcador da enfermaria (decidido 29–30/11):** exames vigiados **Hb, Ht, Plaq, INR, TP/ATV, TTPA, PCR, Na, K, Cr**.
  - **Alerta no card "🧪 exames há N d"** quando o último resultado tem **48 h ou mais** e **nada está marcado como solicitado** ("Solicitar/Solicitado/Aguarda/Colhido" depois do último resultado, ou "Solicitado" sem data). Internado sem nenhum exame e DIH ≥ 2 → "sem exames". Altas, interconsultas, Hm e PS não entram.
  - **Rotina por paciente** na ficha: 24 h · **48 h (padrão)** · 72 h · semanal · sem rotina.
  - **Fora da referência:** último valor de cada vigiado no card ("🧪 K 5.6↑ · INR 1.45↑") e na ficha; faixas novas para TP (> 14 s), ATV (< 70%) e TTPA (> 35 s), que também ficam vermelhas na lista de exames.
  - No internograma real de 30/11 (24 pacientes): 2 alertas (leito 1315 · UTI B, último 26/11; leito 1321 · UTI B, último 25/11) — conferidos pelo leitor do app e pelo texto do PDF.
- Testes `t_exames101` (19).

## v101 (publicada 30/11) — Blocos por região também na alta e no retorno em ambulatório
- Decisões de 30/11: **Pós-op e Retornos não mudam** (duas cirurgias são em tempos diferentes — o texto do POI vai para a evolução e é ajustado; retornos diferentes = dois papéis). Na alta/retorno do PS o assistente "depende" e o retorno pode ser por região ou um só; botão disponível, mas pouco usado.
- **Condutas — alta e retorno em blocos** (mesmo botão "Separar em blocos por região", 2+ regiões): cada cartão com título, **assistente só se for outro** (aí o bloco ganha "DISCUTIDO … DR X" e "ASS DR X"), imobilização da região com lado e duração (ex.: "GESSO … À DIREITA 4 SEMANAS" num, "VELPEAU À ESQUERDA 3 SEMANAS" no outro), carga (membro inferior, em branco por padrão), coluna, **retorno do bloco** (dias, ambulatório, data) e outras linhas. Depois dos blocos: "ORIENTO CUIDADOS COM A IMOBILIZAÇÃO", analgesia, repouso, retorno geral (só se nenhum bloco tiver retorno próprio), sinais de alarme, PS, ciente e **um ASS do plantão** no fim.
- **Motor da ficha:** linhas depois dos blocos (formato da alta/retorno) ficam na conduta (`fim`), na ordem — antes iriam para "outros". Atendimento copia `fim` junto.
- Teste `t_cdblocos100` ampliado (17).

## v100 (publicada 30/11) — Conduta em blocos com assistente próprio (etapa 1); Novo Paciente, AMB e Enfermaria com várias cirurgias (etapa 2); Condutas em blocos (etapa 3); datas com traço
- Formato combinado em 30/11: `CONDUTA FÊMUR` → `DISCUTIDO E ORIENTADO POR DR X EM dd/mm/aaaa` → linhas → (R1/R2) → `ASS DR X`; depois `CONDUTA JOELHO` com o Dr Y etc. INTERNAÇÃO fica na parte geral (1º bloco); PRÉ-OPS/UTI no bloco da cirurgia que precisa; nome do bloco livre ("CONDUTA FÊMUR" ou "CONDUTA FÊMUR ESQUERDO").
- **Antes (levantamento de 30/11):** com 3 blocos e 3 assistentes, o motor da ficha deixava só o último assistente e o Copiar do Atendimento **tirava os blocos 2 e 3 da conduta** (subiam para cima); o molde da 1ª evolução levava só o 1º bloco.
- **Agora (`sot-ficha.js`):** cada momento tem `blocos` (título, discutido, linhas, R1/R2, ASS) e `geral` (linhas antes do 1º bloco); `escrever` devolve os blocos na ordem, cada um com o seu ASS (sem ASS repetido no fim); ler → escrever → ler dá o mesmo texto; o molde leva todos os blocos com título e "discutido" (sem ASS). O ASS só é do bloco quando o bloco tem o próprio "discutido" — a conduta de um assistente com subtítulos (v99) continua igual.
- **Atendimento:** o Copiar (1º momento e em tempo) passa os blocos inteiros (`cdCopia`).
- **Ainda não:** Condutas gerando os blocos (etapa 3, protótipo antes); Novo Paciente, AMB Internação e Enfermaria com lista de cirurgias (etapa 2). Nenhum texto gerado pelas Condutas mudou.
- **Datas com traço ou ponto (pedido de 30/11: "09-11-2026"), regra ESTRITA (`SOTDATA.barras`):** só viram data "9-11-2026"/"09-11-2026" (ano de 4 dígitos), "09-11-26" (dia e mês com 2 dígitos e ano 20–39) e "09.11.2026" (dia e mês com 2 dígitos). **Nunca:** diferencial do hemograma "(1-2-48)", "(0-0-0-75)", "(1-1-10-64)", "(10-0-75)"; "C5-C6", "L5-S1"; "HB 9,5", "HT 30.5", "PLAQ 159.000", "K 3.5"; "6-8 SEMANAS", "Garden (3-4)". Usado no leitor do internograma (o texto bruto do Doc fica como está), `parseData`, Novo Paciente, AMB ("Ler") e "DISCUTIDO … EM 09-11-2026".
  - **Conferência com dados reais (só leitura, nada salvo):** 139 textos (11 internogramas em PDF/MD + 118 fichas do PS por OCR) → só 2 trechos convertidos, ambos datas de verdade "(12-11-2026)"; internograma real de 30/11 aberto no app (29 pacientes, 957 linhas, 29 trechos com traço — todos diferenciais do hemograma) → **nenhuma** troca.
  - **Correções que já existiam antes da v100, achadas nesta conferência:** o Evoluir aceitava "(1-2-25)" do hemograma como data (01/02/2025); os contadores aceitavam "(3-4)" no fim da linha (ex.: "Garden (3-4)") como data. As duas regras agora usam a mesma forma estrita.
  - O Evoluir já contava "(09-11-2026)"; a regra do "nD" também aceita o traço (forma estrita). O texto que o médico escreveu não muda.
- **Etapa 2a — Novo Paciente com várias condutas (opção 2 combinada, protótipo `proto/linha_op2.png`):** na ficha com blocos por região, a **coluna 4** traz só a **próxima cirurgia** (pela data, mesmo que escrita depois) com o assistente do bloco dela ("Dr Alfa Orienta:") e "(Depois: …)" para as outras; a **coluna 5** traz um bloco por região na ordem escrita — "Conduta Ombro:" / "Discutido Com Dr Gama Em 16/11" / "- linhas" (pendências do bloco, ex. "- UTI - Solicitar") / "- Ass Dr Gama" — com "..." entre blocos; cirurgias não se repetem na coluna 5. Antes: pegava a 1ª cirurgia, o último assistente e jogava o resto solto. Conduta de um assistente só não muda.
- **Etapa 2b — AMB Internação com várias cirurgias:** antes, a 2ª cirurgia com data **sumia**. Agora todas são guardadas; vem a **próxima pela data** com o médico e a data de orientação do bloco dela; botões acima do procedimento ("Esta evolução tem 2 cirurgias — o retorno é para qual?") trocam procedimento, data e médico; as outras cirurgias ficam nas "outras linhas da conduta" como "… EM dd/mm/aaaa (DR X)". Com uma cirurgia só, nada muda. Teste `t_amb100` (6).
- **Etapa 2c — Enfermaria com mais de uma cirurgia (`proximaCx`):** antes, se a cirurgia mais próxima já estava feita (POI), o app achava que não havia mais cirurgia — a 2ª ficava **sem "vai operar", sem alerta de Hb ≤ 10 e sem proposta cirúrgica**. Agora vale a 1ª ainda não feita; a ficha (bloco pré-operatório) lista todas quando há mais de uma: "Cirurgias (2): ✓ Osteossíntese De Fêmur… (feita) · • Artroplastia Reversa… — em 4 dias". Uma cirurgia só: igual à v62. Teste `t_enf100` (6).
- **Etapa 3 — Condutas geram a conduta em blocos (primeira versão, para testar e discutir; protótipo `proto/condutas_blocos.png`):** só na **internação** com **2+ regiões** e só quando o usuário toca em **"Separar em blocos por região"** (com 1 região, ou sem separar, tudo igual). Um cartão por região: título editável, assistente, discutido em, conduta (cirurgia · conservador · discutir com equipe), cirurgia/data/urgência, pré-ops (solicitar · solicitados · checar · **não repetir**), RCH, UTI (já marcada com 65+ ou cirurgia grande), aviso CC (fazer · OK · no opera), imobilização da região (com o lado), carga (membro inferior), DDH + bloco (coluna), anticoagulação (um bloco só; padrão: o 1º de membro inferior, com suspensão na véspera da cirurgia daquele bloco) e "outras linhas" (retorno, fisioterapia…). Texto: INTERNAÇÃO na parte geral; cada bloco com título, "DISCUTIDO E ORIENTADO POR DR X EM…", linhas e "ASS DR X"; ECG/RX de tórax/avaliações uma vez no 1º bloco com cirurgia; analgesia, orientações, ciente e R1/R2 no último. Pendências por bloco (assistente, cirurgia). "Voltar a uma conduta só" desfaz. Teste `t_cdblocos100` (12).
- Novo Paciente, correções vistas no levantamento: **"AVISO CC (FAZER)"** passa a ser lido como pendência (antes ia como texto); o título "# CONDUTA" da ficha não vira mais item; o leitor de foto/ficha não confunde "CONDUTA OMBRO" com nome do paciente.
- Testes novos `t_blocos100` (11), `t_datas100` (13) e `t_novopac100` (6); `t_cond99` ajustado (subtítulo vira bloco na coluna 5).

## v99 (publicada 30/11) — Internação no padrão das fichas reais; R1/R2; "CONDUTA COLUNA" entendida por todos
- Decisões do usuário em 30/11 (comparação com as 50 fichas reais do PS que viraram internação):
  1. **AVISO CC** com 3 estados: Fazer · OK · **No opera** → `AVISO CC (NO OPERA)`.
  2. **Cirurgia pelo nome:** `OSTEOSSÍNTESE DE FÊMUR PROXIMAL À ESQUERDA EM dd/mm/aaaa` (antes `PROCEDIMENTO CIRÚRGICO (…) EM …`); urgência `… NA URGÊNCIA`; sem nome continua a lacuna. Conferido que os leitores (Novo Paciente, AMB Internação, molde da 1ª evolução, Atendimento) leem a linha nova.
  3. **Ordem:** cirurgia → pré-op → avaliações → RCH → UTI → AVISO CC → imobilização/coluna/sem carga/anticoagulação/jejum/analgesia → orientações → ciente.
  4. **UTI** já marcada com **65 anos ou mais** ou **cirurgia grande** (artroplastia/prótese, revisão, bacia/acetábulo, coluna, amputação, tumor, periprotética). Dá para desmarcar.
  5–7. Anticoagulação/analgesia, ECG/RX de tórax/avaliações e "PRÉ-OPERATÓRIOS" por extenso: **mantidos**.
  9. **R1/R2** opcional numa caixa **recolhida** abaixo do assistente; sai só na conduta final, logo acima do ASS, lembrado no plantão.
- **"CONDUTA COLUNA", "CONDUTA FÊMUR", "CONDUTA ÚMERO…" (subtítulo por região) e "R1 NOME":** regra única no motor base (`SOTBASE.subCd`, `SOTBASE.residente`). Antes: o Copiar do Atendimento punha "- " no subtítulo e jogava o R1 dentro da conduta; o AMB Internação **cortava a conduta** ao achar "CONDUTA COLUNA" (as linhas de cima iam para "outros"); o Novo Paciente pegava subtítulo e R1 como itens. Agora os três leem certo. (Gerar os blocos por região nas Condutas é a próxima etapa — protótipo antes.)
- **Mapa cirúrgico — Dx e Cir. prévias repetidos (visto pelo usuário em 30/11):** as linhas de PO/POT/POI do diagnóstico do internograma saíam nos dois campos. Agora vão só para **Cir. prévias**; o **Dx** fica com o resto (fraturas, diagnósticos). Células já criadas corrigem no próximo "Atualizar" (campo não editado à mão). `t_cont66` ajustado.
- **Agenda — "Copiar as N linhas dos ambulatoriais" apagava as linhas de baixo no Doc (visto em 30/11):** o Google Docs não cria linhas ao colar dentro de uma tabela; ele escreve por cima das linhas seguintes. O app não tem como mudar isso (a conta do app só lê o Doc). Agora há um aviso logo abaixo do botão: inserir N linhas vazias (selecionar N linhas → botão direito → "Inserir N linhas abaixo") e colar na 1ª célula vazia; o aviso do "copiado" repete a regra. `t_ambcopia74` confere o aviso. O texto copiado não mudou.
- Guia das Condutas atualizado. Testes: `t_cond99` (25); `t_cond84`, `t_cir77` e `t_lux90` ajustados ao texto combinado; `esperado_atend_textos.json` regravado (só a internação mudou: linha da cirurgia pelo nome e analgesia depois do aviso CC). Suíte completa 96/96.

## v98 (publicada 29/11) — Novo Paciente lendo fichas do PS; Oppenheim (29/11)
- **Estudo com fotos reais (29/11):** 118 fotos de internações (pasta de treino do usuário; ficam só no ambiente de trabalho, nada no repositório). 50 fichas do PS que viraram internação passaram pelo leitor do Novo Paciente antes e depois.
- **Novo Paciente (`hub/novopac.html`, leitor `parse`) — 4 correções de leitura (texto gerado não muda):**
  1. **Diagnóstico sem lixo:** na ficha de URGÊNCIA/EMERGÊNCIA, o texto depois de "História clínica" é a HMA — só entram linhas que começam como diagnóstico (FRATURA…, POT…, 3 PO…); o leitor de ficha da enfermaria não completa mais o diagnóstico da ficha do PS; título "Hipótese Diagnóstica" sem conteúdo não vira diagnóstico.
  2. **Radiografia depois da 1ª conduta:** "RADIOGRAFIA COM EVIDÊNCIA(S)/SINAIS … DE FRATURA/LUXAÇÃO…" vira diagnóstico mesmo no "EM TEMPO" (depois do "CD: SOLICITO RX"); entra também EPIFISIÓLISE.
  3. **Laudo de TC/RM/USG colado** no "EM TEMPO" não vira lista de diagnósticos.
  4. **Conduta sem título e assinatura:** a conduta começa no primeiro de "CD/CONDUTA" (não o rodapé "Conduta Final"), "DISCUTIDA E ORIENTADA POR DR X", "ACD DISCUTIDA…", "DR X ORIENTA" ou "INTERNAÇÃO HOSPITALAR"; o assistente sai de "DISCUTIDA E ORIENTADA POR/PELO ASS DR X" e "DR X ORIENTA".
  - Resultado nas 50 fichas: diagnóstico com lixo 26 → 1; assinatura 44 → 50; cirurgia 23 → 25. Nas 118: lixo 58 → 3. (Fichas ainda sem diagnóstico — coluna aguardando TC — ficam em branco em vez de lixo.)
- **Exame do PS:** teste **Oppenheim** na coluna lombossacra (fichas reais: "BABINSKI NEGATIVO, HOFFMANN NEGATIVO, OPPENHEIM NEGATIVO") e na conferência "sem sinais de mielopatia".
- **Anamnese:** grupo **Dispositivos invasivos** (SVD, cateter central, TOT, traqueostomia, dreno de tórax, SNE, SNG) depois de Alergias → "DISPOSITIVOS INVASIVOS: SVD, CATETER CENTRAL". Sem "nega": só sai quando marcado, e o "Nega todos" não mexe nele.
- **Condutas:** TC/RM/USG com **"Laudo no sistema (não colar)"** → "TC DE TORNOZELO ESQUERDO dd/mm/aaaa NO SISTEMA" (o laudo colado continua igual: "… LAUDO: …").
- **Testes sem dados reais:** `t_v73`, `_formatos`, `t_imprimir`, `t_mapa_agenda`, `t_remarcada`, `t_v30` e `t_varredura` tinham nomes/prontuários reais → trocados por fictícios (testes iguais, 100% ok). O zip da fonte volta a deixar de fora os 8 testes de fotos reais e a pasta `tests/legado/` (regra da v64; os zips v95–v98 enviados antes os incluíam).
- Testes novos `t_novopac98` (10, textos fictícios nos formatos reais), `t_exame98` (4) e `t_anam98` (7).

## v97 (publicada 29/11) — Mapa: "Atualizar da Agenda, internograma e AMB Internação"; AMB lê pré-ops com erro de digitação (29/11)
- O botão do Mapa passa a se chamar **"Atualizar da Agenda, internograma e AMB Internação"**.
- Ao tocar nele, as fichas do AMB Internação dos pacientes do dia são buscadas no Drive **na hora** (antes esperava 5 min por prontuário desde a última busca; um colega que acabou de salvar não aparecia). Abrir o mapa continua com o limite de 5 min.
- Regra igual: a ficha do AMB só completa o que está **vazio** na célula e só se prontuário e nome baterem; nada editado à mão é apagado.
- **AMB Internação — leitura da linha de pré-ops (correção):** ao ler a evolução anterior, a linha de exames passava para "outros" (e não ia para o Mapa) em dois casos achados nas fichas reais de 29/11:
  - erro de digitação no título ("PRÉO-OPS", "PREOPS");
  - formato "PRE-OPS dd/mm/aa (HB … / INR …)", com os exames entre parênteses depois da data (o corte do título apagava a linha inteira).
  Nova função `corpoPreops` tira título e data e devolve só os exames; o formato de sempre "PRÉ-OPS (dd/mm/aa): …" e "(… - EXTERNO)" continuam iguais. Fichas já salvas só corrigem ao abrir a ficha e tocar "Ler" de novo.
- Teste novo `t_mapa97` (5) e `t_preops97` (6, só dados fictícios).

## v96 (publicada 29/11) — Atualizador só com DIH e dias das coisas (29/11)
- Divisão combinada em 29/11: **Atualizador** = DIH, dias das coisas (PO, POI → 1 PO, fratura/queda/déficit) e cabeçalho; **Enfermaria** = marcador de exames no paciente.
- Os avisos de exames ("exames de dd/mm sem resultado lançado", "pedir na rotina") **saíram do "Para você resolver" do Atualizador**. Continuam iguais na Enfermaria (pendências do paciente). O cálculo (`pedidoExames`) não mudou.
- `PLANO.md` reorganizado (agora → aprovado → em discussão → futuro → decisões → pronto → problemas → histórico) com as decisões de 29/11 (exames 48 h padrão, corte = internograma, sem pacotes, marcar fora da referência; app não atualiza nada sozinho; agilidade e Descrição Cirúrgica para o futuro).
- **Documentação revisada inteira (29/11):**
  - PLANO: estados de publicação da v80–v91 corrigidos; faltas antigas resolvidas ou marcadas "não fazer"; marcação de valores fora da referência registrada como **já existente desde a v14**.
  - CHANGELOG: títulos da v80–v84, v89 e v91 com o estado de publicação.
  - SPEC: versão descrita v96; OrthoHub com 15 programas (entraram Atualizador e Mini-kanban); folha de visita testada; Atendimento encadeado; cores da v92; mapa do código completo (`27-conferencia.js`, `50-kanban.js`, `condutas-guia.html`, `3d/`).
  - LEIAME: motores `sot-*.js`, `hub/3d/`, publicação direta pelo Claude, testes por versão.
  - GUIA (instalação): APIs Docs e Calendar, escopo `calendar.readonly`, upload do `dist/` inteiro, endereço oficial `erresot/sot-app`, atualização pelo `build.py` (sem editar o `sw.js` à mão).
- Teste novo `t_atual96` (5).

## v95 (publicada 29/11) — Família própria de ícones (29/11)
- Todos os ícones passam a ser a **família desenhada para o SOT** (aprovada 29/11): traço 1,75, pontas arredondadas e **um detalhe na cor de destaque** (classes `a`/`af`). Um conjunto só, no motor `sot-icones.js` (58 ícones, com os de ortopedia: osso, gesso, fixador, raio-x, bisturi, muleta, joelho, coluna, curativo, prótese…).
- `ico()` do app (`09-topo.js`) usa o motor; a lista própria `ICONES` saiu (nomes antigos `pend`, `evo`, `enf`, `reler` continuam valendo).
- **Modo noturno:** o detalhe segue o tema (azul #1f6fce no claro, #5aa2ff no escuro); dentro de botão azul / aba ativa vira a cor do texto; no cabeçalho azul, azul-claro.
- Títulos das Condutas (Região, Solicitações, Visto, Realizado, Coluna, Discussão) e do Exame (Material externo) ganham ícone de ortopedia. Texto gerado não muda.
- Teste novo `t_icones95` (6). Suíte completa 89/89.

## v94 (publicada 29/11) — Última sobra: imobilização do molde (29/11)
- O molde do retorno reconhece a imobilização da ficha do PS pelo motor `sot-imob.js` (`achar`, `tipo`), não mais por uma lista própria. As que já eram reconhecidas saem iguais. Passam a ser reconhecidas as que as Condutas escrevem e antes passavam batido: luva gessada, gesso com inclusão do polegar (spica), tala em goteira ulnar, tala metálica, tala intrinsic plus, esparadrapagem, enfaixamento compressivo, colar Philadelphia, coletes. Luva gessada conta como gesso ("cuidado adequado com o gesso", "gesso íntegro", mobilidade dos dedos).
- `t_unif92` +1; `t_cond82`/`t_cond83` carregam o motor de imobilização junto da ficha.
- **Edema em cruzes (29/11)**: `EDEMA +/4 … ++++/4` no banco de frases do Evoluir (o antigo "edema leve/moderado/importante" continua reconhecido para trocar pelas cruzes, mas não é mais oferecido), no Montar evolução de enfermaria e no molde do retorno (`EDEMA +/4`, antes `EDEMA LEVE`). Teste `t_edema94` (4).
- **Exame do PS no padrão do Evoluir (opção B, aprovada 29/11)** — só as partes que o Evoluir troca no dia seguinte:
  - edema localizado com cruzes (botões +/4 … ++++/4): `Edema ++/4: …` (também no osso marcado com edema);
  - ferida operatória: `ferida operatória limpa e seca` / `com secreção serosa | sero-hemática | sanguinolenta | purulenta` (sai "sem saída de secreção ativa ou à expressão" e o "ativa/à expressão");
  - pontos: `pontos íntegros sem deiscências` · `deiscência parcial de pontos` · `pontos retirados` (grampos: "grampos íntegros…");
  - curativo: `curativo com sujidade serosa` (antes "curativo com exsudato");
  - perfusão: `TEC < 3 segundos.` (antes "TEC < 3 s.").
  Palpação, testes, mobilidade, força, reflexos e ferimentos não mudaram. Textos fixos (`esperado_atend_textos.json`) regravados: a única diferença foi o TEC. Teste novo `t_exame94` (6, inclui o Evoluir reconhecendo o texto do PS).
- **Anamnese só PS / interconsulta (29/11)**: saiu o botão "Evolução enfermaria"; a evolução de enfermaria fica só no Evoluir (Montar evolução). Quem tinha a Anamnese aberta no modo enfermaria volta para o PS. O texto da evolução de enfermaria é o mesmo motor (`sot-enf.js`) e foi conferido letra por letra (`t_enf89`, agora pelo motor).
- **Guia das Condutas com exemplos gerados (29/11)**: seção "Exemplos gerados agora" — o Guia abre as Condutas escondidas, toca em cada um dos 12 modelos e mostra o texto que sai hoje (não desatualiza). Não mexe no assistente salvo no aparelho. Corrigida a frase antiga da luxação (acromioclavicular "fora da lista"). Teste novo `t_guia94` (5).
- **Ícones no lugar dos emojis (29/11)**: motor `sot-icones.js` troca os emojis coloridos (📅 🏥 📎 📄 🚩 📷 🧪 📋 🔪 🛏 …, 47 tipos) por ícones de traço na tela — app, Evoluir e todos os programas. Não mexe no texto copiado, em campos de digitação, listas de opção nem títulos. ✓ e ⚠ ficam. Teste `t_icones94` (7).
- **Padrão comum das telas (29/11)**: barra de baixo "Ver texto · Copiar" igual (`sot-barra.js`) no Exame, Descrição cirúrgica, Pós-op, Retornos, Avaliações e Relatório (usa o botão de copiar de cada um; dentro do Atendimento não aparece); Anamnese: "Copiar texto" → "Copiar"; botões de ação com 44 px e cantos de 12 px em todos os programas.
- **Limpeza**: o modo enfermaria que ficou sem uso na Anamnese saiu (telas, estado, avisos, texto); a Anamnese continua usando só a concordância do `sot-enf.js`.
- **Otimização**: o three.js do boneco 3D ganhou cache próprio no aparelho (como as letras e o leitor de fotos): não baixa de novo a cada versão (1,3 MB a menos por atualização).

## v93 (publicada 28/11) — Sobras de código da auditoria (28/11)
Nenhum texto do prontuário mudou.
- **Boneco 3D sem internet**: o three.js passa a ficar dentro do app (`hub/3d/`): Anamnese e Condutas (mesma versão de antes, r128) e Pós-op (r160). Antes vinham de cdnjs/jsdelivr na primeira vez.
- **Assistentes no Pós-op**: quem opera qual região e o antibiótico de costume de cada um saíram do posop.html para o motor da escala (`SOTESCALA.POSOP`). Mudou um assistente: só a escala. Sem a escala, o Pós-op continua abrindo e avisa.
- **Novo Paciente**: a lista de nomes de assistentes copiada no dicionário da leitura de foto saiu; os nomes já vinham da escala.
- **Alergia**: a leitura "nega · não sabe · lista" saiu do Evoluir para o motor `sot-campos.js` (`alergiaClasse`). Corrigido: "ALERGIA: NÃO SABE" era lido como "nega".
- **Mecanismo do trauma** (`sot-mecanismo.js`, novo): a lista da Anamnese e o reconhecimento no texto juntos. O molde passa a achar "acidente motociclístico", "esmagamento", "ferimento por arma de fogo", "mordedura"… (antes só "queda…", "acidente de…", "atropelamento"). O Novo Paciente (rótulos da linha do internograma) e o Evoluir ("é evento?") têm usos diferentes e ficam como estão.
- `t_unif92` +3 conferências (mecanismo, alergia, assistentes) e confere o 3D local.

## v92 (publicada 28/11; leva a v91) — Unificação dos motores (auditoria de 28/11)
Nenhum texto do prontuário mudou: os testes que comparam letra por letra (Atendimento, enfermaria, molde, Condutas, luxações) passam iguais.
- **Motor base `sot-base.js`** (novo): tirar acento, maiúsculas/minúsculas sem acento, proteção de HTML e junção de listas pelo id. Substitui as cópias locais em 30 lugares (Condutas, Anamnese, Atendimento, Exame, Exames, Mapa, Pós-op, Retornos, Atualizador, Descrição cirúrgica, Kanban, Novo Paciente, Relatório, Evoluir, AMB, app e os motores). Atendimento e Retornos protegiam o HTML sem as aspas: agora protegem.
- **Datas (`sot-datas.js`)** ganhou `p2`, `hojeBR`, `isoDe(Date)`, `brDe(Date)`. Passam a usar o motor: Condutas, Atendimento, Anamnese, Mapa, Novo Paciente (hoje, dd/mm/aaaa, dias entre, somar dias), AMB (data sem ano), Montar evolução, app.
- **Regiões (`sot-regioes.js`, novo)**: nome, gênero, lado, segmento, padrão de reconhecimento e tradução entre programas. Usado pelas Condutas (nome/gênero/lado de cada região), Anamnese (listas), motor da ficha (reconhecimento e tabelas Anamnese→Condutas→Exame) e Montar evolução (segmento com "direito/direita").
- **Banco de frases (`sot-frases.js`, novo)**: o glossário do Evoluir saiu do evo.html para um motor. O material externo deixou de copiar as frases de pertuitos, estabilidade, conexões, fio e pele: lê do banco.
- **Imobilizações (`sot-imob.js`, novo)**: listas por segmento e por região e a regra da heparina (antes dentro das Condutas), mais as abreviações das evoluções (tala AP, ABP, IM, bota…).
- **Pré-operatório (`sot-preop.js`, novo)**: checklist do AMB Internação, checklist da visita e "cirurgia de grande porte". A idade do ECG fica só no `sot-med.js` (`maior45`, `ecg`); as Condutas deixaram de repetir a conta.
- **Sincronização**: moldes e mini-kanban usam a mesma função (`listaTrocar`) em vez de duas cópias; a junção pelo id é a do motor base.
- **OCR**: o mini-kanban usa o leitor comum (`ocr/sot-ocr.js`), o mesmo do Novo Paciente e do Mapa (ganha o plano B pela internet se o leitor local falhar).
- **Corpo 3D (`sot-corpo3d.js`, novo)**: cena, luzes, câmera, tamanho, girar, tocar e cor pelo tema num motor só para Anamnese e Condutas (cada uma mantém o seu desenho de corpo). O Pós-op fica de fora: usa outra versão do three.js e gira em qualquer direção.
- GUIA.html passa a ficar guardado no aparelho (abre sem internet).
- **Assinatura padrão (decidida 28/11)**: `ASS DR X` · `ASS DRA X` (quem é Dra. na escala, ex.: Dra. Maysa) · `ASS EQUIPE X` (equipes: quadril, joelho…). Motor: `SOTESCALA.quem/assinatura`. Condutas (antes saía "ASS  EQUIPE…" com dois espaços), AMB Internação (antes sempre "ASS DR", mesmo para Dra.) e Pós-op (opções agora: ASS DR · ASS DRA · ASS EQUIPE; as antigas "ASS", "EQUIPE", "ASSISTENTE: DR/DRA" guardadas viram as novas).
- **Corpo 3D do Pós-op** no mesmo motor (pedido 28/11): gira só na horizontal, como Anamnese e Condutas (antes girava em qualquer direção e aproximava).
- **Cores do app em todos os programas** (Paleta B no `hub/sot-tema.css`): fundo, cartão, texto, cinza e linhas da enfermaria, claro e escuro. Mapa cirúrgico e Relatório (folhas impressas) ficam com as cores deles.
- **Trava de senha num arquivo só** (`sot-trava.js`), antes colada em 15 páginas.
- **Nomes dos motores**: `campos.js` → `sot-campos.js`, `pessoa.js` → `sot-pessoa.js`.
- **Limpeza** (código que ninguém usava): lista antiga de remédios do AMB (o motor é a lista única desde a v87); no Exame `allTests`, `locTap`, `selectBone`, `zChipLabel`; no Mapa `nomeCab`, `regCab`; `cabDe` (leitor do internograma); cópias que sobraram da unificação (moldes/kanban, carregar do kanban, toD do Novo Paciente); a pasta `evo/` deixa de ir solta para o site (já vai dentro do Evoluir).
- Teste novo `t_unif92` (14, inclui tocar o corpo 3D nas Condutas e na Anamnese e a assinatura); `t_red89`, `t_cond82`, `t_cond83` ajustados ao motor de regiões. O Pós-op 3D foi conferido com o three.js local (tocar no joelho esquerdo marca joelho E).

## v91 (publicada 28/11 na v92) — Luxações no PS (28/11)
- **Luxações novas** na redução incruenta (Condutas do PS), cada uma com manobra e imobilização habituais: talocrural (tala suropodálica), subtalar (tala suropodálica), tarsometatarsal/Lisfranc (tala suropodálica; também pelo achado "LESÃO DE LISFRANC"), metatarsofalangeana (esparadrapagem), esternoclavicular (tipoia simples), subluxação da cabeça do rádio/pronação dolorosa (sem anestesia, sem imobilização; também pelo diagnóstico clínico), radioulnar distal (tala axilopalmar), carpometacarpal (tala antebraquiopalmar). Achados novos na radiografia: talocrural, subtalar, metatarsofalangeana, radioulnar distal, carpometacarpal.
- **LAC fica fora da redução** (não se reduz no PS; é cirurgia eletiva). Continua como achado da radiografia. O exemplo do campo "Outra" deixou de sugerir LAC.
- **Manobra "NÃO DESCREVER"**: tira ", PELA MANOBRA DE …" do texto.
- **Sem sucesso** (combinado 28/11): `REALIZADA TENTATIVA DE REDUÇÃO INCRUENTA DE … SEM SUCESSO` (antes: "… SEM SUCESSO NA REDUÇÃO" + "INDICADA REDUÇÃO SOB ANESTESIA EM CENTRO CIRÚRGICO"). O desfecho vira internação de urgência com a cirurgia "REDUÇÃO DE <LUXAÇÃO>" já escrita, e a conduta sai `REDUÇÃO DE LUXAÇÃO … EM CENTRO CIRÚRGICO NA URGÊNCIA`. Se o médico muda o nome da cirurgia, volta a linha comum ("PROCEDIMENTO CIRÚRGICO DE URGÊNCIA (…)"). Com sucesso: texto igual ao de antes.
- Teste novo `t_lux90` (17). `__condutas.teste` (gancho só para testes).

## v90 (publicada 28/11) — Material externo no exame físico (28/11)
Inclui tudo da v89 (que não chegou a ser publicada). Sem material marcado, nenhum texto muda (`t_texto89`, `t_enf89` e os demais passam igual).
- **Motor novo `sot-mat.js`** (decidido 28/11, protótipo v2): FK · Fixador externo · Fixador externo circular · Ilizarov · Fixador de Colles · Fixador de Suzuki · Tração esquelética · Tração cutânea. Uma lista só, usada pela enfermaria, pelo PS e pelo molde do retorno.
  - **Onde** (vazio = o segmento do exame).
  - **Transarticular**, só nos fixadores externos, de dois jeitos: `FIXADOR EXTERNO TRANSARTICULAR DE JOELHO ESQUERDO` ou `FIXADOR EXTERNO TRANSARTICULAR COXA ESQUERDA > PERNA ESQUERDA`.
  - **Estado** (frases do Evoluir): fixadores `ESTÁVEL / INSTÁVEL`, `COM CONEXÕES FIRMES / FROUXAS`; FK `NORMOPOSICIONADOS E FIRMES`…; tração esquelética com fio opcional (transtibial, transcalcânea, supracondiliana femoral) e `FIO FIRME / FROUXO`; tração cutânea `BEM / MAL POSICIONADA`, `SEM / COM LESÕES DE PELE`. Tração sem peso e sem "férula de Braun".
  - **Pertuitos**: `SEM SAÍDA DE SECREÇÃO ATIVA OU PASSIVA EM SEUS PERTUITOS`, serosa, sero-hemática, purulenta, hiperemia (não na tração cutânea).
- **Evoluir · Montar evolução de enfermaria**: passo 4 ganha "+ Material externo"; cada material sai numa linha do EXAME FISICO (`ONDE: FRASE`), abaixo da linha do segmento.
- **Exame Físico do PS** (sozinho e dentro do Atendimento): bloco "Material externo (FK, fixador, tração)" em cada segmento; a frase entra no texto do segmento.
- **Molde do retorno (ambulatório)**: material achado no exame do PS segue como linha do segmento (`SEG: FIXADOR EXTERNO …`). O Atendimento passa a carregar `sot-mat.js`.
- **Evoluir no dia a dia** reconhece as frases novas (antes só "FIXADOR EXTERNO ESTÁVEL" inteiro): estável/instável depois de FIXADOR/ILIZAROV (mesmo com transarticular ou Colles no meio; "hemodinamicamente estável" não conta), conexões firmes/frouxas, fio firme/frouxo, lesões de pele.
- Testes novos `t_mat90` (21) e `t_mat90b` (9).
- **Pendências de 27/11, feitas em 28/11:**
  - **HMA do molde e da 1ª evolução** (enfermaria e retorno): sai "AVALIO PACIENTE NO PS ORTOPEDIA." e o "HOJE" (o dia já não é hoje); o resto fica igual. HMA que só tinha a abertura some. Motor: `SOTFICHA.hmaMolde`.
  - **Data da radiografia no molde**: radiografia e o que foi feito no PS levam a **data do atendimento** — no Atendimento, a do 1º evento (que o médico confere); no Montar evolução de enfermaria, o dia em que a 1ª ficha foi copiada no mini-kanban (`SOTKANBAN.fichasDoReg(...).ps`). Antes: o dia em que o molde era montado.
  - **Opções de exame pela cirurgia** (Montar evolução de enfermaria): grupos a mais conforme procedimento/diagnóstico — membro inferior: Panturrilhas, Pulsos; coluna: Sensibilidade, Motricidade; artroplastia: Dreno de Portovac; enxerto; retalho; imobilização (estado). Nada vem marcado. Cirurgia com fixador, Ilizarov, Colles, Suzuki, FK ou tração → o material externo já abre com o material certo.
  - Teste novo `t_pend90` (11); `t_molde86` atualizado (HMA sem a abertura; data do RX segue o 1º evento).

## v89 (publicada 28/11 junto com a v90) — Redundâncias do Atendimento (27/11)
Nada muda no texto do prontuário: 5 casos fictícios (1º momento, alta, eletiva, em tempo, internação do lado esquerdo) geram o mesmo texto, letra por letra, antes e depois (`t_texto89`, contra `esperado_atend_textos.json`). Programas avulsos (Anamnese, Exame, Condutas abertos sozinhos) não mudam: tudo abaixo vale só dentro do Atendimento.
- **Idade única**: a idade do topo agora chega também ao **Exame** (antes só ao Condutas) — liga os testes pediátricos sem digitar de novo. Os campos de idade do Exame e do Condutas somem dentro do Atendimento.
- **Um "Novo paciente"** no topo (toque duas vezes): limpa Anamnese, Exame, Conduta, a ficha anterior, a idade, a reavaliação e a caixa do mini-kanban, e volta ao 1º momento. Somem dentro do Atendimento: "Novo paciente" da Anamnese, "Limpar tudo" do Exame, "Limpar" do Condutas.
- **"Ver texto"** da Anamnese e do Condutas somem dentro do Atendimento (a ficha já está ao lado); a barra "1 Anamnese · 2 Exame físico · 3 Continuação" do Condutas também.
- **Só PS**: dentro do Atendimento a Anamnese fica sem o modo "Evolução enfermaria" e sem os chamados "Enfermaria" e "UTI" (decisão de 26/11). Na Anamnese avulsa continuam.
- **Região e lado**: a Anamnese manda; se a Conduta ou o Exame ficarem com outro lado, aviso no painel da ficha: "Lado diferente: Anamnese DIREITO × Conduta TORNOZELO ESQUERDO. Confira." (não muda nada sozinho).
- **MUC com uma fonte só**: veio da Anamnese → no Condutas o campo "Medicamentos em uso" fica só para ler (corrigir na Anamnese); sem MUC na Anamnese, continua livre.
- **Motor `sot-ficha.js`**: frases da reavaliação (`SOTFICHA.REAV`, antes copiadas no Atendimento e no Condutas) e nomes das regiões Anamnese → Condutas → Exame (`SOTFICHA.REGIOES`, antes só dentro do Atendimento). O Condutas passa a carregar `sot-ficha.js`. Teste confere que toda região da Anamnese tem nome nos três programas.
- **Sacro / cóccix** (decidido 27/11): na Anamnese passa a levar a **pelve** ao Condutas e a **bacia** ao Exame → conduta inicial `- SOLICITO RADIOGRAFIAS DE BACIA` (antes não levava região nenhuma).
- **Texto do prontuário — combinado 27/11**: o pedido de radiografia sai **`- SOLICITO RADIOGRAFIAS`**, sem a região (antes `SOLICITO RADIOGRAFIAS DE TORNOZELO DIREITO`); radiografia de controle também (`SOLICITO RADIOGRAFIA DE CONTROLE`). TC e USG continuam com a região; com RX + TC marcados, saem duas linhas. O em tempo continua achando a região (o motor lê HMA e exame físico). Referência `esperado_atend_textos.json` atualizada só nessa linha.
- **DIH segue a DATA** (decisão de 27/11, substitui a regra v57): quando a data da 1ª coluna do internograma (logo abaixo do mecanismo) não bate com o "Dih N" escrito, a contagem segue a data; aviso: `DIH pela data de internação (09/09): DIH 79 — o internograma diz "Dih 77"; corrija o Dih no internograma`. `t_dih87` e `t_ig57` atualizados.
- **Evoluir · "🛏 Montar evolução de enfermaria"** (1ª evolução do internado, decisões de 27/11 com protótipos v1–v4): botão ao lado do "Modo AMB Internação". Monta na ordem do serviço: **1 cabeçalho** (pós-op: o POI da evolução do POI colada; senão a frase do motivo — pré-op, conservador, outro — que o modo enfermaria já escrevia) · **2 HMA** · **3 AP** (da ficha do PS achada **pelo prontuário** no mini-kanban; se não tiver, alguém cola) · **4 nossa evolução** (preenchedor da enfermaria, por toques, "Avaliei: sem alterações") **antes do** · **5 EXAME FISICO** (frases do evoluidor: curativo, ferida operatória, pontos, sinais flogísticos, dreno, edema, mobilidade dos dedos, perfusão, neurovascular; segmento com concordância) · **6 demais** (radiografia da ficha do PS, labs colados) · **7 conduta**: no pós-op, a **PROGRAMAÇÃO do POI linha por linha, com o ASS**. O texto vai para a caixa com "dias desde a anterior" = 0 (é de hoje) e segue Analisar → revisar → salvar.
- **Evolução do POI colada é reconhecida** (cabeçalho POI + PROGRAMAÇÃO + ASS, sem HMA nem exame): aviso "Isto é a evolução do POI (programação)" + "Montar 1ª evolução com esta programação". Sem tocar, "Analisar texto" segue como antes.
- **Dono sugerido**: o ASS do POI (em geral o dono do paciente) fica guardado no app como sugestão: aparece na ficha ("Dono (ASS do POI) · sugestão · confira") quando o internograma não tem ASS, e serve para o dia do retorno. O ASS do internograma, quando existe, manda.
- **Motor novo `sot-enf.js`**: a frase da "nossa evolução" (antes só dentro da Anamnese) — Anamnese e Evoluir usam o mesmo; 4 casos da Anamnese geram o mesmo texto, letra por letra (`esperado_enf_textos.json`).
- **Mini-kanban**: ao tirar um cartão do quadro, guarda **todas** as fichas copiadas (antes, só as 3 últimas anotações — o HMA do 1º momento podia se perder); `SOTKANBAN.fichasDoReg`.
- Testes novos `t_enf89` (17).
- Testes novos `t_red89` (16) e `t_texto89` (6).

## v88 (publicada 27/11/2026) — Ajustes depois da v87
- **Data de internação achada, mas diferente do "Dih"**: o aviso não diz mais "data de internação não escrita". Agora: `DIH: internograma diz 77, mas pela data da 1ª coluna (09/09) daria DIH 79 — contagem segue o Dih; se 09/09 é a internação, corrija o "Dih" no internograma`. A contagem continua pelo Dih (regra v57: a data solta pode ser a do trauma).
- **Labs (Condutas, internação e eletiva)**: Solicitar · **Solicitados** · Checar · Já saíram → `PRÉ-OPERATÓRIOS (SOLICITAR / SOLICITADOS / CHECAR)` ou os resultados.
- **Lista única de medicamentos**: o painel de referência do AMB Internação passa a ler o motor `sot-med.js` (a lista própria `MEDS` fica só de reserva se o motor não carregar); a sugestão "SUSPENDER … EM __/__" escreve o remédio como está na MUC.
- **Condutas · quadril**: achado `FRATURA DE FÊMUR PROXIMAL` (primeiro da lista).
- **Mini-kanban do PS — etapa 1** (OrthoHub › Pronto Socorro › "Mini-kanban PS", opcional): faixa **A atender** + 4 colunas (Exames, medicação e reavaliação · Conduta, procedimento ou CROSS · Interconsulta · Coluna). Cartão: nome abreviado ("Ana P."), idade, prontuário (chave: não duplica), cor da triagem escrita ("Amarelo · Urgente") como faixa lateral, local, origem (PS / Interconsulta / Tomada de decisão, com filtro e contador), etiquetas do que aguarda por coluna, tempo no PS. Ordem: gravidade e depois entrada. Avisos: "parado há Xh" (exames 2 h, ou 1 h com medicação/reavaliação; conduta 1 h; interconsulta, coluna e REV SERIADA sem alarme), "8h+ · aguardando nossa decisão", "24h+ · dar alta ou internar". Arrastar entre colunas (computador) ou tocar no cartão (coluna, etiquetas, cor, local, origem, anotação com histórico). "Tirar do quadro" só pelo médico, com confirmação e desfecho opcional; histórico de 21 dias → "atendimento anterior em dd/mm". "Aberto em outro aparelho". Motor novo `sot-kanban.js`; o app junta o quadro com o Drive (`kanban.json`) a cada mudança e a cada 45 s com o quadro aberto (`50-kanban.js`, `SYNC.kanbanTrocar`). Ainda não: ligar ao Atendimento (etapa 2) e importar o print do hospital (etapa 3).
- **Mini-kanban — etapa 2 (Atendimento ↔ quadro)**: no painel da ficha, caixa **"Pôr no mini-kanban"** (desmarcada por padrão) + prontuário e nome. Ao **copiar** com a caixa marcada: 1º momento cria o cartão (coluna e etiquetas lidas da conduta: exame/medicação/reavaliar → Exames…; interconsulta pedida/CROSS → Conduta… com etiqueta; coluna → Coluna; interconsulta para nós → Interconsulta); em tempo intermediário move o cartão; **em tempo final (com ASS) tira do quadro** com o desfecho lido da conduta (Alta, Retorno, Internação, Cirurgia eletiva, Outra equipe, Transferência). A ficha copiada fica no histórico do cartão. No cartão: **"Atender (1º momento)"** (faixa A atender) ou **"Continuar atendimento (em tempo)"**, que abre o Atendimento com a ficha anterior já lida e o prontuário. Nada disso vai para o texto do prontuário. Motor: `SOTKANBAN.registrarFicha`, `fichaDoCartao`, `desfecho`.
- **Mini-kanban — etapa 3 (print do kanban do hospital)**: botão **"Print do hospital"** no quadro (escolher a imagem ou colar com Ctrl+V). O app acha os cartões **pela cor de fundo** (vermelho, laranja, amarelo, verde, azul — ícones e barras ficam de fora), lê cada um com o leitor de fotos local (`ocr/`): nome, **P** (prontuário), **FAA**, **ENTRADA** (o tempo do cartão conta dela) e a cor. Lista para conferir e corrigir antes (com o recorte do cartão); prontuário que já está no quadro não entra; atendimento anterior aparece. A aba fotografada é escolhida na hora (PS / Interconsulta / Tomada de decisão) e vira a origem. Cartões entram na faixa **A atender**. O print não é guardado e nunca tira cartão do quadro. Validado no print real de 26/11 (só no ambiente de trabalho; nada dele no repositório). Motor: `SOTKANBAN.acharCartoes`, `lerTextoCartao`; cartão guarda o FAA.
- Teste novo `t_dih87` (4), `t_kanban88` (19), `t_kanban88b` (13) e `t_kanban88c` (9, print fictício desenhado no teste); `t_ig57` e `t_elet87` atualizados. Suíte: 74/74.

## v87 (publicada 27/11/2026, junto com v85 e v86) — Cirurgia eletiva na ordem do serviço
- **Condutas · Cirurgia eletiva** (regras de 27/11): ordem `DISCUTIDO` → `PROCEDIMENTO CIRÚRGICO … AGENDADO` → `MANTER <IMOBILIZAÇÃO> À <LADO> ATÉ SEGUNDA ORDEM` → `SEM CARGA ATÉ SEGUNDA ORDEM` (membro inferior) → pré-operatórios (`SOLICITADOS` quando colhidos aqui / `CHECAR` / os resultados) → avaliação cardiológica e anestésica (SOLICITAR/SOLICITADA/CHECAR ou risco + observação; ligadas acima de 45 anos) → `RCH (…)` → `ANTICOAGULAÇÃO PROFILÁTICA` → suspensão da heparina na véspera → outros medicamentos → retorno (AMB Internação na véspera útil ou PS Internação 07 h) → analgesia → orientações → ciente → **`RETORNAR AO PS SE NECESSÁRIO` por último** → ASS.
- **Heparina** só com imobilização de membro inferior ou sem carga (antes: todo membro inferior). Idade, RCH e avaliações aparecem na tela da eletiva; aviso CC não (vai no retorno).
- **Lado da imobilização** em todo o texto: `IMOBILIZAÇÃO COM TALA SUROPODÁLICA À DIREITA`, `MANTER … À DIREITA ATÉ SEGUNDA ORDEM` (dois lados: sem lado).
- Caixinha **"Restrito ao leito / maca"** (retorno, internação, outra equipe, eletiva): liga a anticoagulação profilática mesmo sem imobilização de membro inferior.
- Suspensão de medicamentos da eletiva escreve o **remédio como está na MUC** (`SUSPENDER DAPAGLIFLOZINA EM …`), não a classe (`ISGLT2`). **Losartana/IECA/BRA não se suspende** (regra do serviço). Motor `sot-med.js`: iSGLT2 = **5 dias antes** (`dias: 5`) — o Condutas calcula a data (cirurgia − 5); sem prazo fixo, a data fica `___` para o médico. Cirurgia eletiva pode ser em fim de semana (sem aviso).
- **IECA/BRA** (losartana, captopril…) aparece como **sugestão desligada** na suspensão da eletiva — em geral não se suspende.
- **ECG pré-operatório** (regra do serviço: todo paciente que vai operar com **> 45 anos ou condição cardíaca**): motor `SOTMED.ecg(idade, texto)` / `SOTMED.cardiaco(texto)` (IAM, stent, ICC, FA, DAC, arritmia, marcapasso, valvulopatia…). Condutas (internação com cirurgia e eletiva): linha `ECG (SOLICITAR / SOLICITADO / CHECAR)` ligada pela regra; cardiopata liga também a avaliação cardiológica. O Atendimento passa a CMB da Anamnese ao Condutas. Logo abaixo, `RX DE TÓRAX (SOLICITAR / SOLICITADO / CHECAR)`, mesma regra. Checklist do AMB Internação e checklist pré-operatório da ficha do internado ganham o item **ECG**.
- **Medicamentos para a cirurgia — sugestões** (eletiva e internação com cirurgia; MUC da Anamnese ou campo "Medicamentos em uso"): uma função só (`medLinhas`). Prazo do motor vira data (cirurgia − dias); prazo que não cabe → `SUSPENDER X A PARTIR DE <hoje>` + **aviso na tela** ("prazo de N dias não cabe antes de … — avisar anestesia"). Antiagregante + cardiopatia → `(DISCUTIR COM CARDIOLOGIA)`; DOAC/dabigatrana/fondaparinux → `(CONFORME FUNÇÃO RENAL)`. Frases: `MANTER AAS`, `MANTER <CORTICOIDE> (AVALIAR DOSE DE ESTRESSE COM ANESTESIA)`, insulina (internação: `GLICEMIA CAPILAR + INSULINA CONFORME PROTOCOLO`; eletiva: ajuste conforme anestesia), `SUSPENDER METFORMINA NO DIA DA CIRURGIA`, `NÃO ADMINISTRAR <SULFONILUREIA> NO DIA DA CIRURGIA`, `SUSPENDER <IECA/BRA> NO DIA DA CIRURGIA (CONFORME ANESTESIA)`, `DISCUTIR SUSPENSÃO DE …`. **Internação: todas vêm desligadas**; eletiva: ligadas as suspensões (exceto IECA/BRA, AAS, insulina, corticoide, imunossupressor). Motor: prazos `dias` em varfarina (5), clopidogrel (5), ticagrelor (5), prasugrel (7), fitoterápico (7), iSGLT2 (5).
- Teste novo `t_elet87` (18); `t_v85` atualizado; suíte das partes alteradas 72/72; `t_cir77` aceita o lado.

## v86 (publicada 27/11/2026 na v87) — Molde do evoluidor
- **Atendimento → botão "Molde"**: monta a "evolução anterior" pronta a partir da ficha (1º momento + em tempos): cabeçalho com eventos datados (`1D FRATURA DE … dd/mm/aaaa`, `1D REDUÇÃO INCRUENTA … dd/mm/aaaa` — sugeridos pelo achado do RX e pelo REALIZADO; dá para corrigir, tirar e pôr), mecanismo, `HMA`, AP, **parágrafo padrão** que o evoluidor reconhece (enfermaria: "AVALIO PACIENTE EM LEITO DE ENFERMARIA, EM BOM ESTADO GERAL…"; ambulatório: "AVALIO PACIENTE EM AMBULATÓRIO DE ORTOPEDIA, REFERE DOR LEVE, SEGUINDO ORIENTAÇÕES MÉDICAS." + "REALIZANDO CUIDADOS COM O GESSO/A TALA"), `EXAME FISICO`, o que foi feito com a data, `RADIOGRAFIA`, labs e `CONDUTA` copiada linha a linha. Tipo: Enfermaria (dia 0) ou Retorno no ambulatório. Pede o paciente (nome abreviado + prontuário).
- **Molde de retorno revisto (27/11)**: relato montado pelo que a ficha diz — `AVALIO PACIENTE EM AMB ORTOPEDIA <GESSO|CURATIVO|ÁREA do retorno>`, deambulação (muletas quando sem carga), `REFERE DOR LEVE COM MELHORA COMPLETA AO USO DE ANALGESIA`, fisioterapia, antibiótico, `EM USO DE ANTICOAGULANTE CONFORME ORIENTADO`, `NEGA FEBRE`, `RELATA FERIDA (OPERATÓRIA) SECA DURANTE TROCAS DE CURATIVO` + troca de curativo, `REFERE CUIDADO ADEQUADO COM O GESSO/A TALA`, `MANTENDO-SE SEM CARGA / COM CARGA …`, `NEGA DOR EM PANTURRILHA` (membro inferior imobilizado), `NEGA QUEIXAS EM DEMAIS SEGMENTOS`; exame: segmento + imobilização e estado + edema + mobilidade dos dedos + perfusão + neurovascular + TEC (+ ferida com sutura).
- **Evoluidor · banco de frases do ambulatório ampliado** (só acrescenta opções; nada muda no texto sem escolha): locais por área do retorno (`AMB ORTOPEDIA GESSO`, `… QUADRIL`, `… PEDIÁTRICA`…), Deambulação, Comparecimento, Resposta à analgesia, Uso de analgesia, Padrão da dor, Parestesia, Edema (relato), Febre (relato), Ferida nas trocas (com e sem cirurgia; secreção serosa/sero-hemática/sanguinolenta/purulenta, hiperemia, deiscência — banco da visita), Cuidado e intercorrências com a imobilização, Carga (relato), Sinais de TVP, Atividades (laborais/esportivas/AVD), Fisioterapia (em realização, aguardando fila), Progresso e ganho com fisioterapia, Uso da órtese, Marcha, Cicatriz, Ao retirar a imobilização, Força muscular, Dor à palpação do foco, Mobilidade dos dedos; troca de curativo em UBS/domicílio; anticoagulante conforme orientado.
- **Evoluidor**: "Moldes guardados" na 1ª tela; "Usar" enche a caixa da evolução anterior; os dias são contados pela data do cabeçalho. Depois de copiar aparece **"Apagar molde"**, com confirmação; sem isso, some sozinho em **30 dias**.
- Motor novo **`sot-moldes.js`** (guardar, listar, apagar com lápide, juntar pelo id) e, no motor da ficha, `SOTFICHA.molde`, `eventos`, `mecanismo`. Guardado primeiro no aparelho; o app junta com o Drive (`moldes.json` na pasta do app) ao abrir, ao voltar a internet e a cada molde guardado/apagado — todos os aparelhos veem os mesmos moldes. Sem moldes, nada é enviado.
- `sw.js`: `sot-moldes.js` no `ESSENCIAL`. Teste `t_molde86` (15). Suíte: 71/71.

## v85 (publicada 27/11/2026 na v87) — Idade no Atendimento · medicamentos na cirurgia eletiva · "Encurtamento de membro"
- **Atendimento**: campo **Idade** no topo (opcional, não vai para o texto); vai para o Condutas e liga as avaliações cardiológica/anestésica acima de 45 anos. A **MUC da Anamnese** vai para os medicamentos da cirurgia eletiva (sem passar por cima do que foi digitado no Condutas).
- **Condutas · cirurgia eletiva**: campo "Medicamentos em uso"; pelo motor único `sot-med.js` (mesmo filtro do AMB Internação) sai `SUSPENDER <MEDICAMENTO> EM ___` (data para o médico; o prazo do motor aparece na tela). **Situação especial**: `DISCUTIDO COM EQUIPE DE <ANESTESIA/CARDIOLOGIA/…> EM dd/mm/aaaa, ORIENTADA SUSPENSÃO DE <…> EM dd/mm/aaaa`. Feriados: só os nacionais fixos (decisão de 26/11).
- **Cirurgia eletiva · texto para o paciente** (modelo do Retornos): A) `Cirurgia marcada para dd/mm/aaaa. Retorno em ambulatório de internação dia <véspera útil> às 7 horas.` + `Ambulatório Mário Covas`; B) `Cirurgia marcada para dd/mm/aaaa. Comparecer ao PS internação dia dd/mm/aaaa às 7 horas, em jejum a partir das 23 horas do dia anterior.` A suspensão de remédios fica só na ficha.
- **Exame Físico**: quadril e coxa com o mesmo sinal **"Encurtamento de membro"** (saem "Encurtamento do membro" e "Encurtamento" da coxa); continua valendo o último toque entre os dois.
- Teste `t_v85` (10); `t_cir77` atualizado. Suíte: 70/70.

## v84 (publicada 26/11, leva v82–v83) — Condutas: frases novas, parte 3 (desfechos finais)
- **Alta**: sutura → `ORIENTO CUIDADOS COM CURATIVO` + `RETIRADA DE PONTOS EM 10 A 14 DIAS NA UBS` (sai "CURATIVO DIÁRIO COM SF 0,9%"); opcionais desligados: `FORNECIDO ENCAMINHAMENTO PARA FISIOTERAPIA`, `ORIENTO SEGUIMENTO EM UNIDADE BÁSICA DE SAÚDE`, `PACIENTE SEM URGÊNCIAS OU EMERGÊNCIAS ORTOPÉDICAS` (some com achado/exame pendente); aviso "Confira: o desfecho é retorno" com imobilização ou fratura.
- **Retorno**: `ORIENTO CUIDADOS COM A IMOBILIZAÇÃO` (ligado com imobilização; sai "(NÃO MOLHAR, NÃO RETIRAR)"); bota sem nome comercial + `SOLICITADA BOTA IMOBILIZADORA (PEDIDO EM RECEITA)` (+ `MANTER TALA SUROPODÁLICA ATÉ AQUISIÇÃO DA BOTA`, opcional); **carga em lista única** (SEM CARGA ATÉ SEGUNDA ORDEM · PROPRIOCEPTIVA · PARCIAL · CONFORME DOR COM ANDADOR · TOTAL · EM RETROPÉ); pontos `NO RETORNO`; `ORIENTADO QUANTO À POSSIBILIDADE DE LESÃO OCULTA…` (ligado com traço/linha/suspeita), `…MUDANÇA DE CONDUTA, INCLUSIVE TRATAMENTO CIRÚRGICO`, `FISIOTERAPIA (SOLICITADA)`.
- **Internação** em ordem fixa; **4 caminhos** (cirurgia · discutir com equipe · infecção · ressonância, um ou mais); `ORIENTO JEJUM` / `… A PARTIR DAS 23 HORAS`; heparina: hoje/amanhã não sai, depois `ANTICOAGULAÇÃO PROFILÁTICA; SUSPENDER EM <véspera>`, fratura de coluna `… APÓS LIBERAÇÃO`; `ANALGESIA CONFORME PRESCRIÇÃO` ligada; campo Idade (mais de 45 → avaliações marcadas); avaliações com SOLICITAR/SOLICITADA/CHECAR ou resposta (BAIXO RISCO… OK) + observação; `RCH (SOLICITAR/SOLICITADO/CHECAR)` sempre na cirurgia; `AVISO CC (FAZER)`/`AVISO CC OK` só com a cirurgia definida (sai "NO OPERA").
- **Outra equipe**: `PACIENTE SEGUIRÁ AOS CUIDADOS DA EQUIPE DE X` + nova solicitação ou `SEGUIMENTO ORTOPÉDICO EM REGIME DE INTERCONSULTA`; "nada ortopédico": `SEM URGÊNCIA OU EMERGÊNCIA ORTOPÉDICA` (+ `DEVOLVO PACIENTE PARA EQUIPE PRESTADORA`).
- Desfechos novos: **Transferência (CROSS)** e **Cirurgia eletiva** A (AMB Internação na véspera útil, pulando fim de semana e feriados nacionais fixos) / B (PS Internação às 07 h, jejum das 23 h).
- Guia atualizado. Teste `t_cond84` (22); `t_cir77` atualizado. Suíte: 69/69.
- Ainda não: suspensão de outros medicamentos pelo `sot-med.js` na cirurgia eletiva (→ feita na v85); texto para o paciente da cirurgia eletiva; feriados de SP/Marília (→ os dois **não serão feitos**, decisão de 29/11).

## v83 (publicada 26/11 na v84) — Condutas: frases novas, parte 2 (resultados + intermediária)
- **RX em 4 graus**: sem fratura/luxação · achado nítido · **traço sugestivo** (`RADIOGRAFIAS COM TRAÇO SUGESTIVO DE …`) · **linha sugestiva** (`… COM LINHA SUGESTIVA DE …`); traço e linha contam como achado nos avisos.
- **Exames de fora**: "RX externo" + data → `RX EXTERNO dd/mm/aaaa: …`; TC/USG/RM "Exame externo" → `TC EXTERNA DE … dd/mm/aaaa LAUDO: …`; laboratoriais "externos" → `LABS EXTERNOS dd/mm/aaaa: …`.
- Saem do texto: **"QUADRO CLÍNICO COMPATÍVEL COM…"** (na tela fica só a suspeita clínica) e as **regras de decisão** (botões escondidos). Fica `SUSPEITA CLÍNICA DE …`.
- **Ao reavaliar** (no lugar de "PACIENTE REFERE MELHORA DO QUADRO APÓS USO DE ANALGESIA"): melhora plena · parcial · nega melhora → `AO REAVALIAR, PACIENTE REFERE MELHORA PLENA DO QUADRO APÓS ANALGESIA`, em bloco próprio entre os resultados e o REALIZADO. No Atendimento, os botões de "Ao reavaliar" mexem neste mesmo campo (um lugar só).
- **Intermediária**: `SOLICITO INTERCONSULTA DA EQUIPE DE X` (sem "CONDUTA ORTOPÉDICA APÓS…"); `REAVALIAÇÃO SERIADA` (sem "NO PS"); CROSS = `INSIRO PACIENTE NO CROSS` (sem "para" obrigatório; a ficha fecha na transferência).
- Guia do Condutas atualizado. Teste `t_cond83` (17). Suíte: 68/68.

## v82 (publicada 26/11 na v84) — Condutas: frases novas, parte 1 (estrutura + 1º momento)
- Padrão da ficha (26/11/2026) no próprio Condutas: **`# CONDUTA`** em todas as fases (saem `#CONDUTA` e `CD:`); o que foi feito sai no bloco **`REALIZADO:`** (procedimentos do em tempo; na conduta inicial, curativo oclusivo estéril e tala provisória).
- Discussão padronizada: **`DISCUTIDO E ORIENTADO POR DR X EM dd/mm/aaaa`**, 1ª linha da conduta final; na internação sempre (sai o item "CD DISCUTIDA E ORIENTADA PELO ASS DR X").
- Conduta inicial: `ORIENTO JEJUM` (no lugar de "JEJUM ATÉ DEFINIÇÃO DE CONDUTA"); exposta com `VAT` e `ANTIBIOTICOTERAPIA` em linhas separadas, **sem Gustilo no texto** (o Gustilo vira guia de prescrição na tela e deixa de ser "falta preencher"); `REAVALIAÇÃO SERIADA` (ligada na exposta e na coluna); coluna: `DDH + MOVIMENTO EM BLOCO ATÉ SEGUNDA ORDEM`; `REAVALIAR APÓS` por último. No em tempo/final, o antibiótico da exposta também sai só como `ANTIBIOTICOTERAPIA`.
- Atendimento: exposição óssea no Exame marca a exposta no Condutas; NV alterado liga a seriada.
- Guia do Condutas atualizado. Testes: `t_cond82` (16) e ajustes em `t_hub77`/`t_atend81`. Suíte: 67/67.
- Fica para as próximas: resultados e intermediária (RX em 4 graus, sem "quadro clínico", interconsulta, CROSS, reavaliação); desfechos finais (carga, cuidados, internação, transferência, cirurgia eletiva).

## v81 (publicada 26/11, leva a v80) — Atendimento: Anamnese + Exame + Conduta numa tela
- Programa novo no OrthoHub · Pronto-socorro: **Atendimento** (`hub/atendimento.html`). Cada passo é o programa de hoje, aberto dentro da tela; a ficha é montada ao lado (no celular, embaixo, abre no toque) pelo motor `sot-ficha.js` e copiada com **um** botão (os "Copiar" de dentro dos programas ficam escondidos só aqui).
- **1º momento** (Anamnese · Exame · Conduta): `# HMA`, `# AP`, `# EF` (no lugar de "EXAME FÍSICO ORTOPÉDICO", sem a frase de Gustilo), `# CONDUTA` (no lugar de `#CONDUTA`/`CD:`), separador `---`; REAVALIAR APÓS fecha a conduta inicial. "Fechar já" (Em tempo final no Condutas) põe a conduta final e o `ASS DR` no próprio 1º momento; "Completo" sai como 1º momento + `# EM TEMPO #`. O Condutas começa pela conduta inicial.
- **O dado desce:** região e lado marcados na Anamnese vão para o Condutas (pedido de RX "DE PUNHO DIREITO"…) e abrem o segmento no Exame; tirar a região tira na Conduta. Exame com neurovascular alterado → sugere REAVALIAÇÃO SERIADA; exposição óssea → sugere VAT, ANTIBIOTICOTERAPIA, ORIENTO JEJUM e REAVALIAÇÃO SERIADA (uma vez; dá para tirar no Condutas); ferimento → pergunta se há exposição. Avisos no pé da ficha.
- **Em tempo** (Anterior · Exame · Conduta): "Continuar atendimento" — cola a ficha anterior, o motor lê (tipo, momentos, região e lado, o que aguardava, última conduta, ficha fechada) e prepara o Condutas (intermediário, regiões) e o Exame (segmento). "Ao reavaliar": melhora plena / parcial / nega melhora → "AO REAVALIAR, PACIENTE REFERE MELHORA … DO QUADRO APÓS ANALGESIA". A ficha sai só com a evolução nova (`# EM TEMPO #`); o `# EF` só entra se o exame mudou. Melhora plena + "sem achado" → aviso para considerar a alta.
- **Anamnese, Exame e Condutas sozinhos não mudaram** (mesmo texto de antes). Ligações novas, só leitura/ajuste a pedido da tela: `window.__anamnese.estado()`, `window.__condutas = {gerar, estado, aplicar}`.
- Motor: `SOTFICHA.regioes(texto)` (regiões e lado citados no texto); linhas sem bloco saem na ficha (nunca se perdem).
- Ainda não: frases novas do próprio Condutas (RX em 4 graus, bloco REALIZADO, medicação genérica, desfechos novos…), mini-kanban, molde do evoluidor.
- `sw.js`: `hub/atendimento.html` no `RESTO`. Testes `t_atend81` (25) e `t_ficha80` (25). Suíte inteira: 66/66.

## v80 (publicada 26/11 na v81) — Motor da ficha do PS
- **`sot-ficha.js`** (motor novo na raiz, 1ª etapa do plano "Atendimento do PS" de 26/11/2026): escreve e lê a ficha do PS em blocos — `# PS ORTOPEDIA #` / `# INTERCONSULTA ORTOPEDIA #`, `# HMA`, `# AP`, `# EF`, resultados, `REALIZADO:`, `# CONDUTA`, `# EM TEMPO #`, separador `---`, `DISCUTIDO E ORIENTADO POR DR X EM dd/mm/aaaa`, `ASS DR X`.
- Lê também o formato de hoje (anamnese sem `# HMA`, `EXAME FÍSICO ORTOPÉDICO`, `#CONDUTA`, `CD:`, `DISCUTIDO COM DR X EM …`, `CD DISCUTIDA E ORIENTADA PELO ASS DR X`); linha fora de bloco fica em "outros" (nada se perde).
- Etiquetas e coluna sugerida do mini-kanban a partir da conduta (`pendencias`, `coluna`).
- **Nenhum programa usa o motor ainda**: os textos gerados não mudaram. Entrou no `ESSENCIAL` do `sw.js` (funciona sem internet).
- Teste novo `t_ficha80` (ida e volta com casos fictícios, formato antigo, etiquetas).

## v79 — Anamnese: avaliação direta
- Avaliação direta = paciente no PS da ortopedia: não exige mais a sala (saiu o aviso "falta o local do chamado") e, sem sala, o texto abre com "Avalio paciente no PS Ortopedia." (regra do usuário, 26/11/2026).
- Sala Amarela passa a levar para interconsulta, como a Vermelha; dá para voltar para avaliação direta ("Avalio paciente a pedido da equipe da Sala Amarela.").
- Teste novo `t_anam79`.

## v78 — Internação pelo dia da cirurgia; exame sem ambiguidade
- **Condutas · internação** (regras do serviço, 26/11/2026):
  - campo **Cirurgia** (nome) + Urgência + Data: "PROCEDIMENTO CIRÚRGICO (X) EM dd/mm/aaaa", "PROCEDIMENTO CIRÚRGICO DE URGÊNCIA (X)" (hoje) ou "… DE URGÊNCIA (X) EM dd/mm/aaaa"; sem nome = lacuna e "Falta preencher";
  - **hoje**: MANTER JEJUM + ANTICOAGULAÇÃO PROFILÁTICA SUSPENSA (CIRURGIA HOJE); **amanhã**: JEJUM A PARTIR DAS 23H + … SUSPENSA (CIRURGIA AMANHÃ); **depois de amanhã ou mais**: … HOJE; SUSPENDER EM <véspera> (VÉSPERA DA CIRURGIA); sem data: como antes;
  - **pré-operatórios**: Solicitar / Já pedidos (CHECAR) / Já saíram — só em "Já saíram" abre a caixa de laboratoriais, que sai na conduta como "LABS dd/mm/aaaa: …" (o mesmo texto da caixa do resultado; não repete no resultado);
  - **RCH** marcado só quando opera hoje ou amanhã (bolsa vence); **avaliação cardiológica, avaliação anestésica e UTI** como sugestões desmarcadas;
  - **"MANTER … ATÉ SEGUNDA ORDEM" só com imobilização escolhida** (antes escrevia "TALA" sem tala).
- **Condutas · laboratoriais:** sempre o motor de exames pela entrada única (`ler`), igual à evolução e ao mapa — antes, linha escrita ("HB … / LEUCO …") perdia exames e só sobrava o último. No resultado, botão **+ Laboratoriais** (a caixa só aparece quando há exames, com ×). Formato em todo lugar: **"LABS dd/mm/aaaa: …"** (sem data no texto colado: "LABS ___: …").
- **Exame físico:** "ADM reduzida" + "Dor à mobilização" = "Redução da amplitude de movimento por dor"; encurtamento e rotação externa (quadril × coxa): marcado num segmento sai do outro (vale o último toque); "TEC < 3 s" com s minúsculo no CAIXA ALTA.
- Teste novo `t_cir77`.

## v77 — Anamnese, Exame Físico e Condutas novos (feitos em conversas à parte, revisados e integrados)
- **Anamnese** (`hub/anamnese.html`, versão "v76" da conversa da anamnese): nada vem marcado; itens do modelo aparecem como SUGERIDO e só entram no texto quando tocados; "Perguntei: nega os não marcados"; modo Enfermaria (evolução curta); avisos com "ir ao campo"; datas sempre com ano e nunca no futuro. Detalhes: `anamnese-v76-orientacoes.md` (no pacote da conversa).
- **Novo Paciente** (`hub/novopac.html`), para ler o texto da Anamnese nova: "QUEDA DE ALTURA (APROXIMADAMENTE N M)", acidente motociclístico, arma branca, mordedura, trauma esportivo; "nega fratura" não vira diagnóstico; da Anamnese só sai diagnóstico de linha HD; alergia só quando o texto fala de alergia.
- **Exame Físico** (`hub/exame.html`): "Tudo normal" honesto com sinal de fratura; ADM sem graus; motor de coerência (vale o último toque); faixas Atenção/Confira (fora do texto); campo Idade (Ortolani/Barlow < 1 ano, Galeazzi < 18); dor à palpação numa frase só; sela = S2–S5. **Não guarda mais o exame** entre aberturas: a chave `exorto3` é apagada ao abrir (tira dado de paciente do aparelho). Mudanças de texto listadas nas notas da conversa (testes funcionais, sem graus, concordâncias, ponto final).
- **Condutas** (`hub/condutas.html` + página nova `hub/condutas-guia.html` "Como usar"): imobilização e opções por região; exames (RX com achado + lado; TC/USG/RM com local, data e laudo); exposta com marcador próprio e antibiótico uma vez só; desfechos Alta / Retorno / Internação / Internação por outra equipe; intermediário (interconsulta, reavaliação seriada, CROSS, origem, UBS); "Cuidados de coluna"; assinatura só no em tempo final com "DISCUTIDO COM DR X EM data"; avisos "Confira" que não bloqueiam. Guarda só `cd_plantao`, no mesmo formato (nada a converter).
- `sw.js`: `hub/condutas-guia.html` na lista RESTO.
- Testes: `t_hub77` (os 4 programas abrem no app, celular e computador, geram texto, sem erro; `exorto3` apagado). Conferidos também com os testes das conversas: Condutas 70 verificações, 0 falhas; Exame, cada botão sozinho (2.953), 0 violação.

## v76 — Contagem do cabeçalho na regra do serviço
- Regra (definida pelo usuário, 25/11/2026): **HC** = pacientes da ortopedia no HC; **IC** = interconsultas (outra prestadora), à parte; **Hm** = todos do Materno Infantil, **RN conta**. Cabeçalho **sem** "N Altas" → as altas entram no HC; **com** "N Altas" → o HC fica sem elas.
- A contagem passou para o motor (`SOTCONT.contarIG`) e é a mesma no Atualizador e na conferência da enfermaria. Mesmo registro em 2 linhas (ala + ALTAS) conta 1 paciente.
- Antes: as duas tiravam as altas do HC num cabeçalho sem "N Altas" (no Doc de 25/11 escreveriam 16 HC em vez de 19), e o Atualizador contava 2 vezes quem estava na ala e em ALTAS.
- Paciente manual (PS, CC) continua entrando na contagem, como antes.
- Teste novo `t_cont76`; `t_leitura56` atualizado para a regra.
- **Testes mais rápidos** (só a bateria de testes; o app não muda): a espera fixa (`wait_for_timeout`) termina assim que a página sossega (sem fetch, sem timer curto pendente, tela parada há 200 ms), no máximo o tempo pedido — `SOT_ESPERA_FIXA=1` volta ao modo antigo; os testes mais longos começam primeiro (`tests/.tempos.json`); limite por teste 300 s. `t_sw` e `t_checagem55` (mexem em `dist/`) rodam sozinhos no fim — antes derrubavam testes vizinhos com 404; `t_sinc2` e `t_ocr` deixaram de depender do relógio da máquina; depois de escolher arquivo (PDF/foto) a espera continua inteira. Bateria completa: 445 s → 345 s. O resto é processador (2 núcleos) e o teste de OCR (~100 s).

## v75 — Siglas de cirurgia na conferência da Agenda
- A conferência Agenda × internograma reconhece as siglas e terminações do serviço: **ATQ/ATJ/ATO, PTQ/PTJ, PPQ, RMS, manipulação, biópsia, -ectomia (discectomia…), -plastia, -otomia, reconstrução de LCA**. Antes, "ATQ A DIREITA EM 25/11", "RMS DE PTQ…", "MANIPULAÇÃO DE OMBRO…" e "DISCECTOMIA L5-S1 EM 27/11" davam alarme falso ("cirurgia não está escrita no internograma").
- Conferido no internograma real (só leitura): mudaram exatamente esses 4 alarmes falsos para "confere"; nenhuma outra conferência mudou.

## v74 — Data de internação solta, seção CC, copiar linhas dos ambulatoriais, aviso da Agenda — Data de internação solta na 1ª coluna
- Sem "Dih dd/mm" e sem "Dih N" escritos, a **data sozinha da 1ª coluna é a data de internação** (formato do serviço; ex.: "Sala Amarela / Qpa 17/11 / 24/11 / 1150"). A conferência pede para confirmar ("DIH pela data solta…").
- **Data do trauma** separada da de internação: "Qpa 17/11" e "Em 04/11/2026" = trauma; com "DI 23/10" escrito, a data sozinha (22/10) é a do trauma. A ficha deixa de mostrar a data de internação como data do mecanismo.
- Nos PDFs reais de 15–23/11 isso não ocorre (todos tinham "Dih N"); no Doc de 24/11 afeta só o 1150.
- **Seção CC:** quem está abaixo da faixa CC fica no grupo CC (mesmo com local "UTI?"); linha colada pelo gerador (1ª linha "Dih dd/mm/aaaa", local em branco) é lida certo (DIH 0); "DIH" numa linha e a data na de baixo = internação; marcadores "*VAI OPERAR*", "*AMB INTERNAÇÃO*" reconhecidos.
- **Agenda → "📋 Copiar as N linhas dos ambulatoriais":** um botão no dia copia as linhas de todos os ambulatoriais do dia (uma tabela com N linhas, na ordem do horário) para colar de uma vez no internograma. Cada linha é a mesma do "Copiar linha" (texto não mudou).
- **Aviso da Agenda mais claro:** "não está no internograma" (parecia que o paciente tinha sumido) virou "**cirurgia não está escrita no internograma**"; data diferente mostra a data do internograma ("internograma: 24/11 · 27/11 se não possível").
- "**SE N POSSÍVEL, SEXTA 27/11**" logo abaixo de uma cirurgia = data alternativa dessa cirurgia. A conferência da Agenda considera também datas de até 3 dias atrás ("limpeza em 24/11" agendada para 25/11 = data diferente). Pendências não mudam.
- Testes novos `t_dih74.py`, `t_ambcopia74.py`, `t_agenda74.py`.

## v73 — Leitura do internograma: cabeçalho, formatos, defesas e conferência única — Leitura do internograma: cabeçalho, formatos, defesas e conferência única
- **"Dih N" no motor comum** (`SOTCONT.lerDih/escreverDih`): leitor do Doc, do PDF e Atualizador usam a mesma regra ("Dih 12", "Di: 8", "DIH:1", "dih1").
- **Cabeçalho tolerante** (`SOTCONT.cabecalho`): data sem uma barra ("1711/2026" → 17/11/2026, com aviso; só aceita se houver UMA leitura perto de hoje), ponto/hífen, "20hc"/"HC", "Alta"/"Altas", sem a parte das altas, caracteres invisíveis. No Atualizador, troca só a data e os números. A conferência avisa quando o cabeçalho está com data de ontem ("ainda não atualizado hoje?").
- **PDF em branco** (salvo como imagem, ex.: "Microsoft Print to PDF"): aviso claro, nada é trocado, e o caminho certo (Google Doc / baixar PDF pelo Docs).
- **Formatos de identificação** (`lerIdent`, uma regra só para o Doc e o PDF): nome em várias linhas, vírgulas ("Castro, 35,"), idade grudada ("Mira 51 Anos"), tudo numa linha em maiúsculas ("… 45 ANOS MARÍLIA", "… 8A POMPEIA"), "·", cidade depois do Dih/registro, cidade em 2 linhas ("Campos Novos / Paulista"). Corrige: cidade cortada no PDF ("Marili"), classificação lida como cidade ("Rádio").
- **Ficha abreviada** "NOME / registro / leito" (coluna do nome): registro e leito reconhecidos (avisa "leito escrito na coluna do nome").
- **Defesas contra mistura de pacientes:** (1) PDF: as **bordas horizontais** da tabela separam as fichas (sublinhado curto não conta); (2) **assinatura de mistura** (2 registros / 2 "Dih" / 2 datas de internação / 2 leitos na mesma ficha) → **avisa, nunca separa no chute**; (3) ficha com poucos dados → avisa (nunca descarta: pode ser paciente real).
- **Conferência única** (`conferenciaIG`): cabeçalho e contagem, fichas para conferir, paciente em mais de um lugar, contadores, DIH e dados faltando — a mesma lista na faixa da tela de leitos, em Ajustes e no Atualizador (no Atualizador, na data do próprio Doc).
- **Validação local nos PDFs reais de 15–23/11 (fora do repositório):** 193 → 194 fichas (a ficha abreviada de 22/11 separada pela borda), nenhuma perdida; cabeçalho de 17/11 passou a ser lido; ficha mista de 20/11 avisada; 13 cidades corrigidas; demais campos idênticos.
- Teste novo `t_v73.py` (16 conferências, PDF fictício gerado por `fixtures/gera_ig73.py`).

## v72 — Leitura por bloco (motor comum: enfermaria, Atualizador, Agenda, mapa) — Leitura por bloco (motor comum: enfermaria, Atualizador, Agenda, mapa)
- **O contador sem data procura a data no seu bloco**: as linhas de baixo até linha vazia, "-", outro contador, rótulo (Ap:, Muc:, Ass…) ou "Pot/Po/Pós-op" (outro item). Ex.: "25 D Fx Acetábulo… / Fx Púbico… 30/10/2026", "33 D Fratura Luxação Cervical / … / Acidente Automobilístico 22/10/2026", lista longa de fraturas terminando em "Queda… (24/09)".
- O bloco é uma coisa só: a data do bloco vale como a da própria linha (trava ±10) e o app **avisa quando o número escrito está atrasado** ("escrito 19, pela data seria 20").
- **PO nunca pega a data de trauma/fratura** (a data da cirurgia é outra).
- **"N d" sem data no bloco usa a data do trauma da 1ª coluna**, com trava estrita: ±1 se a data está na linha do trauma; **exata** se a data está sozinha na linha de baixo (pode ser a de internação). A data de internação ("Dih/DI…") nunca entra.
- "Pó" (com acento) é PO; "Qda"/"Qpa" contam como trauma.
- Conferência da enfermaria e Agenda usam a mesma leitura; o rótulo da data de internação passou a morar no motor (um lugar só). O Atualizador não tem mais peça própria de juntar linhas.
- **Validação local nos internogramas reais de 16–23/11 (fora do repositório):** contadores pela data 178 → 235 de 258, nenhum perdido; 3 casos em que a equipe corrigiu no dia seguinte exatamente para a data do bloco. No Doc de 24/11: 28 → 31 de 33.
- Testes novos: `t_bloco72.py` (31 casos), `t_atualizador72.py` (sistema).

## v71 — Leitura refinada (vale para a enfermaria e o Atualizador) — Leitura refinada (vale para a enfermaria e o Atualizador)
- **Data de internação com qualquer rótulo:** "DI 23/10", "Di", "D.I.", "Data de internação:", "Internação", "Internou em" (antes só "Dih dd/mm"). Ex.: leito com "DI 23/10" passa a contar o DIH pela data.
- **Data no fim de linha longa:** "34 Po Rms … Quadril Esquerdo (21/10/2026)" agora conta pela data (antes só olhava 90 caracteres). A trava de ±10 dias continua.
- **Atualizador:** avisa quando há uma data solta na 1ª coluna que não bate com o "Dih N" escrito ("essa data é a da internação?").
- Teste novo `t_leitura71.py`.

## v70 — Atualizador: paciente repetido · seção visível — Atualizador: paciente repetido · seção sempre visível
- **Mesmo paciente em 2 lugares** (ex.: na ala e em ALTAS, mesmo registro): os números são trocados em **todas** as linhas dele (nunca a mesma troca duas vezes) e aparece o aviso em "Para você resolver" com as seções. Ala + ALTAS é o normal até a alta ser certa (aí sai da ala). **O Atualizador não tira nem move pacientes: só atualiza números.**
- Cada paciente aparece como **leito · seção · nome** (a seção vem do leitor do app).
- Mensagem de erro corrigida: o ensaio não dizia mais "a cópia foi criada" quando nenhuma cópia foi criada.
- CLAUDE.md: regra fixa para conferir o internograma real (só pelo leitor do app, duas vias, dizer a fonte).
- Teste novo `t_atualizador70.py`.

## v69 — Atualizador lê o Doc direto · compara os dois documentos de verdade — Atualizador lê o Doc direto · compara os dois documentos de verdade
- **Lê o internograma direto do Google Doc** na hora (o mesmo leitor do app), em vez do importado no app — o que ele calcula e o que ele troca vêm do mesmo lugar. Sem internet/sem login: usa o importado e avisa.
- **Comparar lado a lado de verdade:** lê o original e a cópia no Google e mostra, trecho por trecho, o que mudou (só o que mudou / tudo). Avisa em vermelho se mudou algo que não é número. Dica do "Ferramentas → Comparar documentos" do Google Docs.
- **Cabeçalho:** troca só a data e os números; a escrita fica como está ("20hc", "2 Alta").
- **De onde partir:** sugere "em dia até" pela data do cabeçalho do Doc (você confirma ou troca).
- **🔎 Ensaio:** confere no Doc quantas trocas entrariam e quais ficariam à mão — sem criar nem mudar nada.
- Acha os textos mesmo com espaços duplos / Shift+Enter no Doc; só troca quando o texto aparece uma única vez na célula.
- Testes: `t_atualizador69.py` (novo); Docs simulado agora aplica as trocas na cópia.

## v68 — Atualizador: cópia atualizada no Drive · comparar lado a lado — Atualizador: cópia atualizada no Drive · comparar lado a lado
- **📄 Criar cópia atualizada no Drive:** o Atualizador faz uma cópia idêntica do internograma (Drive da conta do app) e troca **só os números** na cópia, pintando cada troca (amarelo = pela data · laranja = confira). Mostra o link e o que não achou ("troque à mão"). O app nunca altera o internograma que ele lê (trava no código).
- **↔ Comparar lado a lado:** para cada paciente, original (número antigo riscado) × atualizado (número novo marcado), com links para abrir o original e a cópia.
- Pode precisar ligar a "Google Docs API" no projeto do Google do app (configuração única) — o app avisa se for o caso.
- Teste novo `t_copia68.py` (Google Docs simulado, dados fictícios).

## v67 — Atualizador de Internograma (protótipo) · correções da v66 — Atualizador de Internograma (protótipo) · correções da v66
- **Novo no OrthoHub: Atualizador de Internograma (protótipo).** Lê o internograma já importado no app e mostra, paciente por paciente, **só os números** que mudam hoje (DIH, dias de fratura/queda/déficit, PO, POI → 1 PO) — pela data quando existe; sem data, "+1 dia" marcado para conferir —, o **cabeçalho já contado** e uma lista "para você resolver" (seção Altas, alta prevista hoje, chip "Arquivo" esquecido, exames do dia). Botões "Copiar" e "feito". Não altera o Google Docs.
- **Contadores (correção da v66):** a data só vale se estiver logo depois do contador e der um número plausível (acabou o "672º PO" vindo da linha vizinha no PDF); aceita "12-11-2026".
- **Exames (correção da v66):** a data é o **dia da coleta** — "25/11: solicitado" = colhe 25/11. "Solicitado" sem data vira só informação (urgência hoje ou rotina amanhã?).
- Convenção oficial registrada no SPEC: dia do evento = 0 (DIH 0, 0d, POI).
- Testes novos `t_atualizador67.py`; `t_cont66.py` atualizado.

## v66 — contadores pela data · pedido de exames
- **Motor único de contadores** (`sot-contadores.js`): "N PO", "POI", "N d" (fratura, queda, déficit) calculados pela data da própria linha; sem data, soma os dias e marca para conferir.
- **Conferência do internograma:** novo aviso quando o número escrito à mão não bate com a data (ex.: "51d queda … 27/09" → pela data são 58 dias). No internograma real de 24/11 achou exatamente os contadores errados.
- **Mapa cirúrgico e linha de dados:** Dx e cirurgias prévias já saem com o número do **dia da cirurgia** (mapa de 25/11: "15 Po … (09/11)" → "16 Po"; "POI" → "1 PO"; "25 D Fx" sem data → "26 D Fx" com "?" para conferir). A etiqueta "· N d / · Nº PO" só aparece quando o texto não tem contador próprio (ex.: ambulatoriais) — nunca dois números.
- **Agenda:** painel "Dados do internograma" mostra os contadores e o DIH no dia da cirurgia.
- **Exames** (rotina = colhe amanhã às 6h; urgência = hoje): "26/11 Solicitar" → no dia 25, pendência "Pedir exames na rotina hoje (colhe 26/11 às 6h)"; no dia 26 sem resultado → aviso. "Solicitado 23/11" sem resultado de 24/11 → aviso "resultado não lançado". Ficha mostra o último exame. Sem regra geral de 48 h por enquanto (fica para o Painel da manhã).
- Teste novo `t_cont66.py` (dados fictícios).

## v65 — programação pós-operatória
- O app lê a programação escrita no Orienta/Condutas de quem tem cirurgia contável (POI / N PO).
- **Vira pendência só o que é tarefa:** "Alta prevista hoje" (quando "alta no N PO" ou "alta dia dd/mm" cai hoje) e, quando a programação diz "alta ao sair da UTI" e o paciente saiu da UTI, "Saiu da UTI: alta pela programação — passar para ALTAS". "Cobrar RX POI" continua como antes (regra geral).
- **Só informação na ficha** (bloco "📋 Programação pós-op"): carga, antibiótico, anticoagulante (com "até ~dd/mm" quando há "N dias"), imobilização, retorno, curativo. Frases de discussão não entram.
- **Alta que passou do dia:** sem alerta; etiqueta cinza "alta prevista passou?" e, na ficha, "a programação ainda vale?" com o botão **não vale mais** (some para aquele paciente, em todos os aparelhos).
- **Saiu da UTI:** etiqueta "↪ saiu da UTI" no card por 3 dias (até o paciente ir para a seção ALTAS), com de onde → para onde na ficha.
- Teste novo `t_posop65.py` (dados fictícios); conferido também no internograma real de 24/11 (só leitura).

## v64 — Relatório sem internet · fonte guardada · testes sem dados reais
- **Relatório (OrthoHub):** passa a ser guardado no celular em segundo plano, como os outros programas; abre sem internet desde a primeira vez (custo: ~870 KB baixados uma vez a cada versão).
- **Cópia da fonte:** junto com o app vai `sot-fonte-v64.zip` (código, testes, geração) para guardar no Drive.
- **Testes sem dados reais:** o internograma de 11/11 usado nos testes e os nomes/registros dos testes de identificação, agenda e mapa foram trocados por fictícios. Os testes de leitura de fotos reais continuam só no ambiente de trabalho (decisão do usuário).

## v63 — faixa de tarefas no card
- Cada paciente da aba Leitos ganha a faixa **Visita · Evolução · Prescrição**: um toque marca, outro desmarca (vale para o dia; sincroniza entre aparelhos).
- **Evolução:** marcada sozinha quando a evolução é feita no app; pode ser marcada à mão quando o paciente foi evoluído direto no sistema do hospital. Na aba Evoluções, os marcados à mão aparecem em "Marcados como evoluídos (fora do app)" e saem de "falta evoluir".
- **Contadores e filtros** na aba Leitos: visitados / evoluídos / prescritos; "Falta visitar", "Falta evoluir", "Falta prescrever". O topo do app passa a mostrar também os prescritos.
- **Modo compacto:** quadradinhos V E P no lugar de "✓" e "E".
- A etiqueta "evoluído ✓" sai do card (a faixa já mostra).
- Teste novo `t_tarefas63.py` (dados fictícios).

## v62 — leitura do pós-operatório no internograma
- **PO lido em mais formatos:** data sem ano — "1 PO … (23/11)" ou "… 21/11" no fim da linha —, "25d Po", "3 DPO", parêntese não fechado. "1/3 distal" no meio do texto não vira data. Cada linha da Causa é lida separadamente. No internograma de 24/11, 4 dos 15 operados ficavam sem PO; agora todos são lidos.
- **PO sem data** ("6 Po Revisão De Atq"): usa o número escrito e mostra aviso na conferência pedindo a data da cirurgia.
- **"Operado" só nesta internação:** "Pot" com data anterior à internação (ex.: cirurgia de 2021) não marca mais o paciente como pós-operatório (ferida operatória e dreno na visita e na folha).
- **Pré-op não continua depois de operado:** se o internograma já mostra POI/PO da cirurgia marcada, sai o alerta vermelho "CX HOJE: checar jejum e heparina" e a proposta cirúrgica (Hb > 10); a ficha mostra "✓ Operado" e avisa que o bloco de pré-op ainda está escrito.
- Teste novo `t_po62.py` (dados fictícios).

## v61 — tela de bloqueio na paleta do serviço
- A tela da senha (abertura do app) passa para a paleta A: fundo azul-marinho, botão Entrar azul. Funcionamento da senha inalterado (testado: senha errada continua bloqueando).

## v60 — Descrição Cirúrgica nova (do artefato)
- `hub/desccir.html` substituído pela versão atualizada no artefato "Descrição Cirúrgica": **142 procedimentos** (eram 61; 81 novos, nenhum removido), vários procedimentos na mesma cirurgia, OPME com catálogo, material para exame, explante, estado neurovascular, controle de danos e verificação de coerência.
- Ajustes na integração: "tornozelo tornozelo" (tenorrafia do pé) corrigido; botões **Baixar .txt** e **Imprimir** continuam aparecendo dentro do app (o artefato os esconde em qualquer moldura).
- Rascunhos: a versão nova usa outra chave de armazenamento (`orthohub_descricao_v3`); os rascunhos da versão anterior ficam no aparelho, mas não aparecem na nova.
- Teste novo `t_desccir60.py`.
- Regra registrada: o SOT APP daqui é o oficial; artefatos e outras conversas são rascunho e teste (SPEC 1.1, CLAUDE.md).

## v59 — respiração e hemodinâmica na visita · paleta do serviço
- **Visita:** Respiratório ganha **IOT / ventilação mecânica**; campo novo **Hemodinâmica** (estável, sem DVA · em uso de DVA, com espaço para droga/dose). Os dois entram nos alertas da visita e no resumo.
- **Folha de visita impressa:** grupos "Respir." (ar amb. · O2 · IOT · dispneia) e "Hemodin." (estável s/ DVA · com DVA); a leitura da foto grava na visita.
- **Evolução:** "em IOT"; "hemodinamicamente estável sem drogas vasoativas"; "em uso de DVA (droga)" — troca a frase da evolução anterior ou acrescenta quando não existe.
- **Paleta A (tons do serviço):** cabeçalho azul-marinho #13365C, ações em azul #1F6FCE, destaques em ciano, fundo #EDF1F6; Evolução em ciano; verde/laranja/vermelho mantêm o significado. Modo escuro correspondente. Todos os programas do OrthoHub passam para o mesmo azul (claro e escuro). Barra do celular em marinho.
- **Leitura da folha — bolinhas (EVA e força):** um pingo de caneta no centro podia valer como marca. Agora a bolinha só conta quando há tinta também na "coroa" (X, ✓ e rabisco passam por ela; o pingo não); senão vira dúvida para confirmar. Testado com 7 sorteios de fotos simuladas, inclusive um caso que falhava antes.
- Teste novo `t_resp59.py`.

## v58 — exemplo do Mapa Cirúrgico fictício
- O exemplo embutido no `hub/mapa.html` (aparece fora do app ou em "Restaurar exemplo") tinha dados que pareciam de pacientes reais. Trocado por 10 pacientes fictícios no mesmo formato (nomes, prontuários, leitos e detalhes clínicos identificáveis alterados).
- Prontuário de exemplo num comentário do `amb/amb.js` trocado por número fictício.
- Nenhuma mudança de funcionamento.

## v57 — leitura do internograma mais tolerante a formatação
- **"Nome, 77A, Cidade"** na mesma célula (também "Nome, 35, Cidade" e com quebra de linha depois da vírgula): nome, idade e origem separados. Antes aparecia "Sem idade" + "Nome incompleto ou com números".
- **Data de internação solta** na 1ª coluna ("22/11/26", "21/11"): passa a valer como data de internação **só quando bate com o "Dih N" escrito** (±1 dia). Se não bater, nada muda.
- **Só "Dih N", sem data:** o card mostra o DIH escrito (andando com a data do internograma) e o aviso vira "Data de internação não escrita no internograma (só DIH N)".
- Formato padrão ("Dih dd/mm/aaaa", idade em linha própria): sem mudança. Teste novo `t_ig57`.
- **PDF:** bordas das colunas lidas das linhas da própria tabela no PDF (antes: posições fixas de um modelo antigo — com a largura das colunas mudada, a Causa caía dentro do Nome). Sem as 7 bordas, usa as posições antigas.
- **Cabeçalho** aceito também **sem** "/ N Altas" (antes a data do internograma e a contagem se perdiam). Sem altas no cabeçalho, a conferência compara HC/IC/Hm com os lidos que não são alta.
- Mais formatos de nome: "Nome 52a , Cidade", "Nome , 37 A", "DIH:" vazio; no PDF, "Nome, 35, Cidade, Dih 2, registro" numa linha só. Data "05/11 (Pnm)" aceita (conferida com o DIH).
- Conferido com o internograma real de 23/11/2026 (só aqui, fora dos testes): no PDF, nome, idade e registro dos 26 pacientes batem com o Doc.
- Testes com dados **fictícios**: `t_ig57` (anonimizado) e `t_leitura56` (PDF gerado por `tests/fixtures/gera_ig56.py`).


## v56 — documentação criada
- Criados `SPEC.md` (especificação técnica do app inteiro, substitui o `ESTRUTURA.md`), `CLAUDE.md` (regras de trabalho), `PLANO.md` (situação e próximas etapas) e este `CHANGELOG.md`.
- Nenhuma mudança de código nesta etapa.
- Testes antigos `t_amb14` e `t_jose` (só exibiam resultados, sem conferir) movidos para `tests/legado/`: a bateria inteira passa sem exceções.

---

## Histórico anterior (resumo, reconstruído a partir do código e das entregas)

- **v56** — Proteção caso `sot-escala.js` não carregue (Retornos e Pós-Op avisam na tela); teste de casos de borda (`t_checagem55`).
- **v55** — Escala única `sot-escala.js` (uma linha por pessoa, `id` fixo; Equipe Mão e Equipe Tumor; sem Equipe Coluna; Gustavo Reinas coluna e trauma). Retornos, Novo Paciente e Pós-Op passam a ler dela. Retornos: assistente de outro dia com alerta. Condutas (PS) novo integrado.
- **v54** — Prontuário ao lado do nome nas listas (toque copia). Nomes completos dos assistentes. Condutas Pós-Operatórias atualizadas (23/11/2026).
- **v52–v53** — Folha de visita impressa: impressão A4 com o internograma de cada paciente, leitura da foto, revisão e gravação na visita. Novos campos da visita: amplitude de movimento e esfíncteres.
- **v51** — Nova camada visual (IBM Plex, ícones SVG), busca e modo compacto por aba, tela larga lado a lado, atalhos de teclado, avisos recolhíveis, aba "Internograma" renomeada para "Ajustes". Armazenamento em IndexedDB quando o aparelho enche. Retenção de backups. "Quem saiu do internograma" igual em todos os aparelhos.
- **v49–v50** — Sincronização mais rápida e tolerante (tempo-limite, novas tentativas, envio em paralelo, fila de fotos); correção do "Sair" que não terminava; limpeza do Drive.
- **Até v48** — Construção do app: internograma, visita, pendências, evoluções, agenda, mapa cirúrgico, AMB Internação, OrthoHub e motores compartilhados.
