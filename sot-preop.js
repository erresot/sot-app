/* SOT — PRÉ-OPERATÓRIO (v92): checklists e regras do pré-op num lugar só.
   Antes: o checklist do AMB Internação e o da visita (Internados) eram listas separadas, cada uma com o seu texto do ECG;
   a "cirurgia de grande porte" (UTI/RCH) ficava só no AMB. A regra do ECG (> 45 anos ou cardiopatia) é do sot-med.js.
   SOTPREOP.AMB (checklist do AMB Internação) · SOTPREOP.VISITA (checklist da visita) · SOTPREOP.GRANDE (regex de grande porte) */
(function (G) {
'use strict';
var ECG = 'ECG (todo paciente cirúrgico > 45 anos ou com condição cardíaca)';
var AMB=[['pele','Pele no sítio cirúrgico íntegra, sem LPP/feridas/infecção ativa'],['gripe','Sem febre, sintomas gripais ou infecção em curso (urinária, dentária…)'],['jejum','Jejum e data/hora de internação orientados (e entendidos)'],['meds','Medicações a suspender/manter orientadas (ver acima)'],
  ['adornos','Sem piercings, unhas/cabelos/cílios postiços (ou orientado a retirar)'],['acomp','Acompanhante garantido (idoso, menor ou dependente)'],['preops','Pré-ops dentro da validade e sem alteração que impeça a cirurgia'],['apa','APA feita / liberado (ou agendada antes da data)'],
  ['ecg',ECG],['cardio','Avaliação cardiológica quando indicada (idade, cardiopatia, porte)'],['rch','Reserva de sangue (RCH) e UTI conforme porte'],['aviso','Aviso CC / material / OPME conferidos'],['imagem','Exames de imagem disponíveis (RX, TC, RM na pasta ou no sistema)'],['lado','Lado e procedimento conferidos com o paciente']];
var VISITA=[['jejum','Jejum prescrito (checado)'],['hep','Heparina / anticoagulante suspenso (checado)'],['hb','Hb > 10 / reserva de sangue'],
  ['ecg','ECG (> 45 anos ou condição cardíaca)'],['aval','Avaliações pré-operatórias (anestésica / cardiológica)'],['lado','Lado marcado / termo de consentimento']];
var GRANDE=/(ARTROPL|\bPT[JQOC]\b|\bAT[JQOC]\b|ENDOPR|HEMIARTR|REVIS[AÃ]O DE (ARTROPL|PR[OÓ]TESE|ATQ|ATJ|PTJ|PTQ)|ESPA[CÇ]ADOR|TUMOR|RESSEC[CÇ][AÃ]O (ONCOL|TUMORAL|DE (SARCOMA|TUMOR))|SARCOMA|PELVE|PELVIC|ACET[AÁ]BUL|F[EÊ]MUR|COLO FEMORAL|TROCANT|\bDHS\b|\bPFN\b|\bTFN\b|HASTE (INTRAMEDULAR )?DE F[EÊ]MUR|ARTRODESE (DE )?(COLUNA|LOMBAR|CERVICAL|TORAC|VERTEBRAL)|ESCOLIOSE|DESCOMPRESS[AÃ]O (LOMBAR|CERVICAL|MEDULAR)|\bTLIF\b|\bPLIF\b|\bALIF\b|AMPUTA[CÇ][AÃ]O (DE |TRANS)?(COXA|PERNA|TRANSFEMORAL|TRANSTIBIAL)|DESARTICULA|OSTEOMIELITE|DESBRIDAMENTO EXTENSO|RETALHO|TRANSFER[EÊ]NCIA (LIVRE|MICROCIR)|OSTEOTOMIA (PELVICA|PERIACETABULAR|DE (QUADRIL|FEMUR))|POLITRAUMA)/;
G.SOTPREOP = { AMB: AMB, VISITA: VISITA, GRANDE: GRANDE, ECG: ECG };
if (typeof module !== 'undefined' && module.exports) module.exports = G.SOTPREOP;
})(typeof window !== 'undefined' ? window : globalThis);
