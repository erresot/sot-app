# SOT APP — Especificação (SPEC)

> Documento técnico do app inteiro. Substitui o antigo `ESTRUTURA.md`.
> Versão descrita: **v98** (29/11/2026). Ao mudar o app, atualize este arquivo, o `PLANO.md` e o `CHANGELOG.md`.

---

## 1. Objetivo

Agilizar o trabalho diário do **Serviço de Ortopedia e Traumatologia (SOT) do HCFAMEMA (Marília-SP)**, reunindo num só app instalável:

- a **enfermaria**: internograma, visita beira-leito, pendências, evoluções, agenda cirúrgica e mapa cirúrgico;
- o **OrthoHub**: programas que geram textos no padrão do serviço para o pronto-socorro, o ambulatório e o centro cirúrgico.

O app **não substitui o prontuário**. Ele monta o texto, que o médico confere e cola no sistema do hospital.

## 1.1 Versão oficial
- **O SOT APP (fonte em `src/`, mantida na conversa que gera os pacotes) é a única versão oficial.**
- Artefatos, outras conversas e projetos são **rascunho e teste**. O que vier de lá é revisado criticamente e integrado aqui; nada daqui é substituído automaticamente por uma versão externa.

## 2. Usuários e contexto

- **Quem usa:** residentes de ortopedia do serviço, hoje **cerca de 4 usuários**, com tendência a crescer.
- **Onde:** no celular (principalmente) e no computador do hospital. Rede instável: o app precisa funcionar **sem internet**.
- **Conta:** os aparelhos entram com a **conta Google da equipe** (definida em `config.js`). Os dados compartilhados ficam no Drive dessa conta.
- **Acesso:** senha do app (só o hash PBKDF2 fica no código). Sessão de 15 min sem uso; depois pede a senha de novo.
- **Situação:** todos os programas estão **em uso e em teste diário** (procurando bugs no uso real).

## 3. Entradas e saídas

| Entrada | De onde vem | Usada em |
|---|---|---|
| Internograma | Google Doc "Internograma HCI" (`config.js → DOC_ID`) ou PDF exportado dele | Leitos, Pendências, folha de visita, Agenda |
| Agenda cirúrgica | Google Agenda da conta da equipe (só leitura) | Agenda, Mapa, AMB Internação |
| Marcações da visita | toques na ficha ou foto da folha de visita impressa | Visita, evolução |
| Fotos | câmera do aparelho (radiografias, pele, folha de visita, laudos) | Ficha do paciente |
| Textos colados | anamnese do PS, exames laboratoriais, evolução anterior | Novo Paciente, Exames Updater, evolução, Condutas |

| Saída | Para onde vai |
|---|---|
| Textos no padrão do serviço (evolução, condutas, retorno, relatório, descrição cirúrgica, pós-op, avaliação) | copiados e colados pelo médico no prontuário / WhatsApp |
| Linha nova do internograma | copiada para o Google Doc |
| Mapa cirúrgico | impressão, WhatsApp, arquivo no Drive |
| Folha de visita impressa | PDF A4 para imprimir |
| Estado compartilhado | Drive da equipe (pasta `config.js → PASTA`) |

## 4. Funções existentes

### 4.1 Enfermaria (`index.html`), com 5 abas

| Aba | O que faz | Situação |
|---|---|---|
| **Leitos** | Lista de pacientes do internograma (busca, modo normal/compacto, prontuário ao lado do nome: toque copia). Ficha: visita beira-leito por toques, fotos, pré-operatório, pedido de avaliação, notas. Folha de visita: imprimir (deitada ou em pé para prancheta — v133) e ler a foto. **Visita geral (v136, `52-visita-geral.js`):** visita com os chefes — lista + paciente com o texto completo das 6 colunas (`p.bruto`), pendências e abas Raio X/Pele/Laudos (fotos da ficha); "visto" local do dia (`sot-vg`); impresso deitado/em pé com anotações pautadas (só à mão). | Funciona. Leitura da folha: **falta teste real** (só testada com fotos simuladas). |
| **Pendências** | Tarefas do dia por paciente, marcáveis, sincronizadas. | Funciona |
| **Evoluções** | Atualizador de evolução diária embutido (`evo.html`): parte da evolução anterior + visita do dia. | Funciona |
| **Agenda** | Lê o Google Agenda, padroniza os eventos e confere com o internograma (dupla checagem). Abre o **Mapa Cirúrgico** do dia (`hub/mapa.html`). Pacientes da agenda fora do internograma. Alerta de "segurar alta". Laudos por OCR. AMB Internação. | Funciona |
| **Ajustes** | Importar internograma (Doc ou PDF), conferência da contagem, quem saiu do internograma (igual em todos os aparelhos), backup em arquivo, exemplo fictício, tema claro/escuro. | Funciona |

Outros comportamentos:
- **Divisão (29/11, v96):** o Atualizador cuida só de DIH, dias das coisas e cabeçalho; avisos de exames ficam só na Enfermaria (pendências/marcador do paciente).
- **Atualizador de Internograma (v67, `hub/atualizador.html`, protótipo):** lê `S.pacientes[].bruto` do app (Doc: linhas por quebra; PDF: " / "), calcula para o dia escolhido só os números (DIH pela data de internação quando há; contadores da Causa pelo `sot-contadores.js`, procurando a data até 2 linhas abaixo), cabeçalho pela `contagem()`, e lista o que só a pessoa resolve. Referência sem data = "números em dia até ontem/hoje/anteontem" (escolha na tela). Só leitura do internograma. **v68:** "Criar cópia atualizada" — `SYNC.copiarInternograma` (Drive files.copy) + `SYNC.docLer`/`docAlterar` (Docs API, writeControl pela revisão lida) trocam só os números na cópia, pintados; `docAlterar` recusa `CFG.DOC_ID`. **v69:** fonte = Doc exportado na hora (`SYNC.exportarDoc` + `parseTabelaHTML`, sem aplicar no app); fallback = importado. "Comparar lado a lado" lê os dois documentos (`SYNC.docLer`) e compara palavra por palavra, marcando mudança que não é número. Cabeçalho: só data e números. Referência sugerida pela data do cabeçalho. "Ensaio" = só leitura. **v70:** registro repetido (ex.: ala + ALTAS) → números listados uma vez e trocados em todas as linhas do registro (trocas sem repetição); aviso com as seções (ala + ALTAS = normal até a alta ser certa). O Atualizador nunca tira nem move pacientes. **v71:** usa o mesmo leitor da enfermaria (`parseTabelaHTML`/`classificar`/`dihResolver`) e o mesmo motor de contadores (`SOTCONT`); data de internação aceita os rótulos Dih/DI/D.I./Data de internação/Internação/Internou (`RE_DIH_DATA`); data entre parênteses no fim da linha vale mesmo após 90 caracteres. **v72 — leitura por bloco (`SOTCONT.analisar`/`atualizarLinhas`):** contador sem data na linha procura no bloco (até linha vazia, "-", outro contador, rótulo ou Pot/Po/Pós-op; máx. 12 linhas; PO não atravessa trauma/fratura) — vale como a da linha (±10, nota de atraso); "N d" sem data no bloco usa o mecanismo da 1ª coluna (±1 na linha do trauma; exata se a data está sozinha abaixo); data de internação nunca. Conferência, Atualizador e Agenda usam o mesmo motor. **v73:** motor também lê "Dih N" (`lerDih`) e o cabeçalho (`cabecalho`, tolerante; data sem barra só com leitura única perto de hoje). Identificação nome/idade/cidade por `lerIdent` (Doc e PDF). Defesas: bordas horizontais do PDF separam fichas; `defesaFicha` avisa mistura (2 registros/Dih/datas/leitos) e ficha com poucos dados — nunca separa nem descarta sozinho. PDF sem texto → aviso, nada trocado. `conferenciaIG()` = todos os avisos agrupados (faixa dos leitos, Ajustes, Atualizador). **v74:** `dihResolver` — sem Dih escrito, a data solta da 1ª coluna é a internação (`dihFonte = 'solta'`, conferência pede confirmação); `dataTrauma` = data do mecanismo / "Em dd/mm" / data solta quando a internação está escrita. Rótulo = leito · seção · nome. Usa as permissões que o app já tem (drive.readonly para copiar; drive.file para editar a cópia que ele criou).
- **Evoluir · Montar evolução de enfermaria (v89, `evo/montar-enf.js` + motor `sot-enf.js`):** 1ª evolução do internado na ordem cabeçalho (POI colado ou motivo) → HMA → AP (ficha do PS pelo prontuário) → nossa evolução → EXAME FISICO → demais → programação do POI com ASS; reconhece a evolução do POI colada; ASS do POI = dono sugerido (`S.donoSug`).
- **Material externo no exame físico (v90, motor `sot-mat.js`):** FK · Fixador externo · Fixador externo circular · Ilizarov · Fixador de Colles · Fixador de Suzuki · Tração esquelética · Tração cutânea; onde; transarticular "DE JOELHO ESQUERDO" ou "COXA ESQUERDA > PERNA ESQUERDA" (só fixador externo); estado e pertuitos com as frases do Evoluir; tração sem peso e sem "férula de Braun". Usado no Montar evolução de enfermaria (linha própria no EXAME FISICO), no Exame do PS (bloco por segmento) e no molde do retorno (material do exame do PS vira linha do segmento). O Evoluir reconhece estável/instável depois de FIXADOR/ILIZAROV, conexões, fio e lesões de pele.
- **Molde / 1ª evolução (v90):** HMA sem "AVALIO PACIENTE NO PS ORTOPEDIA." e sem "HOJE" (`SOTFICHA.hmaMolde`); radiografia e realizados com a data do atendimento no PS (1º evento no Atendimento; 1ª ficha copiada no mini-kanban no Montar evolução); no Montar evolução, grupos de exame a mais pela cirurgia (MMII: panturrilhas, pulsos; coluna: sensibilidade, motricidade; artroplastia: Portovac; enxerto; retalho; imobilização) e material externo já aberto quando a cirurgia o cita.
- **Redução de luxação no PS (v91):** articulações glenoumeral ant./post., esternoclavicular, cotovelo, cabeça do rádio (pronação dolorosa), radioulnar distal, perilunar, carpometacarpal, MCF, IF da mão, quadril, ATQ, joelho, patela, fratura-luxação de tornozelo, talocrural, subtalar, talonavicular, tarsometatarsal (Lisfranc), MTF, IF do pé, outra. LAC não (cirurgia eletiva). Manobra pode ser "não descrever". Sem sucesso: "REALIZADA TENTATIVA DE REDUÇÃO INCRUENTA DE … SEM SUCESSO"; desfecho internação de urgência e conduta "REDUÇÃO DE <LUXAÇÃO> EM CENTRO CIRÚRGICO NA URGÊNCIA".
- **Mini-kanban do PS (v88, `hub/kanban.html` + motor `sot-kanban.js`, Drive `kanban.json`):** faixa A atender + 4 colunas (exames/medicação/reavaliação · conduta/procedimento/CROSS · interconsulta · coluna); chave = prontuário (não duplica); ordem gravidade → entrada; avisos parado (2 h/1 h/1 h), 8h+, 24h+; só sai quando o médico tira; histórico 21 dias (atendimento anterior). Opcional. Atendimento (v89): idade única (vai ao Exame e ao Condutas), um "Novo paciente" no topo, repetidos dos programas escondidos só ali, Anamnese só PS, aviso de lado diferente, MUC do Condutas só para ler quando veio da Anamnese. Atendimento: caixa "Pôr no mini-kanban" (desmarcada) — copiar cria/move o cartão pela conduta e o em tempo final tira; no cartão, "Atender" / "Continuar" abrem o Atendimento. "Print do hospital": cartões achados pela cor, lidos pelo leitor local (nome, P, FAA, entrada), conferidos antes de entrar na faixa A atender; aba escolhida = origem.
- **Motor da ficha do PS (v80, `sot-ficha.js`):** `SOTFICHA.escrever(momento)` monta um momento da ficha em blocos (`# PS ORTOPEDIA #`/`# INTERCONSULTA ORTOPEDIA #` ou `# EM TEMPO #`, `# HMA`, `# AP`, `# EF`, resultados, `REALIZADO:`, `# CONDUTA` com `DISCUTIDO E ORIENTADO POR …` na 1ª linha, `ASS DR X` só no final; separador `---`). `SOTFICHA.ler(texto)` separa os momentos pelo `# EM TEMPO #` e devolve cada bloco (lê também `#CONDUTA`, `CD:`, anamnese sem `# HMA` e `EXAME FÍSICO ORTOPÉDICO`; AP também pelo `sot-campos.js`; linhas sem bloco em `outros`). `pendencias`/`coluna` dão as etiquetas e a coluna do mini-kanban. Ainda não é usado por nenhum programa.
- **Moldes do evoluidor (v86, `sot-moldes.js`):** localStorage `sot-moldes-v1` = lista {id, em, criado, pac, tipo enf|amb, titulo, txt, apagado?}; junta pelo id (vale `em` mais novo; apagar = lápide); some em 30 dias (lápide em 45). Atendimento grava (`SOTFICHA.molde`); evoluidor lista/usa/apaga; o app (`49-moldes.js`) junta com o Drive em `moldes.json` (`SYNC.moldesTrocar`) ao abrir, ao voltar a internet e quando avisado por postMessage `{src:'molde',type:'molde-sinc'}`.
- **Contadores pela data (v66, `sot-contadores.js`):** um motor para PO/POI/N d. Conferência (aviso "Contador: …"), mapa e linha de dados no dia da cirurgia (`31-mapa.js`), painel da Agenda. Com data → pela data; sem data → +dias desde o internograma e dúvida.
- **Pedido de exames (v66, `js/app/26-exames-pedido.js`):** "dd/mm Solicitar" (pedir na véspera, rotina) e "Solicitado dd/mm" (coleta no dia seguinte). Pendência só para "pedir na rotina hoje"; o resto é aviso.
- **Programação pós-op (v65, `js/app/25-posop-prog.js`):** lida do Orienta/Condutas de quem tem PO contável. Pendência automática só para "alta prevista hoje" e "saiu da UTI + alta ao sair da UTI"; carga, ATB, anticoagulante (até ~data), imobilização, retorno e curativo são só informação na ficha. Alta que passou: etiqueta cinza + "não vale mais" (lápide `§alta|…` em `S.pendDel`, sincronizada). Saída da UTI pelo histórico de lugares (`S.idents[id].hist`), por 3 dias.
- **Faixa de tarefas do card (v63):** Visita · Evolução · Prescrição, um toque marca/desmarca no dia (`S.v[id]._ok`, `_evo`, `_presc`; sincroniza campo a campo). Evolução feita no app aparece marcada sozinha e não é desmarcada pela faixa; a marcação à mão serve para quem evoluiu no sistema do hospital. Contadores (visitados/evoluídos/prescritos) e filtros "Falta visitar / evoluir / prescrever" na aba Leitos; no modo compacto, quadradinhos V E P. No dia seguinte tudo começa desmarcado.
- **Visão em tela larga** (≥ 1100 px): lista e ficha lado a lado.
- **Atalhos de teclado:** `/` busca · `1–5` abas · `↓/J` `↑/K` navegar · `V` visita · `E` evolução · `Esc` fecha · `?` ajuda.
- **Sincronização:** tudo é salvo primeiro no aparelho e enviado ao Drive quando há rede. A visita é mesclada **campo a campo** pelo horário de cada marcação (dois residentes podem editar o mesmo paciente).
- **Backup diário** no Drive, com retenção (14 dias: o mais novo de cada dia; antes disso: um por mês).

### 4.2 OrthoHub (`hub/`), com 15 programas

| Grupo | Programa | Arquivo | O que faz |
|---|---|---|---|
| Enfermaria | Atualizador de Internograma (v67) | `atualizador.html` | Números do dia (DIH, dias de fratura/queda/déficit, PO, POI → 1 PO) e cabeçalho; "Para você resolver"; cópia no Drive e comparação. Só lê o internograma oficial |
| Pronto-socorro | Mini-kanban PS (v88) | `kanban.html` | Quadro da equipe no PS (opcional), sincronizado pelo Drive; print do kanban do hospital |
| | Atendimento (v81) | `atendimento.html` | 1º momento (Anamnese → Exame → Conduta) e Em tempo (Anterior → Exame → Conduta) numa tela; cada passo é o programa de hoje aberto dentro dela (os "Copiar" de dentro ficam escondidos). Ficha montada pelo `sot-ficha.js` e copiada com um botão. O dado desce: região/lado da Anamnese (`window.__anamnese.estado()`) → Condutas (`window.__condutas.aplicar`) e Exame (`go`); NV alterado → REAVALIAÇÃO SERIADA; exposição óssea → VAT, ANTIBIOTICOTERAPIA, ORIENTO JEJUM, seriada; Gustilo fora da ficha. Em tempo: cola a ficha anterior, `SOTFICHA.ler`/`regioes`/`pendencias` preparam o Condutas (intermediário) e o Exame; "Ao reavaliar" (plena/parcial/nega); `# EF` só se o exame mudou. Os três programas sozinhos geram o texto de antes. **v104:** barra de teclas e combos (`teclas-ps.js`): 1º momento e Em tempo por teclas, ⌫ desfaz, `/` 16 combos; liga sozinha só em tela larga, botão "⌨ Teclas". **v105:** fila de teclas (digitar rápido não perde tecla), tecla segurada não repete. **v106:** no celular é folha embaixo (X / arrastar para baixo fecham), nunca abre sozinha. **v109:** 25 combos, ajustes clínicos (exposta F/O/A; tíbia/tornozelo/supra/joelho/Bennett: internação, eletiva ou conservador; entorse B/R/A; coluna sem crioterapia). **v108:** 24 combos (coluna: fratura no RX ou suspeita → TC primeiro; Bennett → spica 4/6 sem ou cirurgia; cervical com suspeita/alarme → colar Philadelphia nas Condutas); imobilização com o tempo do serviço (tabela no CHANGELOG v108); onde "depende" pergunta o tempo (4/6/8 sem, 90/120 d). |
| | Anamnese | `anamnese.html` | História por toques: chamado, mecanismo, evolução, dor no boneco 3D (só PS desde a v94) |
| | Exame Físico | `exame.html` | Exame por segmento: "tudo normal" e marcar só o alterado. **v109:** força padronizada só na coluna (por raiz); nos membros o normal é ADM, mobilidade, neurovascular e TEC **v110:** caixa "Mapa dos dermátomos" (Keegan e Garrett, `hub/dermatomos.js`) na coluna: tocar marca a sensibilidade na tabela de raízes |
| | Condutas (PS) | `condutas.html` | Conduta inicial, "em tempo" intermediário e final, completo; procedimentos, imobilização, retorno, alta/internação |
| | Novo Paciente | `novopac.html` | Linha nova do internograma a partir da anamnese colada, foto/print (OCR) ou digitação. Na ficha de URGÊNCIA/EMERGÊNCIA (v98): diagnóstico só de linhas que começam como diagnóstico, da radiografia ("RADIOGRAFIA COM EVIDÊNCIA/SINAIS DE …", também no EM TEMPO) e de "HD: …"; laudo de TC/RM colado não vira diagnóstico; conduta achada mesmo sem o título ("DISCUTIDA E ORIENTADA POR DR X", "DR X ORIENTA", "INTERNAÇÃO HOSPITALAR") |
| Ambulatório e documentos | Solicitador de Retornos | `retornos.html` | Dia do ambulatório, assistente, setor e data → texto para a recepção |
| | AMB Internação | `ambint.html` → `evo.html?modo=amb` | Evolução do ambulatório pré-operatório; acha o paciente na Agenda pelo prontuário e manda os dados para o mapa. Ao ler a evolução anterior, a linha de pré-ops vira os exames do mapa — aceita "PRÉ-OPS (data): …", "(data - EXTERNO)", erro de digitação ("PRÉO-OPS", "PREOPS") e "PRE-OPS data (exames)" (v97) **v104:** chegada/acompanhante da lista única; sem achar na evolução anterior → `___` e alerta (sem padrão escondido). **v105:** lê abreviações ("c/ muletas", "cad. de rodas", "acomp. da mãe") e frase de comparecimento fora do parágrafo padrão; nunca o relato do trauma. |
| | Evolução Ambulatorial | `evoamb.html` → `evo.html?ret=1` | Mesmo atualizador de evolução do app. **v104 (só com `ret=1`):** botão "Retirada de pontos" (tecla P; cirurgia + 21 dias) no fim do exame físico; linha do RETORNO como campo (ambulatório, dia, prazo, "PARA", data opcional — motor `sot-retorno.js`, `sot-orto.js` (ortografia: listas de acentos/digitação, corrigir, caixa — v128)), o resto da conduta protegido; "+ Chegada e acompanhante" quando a evolução não fala disso |
| | Solicitador de Avaliações | `avaliacao.html` | Pedido de avaliação anestésica/cardiológica (internados: vem preenchido da ficha) |
| | Exames Updater | `exames.html` | Formata exames laboratoriais em linha. **v116:** "copiar" leva os alterados em vermelho e negrito (para o internograma); "copiar texto" vai sem destaque. **v117:** urina tipo I (EAS-LEUCO/HEM/NIT) lida só no bloco da urina; DHL, CA-125, CA 15-3, CA 19-9, AFP (aparecem quando vêm no laudo); eTFG opcional; TGO/TGP/GGT com referência do laudo do HC por sexo. |
| | Realizador de Relatórios | `relatorio.html` (+ `cid10.txt`) | Relatório de ortopedia com busca de CID-10. **v126:** "Copiar texto" leva só o que vem abaixo de "RELATÓRIO" (o cabeçalho fica só na folha impressa). **v127:** "↺ Novo paciente" limpa o formulário. **v128:** corretor ao sair do campo (motor `sot-orto.js`: acentos, digitação, crase, CAIXA ALTA → normal mantendo siglas/nomes, sem ponto final), com desfazer. |
| Centro cirúrgico | Condutas Pós-Operatórias | `posop.html` | Programação pós-cirúrgica: região no boneco 3D, modelo do serviço, retorno, assinatura **v104:** retorno no padrão do PS (motor `sot-retorno.js`); faixa "Cirurgias de hoje" (modelo pelo procedimento, lado, data). **v109:** chip "seguimento via convênio" (retorno "a depender do desejo de seguimento"); modelo "fechamento de sínfise púbica + sacroilíaca". |
| | Descrição Cirúrgica | `desccir.html` | 142 procedimentos com variações e passo a passo; vários procedimentos por cirurgia, OPME, material para exame, explante, neurovascular, controle de danos e verificação de coerência. **v104:** faixa "Cirurgias de hoje" (procedimento e lateralidade; nome vago → busca, sem chutar). **v114:** faixa com cirurgias de hoje e de amanhã. **v113:** nome vago → sugestões na faixa (um toque escolhe, com o lado). **v105:** só escolhe com todas as palavras do mapa no nome; lado/abreviações do mapa (ESQ, (E), ATQ, OS, RAFI…). **v111:** o que não foi usado não é citado (garrote "não se aplica"/"sem garrote", "sem drenagem"); imobilização não entra na descrição (é da programação pós-op). |
| | Guia de Fios | `fios.html` | v112: fios e materiais por cirurgia (guia do serviço de 01/12/2026). Cirurgias do dia da Agenda → lista sugerida (editável) → impressão A4 de um pedido por paciente (2 por folha, sem coluna SAÍDA). Busca manual e guia completo. Dreno de exceção fixo: Portovac 3.2. **v113:** sugestões quando o nome não decide + menu com as 50 cirurgias do guia; "+ Pedido avulso" (cirurgia fora do mapa). |

O **Mapa Cirúrgico** (`hub/mapa.html`) não aparece na lista do OrthoHub: abre pela aba **Agenda**, no dia escolhido. O botão **"Atualizar da Agenda, internograma e AMB Internação"** (v97) relê a Agenda e o internograma e busca na hora as fichas do AMB Internação do dia (que só completam campos vazios, com prontuário e nome iguais). Sem o botão, a ficha do AMB é buscada no máximo a cada 5 min por prontuário. **v129:** "Captar dados" lê também texto de evolução/atendimento: cabeçalho "nD …" (linhas com PO → cirurgia prévia; demais → diagnóstico) e AP "NEGA COMORBIDADES, MUC, ALERGIAS" → NEGA.

### 4.3 O que está pela metade

- **Folha de visita impressa:** ~~falta teste real~~ — testada pessoalmente em 24/11 (preenchimento e leitura ok).
- **Anamnese → Exame Físico → Condutas:** ~~só planejado~~ — encadeados no **Atendimento** (v80–v86): o dado desce de um para o outro e sai um texto só.
- **Em teste no plantão (v88–v98):** ver `PLANO.md`, seção 1.

## 5. Regras do serviço embutidas no código

### 5.1 Escala do ambulatório → `sot-escala.js` (fonte única)

| Dia | Assistentes (área) |
|---|---|
| Seg | Fernando Salgado (pé e tornozelo) · José Marcondes, Emílio Murade (coluna) · Amilton Moreira Fernandes, Maysa Romanini, **Equipe Pediátrica** (pediátrica) |
| Ter | Eduardo Jacob, **Equipe Mão** (mão) · Marcos Vinicius (ombro e cotovelo) |
| Qua | Rodrigo Antoniassi, Adriano Garcia, Marcus Silveira, **Equipe Quadril** (quadril) |
| Qui | Marcos Laraya, Ewerton Gonzalez, **Equipe Joelho** (joelho) · Ricardo Toma, Ederson Kida, **Equipe Tumor** (tumor) |
| Sex | Gustavo Reinas (coluna e trauma) · Rogério Freitas, Ederson Kida (trauma) |

- Formato: uma linha por pessoa: `{ id, n, eq?, amb: [{ d: 1..5, areas: [...] }] }`. **O `id` nunca muda** (escolhas salvas nos aparelhos usam o id).
- **A área só descreve:** ajuda a achar o nome e sugerir o dia, nunca bloqueia (assistentes também atendem casos gerais e PS).
- Não existe "Equipe Coluna" (coluna tem ambulatório na segunda e na sexta, com pessoas diferentes).
- **Retorno fora do dia do assistente** é permitido:
  - Retornos: botão "Assistente de outro dia (exceção)" + alerta amarelo; o texto da recepção continua o padrão.
  - Condutas: alerta + `(FORA DO DIA DO ASSISTENTE)` no texto, desligável.
- A data do retorno **nunca** cai hoje nem no passado.
- O **plantonista do PS** muda todo dia e não tem escala; o padrão é só o dia do ambulatório.
- Usam este arquivo: Condutas, Retornos, Novo Paciente, Pós-Op. Se ele não carregar, cada programa avisa na tela.

### 5.2 Condutas (PS) → `hub/condutas.html`

| Tipo de registro | Sai como |
|---|---|
| Conduta inicial | (`REALIZADO:` curativo/tala provisória, se houver) + `# CONDUTA` com solicitações, medicação, VAT/ANTIBIOTICOTERAPIA/ORIENTO JEJUM/REAVALIAÇÃO SERIADA quando cabem e "REAVALIAR APÓS" por último (v82) |
| Em tempo intermediário | `# EM TEMPO #` + visto (RX em 4 graus, externos, suspeita clínica, labs) + `AO REAVALIAR…` + `REALIZADO:` + `# CONDUTA` com SOLICITO / AGUARDO / SOLICITO INTERCONSULTA DA EQUIPE DE X / REAVALIAÇÃO SERIADA / INSIRO PACIENTE NO CROSS (v83) |
| Em tempo final | `# EM TEMPO #` + visto + `REALIZADO:` + `# CONDUTA` (1ª linha `DISCUTIDO E ORIENTADO POR DR X EM dd/mm/aaaa` quando marcado; na internação, sempre) + `ASS DR X`. Desfechos (v84): alta · retorno · internação (ordem fixa, caminhos cirurgia/equipe/infecção/ressonância, estados de RCH/avaliações/aviso CC) · outra equipe · transferência (CROSS) · cirurgia eletiva A/B (v87: ordem do serviço — cirurgia, imobilização com lado, sem carga, pré-op, avaliações/RCH, heparina só com imobilização de MMII ou sem carga, retorno, analgesia, ciente, `RETORNAR AO PS SE NECESSÁRIO` por último). Imobilização sempre com o lado. ECG pré-op (> 45 anos ou cardiopatia, motor `SOTMED.ecg`) na internação com cirurgia, na eletiva e nos checklists pré-op. |
| Completo | `# CONDUTA` + `# EM TEMPO #` + conduta final num texto só; assinatura uma vez |

- **Internação (v99, padrão das fichas reais, 30/11):** cirurgia pelo nome (`OSTEOSSÍNTESE DE FÊMUR PROXIMAL À ESQUERDA EM dd/mm/aaaa`; sem data `EM DATA A DEFINIR`; urgência `NA URGÊNCIA`; sem nome continua a lacuna `PROCEDIMENTO CIRÚRGICO (___)`); ordem DISCUTIDO → INTERNAÇÃO → cirurgia/caminho → pré-op → ECG/RX tórax/avaliações → RCH → UTI → AVISO CC → imobilização/coluna/sem carga/anticoagulação/jejum/analgesia → orientações → ciente; **AVISO CC** FAZER · OK · NO OPERA; **UTI** já marcada com 65 anos ou mais ou cirurgia grande (`CIR_GRANDE`: artroplastia/prótese, revisão, bacia/acetábulo, coluna, amputação, tumor, periprotética).
- **Residentes R1/R2 (v99):** caixa recolhida na assinatura; saem só na conduta final, logo acima do ASS (`R1 NOME` / `R2 NOME`), lembrados no plantão (`cd_plantao`).
- **Exames do internograma (v102, `js/app/26-exames-pedido.js`):** `trechosExames` separa as coletas de uma linha (cada data seguida de ":", "–", "-" ou "(entrada)"); `marcadorExames` — vigiados Hb, Ht, Plaq, INR, TP/ATV, TTPA, PCR, Na, K, Cr; alerta quando o último resultado tem ≥ rotina (48 h padrão; `S.exInt[pid]` = 24/48/72/168/0) e nada marcado como solicitado depois dele; internados só (fora Altas/IC/Hm/PS); fora da referência pelo `LABREF` (+ TP, ATV, TTPA). **v129:** pedido da rotina na véspera da coleta (último exame + rotina): no dia anterior, etiqueta "🧪 pedir lab hoje (rotina dd/mm)", pendência e aviso na ficha; some com pedido marcado; inclui PS aguardando.
- **Datas com traço/ponto (v100):** `SOTDATA.barras` converte "09-11-2026"/"09-11-26"/"09.11.2026" para barras antes de ler (internograma, Novo Paciente, AMB, `parseData`); dia 1–31 e mês 1–12 obrigatórios.
- **Alta / retorno em blocos (v101):** título, assistente opcional (outro → discutido + ASS no bloco), imobilização com lado e duração, carga, coluna, retorno do bloco (dias/ambulatório/data) e outras linhas; depois dos blocos as linhas gerais e um ASS do plantão; retorno geral só se nenhum bloco tiver retorno.
- **Condutas — blocos por região (v100):** internação com 2+ regiões → botão "Separar em blocos por região" (`S.blocos`, `blocoTexto`, `renderBlocos`); cada bloco com assistente, cirurgia, pré-ops, RCH, UTI, aviso CC, imobilização, carga, coluna, anticoagulação (um bloco) e outras linhas; parte geral = INTERNAÇÃO; fim (analgesia, orientações, ciente, R1/R2) no último bloco.
- **Conduta em blocos com assistente próprio (v100, `sot-ficha.js`):** `CONDUTA <REGIÃO>` + `DISCUTIDO E ORIENTADO POR DR X EM …` + linhas + `ASS DR X`, um bloco por região; o motor guarda `blocos` e `geral` e reescreve igual; o Atendimento copia os blocos inteiros. Geração pelas Condutas: etapa futura.
- **Linhas especiais entendidas por todos (v99, `SOTBASE.subCd` / `SOTBASE.residente`):** subtítulo por região (`CONDUTA COLUNA`, `CONDUTA FÊMUR`, `CONDUTA ÚMERO DIREITO`) fica na conduta sem marcador "- "; `R1 NOME` vai antes do ASS. Ficha (`sot-ficha.js`: ler/escrever/molde), Novo Paciente e AMB Internação usam a mesma regra.
- Retorno: dia pelo assistente ("dono" do paciente tem prioridade); "Mandar para o dia da equipe" acrescenta `DISCUTIR COM EQUIPE ___`; texto do paciente "… às 7 horas. Ambulatório Mário Covas".
- "RETORNAR AO PS SE NECESSÁRIO" + sinais de alarme em toda saída do paciente.
- **Anticoagulação profilática** destacada quando há imobilização de membro inferior ou "sem carga" (a dose fica na prescrição).
- **Fratura exposta:** no texto só `VAT` + `ANTIBIOTICOTERAPIA` (v82); o Gustilo e o esquema pelo **padrão da equipe** (`const ATB12`, `const ATB3`, não o protocolo da CCIH) ficam como guia de prescrição na tela.
- Sutura no padrão do serviço; **lacunas `___`** para o que não pode ser presumido (o app conta as que sobraram ao copiar); "SEM INTERCORRÊNCIAS" nunca sai sozinho.
- Neurovascular pré e pós só em reduções e tração, pela região.
- Onde mudar: `const REG`, `IMOB`, `SOL`, `AGU`, `AMBS`, `PARA`, `REGRAS`, `LUX`, `NV`, `NV_PROCS`, `PROCS`, `PRE`, `function itemsFor`.

### 5.3 Condutas Pós-Operatórias → `hub/posop.html`

- Modelos por procedimento (`TEMPLATES`), modelos próprios do usuário salvos no aparelho.
- Regiões do boneco que sugerem o assistente: `POS_REG` (por id da escala).
- Rodapé: data da última atualização das condutas (hoje: 23/11/2026).

### 5.4 Leitura do internograma (Google Doc)

| Coluna | Formato padrão | Também aceito |
|---|---|---|
| 1 · Local/mecanismo/DIH/leito | `Dih 12/11/2026` em linha própria; leito `1250` | data solta (`22/11/26`, `21/11`) = internação **só se bater com o "Dih N"** (±1 dia); senão é data do trauma |
| 2 · Nome/idade/origem/DIH/registro | nome · `55a` · cidade · `Dih 11` · registro | `Nome, 77A, Cidade` / `Nome, 35, Cidade` na mesma célula (ou quebrado depois da vírgula) |

| 3 · Causa (cirurgias) | `N PO <procedimento> (dd/mm/aaaa)`, uma cirurgia por linha, a mais recente em cima; `POI` no dia | `(23/11)` ou `23/11` no fim da linha (sem ano); `25d Po`, `3 DPO`; parêntese não fechado; `Pot …` = cirurgia antiga |

- PO (v62): calculado pela **data** da cirurgia mais recente; o número escrito só serve para conferir ("internograma escreve 33 PO, pela data é 37º"). PO **sem data** usa o número escrito e avisa "PO sem data". Data sem ano só vale entre parênteses ou no fim da linha (nunca "1/3 distal").
- Operado (v62): tem PO contável, ou "Pot" com data **desta internação** (Pot sem data legível também conta). "Pot planalto 2021" num paciente internado por outra fratura não abre ferida operatória/dreno na visita.
- Pré-op (v62): se o PO mais recente é do dia da cirurgia marcada ou depois, o alerta "CX HOJE: checar jejum/heparina" sai e a ficha mostra "✓ Operado — o bloco de pré-op ainda está escrito no internograma".
- **Contagem do cabeçalho (definida pelo usuário, 25/11/2026):** HC = ortopedia no HC; IC = interconsultas, à parte; Hm = todos do Materno Infantil (RN conta). Cabeçalho sem "N Altas" → altas dentro do HC; com "N Altas" → HC sem elas. Cada registro conta uma vez. Regra única em `SOTCONT.contarIG` (Atualizador e conferência).
- **Convenção oficial de contagem (definida pelo usuário, 24/11/2026):** o dia do evento é o dia **0**. Internou hoje → **DIH 0** (amanhã DIH 1). Fraturou hoje → **0d** (amanhã 1d). Operou hoje → **POI** (amanhã 1 PO). Ou seja, contador = diferença de datas. "+1" em relação à data é erro de contagem, não outra convenção. **v121 (07/12):** o evoluidor segue a mesma regra em todos os "nD" (fratura/evento, internação e genérico): "fratura em 07/12 → hoje 0d, amanhã 1d"; antes o "nD" de fratura contava o dia da data como D1.
- **Exames — convenção:** "dd/mm: resultados" = resultado do dia; "dd/mm: solicitado" = pedido para a rotina daquele dia (colhe dd/mm às 5–6h); "dd/mm Solicitar" = deve ser pedido na véspera. A data é sempre o **dia da coleta**. Datas aparecem como dd/mm ou dd/mm/aa(aa).
- DIH: data escrita → data solta que bate com o "Dih N" → só o "Dih N" (avisa "data de internação não escrita").
- Conferência (Ajustes): cada paciente lista o que não foi lido com segurança (sem idade, nome com números, registro, DIH/PO divergentes, possível mistura de pacientes).

### 5.5 Visita beira-leito → `js/app/12-visita.js`

Campos (`CAMPOS`), cada um com quando aparece (`when`: operado, membro, coluna…): queixas, dor (EVA), consciência, respiratório (ar ambiente · dispneia · O2 · IOT), hemodinâmica (estável sem DVA · em uso de DVA), acompanhante, dieta/jejum, diurese, evacuação, febre, ferida operatória, dreno, imobilização/tração, neurovascular, amplitude de movimento, edema, panturrilha, mobilização, lesão por pressão, pré-op, exame neurológico, esfíncteres, força por nível (coluna).

## 6. Fora do escopo

- Prescrever ou substituir o prontuário do hospital: o app só **gera texto** para o médico conferir.
- Guardar dados de paciente fora do **aparelho** e do **Drive da conta da equipe** (o repositório no GitHub é público e só tem código).
- Escala do plantão do PS (só a escala fixa do ambulatório).
- Uso por outras especialidades.

## 7. Requisitos técnicos

- **Plataforma:** HTML + CSS + JavaScript puro, sem framework e sem servidor próprio. Hospedado no **GitHub Pages** (`erresot.github.io/sot-app`).
- **PWA:** instalável; `sw.js` guarda os arquivos no aparelho.
  - `ESSENCIAL`: guardados na instalação (app + motores).
  - `RESTO`: programas do hub, guardados em seguida.
  - `C_OCR` / `C_FONTES`: leitor de fotos (12 MB) e letras, que não mudam entre versões.
  - Bibliotecas externas: three.js e pdf.js (cdnjs), guardadas no aparelho.
- **Versão:** `var V = 'sot-vNN'` no `sw.js`. O aparelho só baixa a versão nova se o número mudar. **Todo pacote novo tem número novo.**
- **Armazenamento no aparelho:**
  - estado do app: `localStorage['sot-app-v1']`; se encher, passa para IndexedDB;
  - fotos: IndexedDB `sot-fotos`;
  - programas do hub: chaves próprias (`pos-op-*`, `cd_plantao`, `ig-draft`, `ig-list`, `np-prefill`, `mapaSOT.*`, `sot-ambint`, `examesUpdater.*`).
- **Google:** login OAuth (`CLIENT_ID`); escopos Drive (`drive.file`, `drive.readonly`) e Agenda (`calendar.readonly`).
- **Drive (pasta `config.js → PASTA`):** subpastas `pacientes/` (um JSON por paciente), `fotos/`, `folhas/`, `backups/`; arquivos `mapa-AAAA-MM-DD.json`, `amb-<prontuário>.json`, `internograma-hist.json`, `folha-<id>.json`. Cada arquivo é achado pelo nome; o mais novo vale.
- **Rede:** cada pedido tem tempo-limite (30 s; envio 120 s) e nova tentativa em erro temporário; envios em paralelo e em fila.
- **Segurança:** senha só como hash; programas do hub só abrem depois da senha; nenhum dado de paciente no código.
- **Fontes:** IBM Plex (local, `hub/fonts/`). Ícones: família própria do SOT no motor `sot-icones.js` (traço 1,75 + um detalhe na cor de destaque, que segue claro/escuro); `ico()` do app usa o motor.
- **Cores (paleta A):** marinho #13365C (cabeçalho), azul #1F6FCE (ações), ciano #2CB5DC, fundo #EDF1F6; Evolução em ciano; verde = visitado/normal, laranja/vermelho = alerta. No app: bloco "PALETA A" no fim do `css/app.css`; no OrthoHub: fim do `hub/sot-tema.css` (troca a cor de destaque de todos os programas). Desde a v92 os programas usam também as cores da enfermaria (fundo, cartão, texto, cinza, linhas — claro e escuro); Mapa cirúrgico e Relatório (folhas impressas) ficam com as cores deles.

### 7.1 Código-fonte, geração e testes

- O que está no GitHub é o **app gerado** (`dist/`). A fonte fica em `src/`:
  - `src/index.html` tem marcadores `{{arquivo|arquivo}}`;
  - `build.py N` junta tudo em `dist/index.html` e `dist/evo.html` e carimba a versão `N` no `sw.js`.
- `check.sh`: confere a sintaxe de todos os scripts gerados (node).
- `tests/`: testes automatizados com Playwright (Chromium) e Drive simulado (`harness.py`), usando data fixa `SOT_DATA=2026-11-16`.
  - `tests/rodar.py` (v64): sem argumentos roda só os testes ligados ao que mudou desde o último "tudo ok" (funções de cada arquivo alterado; programas do OrthoHub pelo nome) + 2 testes básicos; documentação sozinha não roda teste. `--tudo` = regressão completa em paralelo (~7 min), obrigatória antes de gerar uma versão. `--lista` mostra a escolha e o motivo.
- **Cópia da fonte (v64):** a cada versão vai também um `sot-fonte-vN.zip` (src, tests, build.py, check.sh, LEIAME) para o usuário guardar no Drive. Os testes da fonte usam só dados fictícios; os 8 testes de leitura de **fotos reais** (OCR do ambulatório e laudos: `t_amb15`, `t_amb48`, `t_ambint`, `t_amb_ocr`, `t_ocr`, `t_pre44`, `t_v36`, `t_v41`) e as fotos ficam só no ambiente de trabalho e não entram no zip; os testes antigos de `tests/legado/` (também com fotos/dados reais) também ficam fora do zip (29/11).
- **Publicação (desde 24/11/2026):** o Claude publica direto no repositório (`main`) quando o usuário pede "publica"; antes, o usuário subia o zip. Sempre conferir depois que o GitHub ficou igual ao `dist/`.
- **Não editar no GitHub:** `index.html`, `evo.html` (gerados) e o número de versão do `sw.js`. **Pode editar direto:** programas do `hub/` e motores `sot-*.js`.

## 8. Critérios de aceite (para qualquer versão nova)

1. `check.sh` sem erro de sintaxe.
2. Todos os testes passam (testes antigos ficam em `tests/legado/` e não rodam).
3. O app abre **sem internet** depois de instalado.
4. Nenhum erro no console ao abrir o app e cada programa do hub.
5. Textos gerados idênticos ao padrão do serviço nos casos testados (mudança de texto = combinada antes).
6. Escolhas e dados salvos nos aparelhos continuam valendo depois da atualização (ids e chaves não mudam sem conversão).
7. Número de versão novo no `sw.js`, maior que todos os anteriores.
8. Nenhum dado real de paciente em código, teste ou documentação.
9. `SPEC.md`, `PLANO.md` e `CHANGELOG.md` atualizados.

## 9. Mapa do código

### 9.1 Raiz

| Arquivo | Conteúdo |
|---|---|
| `index.html` | App da enfermaria (gerado) |
| `evo.html` | Atualizador de evolução + modo AMB Internação (gerado; inclui `amb/`) |
| `GUIA.html` | Guia de instalação e de uso (folha de visita etc.) |
| `config.js` | Configuração da equipe: `CLIENT_ID`, `DOC_ID`, `CONTA`, `PASTA` |
| `sw.js` | Modo offline e número da versão |
| `manifest.webmanifest`, `icon-*.png` | Instalação como app |
| `sync.js` | Login Google, Drive, sincronização, fotos, backup, mapa/AMB/folha/histórico no Drive |
| `sot-escala.js` | **Motor** · escala do ambulatório |
| `sot-exames.js` | **Motor** · exames laboratoriais (formatação e leitura) |
| `sot-mat.js` | **Motor** · material externo no exame físico (FK, fixadores, trações) — v90 |
| `sot-base.js` | **Motor** · tirar acento, proteger HTML, juntar listas pelo id — v92; linhas especiais da conduta (`subCd`, `residente`) — v99. Carregar antes dos outros |
| `sot-regioes.js` | **Motor** · regiões (nome, gênero, lado, segmento, reconhecimento, tradução Anamnese/Condutas/Exame) — v92 |
| `sot-frases.js` | **Motor** · banco de frases do Evoluir (glossário: 223 grupos / 1079 frases desde a v103, levantadas nas fichas do serviço), imobilizações conhecidas e (v104) lista única de chegada/acompanhante (`CHEGADA`, `ACOMP`) — v92 |
| `sot-imob.js` | **Motor** · imobilizações por segmento/região, regra da heparina, abreviações — v92 |
| `sot-retorno.js` | **Motor** · linha do retorno no ambulatório (padrão das Condutas do PS: dia, ambulatório, data opcional, "PARA"), leitura das linhas antigas — Condutas, Pós-op, Evolução Ambulatorial — v104 |
| `sot-gestos.js` | **Motor** · gestos no celular: voltar pela borda (mesmo caminho do botão voltar; fecha do mais de dentro para fora), deslizar para trocar aba/passo, janela de baixo que fecha arrastando, puxar para atualizar — app, Evoluir e OrthoHub — v106; v107: `abasBotoes` e as abas/janelas de Mapa, Novo paciente, Exames, Descrição e Evoluir |
| `sot-cirdia.js` | **Motor** · faixa "Cirurgias de hoje" do Pós-op e da Descrição (lê `cirurgiasDoDia()` do app: Agenda guardada + internograma; sem login funciona) — v104 |
| `sot-preop.js` | **Motor** · checklists do pré-op (AMB e visita) e cirurgia de grande porte — v92 |
| `sot-corpo3d.js` | **Motor** · cena e toque do corpo 3D (Anamnese, Condutas e Pós-op) — v92 |
| `sot-trava.js` | Trava de senha dos programas (1º script do head) — v92 |
| `sot-icones.js` | **Motor** · família única de ícones do SOT; emojis coloridos → ícones na tela (app e programas); detalhe na cor do tema — v94/v95 |
| `sot-barra.js` | Barra de baixo padrão "Ver texto · Copiar" (`<html data-barra-copiar>`) — v94 |
| `sot-mecanismo.js` | **Motor** · mecanismo do trauma (lista da Anamnese + reconhecimento no texto) — v93 |
| `hub/3d/` | three.js guardado no app (r128: Anamnese e Condutas; r160: Pós-op) — v93 |

**Edema em cruzes (29/11):** +/4 … ++++/4 no Exame do PS, no Evoluir, no Montar evolução e no molde. **Exame do PS (29/11):** FO, pontos, curativo e TEC com as frases do banco do Evoluir.

**Assinatura padrão (28/11):** ASS DR X · ASS DRA X (Dra. na escala) · ASS EQUIPE X — `SOTESCALA.assinatura`.
| `sot-med.js` | **Motor** · medicamentos (anticoagulantes, condutas pré-op) |
| `sot-linha.js` | **Motor** · linha do internograma (6 colunas) |
| `sot-datas.js` | **Motor** · datas (dd/mm/aaaa ⇄ aaaa-mm-dd) |
| `sot-campos.js` | **Motor** · leitura de CMB / MUC / ALERGIA em textos |
| `sot-pessoa.js` | **Motor** · identidade do paciente (quando juntar dois registros) |
| `SPEC.md`, `PLANO.md`, `CHANGELOG.md`, `CLAUDE.md` | Documentação |

### 9.2 Fonte do `index.html` (`src/js/`, na ordem em que entram)

| Arquivo | Parte |
|---|---|
| `00-senha-config.js`, `01-bloqueio-senha.js` | Hash da senha e tela de bloqueio |
| `02-ponte-evolucao.js` | Leitor do PDF do internograma (colunas) e ponte com a evolução |
| `03-leitor-internograma.js` | Leitura do internograma, histórico de quem saiu, resumo da visita, tema |
| `app/05-erros-versao.js` | Versão na tela, aviso de atualização, registro de erros |
| `app/09-topo.js` | `ico()` (desenha pela família do motor `sot-icones.js`, v95) e cabeçalho |
| `app/10-estado.js` | Estado `S`, gravação local, troca para IndexedDB |
| `app/11-evolucoes.js` | Evoluções por paciente |
| `app/12-visita.js` | Campos da visita (`CAMPOS`) |
| `app/13-import-pdf.js` | Importação do PDF |
| `app/14-telas.js` | Abas, listas, busca, modo compacto, prontuário |
| `app/20-ficha.js` | Ficha do paciente, painel lateral, notas |
| `app/21-orthohub.js` | Lista e abertura dos programas do hub (`HUB`), tema do hub |
| `app/22-exames-ref.js` | Valores de referência dos exames (fora da faixa em vermelho) |
| `app/23-visita-versoes-sair.js` | Carimbo por campo, versões da evolução, botão Sair |
| `app/24-preop-avaliacao.js` | Checklist pré-operatório e pedido de avaliação |
| `app/27-conferencia.js` | Conferência do internograma (v73): uma lista de avisos mostrada na faixa dos Leitos, em Ajustes e no Atualizador |
| `app/30-agenda.js` | Agenda (Google Agenda) e dupla checagem |
| `app/31-mapa.js` | Mapa cirúrgico na Agenda, POI, pendências |
| `app/32-segurar-alta-laudos.js` | Segurar alta, laudos (OCR), RX POI |
| `app/33-agenda-ambulatorial.js` | Pacientes da agenda fora do internograma, aviso de quem saiu |
| `app/34-ambint.js` | Ligação com o AMB Internação |
| `app/40-tela-evolucao.js` | Tela de evolução embutida |
| `app/41-eventos.js` | Cliques, busca, atalhos de teclado |
| `app/42-fotos.js` | Fotos e legendas |
| `app/43-internograma-doc.js` | Internograma direto do Google Doc |
| `app/44-backup.js` | Backup em arquivo |
| `app/45-exemplo.js` | Exemplo fictício |
| `app/46-toque.js`, `app/47-rolagem.js` | Ajustes de toque e rolagem |
| `app/48-folha.js` | Folha de visita: impressão, leitura da foto, revisão. **v130:** papel ondulado — código procurado com deslocamento (candidato mais nítido que exista), caixinhas encaixadas na borda impressa com campo de deslocamento suave; folha plana não muda. **v131:** várias fotos de uma vez (andamento "lendo N de M") e "+ Mais fotos" na revisão, somando; página repetida é ignorada. **v133:** orientação escolhida por botão ("Folha: deitada / em pé (prancheta)", `localStorage sot-folha-ori`): em pé = A4 retrato com faixa de 28 mm livre no topo para o prendedor, texto em 3 colunas equilibradas, visita em lista de 3 colunas, força MMSS/MMII, rodapé com leitos e nº da folha; aperta (espaço/letra ≥ 6,0 pt) para caber 2 pacientes. `job.ori` ('h'/'v', ausente = 'h'); a leitura tenta as duas geometrias e exige a da folha |
| `app/52-visita-geral.js` | Visita geral (v136): visita com os chefes — tela (lista + paciente, 6 colunas íntegras, pendências, abas Raio X/Pele/Laudos, visto do dia em `sot-vg`) e impresso deitado/em pé (`sot-vg-ori`) em `#folhaPrint` |
| `app/50-kanban.js` | Mini-kanban (v88): junta o quadro do aparelho com o Drive (`kanban.json`) e avisa os quadros abertos |
| `app/90-init.js`, `99-final.js` | Início |
| `css/base.css`, `css/app.css` | Estilo do app e da folha impressa |
| `amb/amb.html`, `amb/amb.css`, `amb/amb.js` | Painel do AMB Internação (entra no `evo.html`) |

### 9.3 `hub/`

Programas da tabela 4.2, mais `mapa.html` (Mapa Cirúrgico), `condutas-guia.html` (Guia das Condutas, com exemplos gerados na hora — v94), `3d/` (three.js local — v93), `sot-tema.css` (tema comum), `teclas-ps.js` (barra de teclas e combos do Atendimento — v104), `cid10.txt` (lista de CID), `fonts/` e `ocr/` (leitor de fotos Tesseract) — **não mexer** em `fonts/` e `ocr/`.

### 9.4 Onde colocar coisa nova

- Programa do OrthoHub → `hub/` + entrada em `HUB` (`21-orthohub.js`) + `RESTO` (`sw.js`).
- Regra usada em mais de um lugar → motor `sot-*.js` na raiz + `ESSENCIAL` (`sw.js`).
- Parte nova do app → `src/js/app/NN-nome.js` + marcador no `src/index.html`.

### Evoluidor (v119)
- "Montar Avalio paciente" por toques; um só "+ RX de hoje" no formato da última linha de RX; prazo da imobilização da conduta contado da data da fratura com início editável; avisos de ano incompleto e frase repetida na conduta. **v124:** "EM N DIAS/SEMANAS" e prazo depois de RETORNO/REAVALIAÇÃO/CONTROLE/RX/AMBULATÓRIO são retorno, não tempo da imobilização ("GESSO 4F EM 7 DIAS" = retorno); se a linha tiver outro prazo ("…, MANTER POR 6 SEMANAS"), conta esse. Ícone do quadro = SVG `gesso`. **v124:** "Copiar evolução" copia direto, sem confirmar campos não revisados (só avisa quantos no "Copiado ✓"). **v125:** texto colado começando com "PS ORTOPEDIA" → aviso "Montar 1º retorno" (`evo/ps-retorno.js`): cabeçalho nD dx (data do trauma), HMA, AP, Avalio, EF, RX com a data do PS e só a conduta final. **v126:** "+ RX de hoje" substitui o achado da última linha ("18/11/26:MANTEM PADRÃO" → "09/12/26: MANTENDO PADRÃO"), mantendo o que vem depois de " - ". **v127:** sem linha "AVALIO", o "Montar Avalio" insere antes do exame físico (# EF, EF, EXAME, AO EXAME); sem exame, antes do RX/conduta; senão no fim. **v132:** frases reais do serviço como campos (`sot-frases.js`: dor, demais queixas, eliminações, febre aos cuidados da enfermagem, eupneico em AA, sono, curativo/pontos/secreção, ADM, edema /4 e +/4+, TEC, acompanhante "pela X", curativo do tempo cirúrgico). A visita: com campo → troca/mantém no lugar; sem campo mas assunto no texto → item "conferir" (+ "Copiar frase"); texto contrário → aviso (negação "NEGA/SEM/NÃO … X" não conta); senão insere — consciência depois do estado geral, o resto agrupado numa frase por lugar. Tocar num trecho de texto livre (entre , . ; :) → campo "Trecho do texto" com sugestões (sobreposição de palavras + sinônimos: apetite→dieta, urina→diurese…). Curativo "não retirado devido ao tempo cirúrgico" com contador de PO ≥ 1 → aviso e opções "ao retirar, …". Ano de 5 dígitos → aviso. **v134:** se o texto tem mais de uma data do mesmo tipo (ex.: trauma no cabeçalho e outra na HDMA), vale a do cabeçalho (antes do 1º "---"/HDMA), com nota citando a outra; o prazo da imobilização usa a mesma data; prazo em faixa ("90-120 DIAS") mostra mínimo e máximo. **v135:** regra confirmada pelo usuário ("usa a data de cima sempre"); data solta no cabeçalho conta como data do trauma.
