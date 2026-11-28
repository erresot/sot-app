/* SOT — EVOLUÇÃO DE ENFERMARIA (v89): a frase da "nossa evolução" do internado, num lugar só.
   Usada pela Anamnese (modo Evolução enfermaria) e pelo Evoluir (Montar evolução de enfermaria). Não copiar.
   SOTENF.texto(e, ctx) → texto em letras normais (quem usa põe em maiúsculas).
     e   = campos (ENF_EMPTY / ENF_DEF): sit po|pre|cons, diag, eproc, n (POI/PO/DIH), decub, diur, evac, evacDias, consc, resp, o2,
           sono, dieta, hd, perf, cur, dorT, dorI, dorF[], analg, ctrl[], tmax, fecha[]
     ctx = { topo: 'quadril direito' (para a dor), sexo: 'M'|'F' (concordância), apar: frase dos dispositivos, aparQtd: nº de dispositivos, obs }
   Texto idêntico ao da Anamnese até a v88 (teste t_enf89 confere letra por letra). */
(function (G) {
'use strict';
const joinPt=a=>a.length<=1?(a[0]||''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const pick=(list,id)=>{const o=list.find(x=>x[0]===id);return o?(o[2]||o[1]):'';};
const E={
 sit:[['po','Pós-operatório'],['pre','Pré-operatório'],['cons','Conservador']],
 decub:[['ddh','DDH','em decúbito dorsal horizontal'],['elev','Decúbito elevado','em decúbito elevado'],['lat','Decúbito lateral','em decúbito lateral'],['polt','Poltrona','sentado em poltrona'],['deamb','Deambulando','deambulando no quarto']],
 diur:[['presente','Presente'],['ausente','Ausente'],['svd','SVD'],['fralda','Fralda']],
 evac:[['presente','Presente'],['ausente','Ausente']],
 consc:[['lo','Lúcido e orientado','lúcido e orientado'],['conf','Confuso','confuso'],['sono','Sonolento','sonolento'],['agit','Agitado','agitado'],['sed','Sedado','sedado']],
 resp:[['aa','AA sem desconforto','respirando em AA sem desconforto respiratório'],['cat','O₂ cateter','em O2 por cateter nasal'],['masc','O₂ máscara','em O2 por máscara'],['desc','Desconforto','com desconforto respiratório'],['vm','VM','em ventilação mecânica']],
 sono:[['pres','Preservado','sono preservado'],['prej','Prejudicado','sono prejudicado']],
 dieta:[['bem','Aceita bem','aceitando bem a dieta'],['parc','Aceitação parcial','com aceitação parcial da dieta'],['baixa','Baixa aceitação','com baixa aceitação da dieta'],['jejum','Jejum p/ procedimento','em jejum para procedimento'],['zero','Dieta zero','em dieta zero'],['sne','SNE','com dieta por SNE']],
 hd:[['est','Estável sem DVA','hemodinamicamente estável sem uso de DVA'],['dva','Em uso de DVA','em uso de DVA'],['inst','Instável','hemodinamicamente instável']],
 perf:[['boa','Bem perfundidas, TEC < 3s','com extremidades bem perfundidas e TEC < 3s'],['lenta','TEC lentificado','com TEC lentificado']],
 cur:[['limpo','Limpo e seco','curativo limpo e seco'],['serosa','Secreção serosa','curativo com secreção serosa'],['sh','Sero-hemática','curativo com secreção sero-hemática'],['pur','Purulenta','curativo com secreção purulenta'],['nao','Não avaliado','curativo não avaliado neste momento']],
 dorT:[['mantem','Mantém'],['melhora','Melhora'],['piora','Piora']],
 dorI:[['sem','Sem dor'],['discreta','Discreta'],['moderada','Moderada'],['intensa','Intensa']],
 dorF:[['à mobilização','Mobilização'],['à palpação local','Palpação local'],['à carga','Carga'],['ao repouso','Repouso']],
 ctrl:[['sem','Sem alterações'],['febre','Pico febril'],['pa','PA elevada'],['hipo','Hipotensão'],['taqui','Taquicardia'],['dessat','Dessaturação']],
 fecha:[['nega','Nega febre e intercorrências'],['estavel','Estável no período']]
};
const CTRL_T={pa:'níveis pressóricos elevados',hipo:'hipotensão',taqui:'taquicardia',dessat:'dessaturação'};
const ENF_EMPTY=()=>({sit:'',diag:'',eproc:'',n:'',decub:'',diur:'',evac:'',evacDias:'',consc:'',resp:'',o2:'',sono:'',dieta:'',hd:'',perf:'',cur:'',dorT:'',dorI:'',dorF:[],analg:'',ctrl:[],tmax:'',fecha:[]});
const ENF_DEF=()=>Object.assign(ENF_EMPTY(),{decub:'ddh',diur:'presente',evac:'presente',consc:'lo',resp:'aa',sono:'pres',dieta:'bem',hd:'est',perf:'boa',dorT:'mantem',dorI:'discreta',dorF:['à mobilização','à palpação local'],ctrl:['sem'],fecha:['nega','estavel']});
const GEN=[['acompanhado','acompanhada'],['desacompanhado','desacompanhada'],['internado','internada'],['encaminhado','encaminhada'],['trazido','trazida'],['transferido','transferida'],
 ['sedado','sedada'],['Sedado','Sedada'],['confuso','confusa'],['Confuso','Confusa'],['sonolento','sonolenta'],['Sonolento','Sonolenta'],['agitado','agitada'],['Agitado','Agitada'],['torporoso','torporosa'],
 ['orientado','orientada'],['Lúcido','Lúcida'],['lúcido','lúcida'],['Destro','Destra'],['Canhoto','Canhota'],['Avaliado','Avaliada'],['Submetido','Submetida'],['Admitido','Admitida'],
 ['traqueostomizado','traqueostomizada'],['sentado','sentada']];
function gen(t,sexo){if(sexo!=='F'||!t)return t;GEN.forEach(([m,f])=>{t=t.replace(new RegExp(`(^|[^A-Za-zÀ-ÿ])${m}(?=[^A-Za-zÀ-ÿ]|$)`,'g'),`$1${f}`);});return t;}
function texto(e,ctx){
 ctx=ctx||{};const S={sexo:ctx.sexo||'',aparato:ctx.aparQtd?[1]:[],obs:ctx.obs||''};const P=[];const n=String(e.n||'').trim();const diag=e.diag.trim(),pr=e.eproc.trim();
 const nOk=/^\d+$/.test(n);const po=nOk?(+n===0?'POI':`${+n}º PO`):'',dih=nOk?`, DIH ${+n}`:'';
 if(e.sit==='po')P.push(`Paciente em ${po||'pós-operatório'} de ${pr||'procedimento ortopédico'}${diag?`, por ${diag}`:''}.`);
 else if(e.sit==='pre')P.push(`Paciente internado${diag?` por ${diag}`:''}, aguardando ${pr||'procedimento cirúrgico'}${dih}.`);
 else if(e.sit==='cons')P.push(`Paciente internado${diag?` por ${diag}`:''}, em tratamento conservador${dih}.`);
 else if(diag)P.push(`Paciente internado por ${diag}${dih}.`);
 const B=[];
 // posição + eliminações
 const anyEv=e.decub||e.diur||e.evac||e.consc||e.resp||e.sono||e.dieta||e.hd||e.perf||e.dorI||e.dorT||e.dorF.length||e.cur||e.ctrl.length||e.fecha.length||S.aparato.length;
 if(anyEv){let s=(e.decub==='polt'||e.decub==='deamb')?`Avalio paciente na enfermaria, ${pick(E.decub,e.decub)}`:`Avalio paciente em leito de enfermaria${e.decub?' '+pick(E.decub,e.decub):''}`;
  const el2=[];
  if(e.diur==='presente'&&e.evac==='presente')el2.push('diurese e evacuação presentes');
  else{const dm={presente:'diurese presente',ausente:'diurese ausente',svd:'diurese por SVD',fralda:'diurese em fralda'};if(e.diur)el2.push(dm[e.diur]);
   if(e.evac==='presente')el2.push('evacuação presente');else if(e.evac==='ausente'){const d=parseInt(e.evacDias,10);el2.push(`evacuação ausente${d?` há ${d} dia${d>1?'s':''}`:''}`);}}
  if(el2.length)s+=`, com ${joinPt(el2)}`;B.push(s+'.');}
 const G=[];if(e.consc)G.push(pick(E.consc,e.consc));
 if(e.resp)G.push(e.resp==='cat'&&e.o2?`em O2 por cateter nasal a ${String(e.o2).replace('.',',')} L/min`:pick(E.resp,e.resp));
 ['sono','dieta','hd','perf'].forEach(k=>{if(e[k])G.push(pick(E[k],e[k]));});
 if(G.length)B.push(cap(G.join(', '))+'.');
 // dor
 const topo=ctx.topo||'';const loc=topo?` em ${topo}`:'';const F=e.dorF.length?' '+joinPt(e.dorF):'';const I=e.dorI&&e.dorI!=='sem'?e.dorI:'';const an=e.analg==='1'?', controlada com analgesia':'';
 if(e.dorI==='sem')B.push(e.dorT==='melhora'?'Refere melhora da dor, sem dor no momento.':'Nega dor no momento.');
 else if(I||e.dorT||e.dorF.length){
  if(e.dorT==='melhora')B.push(`Refere melhora da dor${I?`, atualmente ${I}`:''}${loc}${F}${an}.`);
  else if(e.dorT==='piora')B.push(`Refere piora da dor${I?`, atualmente ${I}`:''}${loc}${F}${an}.`);
  else B.push(`Refere ${e.dorT==='mantem'?'manter ':''}dor${I?' '+I:''}${loc}${F}${an}.`);}
 const ap=ctx.apar||'';if(ap)B.push(ap);
 if(e.cur)B.push(cap(pick(E.cur,e.cur))+'.');
 const febre=e.ctrl.includes('febre');
 if(e.ctrl.includes('sem'))B.push('Aos controles da enfermagem sem alterações.');
 else if(e.ctrl.length){const it=e.ctrl.map(c=>c==='febre'?(e.tmax.trim()?`pico febril de ${e.tmax.trim().replace('.',',')} °C`:'pico febril'):CTRL_T[c]);B.push(`Aos controles da enfermagem, ${joinPt(it)}.`);}
 if(e.fecha.includes('nega'))B.push(febre?'Nega demais intercorrências.':'Nega febre e demais intercorrências.');
 if(e.fecha.includes('estavel'))B.push('Mantendo-se estável no período.');
 if(B.length)P.push(B.join(' '));
 for(let i=0;i<P.length;i++)P[i]=gen(P[i],S.sexo);
 if(S.obs.trim())P.push(S.obs.trim());
 return P.join('\n\n');
}

G.SOTENF={E,CTRL_T,GEN,ENF_EMPTY,ENF_DEF,texto,gen,joinPt,cap,pick};
if(typeof module!=='undefined'&&module.exports)module.exports=G.SOTENF;
})(typeof window!=='undefined'?window:globalThis);
