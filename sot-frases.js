/* SOT — FRASES DO EXAME / EVOLUÇÃO (v92): o banco de frases que o Evoluir troca no dia a dia. Num lugar só.
   Antes ficava dentro do evo.html; o Montar evolução de enfermaria, o material externo (sot-mat.js) e o molde do retorno
   liam ou copiavam daqui. Cada grupo: [nome, [frases…], {opções}] — as opções (before/tail…) são as do Evoluir.
   SOTFRASES.GRUPOS (a lista do Evoluir) · SOTFRASES.IMOB (imobilizações conhecidas) · SOTFRASES.grupo(nome) → frases. */
(function (G) {
'use strict';
const BUILTIN = [
  // estado geral / consciência
  ["Acompanhante (masc.)", ["acompanhado","desacompanhado"],
    {tail:"(?:\\s+(?:pel[oa]|d[oa]|de|com)\\s+(?:sua\\s+|seu\\s+)?(?:filh[oa]s?|espos[oa]|marido|mulher|m[ãa]e|pai|irm[ãa]o?|net[oa]|sobrinh[oa]|familiar(?:es)?|acompanhante|cuidador[a]?|companheir[oa]))?"}],
  ["Acompanhante (fem.)", ["acompanhada","desacompanhada"],
    {tail:"(?:\\s+(?:pel[oa]|d[oa]|de|com)\\s+(?:sua\\s+|seu\\s+)?(?:filh[oa]s?|espos[oa]|marido|mulher|m[ãa]e|pai|irm[ãa]o?|net[oa]|sobrinh[oa]|familiar(?:es)?|acompanhante|cuidador[a]?|companheir[oa]))?"}],
  ["Estado geral", ["BEG","REG","MEG"]],
  ["Estado geral (extenso)", ["bom estado geral","regular estado geral","mau estado geral"]],
  ["Despertar (masc.)", ["acordado","sonolento","sedado","desperto","vigil"]],
  ["Despertar (fem.)", ["acordada","sonolenta","sedada","desperta"]],
  ["Consciência (masc.)", ["lúcido e orientado em tempo e espaço","lúcido e desorientado em tempo e espaço","desorientado em tempo e espaço","lúcido e orientado","lúcido e desorientado","confuso","agitado"]],
  ["Consciência (fem.)", ["lúcida e orientada em tempo e espaço","lúcida e desorientada em tempo e espaço","desorientada em tempo e espaço","lúcida e orientada","lúcida e desorientada","confusa","agitada"]],
  ["Delirium", ["sem sinais de delirium","com sinais de delirium","desorientado no período noturno","desorientada no período noturno","agitado no período noturno","agitada no período noturno"]],
  ["Queixas", ["sem queixas agudas no momento","queixando-se de dor leve","queixando-se de dor moderada","queixando-se de dor intensa","queixando-se de náuseas","sem queixas"]],
  ["Hemodinâmica", ["hemodinamicamente estável","hemodinamicamente estável sem drogas vasoativas","hemodinamicamente estável sem DVA","hemodinamicamente estável com DVA","hemodinamicamente instável","hemodinamicamente instável com DVA","estável hemodinamicamente"],
    {tail:"(?:\\s+(?:com|sem)\\s+(?:uso\\s+de\\s+)?(?:DVA|droga\\s+vasoativa|drogas\\s+vasoativas))?"}],
  ["Via aérea / ventilação", ["em IOT+VM","em IOT+VM+sedação","em TQT+VM","em TQT em ar ambiente","em ventilação espontânea","extubado","extubada","em traqueostomia","em TQT","em traqueostomia + BIPAP","em TQT + BIPAP","em BIPAP"]],
  ["Respiratório", ["eupneico em ar ambiente","eupneica em ar ambiente","dispneico","dispneica","em cateter nasal de O2","em uso de O2 suplementar","em IOT","em IOT em ventilação mecânica","eupneico em AA","eupneica em AA","eupneico em A.A.","eupneica em A.A.","eupneico","eupneica"]],
  ["Hidratação / coloração", ["corado e hidratado","corada e hidratada","hipocorado","hipocorada","desidratado","desidratada"]],
  ["Febre", ["afebril","febril","nega febre","refere febre"]],
  ["Dor", ["nega queixas álgicas","sem queixas álgicas","nega dor","refere dor leve","refere dor moderada","refere dor intensa","negando queixas álgicas","nega queixa álgica","sem queixa álgica","refere melhora de queixas álgicas","refere melhora das queixas álgicas","refere melhora importante de queixas álgicas","refere melhora importante das queixas álgicas","refere grande melhora das queixas álgicas","refere piora das queixas álgicas","refere piora de queixas álgicas","refere quadro álgico","queixas álgicas controladas"]],
  ["Controle da dor", ["controlada com analgesia","parcialmente controlada com analgesia","refratária à analgesia"]],
  ["Dieta", ["boa aceitação da dieta","aceitando bem a dieta","aceitação regular da dieta","aceitação parcial da dieta","baixa aceitação da dieta","recusando a dieta","em jejum","estar em jejum","dieta zero","dieta por sonda nasogástrica","dieta por sonda nasoenteral","dieta por SNG","dieta por SNE","dieta por gastrostomia","nutrição parenteral"],
    {tail:"(?:\\s+(?:por\\s+)?(?:via\\s+oral|VO))?(?:\\s+prescrita)?"}],
  ["Urina", ["urina clara","urina concentrada","urina turva","urina de aspecto turvo","piúria","hematúria"]],
  ["Placa de hidrocoloide", ["com placa de hidrocoloide","em uso de placa de hidrocoloide","placa de hidrocoloide íntegra","placa de hidrocoloide descolada","sem placa de hidrocoloide"]],
  ["Mudança de decúbito", ["mudança de decúbito de 2/2h","mantendo mudança de decúbito","sem mudança de decúbito"]],
  // v132 (13/12): febre como escrevem na enfermaria; diurese e evacuações numa frase só
  ["Febre (enfermagem)", ["sem febre aos cuidados da enfermagem","com febre aos cuidados da enfermagem","sem febre aos cuidados da enfermaria","com febre aos cuidados da enfermaria","sem febre no período","com febre no período"]],
  ["Diurese e evacuações", ["diurese e evacuações presentes","diurese e evacuações ausentes","diurese presente e evacuações ausentes","diurese ausente e evacuações presentes","diurese e evacuação presentes"]],
  ["Sono", ["noite tranquila","noite agitada","sono preservado","insônia","refere ter tido uma boa noite de sono","refere boa noite de sono","refere noite mal dormida","refere ter tido uma noite mal dormida","refere insônia"]],
  ["Eliminações", ["eliminações presentes","eliminações ausentes","eliminações parcialmente presentes","eliminações fisiológicas presentes","eliminações fisiológicas ausentes","eliminações fisiológicas parcialmente presentes"]],
  ["Diurese", ["diurese","diurese presente","diurese ausente","diurese espontânea","diurese reduzida","diurese por SVD","diurese presente em SVD","diurese reduzida em SVD","diurese em fralda","diurese presente em fralda"],
    {tail:"(?:\\s+(?:em|por|via)\\s+(?:SVD|SVA|sonda\\s+vesical(?:\\s+de\\s+demora)?|fralda|coletor|dispositivo\\s+urin[áa]rio))?"}],
  ["Evacuação", ["evacuações preservadas","evacuações presentes","evacuações ausentes","evacuação presente","evacuação ausente","hábito intestinal preservado","evacuando diariamente","evacuações diárias","sem evacuar"],
    {tail:"(?:\\s+h[áa]\\s+\\d+\\s+dias?)?"}],
  ["Sonda vesical", ["em uso de sonda vesical de demora","sonda vesical de demora retirada","em uso de SVD","SVD mantida","SVD retirada","sem SVD"]],
  ["Acesso venoso", ["acesso venoso periférico pérvio","acesso venoso periférico sem sinais flogísticos","acesso venoso periférico com sinais flogísticos","acesso venoso periférico retirado","AVP pérvio","AVP retirado"]],
  ["Decúbito / posição", ["decúbito dorsal horizontal (DDH)","decúbito lateral direito (DLD)","decúbito lateral esquerdo (DLE)","decúbito dorsal horizontal","decúbito lateral direito","decúbito lateral esquerdo","decúbito elevado","sentado no leito","sentada no leito","sentado em poltrona","sentada em poltrona"]],
  ["Decúbito (sigla)", ["DDH","DLD","DLE"]],
  ["Mobilidade / chegada", ["deambulando","deambulando com auxílio","deambulando sem auxílio","deambulando com muletas","deambulando com andador","em cadeira de rodas","em maca","restrito ao leito","restrita ao leito",
    "deambulando com dificuldade","deambulando com auxílio de muletas","deambulando com auxílio de andador","deambulando com auxílio de bengala","deambulando com bengala","não deambula"]],   // v104: lista única de chegada
  ["Lesão por pressão", ["sem lesões por pressão","sem lesão por pressão","lesão por pressão em região sacral","lesão por pressão em calcâneo direito","lesão por pressão em calcâneo esquerdo","lesão por pressão em calcâneo","lesão por pressão em região trocantérica","lesão por pressão em região glútea","lesão por pressão em região occipital"]],

  // exame geral curto
  ["Aparelho respiratório", ["MV presente bilateralmente sem RA","MV presente bilateralmente com roncos","MV presente bilateralmente com crepitações","MV diminuído em bases"]],
  ["Aparelho cardiovascular", ["BRNF 2T sem sopros","BRNF 2T","BRNF 2T com sopro","BRIF 2T"]],
  ["Abdome", ["abdome flácido, indolor, RHA presentes","abdome flácido, indolor à palpação","abdome distendido","abdome doloroso à palpação"]],

  // relato / ambulatório
  ["Local da avaliação", ["avalio paciente em amb ortopedia gesso","avalio paciente em amb ortopedia pé e tornozelo","avalio paciente em amb ortopedia mão","avalio paciente em amb ortopedia ombro e cotovelo","avalio paciente em amb ortopedia quadril","avalio paciente em amb ortopedia joelho","avalio paciente em amb ortopedia coluna","avalio paciente em amb ortopedia pediátrica","avalio paciente em amb ortopedia tumor","avalio paciente em amb ortopedia trauma","avalio paciente em leito de UTI","avalio paciente em leito UTI","avalio paciente em sala vermelha","avalio paciente em sala amarela","avalio paciente em amb ortopedia curativo","avalio paciente em amb ortopedia","avalio paciente em ambulatório de ortopedia","avalio paciente em ambulatório","avalio paciente em leito de enfermaria","avalio paciente em pronto-socorro","avalio paciente em sala de gesso","avalio paciente em sala de curativo","avalio paciente em internação"]],
  ["Secreção (relato)", ["nega saída de secreção","refere saída de secreção serosa","refere saída de secreção sero-hemática","refere saída de secreção purulenta"]],
  ["Fisioterapia", ["em realização de fisioterapia conforme orientado","refere realização de fisioterapia conforme orientado","refere realização parcial de fisioterapia","nega realização de fisioterapia","ainda não iniciou fisioterapia","aguardando fila de fisioterapia"]],
  // v86 (27/11): frases do retorno no ambulatório (molde do evoluidor)
  ["Progresso com fisioterapia", ["refere progresso de amplitude de movimento com fisioterapia","refere pouco progresso de amplitude de movimento com fisioterapia","sem progresso de amplitude de movimento com fisioterapia"]],
  ["Deambulação", ["deambulando sem auxílio","deambulando com auxílio","deambulando em uso de muletas","deambulando em uso de andador","em cadeira de rodas","em maca"]],
  ["Resposta à analgesia", ["com melhora completa ao uso de analgesia","com melhora parcial ao uso de analgesia","sem melhora ao uso de analgesia"]],
  ["Febre (relato)", ["nega febre","refere episódios de febre"]],
  ["Ferida nas trocas (relato)", ["relata ferida operatória seca durante trocas de curativo","relata ferida operatória com saída de secreção serosa durante trocas de curativo","relata ferida operatória com saída de secreção sero-hemática durante trocas de curativo","relata ferida operatória com saída de secreção sanguinolenta durante trocas de curativo","relata ferida operatória com saída de secreção purulenta durante trocas de curativo","relata ferida operatória com hiperemia durante trocas de curativo","relata ferida operatória com deiscência durante trocas de curativo"]],
  ["Ferida nas trocas (relato, sem cirurgia)", ["relata ferida seca durante trocas de curativo","relata pontos íntegros durante trocas de curativo","relata hiperemia ao redor dos pontos durante trocas de curativo","relata ferida com saída de secreção serosa durante trocas de curativo","relata ferida com saída de secreção sero-hemática durante trocas de curativo","relata ferida com saída de secreção sanguinolenta durante trocas de curativo","relata ferida com saída de secreção purulenta durante trocas de curativo","relata ferida com hiperemia durante trocas de curativo","relata ferida com deiscência durante trocas de curativo"]],
  ["Cuidado com a imobilização (relato)", ["refere cuidado adequado com o gesso","refere cuidado inadequado com o gesso","refere cuidado adequado com a tala","refere cuidado inadequado com a tala","refere cuidado adequado com a imobilização","refere cuidado inadequado com a imobilização"]],
  ["Carga (relato)", ["mantendo-se sem carga","mantendo-se com carga proprioceptiva","mantendo-se com carga parcial","mantendo-se com carga conforme dor","mantendo-se com carga em retropé","mantendo-se com carga total"]],
  ["Comparecimento", ["comparece acompanhado de familiar","comparece acompanhada de familiar","comparece desacompanhado","comparece desacompanhada","comparece em cadeira de rodas","comparece em maca"]],
  ["Uso de analgesia", ["em uso de analgesia conforme orientado","em uso de analgesia de horário","em uso de analgesia esporádica","sem necessidade de analgesia","sem uso de analgesia"]],
  ["Padrão da dor", ["nega dor noturna","refere dor noturna","refere dor aos esforços","refere dor em repouso","refere dor à mobilização","refere dor em melhora progressiva","refere piora da dor"]],
  ["Parestesia (relato)", ["nega parestesias","refere parestesias em extremidade","refere parestesias em melhora","refere parestesias em piora"]],
  ["Edema (relato)", ["refere melhora do edema","nega edema em extremidade","refere edema em extremidade","refere edema ao final do dia"]],
  ["Intercorrências com a imobilização", ["nega intercorrências com a imobilização","nega intercorrências com o gesso","refere gesso apertado","refere gesso frouxo","refere gesso molhado","refere gesso danificado","refere tala frouxa","refere tala danificada","refere prurido sob a imobilização","refere lesão de pele sob a imobilização"]],
  ["Sinais de TVP (relato)", ["nega dor em panturrilha","refere dor em panturrilha","nega edema assimétrico em membros inferiores","refere edema assimétrico em membros inferiores"]],
  ["Atividades", ["ainda afastado das atividades laborais","ainda afastada das atividades laborais","retornou às atividades laborais","retornou às atividades habituais","retornou às atividades esportivas","ainda sem retorno às atividades esportivas","realizando atividades de vida diária sem limitações","realizando atividades de vida diária com limitações"]],
  ["Ganho com fisioterapia", ["refere ganho de força com fisioterapia","refere melhora funcional com fisioterapia","refere melhora da dor com fisioterapia","sem melhora funcional com fisioterapia"]],
  ["Uso da órtese", ["em uso de órtese conforme orientado","em uso irregular da órtese","sem uso da órtese"]],
  ["Marcha", ["marcha sem claudicação","marcha claudicante","marcha com auxílio de muletas","marcha com auxílio de andador","marcha antálgica"]],
  ["Cicatriz", ["cicatriz de bom aspecto","cicatriz hipertrófica","cicatriz com aderência","cicatriz com hiperemia","cicatriz com deiscência"]],
  ["Ao retirar a imobilização", ["ao retirar a imobilização, pele íntegra","ao retirar a imobilização, pele com escoriações","ao retirar a imobilização, pele com lesão por pressão","ao retirar o gesso, pele íntegra","ao retirar o gesso, pele com escoriações"]],
  ["Força muscular", ["força grau V","força grau IV","força grau III","força grau II","força preservada","força reduzida"]],
  ["Dor à palpação do foco", ["sem dor à palpação do foco de fratura","leve dor à palpação do foco de fratura","dor à palpação do foco de fratura"]],
  ["Mobilidade dos dedos", ["mobilidade dos dedos preservada","mobilidade dos dedos reduzida","mobilidade dos dedos reduzida devido ao edema"]],
  ["Carga", ["nega manter carga em membro","refere manter carga em membro","mantendo carga parcial em membro","mantendo carga total em membro"]],
  ["Demais segmentos", ["nega queixas em demais segmentos","refere queixas em demais segmentos"]],
  ["Orientações", ["seguindo orientações médicas","seguindo parcialmente orientações médicas","não seguindo orientações médicas"]],
  ["Antibiótico", ["realizou antibioticoterapia conforme orientado","realizou antibioticoterapia conforme","em uso de antibioticoterapia conforme orientado","em uso de antibioticoterapia","antibioticoterapia finalizada","sem uso de antibioticoterapia"]],
  ["Heparina", ["em uso de heparina","sem uso de heparina","heparina suspensa"]],
  ["Enoxaparina", ["em uso de enoxaparina","sem uso de enoxaparina","enoxaparina suspensa"]],
  ["Anticoagulação", ["em uso de anticoagulante conforme orientado","sem uso de anticoagulante","anticoagulante suspenso","em uso de terapia anticoagulante","sem uso de terapia anticoagulante","terapia anticoagulante suspensa"]],
  ["Troca de curativo", ["realizando troca de curativo em UBS","realizando troca de curativo em domicílio","realizando troca de curativos diários","realizando troca de curativos diária","realizando troca de curativos em dias alternados","realizando troca de curativo","não realizando troca de curativo"]],
  ["Cuidados com imobilização", ["realizando cuidados com a tala","realizando cuidados com o gesso","realizando cuidados com o fixador","não realizando cuidados com a tala","não realizando cuidados com o gesso","não realizando cuidados com o fixador"]],
  ["Sedestação", ["sedestando conforme orientado","sedestando com auxílio","ainda não sedestando"]],
  ["Movimentação em bloco", ["mantendo-se em movimentação em bloco conforme orientado","não mantendo movimentação em bloco"]],

  // ===== v103 (30/11): palavras que trocam, levantadas em 119 fichas reais do serviço (PS, AMB Internação) + variações =====
  // exame do PS / evolução
  // (sem "com edema"/"com equimose" curtos: tomariam o lugar do "EDEMA ++/4" que vem logo depois)
  ["Inspeção", ["sem sinais de equimose, edema ou desvios aparentes","sem sinais de equimose ou edema","sem desvios aparentes","sem deformidades aparentes",
    "com desvios aparentes","com deformidade aparente"]],
  ["Pele", ["pele íntegra","pele com escoriações","pele com ferimento corto-contuso","pele com flictenas","pele com lesão por pressão"]],
  ["Crepitação", ["sem crepitações","com crepitações","sem crepitação","com crepitação"]],
  ["Mobilidade anormal", ["sem mobilidade anormal","com mobilidade anormal"]],
  ["Degrau", ["sem degraus palpáveis","sem degrau palpável","com degrau palpável"]],
  ["Atitude do membro", ["sem encurtamento ou rotação do membro","membro encurtado e rodado externamente","encurtado e rodado externamente","membro encurtado","rodado externamente"]],
  ["Dor à mobilização", ["sem dor à mobilização","com dor à mobilização","dor à mobilização ativa e passiva","dor à mobilização passiva","dor à tentativa de mobilização"]],
  ["Amplitude de movimento", ["amplitude de movimento preservada","amplitude de movimento reduzida","amplitude de movimento diminuída","amplitude de movimento reduzida por dor",
    "amplitude de movimento não testada","amplitude de movimento não avaliada","ADM preservada","ADM reduzida","ADM reduzida por dor","ADM não testada","amplitude de movimento prejudicada","amplitude de movimento limitada","amplitude de movimento limitada pela dor","amplitude de movimento limitada por dor","amplitude de movimento prejudicada devido dor","amplitude de movimento prejudicada devido à dor","amplitude de movimento diminuída por dor"]],
  ["Proeminências ósseas", ["indolor à palpação de proeminências ósseas","doloroso à palpação de proeminências ósseas","dolorosa à palpação de proeminências ósseas","dor à palpação de proeminências ósseas"]],
  ["Musculatura paravertebral", ["musculatura paravertebral sem contratura","musculatura paravertebral com contratura","musculatura paravertebral indolor","musculatura paravertebral dolorosa à palpação",
    "musculatura paravertebral sem crepitações","contratura de musculatura paravertebral"]],
  ["Déficit neurológico", ["sem déficits neurológicos","sem déficit neurológico","com déficit neurológico","sem deficitis neurológicos"]],
  ["Neurovascular (sigla)", ["NV preservado","NV alterado","NV distal preservado"]],
  ["Pulsos distais", ["pulsos distais presentes","pulsos distais palpáveis","pulsos distais diminuídos","pulsos distais ausentes"]],
  ["Sensibilidade e motricidade", ["sensibilidade e motricidade preservadas","sensibilidade e motricidade alteradas","sensibilidade e motricidade distais preservadas"]],
  ["Reflexos", ["reflexos preservados","reflexos simétricos","hiporreflexia","hiper-reflexia","arreflexia"]],
  ["Clônus", ["sem clônus","com clônus","clônus inesgotável"]],
  // testes: "<teste> negativo/positivo" (o gênero segue o nome do teste)

  // ferida / curativo
  ["Ferida operatória", ["ferida operatória limpa e seca","ferida operatória com secreção serosa","ferida operatória com secreção sero-hemática","ferida operatória com secreção sanguinolenta","ferida operatória com secreção purulenta","ferida operatória com hiperemia","ferida operatória com deiscência","ferida operatória em bom aspecto","ferida operatória em mau aspecto","ferida operatória cicatrizada"]],
  ["FO (sigla)", ["FO limpa e seca","FO com secreção serosa","FO com secreção sero-hemática","FO com secreção sanguinolenta","FO com secreção purulenta","FO com hiperemia","FO com deiscência","FO em bom aspecto","FO em mau aspecto","FO cicatrizada"]],
  ["Bordas", ["bordas coaptadas","bordas com hiperemia","bordas com deiscência parcial"]],
  ["Curativo", ["curativo oclusivo","curativo oclusivo limpo e seco","curativo oclusivo com sujidade serosa","curativo oclusivo com sujidade sero-hemática","curativo oclusivo com sujidade sanguinolenta","curativo limpo e seco","curativo com sujidade serosa","curativo com sujidade sanguinolenta","curativo saturado","curativo oclusivo, limpo e seco","curativo com secreção de aspecto seroso","curativo com secreção de aspecto sanguinolento"]],
  ["Curativo a vácuo", ["curativo a vácuo funcionante","curativo a vácuo não funcionante","curativo a vácuo com vazamento","terapia por pressão negativa funcionante","terapia por pressão negativa não funcionante"]],
  ["Enxerto", ["enxerto viável","enxerto com boa integração","enxerto com perda parcial","enxerto com sofrimento"]],
  ["Retalho", ["retalho viável","retalho com sofrimento","retalho com congestão venosa","retalho com sinais de isquemia"]],
  // v132 (13/12): 1º/2º PO — "curativo não retirado devido ao tempo cirúrgico" passa a "ao retirar, …"
  ["Curativo (tempo cirúrgico)", ["não retirado devido ao tempo cirúrgico","não retirado por tempo cirúrgico","não retirado devido tempo cirúrgico","não aberto devido ao tempo cirúrgico",
    "ao retirar, limpo e seco, pontos íntegros, sem saída de secreção","ao retirar, com sujidade serosa, pontos íntegros","ao retirar, com sujidade sanguinolenta, pontos íntegros","ao retirar, com saída de secreção serosa"]],
  ["Aspecto ao retirar curativo", ["ao retirar, bom estado","ao retirar, com hiperemia local","ao retirar, com edema local","ao retirar, com sujidade"]],
  ["Pontos", ["pontos íntegros sem deiscências","pontos íntegros","deiscência parcial de pontos","pontos retirados",
    "pontos sem sinais flogísticos","pontos levemente hiperemiados, sem deiscências","pontos hiperemiados","pontos com saída de secreção","pontos presentes","pontos de sutura íntegros","pontos de suturas íntegros","pontos de sutura com deiscência"]],
  ["Secreção", ["sem saída de secreção ativa ou passiva","com saída de secreção serosa","com saída de secreção sero-hemática","com saída de secreção sanguinolenta","com saída de secreção purulenta","com saída de secreção serosa à expressão","sem saída de secreção","sem saída de secreção ativa","sem débito secretivo","com débito secretivo","sem secreção à expressão ativa"]],
  ["Sinais flogísticos", ["sem sinais flogísticos","com sinais flogísticos","com hiperemia perincisional","com calor local"]],
  ["Dor à palpação", ["leve dor à palpação","moderada dor à palpação","intensa dor à palpação","sem dor à palpação"]],
  ["Dreno", ["dreno sem débito","dreno com débito seroso","dreno com débito sero-hemático","dreno com débito sanguinolento","dreno retirado"]],
  ["Dreno de Portovac", ["dreno de Portovac sem débito","dreno de Portovac com débito seroso","dreno de Portovac com débito sero-hemático","dreno de Portovac com débito sanguinolento","dreno de Portovac retirado"]],

  // membro
  ["ADM e mobilidade", ["preservadas e indolor","preservadas","reduzidas devido à imobilização","reduzidas devido à dor","levemente reduzidas devido ao PO","moderadamente reduzidas devido ao PO","importantemente reduzidas devido ao PO","levemente reduzidas","moderadamente reduzidas","importantemente reduzidas"],
    {before:"ADM\\s+E\\s+MOBI\\p{L}*\\s+", tail:"(?:\\s+devido\\s+[^,.;\\n]*)?"}],
  ["ADM / mobilidade", ["levemente reduzidas","moderadamente reduzidas","importantemente reduzidas"]],
  // v94 (29/11): edema em cruzes (+/4 a ++++/4). "leve/moderado/importante" ficam no fim só para o Evoluir reconhecer evoluções antigas e trocar pelas cruzes
  ["Edema", ["sem edema","edema +/4","edema ++/4","edema +++/4","edema ++++/4","edema em regressão","edema mantido","edema em piora","edema leve","edema moderado","edema importante"]],
  ["Flictenas", ["sem flictenas","com flictenas","flictenas íntegras","flictenas rotas"]],
  ["Equimose", ["sem equimose","equimose em resolução","equimose extensa"]],
  ["Hematoma", ["sem hematoma","hematoma em resolução","hematoma tenso"]],
  ["Compartimentos", ["compartimentos livres","compartimentos tensos","compartimentos com tensão aumentada"]],
  ["Extensão passiva", ["sem dor à extensão passiva dos dedos","dor à extensão passiva dos dedos"]],
  ["Perfusão", ["perfusão periférica preservada","perfusão periférica lentificada"]],
  ["Pulsos", ["pulsos presentes e simétricos","pulsos palpáveis","pulsos diminuídos","pulsos ausentes"]],
  ["Sensibilidade", ["sensibilidade preservada","sensibilidade alterada","hipoestesia"]],
  ["Motricidade", ["motricidade preservada","motricidade alterada","déficit motor"]],
  ["Neurovascular", ["sem déficits neurovasculares","sem déficit neurovascular","com déficit neurovascular"]],
  ["Neurovascular (curto)", ["neurovascular preservado","neurovascular alterado"]],
  ["TEC", ["TEC < 3 segundos","TEC > 3 segundos"]],
  // v103 (30/11): as outras grafias do TEC que aparecem nas fichas do serviço — cada uma troca só "<" por ">" (mantém a grafia)
  ["TEC", ["TEC < 3 seg","TEC > 3 seg"]],
  ["TEC", ["TEC < 3 s","TEC > 3 s"]],
  ["TEC", ["TEC < 3s","TEC > 3s"]],
  ["TEC", ["TEC <3s","TEC >3s"]],
  ["TEC", ["TEC<3s","TEC>3s"]],   // v118: como vem nos atendimentos reais (07/12)
  ["TEC", ["TC < 3 seg","TC > 3 seg"]],
  ["TEC", ["TEC menor que 3 segundos","TEC maior que 3 segundos"]],
  ["TEC", ["TEC < 3","TEC > 3"]],
  ["Panturrilhas", ["panturrilhas livres","panturrilhas empastadas"]],
  // v132 (13/12): grafias reais das evoluções do serviço
  ["TEC", ["TEC <3segundos","TEC >3segundos"]],
  ["TEC", ["TEC <3 segundos","TEC >3 segundos"]],
  ["TEC", ["TEC< 3 s","TEC> 3 s"]],
  ["TEC", ["TEC menor que 3 s","TEC maior que 3 s"]],
  ["TEC", ["TEC menor que 3 segundos","TEC maior que 3 segundos"]],
  ["Edema /4", ["sem edema","edema 1/4","edema 2/4","edema 3/4","edema 4/4"]],
  ["Edema +/4+", ["sem edema","edema 1+/4+","edema 2+/4+","edema 3+/4+","edema 4+/4+"]],
  ["Imobilização (estado)", ["tala gessada bem posicionada","tala íntegra","gesso íntegro","imobilização íntegra","imobilização frouxa","imobilização danificada"]],

  // dispositivos
  ["Posicionamento (masc.)", ["bem posicionado","posicionado corretamente","normoposicionado","normo posicionado","mal posicionado"]],
  ["Posicionamento (fem.)", ["bem posicionada","posicionada corretamente","normoposicionada","normo posicionada","mal posicionada"]],
  ["Posicionamento e fixação (plural)", ["normoposicionados e firmes","normoposicionados, fixos e firmes","normoposicionados e frouxos","mal posicionados e firmes","mal posicionados e frouxos"]],
  ["Posicionamento e fixação (singular)", ["normoposicionado e firme","normoposicionado e frouxo","mal posicionado e firme","mal posicionado e frouxo"]],
  ["Posicionamento (plural)", ["bem posicionados","posicionados corretamente","normoposicionados","normo posicionados","mal posicionados"]],
  ["Conservação", ["bom estado de conservação","regular estado de conservação","mau estado de conservação","péssimo estado de conservação"]],
  ["Fixação (plural)", ["fixos e firmes","fixos, firmes","frouxos","soltos","com mobilidade"]],
  ["Fixação (singular)", ["fixo e firme","fixo, firme","frouxo","solto"]],
  ["Secreção em pertuitos", ["sem saída de secreção ativa ou passiva em seus pertuitos","com saída de secreção serosa em seus pertuitos","com saída de secreção sero-hemática em seus pertuitos","com saída de secreção purulenta em seus pertuitos","com hiperemia em seus pertuitos"]],
  ["Secreção em fios / pinos", ["sem saída de secreção em seus pontos","sem saída de secreção em seus orifícios","com saída de secreção serosa em seus pontos","com saída de secreção sero-hemática em seus pontos","com saída de secreção purulenta em seus pontos","com hiperemia em seus pontos","sem saída de secreção","com saída de secreção serosa","com saída de secreção purulenta"]],
  ["Fixador externo", ["fixador externo estável","fixador externo instável","fixador externo com conexões firmes","fixador externo com conexões frouxas"]],
  // v90: frases do material externo (motor sot-mat.js) — reconhece também "FIXADOR EXTERNO TRANSARTICULAR … ESTÁVEL, COM CONEXÕES FIRMES"
  ["Fixador (estabilidade)", ["estável","instável"], {before:"(?:FIXADOR|ILIZAROV)[^.;\\n]*\\s"}],
  ["Fixador (conexões)", ["com conexões firmes","com conexões frouxas"]],
  ["Tração esquelética (fio)", ["fio firme","fio frouxo"]],
  ["Tração cutânea (pele)", ["sem lesões de pele","com lesões de pele"]],
];
for(const a of ["radial","ulnar","braquial","femoral","poplíteo","pedioso","tibial posterior"])
  BUILTIN.push(["Pulso "+a, [`pulso ${a} palpável`,`pulso ${a} presente`,`pulso ${a} diminuído`,`pulso ${a} ausente`]]);
for(const n of ["radial","mediano","ulnar","axilar","musculocutâneo","fibular","fibular comum","fibular profundo","fibular superficial","tibial","sural","safeno"])
  BUILTIN.push(["Nervo "+n, [`sensibilidade preservada em território do nervo ${n}`,`hipoestesia em território do nervo ${n}`,`parestesia em território do nervo ${n}`,`anestesia em território do nervo ${n}`]]);

// v103 (30/11): testes do exame — "<TESTE> NEGATIVO/POSITIVO"
for(const [t,f] of [["Hoffmann",0],["Hoffman",0],["Babinski",0],["Oppenheim",0],["leg-roll",0],["log-roll",0],["Lasègue",0],["Lachman",0],["McMurray",0],["Thompson",0],
  ["Neer",0],["Hawkins",0],["Jobe",0],["Patte",0],["Speed",0],["Yergason",0],["Phalen",0],["Tinel",0],["Finkelstein",0],["Spurling",0],["Patrick",0],["FABER",0],
  ["Trendelenburg",0],["squeeze test",0],["gaveta anterior",1],["gaveta posterior",1],["gaveta anterior do tornozelo",1],["manobra de apreensão",1],["regra de Ottawa",1],["Kleiger",0]])
  BUILTIN.push(["Teste: "+t, f?[`${t} negativa`,`${t} positiva`]:[`${t} negativo`,`${t} positivo`]]);
BUILTIN.push(["Teste: regras de Ottawa", ["regras de Ottawa negativas","regras de Ottawa positivas"]]);
// v103 (30/11): anamnese do PS
BUILTIN.push(
  ["Demais queixas", ["nega demais queixas","nega outras queixas","nega demais queixas no momento","nega outras queixas no momento","refere outras queixas","sem outras queixas","sem demais queixas","negando demais queixas","nega demais queixas no período"]],
  ["TCE", ["nega TCE","nega trauma cranioencefálico","nega trauma cranioencefálico (TCE)","refere TCE","refere trauma cranioencefálico"]],
  ["Sintomas após o trauma", ["nega perda de consciência, vômitos ou convulsões","nega perda de consciência","refere perda de consciência","nega vômitos","refere vômitos","nega convulsões"]],
  ["Outros traumas", ["nega demais traumas","nega outros traumas","refere outros traumas","nega traumas associados"]],
  ["Alergia", ["nega alergias","nega alergia medicamentosa","nega alergias medicamentosas","refere alergia"]],
  ["Anticoagulante (anamnese)", ["nega uso de medicação anticoagulante","nega uso de anticoagulante","em uso de medicação anticoagulante","em uso de anticoagulante"]],
  ["Vícios", ["nega vícios","nega tabagismo","tabagista","ex-tabagista","nega etilismo","etilista","ex-etilista","nega uso de drogas ilícitas"]],
  ["Deambulação após o trauma", ["deambulando após o trauma","incapacidade de deambular","incapaz de deambular","com dificuldade para deambular"]],
  ["Parestesia em sela", ["nega parestesia em sela","refere parestesia em sela"]],
  ["Esfíncteres", ["nega alterações esfincterianas","nega incontinência fecal ou urinária","refere incontinência urinária","refere retenção urinária"]],
// v103 (30/11): pré-operatório (AMB Internação)
  ["Saúde basal", ["nega alterações da saúde basal","nega alterações de sua saúde basal","nega alterações em saúde basal","refere alterações da saúde basal"]],
  ["Quadro gripal", ["nega quadro gripal","nega sintomas gripais","nega queixas respiratórias ou sintomas gripais","refere quadro gripal","refere sintomas gripais"]],
  ["Piercing", ["nega uso de piercing","nega uso de piercings","em uso de piercing"]],
  ["Postiços", ["nega uso de unha ou cabelo postiço","nega uso de cabelos ou cílios postiços","em uso de unha postiça","em uso de cílios postiços"]],
  ["Intercorrências no período", ["nega intercorrências no período","refere intercorrências no período","sem intercorrências no período"]],
  // v118 (07/12): linguagem dos atendimentos ambulatoriais reais do serviço
  ["Intercorrências", ["nega intercorrências","refere intercorrências","sem intercorrências","negando intercorrências"]],
  ["Novos traumas", ["nega novos traumas","refere novo trauma"]],
  ["Quadro álgico (evolução)", ["refere melhora do quadro álgico","refere melhora de quadro álgico","refere piora do quadro álgico","quadro álgico controlado"]],
  ["Força / sensibilidade (relato)", ["nega alterações de força ou sensibilidade","refere alteração de força","refere alteração de sensibilidade"]],
  ["Criança (fem.)", ["ativa e reativa","hipoativa","irritada"]],
  ["Criança (masc.)", ["ativo e reativo","hipoativo","irritado"]],
  ["Fácies de dor", ["sem fácies de dor","com fácies de dor"]],
  ["Colaboração (masc.)", ["calmo e colaborativo","agitado e pouco colaborativo"]],
  ["Colaboração (fem.)", ["calma e colaborativa","agitada e pouco colaborativa"]],
  ["ADM passiva", ["ADM passiva preservada","ADM passiva preservada e dolorosa","ADM passiva reduzida"]],
  ["ADM e mobilidade", ["ADM e mobilidade preservada","ADM e mobilidade preservadas","ADM e mobilidade reduzidas"]],
  ["Mobilidade", ["mobilidade preservada","mobilidade reduzida","mobilidade reduzida devido imobilização"]],
  ["Liberação para cirurgia", ["liberado para cirurgia","liberada para cirurgia","não liberado para cirurgia","não liberada para cirurgia","aguardando liberação para cirurgia"]],
// v103 (30/11): retorno no ambulatório
  ["Consolidação (clínica)", ["sem dor à palpação do foco","com dor à palpação do foco","sem mobilidade no foco","com mobilidade no foco"]]
);

// v103 (30/11): "<imobilização> em bom/regular/mau estado" (retorno no ambulatório)
for(const x of ["gesso","tala","tala gessada","bota","bota gessada","bota imobilizadora","robofoot","órtese","brace","tipoia","Velpeau","imobilizador","colar","colete","imobilização"])
  BUILTIN.push([x.charAt(0).toUpperCase()+x.slice(1)+" (estado)", [`${x} em bom estado`,`${x} em regular estado`,`${x} em mau estado`,`${x} em bom estado de conservação`,`${x} em mau estado de conservação`]]);

const IMOB = [
  "tala axilopalmar","tala AP","tala antebraquiopalmar","tala ABP","tala luva","tala luva com inclusão do polegar",
  "tala em pinça de confeiteiro","pinça de confeiteiro","tala inguinomaleolar","tala IM","tala inguinopodálica",
  "tala suropodálica","tala bota","tala metálica","tala digital","tala de Stack",
  "gesso axilopalmar","gesso AP","gesso antebraquiopalmar","gesso ABP","gesso luva","gesso luva com inclusão do polegar",
  "gesso suropodálico","bota gessada","gesso inguinopodálico","gesso inguinomaleolar","gesso pelvipodálico","gesso tipo Sarmiento",
  "brace","brace de joelho","brace de Sarmiento","bota imobilizadora","robofoot","tipoia","tipoia americana","Velpeau","imobilizador de ombro",
  "imobilizador em oito","imobilizador de joelho","brace articulado de joelho","órtese de punho",
  "colar cervical","colar Philadelphia","colete Jewett","colete TLSO","colete de Putti","colete de Boston","halo-colete",
  "tração cutânea","tração esquelética","fixador externo"
];
BUILTIN.push(["Imobilização em uso", [...IMOB.map(x=>"em uso de "+x),"em uso de brace em membro inferior direito","em uso de brace em membro inferior esquerdo","em uso de tala","em uso de gesso","em uso de imobilizador","sem uso de imobilização"]]);
BUILTIN.push(["Tipo de imobilização", IMOB]);
// frases antigas que o Evoluir ainda reconhece, mas que não se oferecem mais (montador, botões)
var LEGADO = ['edema leve', 'edema moderado', 'edema importante'];
function grupo(nome) { for (var i = 0; i < BUILTIN.length; i++) if (BUILTIN[i][0] === nome) return BUILTIN[i][1]; return null; }
/* v104 (30/11): chegada e acompanhante — lista única do PS (Anamnese), AMB Internação e retorno.
   Cada programa escreve do seu jeito: ps = frase da Anamnese do PS (botão psL) · amb = trecho do AMB Internação / retorno. */
var CHEGADA = [
  { k: 'deamb', psL: 'Deambula', ps: 'Deambula sem auxílio.', amb: 'DEAMBULANDO', l: 'deambulando' },
  { k: 'dific', psL: 'Com dificuldade', ps: 'Deambula com dificuldade.', amb: 'DEAMBULANDO COM DIFICULDADE', l: 'com dificuldade' },
  { k: 'mulet', psL: 'Muletas', ps: 'Deambula com auxílio de muletas.', amb: 'DEAMBULANDO COM AUXÍLIO DE MULETAS', l: 'muletas' },
  { k: 'andad', psL: 'Andador', ps: 'Deambula com auxílio de andador.', amb: 'DEAMBULANDO COM AUXÍLIO DE ANDADOR', l: 'andador' },
  { k: 'beng', psL: 'Bengala', ps: 'Deambula com auxílio de bengala.', amb: 'DEAMBULANDO COM AUXÍLIO DE BENGALA', l: 'bengala' },
  { k: 'cadeira', psL: 'Cadeira de rodas', ps: 'Admitido em cadeira de rodas.', amb: 'EM CADEIRA DE RODAS', l: 'cadeira de rodas' },
  { k: 'maca', psL: 'Em maca', ps: 'Admitido em maca.', amb: 'EM MACA', l: 'maca' },
  { k: 'nao', psL: 'Não deambula', ps: 'Não deambula desde o ocorrido.', amb: 'NÃO DEAMBULA', l: 'não deambula' }
];
var ACOMP = [{ k: 'DES', l: 'desacompanhado(a)', m: 'DESACOMPANHADO', f: 'DESACOMPANHADA' }, { k: 'ACO', l: 'acompanhado(a)', m: 'ACOMPANHADO', f: 'ACOMPANHADA' }];
G.SOTFRASES = { GRUPOS: BUILTIN, IMOB: IMOB, grupo: grupo, LEGADO: LEGADO, CHEGADA: CHEGADA, ACOMP: ACOMP };
if (typeof module !== 'undefined' && module.exports) module.exports = G.SOTFRASES;
})(typeof window !== 'undefined' ? window : globalThis);
