/* sot-orto.js — motor de ortografia do SOT (v128).
   Listas de acentos (ACCENT_FIX) e de erros de digitação (TYPOS) que eram do evoluidor (evo.html, v118) e agora
   servem também ao Realizador de Relatórios. Regra do CLAUDE.md: regra usada em mais de um lugar → motor.
   + corrigir(texto): troca palavras das listas mantendo a caixa; crase em "a esquerda/direita".
   + caixa(texto): texto digitado em CAIXA ALTA vira normal (1ª letra maiúscula), mantendo siglas e nomes próprios. */
(function(G){
const ACCENT_FIX = Object.fromEntries(("saida:saída,flogisticos:flogísticos,flogistico:flogístico,flogisticas:flogísticas,lucido:lúcido,lucida:lúcida,fisico:físico,"+
 "cirurgica:cirúrgica,cirurgico:cirúrgico,propria:própria,femur:fêmur,umero:úmero,tibia:tíbia,fibula:fíbula,clavicula:clavícula,escapula:escápula,"+
 "calcaneo:calcâneo,acetabulo:acetábulo,maleolo:maléolo,olecrano:olécrano,integros:íntegros,integro:íntegro,integra:íntegra,integras:íntegras,"+
 "deiscencias:deiscências,deiscencia:deiscência,algicas:álgicas,algica:álgica,espontanea:espontânea,operatorio:operatório,operatoria:operatória,"+
 "profilatica:profilática,necessario:necessário,ortopedico:ortopédico,ortopedica:ortopédica,ambulatorio:ambulatório,diaria:diária,diario:diário,"+
 "medicas:médicas,medico:médico,medica:médica,hematica:hemática,hematico:hemático,periferica:periférica,simetricos:simétricos,estavel:estável,"+
 "instavel:instável,deficit:déficit,deficits:déficits,analgesico:analgésico,antibiotico:antibiótico,hipotese:hipótese,diagnostico:diagnóstico,"+
 "pessimo:péssimo,gluteo:glúteo,osseo:ósseo,ossea:óssea,decubito:decúbito,palpaveis:palpáveis,palpavel:palpável,suropodalica:suropodálica,"+
 "suropodalico:suropodálico,inguinopodalica:inguinopodálica,inguinopodalico:inguinopodálico,pelvipodalico:pelvipodálico,auxilio:auxílio,"+
 "osteossintese:osteossíntese,artroplastia:artroplastia,proximal:proximal,radiografia:radiografia,exposicao:exposição,reducao:redução,"+
 "orientacoes:orientações,secrecao:secreção,regiao:região,lesao:lesão,lesoes:lesões,pressao:pressão,palpacao:palpação,conservacao:conservação,"+
 "eliminacoes:eliminações,evacuacoes:evacuações,evacuacao:evacuação,internacao:internação,aceitacao:aceitação,imobilizacao:imobilização,"+
 "realizacao:realização,movimentacao:movimentação,obstetrico:obstétrico,clinico:clínico,clinica:clínica,cronico:crônico,cronica:crônica,"+
 "hemodinamico:hemodinâmico,neurologico:neurológico,patologico:patológico,polegar:polegar,trocanterica:trocantérica,diafise:diáfise,"+
 "diafisaria:diafisária,epifise:epífise,metafise:metáfise,metafisaria:metafisária,fisaria:fisária,radio:rádio,ulna:ulna,tornozelo:tornozelo,"+
 "pe:pé,maos:mãos,mao:mão,joelho:joelho,quadril:quadril,coluna:coluna,vertebra:vértebra,vertebras:vértebras,lombar:lombar,toracica:torácica,"+
 "toracico:torácico,cervical:cervical,sacral:sacral,periodo:período,noturno:noturno,voce:você,agua:água,proxima:próxima,proximo:próximo,"+
 "util:útil,inicio:início,termino:término,obito:óbito,cateter:cateter,silicone:silicone,ate:até,apos:após,ja:já,tambem:também,nao:não,sao:são,"+
 "membros:membros,saidas:saídas,flictena:flictena,equimotico:equimótico,hiperemico:hiperêmico,eritematoso:eritematoso,purulento:purulento")
 .split(",").map(p=>p.split(":")).filter(([a,b])=>a!==b));
// "radio" e "pe" são ambíguos fora de contexto ortopédico; ficam como sugestão
const TYPOS = {/* v118: erros que se repetem nos atendimentos reais (07/12) */ vizualizada:"visualizada",vizualizado:"visualizado",vizualizadas:"visualizadas",vizualizados:"visualizados",preserado:"preservado",preserada:"preservada",demias:"demais",interocrrencias:"intercorrências",orietacoes:"orientações",orietacao:"orientação",cinte:"ciente",adequadro:"adequado",deficitis:"déficits",cotevelo:"cotovelo",esquedo:"esquerdo",esqueda:"esquerda",alteracos:"alterações",sensistivas:"sensitivas",sensistiva:"sensitiva",
  mobildiade:"mobilidade",mobilidae:"mobilidade",ampliude:"amplitude",amplitue:"amplitude",reavaaliacao:"reavaliação",
  philadelphiaa:"Philadelphia",filadelfia:"Philadelphia",kisschner:"Kirschner",kischner:"Kirschner",kirchner:"Kirschner",kirshner:"Kirschner",
  kirschiner:"Kirschner",kirchiner:"Kirschner",shanz:"Schanz",schans:"Schanz",chanz:"Schanz",shantz:"Schanz",jewet:"Jewett",juett:"Jewett",
  velpo:"Velpeau",velpeu:"Velpeau",sarmento:"Sarmiento",portovaque:"Portovac",flogistcos:"flogísticos",deicencia:"deiscência",deicencias:"deiscências",
  descencia:"deiscência",queixsa:"queixas",queixsas:"queixas",proximala:"proximal",eupineico:"eupneico",eupineica:"eupneica",hemodinamicamenta:"hemodinamicamente",orientao:"orientado",enfermria:"enfermaria"};

const SIGLAS = new Set(("SUS CID RX TC RM RNM USG ECG EEG ATB EV VO IM SC UTI PS HC HCFAMEMA AINE AINES TVP TEP ADM MMII MMSS MID MIE MSD MSE "+
  "LCA LCP LCM LCL LPFM LPFL ATQ ATJ ATO DHS DCS PFN PFNA TENS AO AP PO POI POT FAMEMA SP CROSS LOCA HAS DM DPOC IAM AVC AVE ICC IRC DRC "+
  "II III IV VI VII VIII IX XI XII OTA IPTE AFO TALUS TFCC").split(" "));
const PROPRIOS = Object.fromEntries(["Kirschner","Schanz","Velpeau","Jewett","Philadelphia","Sarmiento","Portovac","Thomas","Gerdy","Hoffa",
  "Weber","Salter-Harris","Garden","Pauwels","Neer","Gustilo","Schatzker","Tile","Young-Burgess","Denis","Frankel","ASIA","Mayo","Hawkins",
  "Lisfranc","Chopart","Monteggia","Galeazzi","Colles","Smith","Barton","Bennett","Rolando","Bankart","Hill-Sachs","Segond","Pipkin",
  "Ilizarov","Ender","Rush","Steinmann","Codman","Jobe","Neer","Hawkins-Kennedy","Lachman","McMurray","Thompson","Achilles","Aquiles"]
  .map(n=>[n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),n]));
PROPRIOS["asia"]="ASIA";
const tira = w => w.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function comCaixa(orig,novo){
  if(orig===orig.toUpperCase() && orig!==orig.toLowerCase()) return /^[A-Z]/.test(novo)&&novo!==novo.toLowerCase()&&novo.slice(1)!==novo.slice(1).toUpperCase()&&orig.length<2?novo:novo.toUpperCase();
  if(orig[0]===orig[0].toUpperCase() && orig[0]!==orig[0].toLowerCase()) return novo[0].toUpperCase()+novo.slice(1);
  return novo;
}
/* terminações sem acento que em português sempre levam: -cao/-coes, -sao/-soes, -xao/-xoes, -orio(s), -ario(s) */
const NAO=new Set(["cao","sao","caos","nao"]);
function sufixo(k){
  if(k.length<6 || NAO.has(k)) return "";
  let m;
  if((m=k.match(/^(.+)(c|s|x)ao$/))) return m[1]+(m[2]==="c"?"ção":m[2]+"ão");
  if((m=k.match(/^(.+)(c|s|x)oes$/))) return m[1]+(m[2]==="c"?"ções":m[2]+"ões");
  if((m=k.match(/^(.+)orio(s?)$/))) return m[1]+"ório"+m[2];
  if((m=k.match(/^(.+)ario(s?)$/))) return m[1]+"ário"+m[2];
  return "";
}
/* corrigir: devolve {texto, trocas:[[de,para]]} */
function corrigir(t){
  const trocas=[];
  let s=String(t||"").replace(/[\p{L}]+/gu, w=>{
    const k=tira(w); if(w!==tira(w) && w.toLowerCase()!==k) return w;   // já tem acento: não mexe
    const n = TYPOS[k] || ACCENT_FIX[k] || sufixo(k);
    if(!n) return w;
    const r = /^[A-Z]/.test(n) ? (w===w.toUpperCase()&&w.length>1?n.toUpperCase():n) : comCaixa(w,n);
    if(r!==w) trocas.push([w,r]); return r;
  });
  s=s.replace(/(^|[^\p{L}])([aA]) (esquerda|direita|ESQUERDA|DIREITA)\b/gu,(m,p,a,l)=>{ const r=(a==="A"?"À":"à"); trocas.push([a+" "+l,r+" "+l]); return p+r+" "+l; });
  s=s.replace(/[ \t]{2,}/g," ").replace(/ +([,.;:])/g,"$1");
  return {texto:s, trocas};
}
/* caixa: só mexe se o texto estiver quase todo em maiúsculas (≥ 60% das letras); 1ª letra e começo de frase em maiúscula */
function caixa(t,opc){
  opc=opc||{}; let s=String(t||"");
  const L=s.match(/\p{L}/gu)||[], M=L.filter(c=>c!==c.toLowerCase()&&c===c.toUpperCase()).length;
  if(L.length && M/L.length>=0.6){
    s=s.replace(/[\p{L}\d]+(?:-[\p{L}\d]+)*/gu, w=>{
      if(SIGLAS.has(w.toUpperCase()) && w===w.toUpperCase()) return w;
      if(/^(?:[CTLSD]\d{1,2}|\d+[A-Z]{1,3}|[A-Z]\d)$/.test(w)) return w;     // C5, L4, T12, S1, 4F, K1
      const p=PROPRIOS[tira(w)]; if(p) return p;
      return w.toLowerCase();
    });
  }
  if(opc.frase!==false){
    s=s.replace(/^(\s*)(\p{Ll})/u,(m,a,b)=>a+b.toUpperCase()).replace(/([.!?]\s+)(\p{Ll})/gu,(m,a,b)=>a+b.toUpperCase());
  }
  return s;
}
const API={ACCENT_FIX,TYPOS,SIGLAS,corrigir,caixa};
G.SOTORTO=API; if(typeof module!=="undefined") module.exports=API;
})(typeof window!=="undefined"?window:globalThis);
