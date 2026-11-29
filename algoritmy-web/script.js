const pageUrl=encodeURIComponent(window.location.href.split("#")[0]);
const htmlValidator=document.querySelector("#html-validator");
const cssValidator=document.querySelector("#css-validator");
if(htmlValidator)htmlValidator.href=`https://validator.w3.org/nu/?doc=${pageUrl}`;
if(cssValidator)cssValidator.href=`https://jigsaw.w3.org/css-validator/validator?uri=${pageUrl}&profile=css3svg&usermedium=all&warning=1&vextwarning=true`;

const questions = [
  {q:"Co se stane, když algoritmus poruší věcnou správnost?",a:["Program se nikdy nespustí.","Program se vždy zacyklí.","Program může pracovat, ale vrací chybné výsledky.","Program přeskočí vstup."],correct:2,why:"Věcná nesprávnost znamená chybný postup nebo vzorec, takže výsledek není správný."},
  {q:"Jak správně zapíšeme zlomek (A+B) / (C+D)?",a:["X := A+B / C+D","X := (A+B) / (C+D)","X := A+B / (C+D)","X := (A+B) / C+D"],correct:1,why:"Závorky zachovají čitatel i jmenovatel zlomku."},
  {q:"Jaký tvar má ve vývojovém diagramu vstupní a výstupní blok?",a:["Ovál","Kosočtverec","Obdélník","Kosodélník"],correct:3,why:"Kosodélník slouží pro vstup dat (Čti) i výstup výsledků (Zobraz)."},
  {q:"Která vlastnost zaručuje stejný výsledek pro stejné vstupy?",a:["Obecnost","Srozumitelnost","Jednoznačnost","Opakovatelnost"],correct:3,why:"Opakovatelnost neboli determinismus zajišťuje stejné chování při stejných podmínkách."},
  {q:"K čemu slouží překladač?",a:["Převádí program do strojového kódu.","Opravuje všechny logické chyby.","Kreslí vývojový diagram.","Překládá komentáře do češtiny."],correct:0,why:"Překladač převádí program z programovacího jazyka do strojového kódu."}
];
let current=0, score=0, chosen=Array(questions.length).fill(null);
const area=document.querySelector("#question-area"), progress=document.querySelector("#progress"), next=document.querySelector("#next-button"), result=document.querySelector("#result");
function render(){
  const item=questions[current];
  area.innerHTML=`<div class="question-count">OTÁZKA ${current+1} / ${questions.length}</div><h3 class="question-title">${item.q}</h3><div class="answers">${item.a.map((answer,i)=>`<label class="answer"><input type="radio" name="answer" value="${i}" ${chosen[current]===i?"checked":""}><span>${String.fromCharCode(65+i)}) ${answer}</span></label>`).join("")}</div>`;
  area.querySelectorAll('input').forEach(input=>input.addEventListener("change",()=>{chosen[current]=Number(input.value);next.disabled=false;}));
  progress.textContent=`Otázka ${current+1} z ${questions.length}`;
  next.textContent=current===questions.length-1?"Vyhodnotit test":"Další otázka →";
  next.disabled=chosen[current]===null;
}
next.addEventListener("click",()=>{
  if(chosen[current]===null)return;
  if(current<questions.length-1){current++;render();return;}
  score=questions.reduce((sum,q,i)=>sum+(chosen[i]===q.correct?1:0),0);
  area.hidden=true;progress.hidden=true;next.hidden=true;
  result.hidden=false;
  result.innerHTML=`<strong>Tvůj výsledek: ${score} z ${questions.length} bodů</strong><p>${score===5?"Skvělá práce. Máš to perfektně zvládnuté!":score>=3?"Dobrá práce. Zkus si ještě projít otázky, které ti nevyšly.":"Nevadí. Vrať se k přehledu a zkus test znovu."}</p><div class="review">${questions.map((q,i)=>`<p><b>${i+1}. ${chosen[i]===q.correct?"Správně":"Nesprávně"}.</b> ${q.why}</p>`).join("")}</div><button class="button button-primary" id="restart" type="button">Zkusit znovu ↻</button>`;
  document.querySelector("#restart").addEventListener("click",()=>{current=0;score=0;chosen=Array(questions.length).fill(null);area.hidden=false;progress.hidden=false;next.hidden=false;result.hidden=true;render();});
});
render();
