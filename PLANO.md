# PLANO — SOT APP

Situação em **25/11/2026 (v75)**. Prioridade combinada: **primeiro organizar o que já foi feito**, depois seguir com funções novas.

## 1. O que já está pronto

- **Enfermaria:** importação do internograma (Google Doc e PDF), lista de leitos com busca, modo compacto e prontuário; ficha com visita beira-leito por toques, fotos, pré-operatório, avaliação e notas; pendências; evoluções; agenda com dupla checagem e mapa cirúrgico; segurar alta; laudos por OCR; quem saiu do internograma (igual em todos os aparelhos); backup.
- **Sincronização:** Drive com tempo-limite e nova tentativa, envio em fila, mescla campo a campo, backup diário com retenção, armazenamento que passa para IndexedDB quando o aparelho enche.
- **Folha de visita impressa:** impressão A4 com todo o internograma de cada paciente + leitura da foto + tela de revisão (testada com fotos simuladas).
- **OrthoHub:** os 12 programas funcionando e em uso diário; + Atendimento (v81, em preparo).
- **Escala única** (`sot-escala.js`) lida por Condutas, Retornos, Novo Paciente e Pós-Op; retorno fora do dia com alerta.
- **Anamnese, Exame Físico e Condutas novos (v77):** feitos em conversas à parte e integrados.
- **Contagem do cabeçalho (v76):** regra do serviço (altas dentro do HC quando o cabeçalho não tem "N Altas"; RN conta; cada registro uma vez), igual no Atualizador e na conferência.
- **Interface:** tema único, ícones, tela larga lado a lado, atalhos de teclado.
- **Testes automatizados:** ~40 arquivos de teste.

## 2. Problemas encontrados

| # | Problema | Impacto |
|---|---|---|
| 1 | ~~Código-fonte só existia aqui~~ — a partir da v64 vai um `sot-fonte-vN.zip` a cada versão, guardado no Drive pelo usuário. Repositório privado: possível no futuro. | Resolvido |
| 2 | GitHub não está ligado a esta conversa: não é possível publicar nem testar a versão publicada direto no navegador. | Médio |
| 3 | ~~Folha de visita sem teste real~~ — testada pessoalmente (preenchimento e leitura ok), 24/11/2026. | Resolvido |
| 4 | Duas conversas já geraram versões com o mesmo número (v53). | Médio (resolvido por regra; manter) |
| 5 | ~~`hub/relatorio.html` fora da lista offline~~ — incluído na v64. | Resolvido |
| 6 | ~~Testes desatualizados `t_amb14.py` e `t_jose.py`~~ — movidos para `tests/legado/` (23/11/2026). | Resolvido |
| 7 | `ESTRUTURA.md` antigo (substituído pelo `SPEC.md`) ainda está no repositório. | Baixo |
| 8 | Anamnese, Exame Físico e Condutas não se comunicam (cada um gera o texto sozinho). | Planejado |
| 9 | ~~Importação pelo PDF misturava as colunas (nome junto com diagnóstico)~~ — corrigido na v57: as bordas das colunas são lidas do próprio PDF. | Resolvido |
| 10 | ~~Exemplo do `hub/mapa.html` com dados que pareciam reais~~ — trocado por exemplo fictício na v58. | Resolvido |
| 11 | Descrição Cirúrgica — SIGTAP: 35 sem código, 63 "a confirmar", 2 pares com o mesmo código. | Baixo — o serviço **não usa SIGTAP** até o momento |
| 12 | Descrição Cirúrgica — pontos clínicos a decidir: antibiótico "postergado" em revisões/periprotéticas sem infecção; cefazolina em cirurgia de mão sem implante; procedimentos sem incisão omitem antissepsia e time-out (halo); pseudartrose com tipoia como padrão; lateralidade obrigatória na coluna; kit C1-C2 como "parafuso pedicular". | Médio — aguardar decisões futuras |
| 13 | ~~Descrição Cirúrgica — rascunhos da versão anterior~~ — rascunhos são trabalhados fora do app oficial e integrados depois. | Resolvido por regra |
| 14 | ~~Descrição Cirúrgica — correções feitas só no app~~ — o app é o oficial; o artefato é rascunho. Ao trazer novidades de rascunhos, integrar sem desfazer as correções daqui. | Resolvido por regra |

## 3. Próximas etapas sugeridas (em ordem)

**Fase A — organizar o que foi feito (prioridade atual)**
1. Revisar e aprovar `SPEC.md`, `CLAUDE.md`, `PLANO.md`, `CHANGELOG.md`; apagar `ESTRUTURA.md` do GitHub.
2. ~~Guardar a fonte~~ — zip da fonte a cada versão (v64).
3. ~~`relatorio.html` offline~~ — feito (v64).
4. Revisão programa a programa do OrthoHub — **aguardar** (virão novos projetos).

**Fase B — validar no mundo real**
5. ~~Teste real da folha de visita~~ — feito pessoalmente, leitura ok.
6. Ligar o GitHub a esta conversa (se possível) para publicar e testar a versão online.

**Etapas combinadas em 23/11/2026 (nesta ordem, uma por vez)**
- ✅ v57: leitura do internograma mais tolerante (nome/idade/cidade com vírgula; data de internação solta; cabeçalho sem altas; PDF com as bordas reais das colunas).
- ✅ v59: Respiratório (+ IOT) e hemodinâmica (estável sem DVA / em uso de DVA) na visita, na folha e na evolução.
- ✅ v63: Faixa de tarefas no card (Visita · Evolução · **Prescrição** com um toque), contadores, filtros e V E P no compacto.
- Exames: data do último exame lida do internograma; "pedir hoje na rotina / na urgência / atrasado"; intervalo por paciente (24 h, 48 h padrão, 72 h, semanal, **sem exames de rotina**). Em discussão: horário de corte, pacotes (rotina e pré-op), regras fixas, valores que pedem urgência.
- ✅ v59: Paleta **A** (marinho do serviço) no app e no OrthoHub.
- ✅ v60: Descrição Cirúrgica nova (artefato, 142 procedimentos) integrada e revisada — pendências 11 a 14.
- ✅ v62: leitura do pós-operatório no internograma (PO sem ano/sem data, "Pot" antigo, pré-op depois de operado).
- **Aprovado (próxima etapa):** usar a programação pós-op escrita no Orienta — "COBRAR RX POI" vira pendência, "ALTA N PO" vira aviso no dia, "SEM CARGA"/"ATB N dias" na ficha.

**Fase C — funções novas**
7. Encadear Anamnese → Exame Físico → Condutas — **desenho fechado em 26/11/2026** (documento "Plano — Atendimento do PS" no Claude Docs). Ordem combinada, uma versão por etapa:
   - ✅ v80 (em preparo): motor da ficha `sot-ficha.js` (escreve e lê os blocos; nenhum programa usa ainda).
   - ✅ v81 (em preparo): tela Atendimento — 3 passos e um Copiar só; o dado desce (região/lado → Exame e pedidos; NV alterado → seriada; exposição óssea → VAT/ATB/jejum/seriada); em tempo com "Continuar atendimento" e "Ao reavaliar". Modo "Evolução enfermaria" da Anamnese fica por enquanto (decisão de 26/11).
   - Frases novas do próprio Condutas, em 3 versões (combinado em 26/11):
     - ✅ v82 (em preparo): estrutura (`# CONDUTA`, `REALIZADO:`, discutido) + 1º momento (jejum, exposta sem Gustilo, seriada, coluna).
     - ✅ v83 (em preparo): resultados + intermediária (RX em 4 graus, externos, sem "quadro clínico"/regras, ao reavaliar, interconsulta, CROSS, seriada).
     - ✅ v84 (em preparo): desfechos finais (alta/retorno com carga e cuidados, internação com 4 caminhos e estados, outra equipe, transferência, cirurgia eletiva A/B). Falta: suspensão de outros medicamentos (sot-med.js), texto do paciente da eletiva, feriados de SP/Marília.
   - ✅ v85 (em preparo): idade no Atendimento (opcional, fora do texto); suspensão de medicamentos na cirurgia eletiva (sot-med.js) + situação especial; "Encurtamento de membro".
   - ✅ v86 (em preparo): molde do evoluidor (botão "Molde" no Atendimento, "Moldes guardados" no evoluidor, "Apagar molde" com confirmação depois de copiar, limpeza em 30 dias, Drive moldes.json).
   - ✅ v87 (publicada 27/11, com v85 e v86): cirurgia eletiva na ordem do serviço + lado da imobilização (27/11).
   - ✅ v88 (publicada 27/11): aviso da data de internação, labs SOLICITADOS, lista única de medicamentos no AMB, fêmur proximal; mini-kanban etapas 1 (quadro + Drive), 2 (Atendimento ↔ quadro) e 3 (print do hospital). Próximo: rodada de testes reais e ajustes de tudo (combinado em 27/11).
   - ✅ v89 (não publicada; vai na v90): redundâncias do Atendimento (idade única, Novo paciente único, repetidos escondidos, só PS, aviso de lado, MUC uma fonte, REAV/REGIOES no motor, sacro/cóccix → pelve/bacia, SOLICITO RADIOGRAFIAS sem região, DIH segue a data). Montar evolução de enfermaria no Evoluir (com POI colado e dono sugerido). (Pendências feitas na v90.)
   - ✅ v90 (publicada 28/11, leva a v89): material externo no exame físico (motor `sot-mat.js`): FK, fixadores (externo, circular, Ilizarov, Colles, Suzuki), trações esquelética e cutânea, transarticular de dois jeitos; na enfermaria (Montar evolução), no Exame do PS e no molde do retorno; o Evoluir reconhece as frases no dia a dia. Feitas também as pendências da v89: HMA do molde sem a abertura do PS e sem "HOJE"; data da radiografia = data do atendimento; opções de exame pela cirurgia. Falta: rodada de testes no uso real.
   - ✅ v91 (vai na v92): luxações novas no PS (talocrural, subtalar, Lisfranc, MTF, esternoclavicular, pronação dolorosa, radioulnar distal, carpometacarpal; LAC fora), manobra "não descrever", sem sucesso → "TENTATIVA DE … SEM SUCESSO" + conduta "REDUÇÃO DE LUXAÇÃO … EM CENTRO CIRÚRGICO NA URGÊNCIA".
   - ✅ v92 (publicada 28/11, leva a v91): unificação dos motores após a auditoria de 28/11 — sot-base, datas, regiões, banco de frases, imobilização, pré-op, sincronização de listas, OCR do kanban e corpo 3D (Anamnese + Condutas). Textos iguais. Feitos também (28/11): assinatura padrão, Pós-op no motor 3D, cores do app em todos os programas, trava de senha num arquivo, nomes dos motores, limpeza. Ficaram: frases do Exame do PS (explicado ao usuário), símbolos/emojis (a enfermaria também usa), Guia das Condutas gerado.
   - ✅ v93 (publicada 28/11): sobras da auditoria — 3D sem internet, dados dos assistentes do Pós-op na escala, alergia e mecanismo do trauma em motores.
   - ✅ v94 (publicada 29/11): molde reconhece a imobilização pelo motor sot-imob.js. Sobras da auditoria: nenhuma. Edema em cruzes e Exame do PS com as frases do Evoluir (opção B, 29/11). Anamnese só PS; Guia com exemplos gerados. Feitos (29/11): comum das telas padronizado (barra Ver texto · Copiar, botões), emojis → ícones, limpeza do modo enfermaria da Anamnese, cache próprio do 3D. Falta: testes no uso real.
   - ✅ v95 (publicada 29/11): família própria de ícones (claro e escuro), ícones de ortopedia nos títulos das Condutas/Exame. Pendente: teste no plantão.
   - Mini-kanban: número de aparelhos variável (não são só 4 PCs); leitura de print já validada (26/11).
   - Mini-kanban (quadro opcional, 4 colunas, print do kanban do hospital, avisos 8 h/24 h, histórico de 21 dias).
8. Outras ideias que surgirem no uso: entram aqui antes de serem feitas.
- ✅ v66 (parcial): **Regra de exames:** rotina = pedido hoje, colhido amanhã às 6h; urgência = colhido hoje. No internograma, "dd/mm: labs" = resultado; "dd/mm Solicitar" = deve ser pedido na rotina do dia anterior. App: na véspera, "pedir hoje na rotina"; no dia sem resultado, "atrasado: pedir na urgência?". Contadores pela data: conferir e avisar (quem atualiza é humano).
- ✅ v66: **Motor único de contadores pela data:** PO, POI→1 PO, dias de fratura/queda/déficit, DIH calculados para uma data-alvo. Usado em 3 lugares: (1) conferência do internograma de hoje (avisa quando o número escrito à mão está errado); (2) **mapa cirúrgico e linha de dados: o texto já sai com o número do dia da cirurgia** (ex.: mapa de 25/11 → "16 Po", "26 D Fx"), na tela, na impressão e no "Copiar"; some a etiqueta separada "· Nº PO"; (3) cards da Agenda. Com data → conta pela data; sem data → soma os dias entre o internograma e a data-alvo e marca "?" para conferir.
- ✅ v65: **Pós-op → pendências** — "alta dia X" e "alta quando sair da UTI"; marcador de transferência (leito/seção mudou de UTI para enfermaria) = pronto para alta e para passar à seção ALTAS.
- ✅ v74: data solta da 1ª coluna = internação quando nada mais está escrito; data do trauma separada; seção CC; botão "Copiar as N linhas dos ambulatoriais" na Agenda.
- ✅ v73: leitura do internograma — "Dih N" e cabeçalho no motor, PDF em branco, formatos de identificação, ficha abreviada, bordas/defesas contra mistura, conferência única. Data grudada no chip "Arquivo": **ignorar** (exportação sem querer — decisão do usuário).
- ✅ v72: leitura por bloco no motor comum (validada em 8 dias reais, localmente). Restam sem data só contadores que não têm data no internograma.
- ✅ v71: leitura refinada — rótulos da data de internação (DI…), data no fim de linha longa, aviso de data solta × DIH. Juntar linhas → motor comum (v72). "Dih N" no motor (v73).
- ✅ v70: paciente repetido (ala + ALTAS) atualizado nas duas linhas + aviso; seção visível. Docs API ligada (24/11); ensaio no Doc real: 52 trocas, 6 à mão (todas do repetido). Costume (24/11): o paciente fica na ala **e** em ALTAS até a alta ser certa; aí sai da ala. O Atualizador só atualiza números.
- ✅ v69: Atualizador lê o Doc direto, compara os 2 documentos de verdade, cabeçalho só números, referência pelo cabeçalho, ensaio só leitura. **Testar no uso real** (1º uso: talvez ligar a Google Docs API).
- ✅ v68: Atualizador cria **cópia atualizada** (só números, pintados) e **compara lado a lado**. "Aplicar no oficial": a conta do app só lê o internograma (não tem edição) — só se um dia ganhar permissão; decisão do usuário.
- ✅ v67: **Atualizador de Internograma (protótipo)** no OrthoHub — testar no uso real. Próximos passos a decidir: aplicar as correções direto no Doc (Apps Script ou app), memória do app para contadores sem data, PDF: separar fichas juntadas, aviso de PDF sem texto.
- **Atualização da manhã (ideia):** texto corrigido dos contadores pela data (simulação de 24→25/11 achou 3 contadores já errados), conferência de leitos, avisos de "alta no N PO" vencida e de pacientes da seção Altas.
9. Fotos de programação POI para treinar as Condutas Pós-Operatórias — **futuro** (o usuário reenvia).
10. ~~Tirar dados reais dos testes antigos~~ — feito na v64; fotos reais do teste de OCR ficam só no ambiente de trabalho (decisão do usuário).
