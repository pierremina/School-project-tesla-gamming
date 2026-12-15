const $ = (id) => document.getElementById(id);
const vocab = [
  {en:"Apple",ar:"تفاحة"},{en:"Beautiful",ar:"جميل"},{en:"Book",ar:"كتاب"},{en:"Friend",ar:"صديق"},{en:"Water",ar:"ماء"},{en:"School",ar:"مدرسة"},{en:"Clever",ar:"ذكي"},{en:"Journey",ar:"رحلة"},{en:"Window",ar:"نافذة"},{en:"Happiness",ar:"سعادة"},{en:"Careful",ar:"حذر"},{en:"Improve",ar:"يطوّر"}
];
const grammarLessons = [
 {title:"Present Simple",tag:"ابتدائي • إعدادي",desc:"نستخدمه للعادات والحقائق والأشياء المتكررة. مع he / she / it نضيف غالبًا s للفعل.",example:"She plays tennis every Friday."},
 {title:"Past Simple",tag:"ابتدائي • إعدادي",desc:"نستخدمه لحدث بدأ وانتهى في الماضي. الأفعال المنتظمة غالبًا نضيف لها ed، وغير المنتظمة لها شكل خاص.",example:"We visited our grandma yesterday."},
 {title:"Present Continuous",tag:"إعدادي",desc:"لحدث يحدث الآن أو في الفترة الحالية. التكوين: am / is / are + verb-ing.",example:"I am studying English now."},
 {title:"Future Simple",tag:"إعدادي • ثانوي",desc:"للتعبير عن المستقبل أو التوقعات. التكوين الشائع: will + المصدر.",example:"They will travel tomorrow."},
 {title:"Comparatives",tag:"إعدادي",desc:"للمقارنة بين اثنين. نستخدم غالبًا -er أو more قبل الصفة، ثم than.",example:"Ali is taller than Omar."},
 {title:"Present Perfect",tag:"ثانوي",desc:"لخبرة أو حدث له صلة بالحاضر. التكوين: have / has + التصريف الثالث.",example:"I have finished my homework."},
 {title:"Conditionals",tag:"ثانوي",desc:"الشرط الصفري للحقائق: If + present, present. والأول لاحتمال في المستقبل: If + present, will + verb.",example:"If it rains, I will stay home."},
 {title:"Modal Verbs",tag:"إعدادي • ثانوي",desc:"أفعال مساعدة مثل can للقدرة، must للإلزام، should للنصيحة. يأتي بعدها الفعل في المصدر.",example:"You should drink more water."},
 {title:"Articles",tag:"ابتدائي • إعدادي",desc:"a قبل اسم مفرد يبدأ بصوت ساكن، an قبل صوت متحرك، وthe لشيء محدد أو معروف.",example:"I saw an elephant and a cat."}
];
const grammarQuestions = [
 {q:"He ___ to school every day.",a:["go","goes","going","went"],c:1,why:"مع He في المضارع البسيط نضيف s للفعل: goes."},
 {q:"They ___ football yesterday.",a:["play","plays","played","playing"],c:2,why:"كلمة yesterday تدل على الماضي البسيط: played."},
 {q:"Look! The baby ___.",a:["sleep","sleeps","is sleeping","slept"],c:2,why:"Look! تدل على شيء يحدث الآن: is sleeping."},
 {q:"I think it ___ rain tomorrow.",a:["will","was","does","has"],c:0,why:"نستخدم will للتعبير عن المستقبل."},
 {q:"Sara is ___ than Mona.",a:["tall","taller","tallest","more tall"],c:1,why:"في المقارنة بين اثنين نستخدم taller than."},
 {q:"She has ___ her homework.",a:["finish","finishes","finished","finishing"],c:2,why:"المضارع التام: has + التصريف الثالث finished."},
 {q:"If you study, you ___ pass.",a:["will","are","did","have"],c:0,why:"الشرط الأول: If + مضارع، will + مصدر."},
 {q:"You ___ wear a seat belt. It's important.",a:["can","should","might to","are"],c:1,why:"should تُستخدم للنصيحة."},
 {q:"I ate ___ orange.",a:["a","an","the a","some"],c:1,why:"نستخدم an قبل كلمة orange لأنها تبدأ بصوت متحرك."}
];
const readingQuestions = [
 {q:"When does Mona go to the park?",a:["Every Friday","Every Monday","Every night","On Sunday"],c:0,why:"النص يقول: every Friday."},
 {q:"What do Mona and her friends play?",a:["Basketball","Football","Tennis","Chess"],c:1,why:"النص يقول إنهم يلعبون football."},
 {q:"What do they eat?",a:["Pizza","Apples","Sandwiches","Cake"],c:2,why:"بعد اللعب يأكلون sandwiches."}
];
const writingQuestions = [
 {q:"أنا أحب القراءة.",answers:["i love reading","i like reading"],display:"I love reading.",why:"يمكنك قول I love reading أو I like reading."},
 {q:"هي تذهب إلى المدرسة كل يوم.",answers:["she goes to school every day","she goes to school everyday"],display:"She goes to school every day.",why:"مع She نستخدم goes في المضارع البسيط."},
 {q:"نحن لعبنا كرة القدم أمس.",answers:["we played football yesterday","we played soccer yesterday"],display:"We played football yesterday.",why:"played هو الماضي من play."},
 {q:"أين تعيش؟",answers:["where do you live"],display:"Where do you live?",why:"السؤال في المضارع البسيط: Where do you + المصدر."},
 {q:"أنا أدرس الإنجليزية الآن.",answers:["i am studying english now","i'm studying english now"],display:"I am studying English now.",why:"لحدث يحدث الآن نستخدم am + verb-ing."}
];
let xp=0, correctTotal=0, answered=0, vocabMode="en", vocabIndex=0, grammarIndex=0, readingIndex=0, writingIndex=0, soundOn=true;
const shuffled = arr => [...arr].sort(()=>Math.random()-.5);
function updateStats(){ $("totalXp").textContent=xp; $("completedCount").textContent=correctTotal; $("progressText").textContent=Math.min(100,Math.round(answered/35*100))+"% مكتمل"; $("progressBar").style.width=Math.min(100,answered/35*100)+"%"; $("levelBadge").textContent="المستوى: "+(xp>=250?"متقدم":xp>=100?"متوسط":"مبتدئ");}
function reward(points=10){xp+=points;correctTotal++;answered++;updateStats();toast("ممتاز! +" + points + " نقطة ⭐");}
function miss(){answered++;updateStats();}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1700);}
function showSection(name){document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===name));document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.section===name));window.scrollTo({top:0,behavior:"smooth"});}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>showSection(b.dataset.section)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showSection(b.dataset.go)));
$("soundToggle").onclick=()=>{soundOn=!soundOn;$("soundToggle").textContent=soundOn?"🔊":"🔇";};
function speak(text){if(!soundOn)return;if(!("speechSynthesis" in window)){toast("الصوت غير مدعوم في المتصفح");return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=.86;speechSynthesis.speak(u);}
function renderVocab(){
 const item=vocab[vocabIndex%vocab.length];$("vocabCounter").textContent=`السؤال ${vocabIndex+1} من ${vocab.length}`;
 $("vocabFeedback").textContent="";$("vocabFeedback").className="feedback";$("nextVocab").disabled=true;
 let prompt,hint,correct,opts;
 if(vocabMode==="en"){prompt=item.en;hint="ما معنى الكلمة بالعربي؟";correct=item.ar;opts=shuffled([item.ar,...shuffled(vocab.filter(x=>x!==item)).slice(0,3).map(x=>x.ar)]);}
 else if(vocabMode==="ar"){prompt=item.ar;hint="اختار الترجمة الإنجليزية الصحيحة.";correct=item.en;opts=shuffled([item.en,...shuffled(vocab.filter(x=>x!==item)).slice(0,3).map(x=>x.en)]);}
 else {prompt=item.en.replace(/[aeiou]/i,"_");hint="الكلمة معناها: "+item.ar+" — اكتب الحرف الناقص.";correct=item.en;opts=[];}
 $("vocabPrompt").textContent=prompt;$("vocabHint").textContent=hint;
 const box=$("vocabAnswers");box.innerHTML="";
 if(vocabMode==="spell"){const inp=document.createElement("input");inp.className="writing-input";inp.id="spellInput";inp.placeholder="اكتب الكلمة كاملة بالإنجليزي";inp.style.direction="ltr";box.append(inp);const btn=document.createElement("button");btn.className="primary-btn";btn.textContent="تحقق";btn.onclick=()=>{const ok=inp.value.trim().toLowerCase()===correct.toLowerCase();finishAnswer(ok,correct,$("vocabFeedback"),$("nextVocab"),10,"vocab");};box.append(btn);}
 else opts.forEach(opt=>{const b=document.createElement("button");b.className="answer";b.textContent=opt;b.onclick=()=>{const ok=opt===correct;b.classList.add(ok?"correct":"wrong");[...box.children].forEach(x=>x.disabled=true);if(!ok)[...box.children].find(x=>x.textContent===correct)?.classList.add("correct");finishAnswer(ok,correct,$("vocabFeedback"),$("nextVocab"),10,"vocab");};box.append(b);});
}
function finishAnswer(ok,correct,feedback,next,points){feedback.className="feedback "+(ok?"good":"bad");feedback.textContent=ok?"إجابة صحيحة! أحسنت 🎉":"مش بالضبط. الإجابة الصحيحة: "+correct; if(ok)reward(points);else miss();next.disabled=false;}
$("vocabModes").querySelectorAll("button").forEach(b=>b.onclick=()=>{vocabMode=b.dataset.mode;vocabIndex=0;$("vocabModes").querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));renderVocab();});
$("nextVocab").onclick=()=>{vocabIndex++;renderVocab();};
function renderLessons(){$("lessonGrid").innerHTML=grammarLessons.map(l=>`<article class="lesson"><span class="lesson-tag">${l.tag}</span><h3>${l.title}</h3><p>${l.desc}</p><div class="example">${l.example}</div></article>`).join("");}
function renderGrammar(){const q=grammarQuestions[grammarIndex%grammarQuestions.length];$("grammarCounter").textContent=`السؤال ${grammarIndex+1} من ${grammarQuestions.length}`;$("grammarPrompt").textContent=q.q;$("grammarFeedback").textContent="";$("grammarFeedback").className="feedback";$("nextGrammar").disabled=true;const box=$("grammarAnswers");box.innerHTML="";q.a.forEach((a,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=a;b.onclick=()=>{const ok=i===q.c;b.classList.add(ok?"correct":"wrong");[...box.children].forEach(x=>x.disabled=true);if(!ok)box.children[q.c].classList.add("correct");$("grammarFeedback").className="feedback "+(ok?"good":"bad");$("grammarFeedback").textContent=(ok?"إجابة صحيحة! ":"الإجابة الصحيحة: "+q.a[q.c]+". ")+q.why;if(ok)reward(15);else miss();$("nextGrammar").disabled=false;};box.append(b);});}
$("nextGrammar").onclick=()=>{grammarIndex++;renderGrammar();};
function renderReading(){const q=readingQuestions[readingIndex%readingQuestions.length];$("readingAnswers").innerHTML="";$("readingFeedback").textContent="";$("readingFeedback").className="feedback";$("retryReading").disabled=true;q.a.forEach((a,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=a;b.onclick=()=>{const ok=i===q.c;b.classList.add(ok?"correct":"wrong");[...$("readingAnswers").children].forEach(x=>x.disabled=true);if(!ok)$("readingAnswers").children[q.c].classList.add("correct");$("readingFeedback").className="feedback "+(ok?"good":"bad");$("readingFeedback").textContent=(ok?"رائع! ":"الإجابة الصحيحة: "+q.a[q.c]+". ")+q.why;if(ok)reward(10);else miss();$("retryReading").disabled=false;};$("readingAnswers").append(b);});}
$("retryReading").onclick=()=>{readingIndex++;renderReading();};
$("readAloud").onclick=()=>speak("Mona goes to the park every Friday. She meets her friends and they play football. After that, they eat sandwiches and talk about school. Mona loves spending time with her friends.");
function renderWriting(){const q=writingQuestions[writingIndex%writingQuestions.length];$("writingPrompt").textContent=q.q;$("writingInput").value="";$("writingInput").disabled=false;$("checkWriting").disabled=false;$("nextWriting").disabled=true;$("writingFeedback").textContent="";$("writingFeedback").className="feedback";}
$("checkWriting").onclick=()=>{const q=writingQuestions[writingIndex%writingQuestions.length];const value=$("writingInput").value.trim().toLowerCase().replace(/[.!?]/g,"").replace(/\s+/g," ");const accepted=q.answers.map(x=>x.toLowerCase().replace(/[.!?]/g,""));const ok=accepted.includes(value);$("writingFeedback").className="feedback "+(ok?"good":"bad");$("writingFeedback").textContent=ok?"ممتاز! كتابتك صحيحة ✨":`الإجابة النموذجية: ${q.display} — ${q.why}`;if(ok)reward(15);else miss();$("writingInput").disabled=true;$("checkWriting").disabled=true;$("nextWriting").disabled=false;};
$("nextWriting").onclick=()=>{writingIndex++;renderWriting();};
updateStats();renderVocab();renderLessons();renderGrammar();renderReading();renderWriting();
