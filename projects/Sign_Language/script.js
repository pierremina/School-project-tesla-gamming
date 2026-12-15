// Isharaty: 20 beginner vocabulary entries for American Sign Language (ASL).
// Written descriptions are simplified study notes, not a replacement for a visual demonstration.
const signs = [
{name:"Hello",category:"Greetings",emoji:"👋",how:"Start with an open hand near your forehead, palm facing outward. Move your hand outward in a small greeting motion.",use:"Use this to greet someone when you meet them."},
{name:"Goodbye",category:"Greetings",emoji:"🖐️",how:"Raise an open hand and wave it gently. In ASL, the exact form can depend on the context.",use:"Use this when leaving or ending a conversation."},
{name:"Thank you",category:"Greetings",emoji:"🙏",how:"Place the fingertips of your open dominant hand near your chin, then move the hand forward and slightly down.",use:"Use this to show gratitude or appreciation."},
{name:"Please",category:"Communication",emoji:"🙂",how:"Place your open hand on your chest and move it in a small circular motion.",use:"Use this as a polite expression when making a request."},
{name:"Sorry",category:"Feelings",emoji:"💛",how:"Make a loose fist and place it over your chest. Move it in a small circular motion.",use:"Use this to apologize."},
{name:"Yes",category:"Communication",emoji:"👍",how:"Make a fist with your thumb extended, then move the fist slightly as if nodding your head.",use:"Use this to agree or answer positively."},
{name:"No",category:"Communication",emoji:"🙅",how:"Bring your index and middle fingers toward your thumb, opening and closing them together.",use:"Use this to disagree or give a negative answer."},
{name:"Can",category:"Communication",emoji:"💪",how:"Make two fists and hold them in front of your body, then move them down slightly. Hand position and movement matter.",use:"Use this to express ability or ask about what someone can do."},
{name:"Help",category:"Daily needs",emoji:"🆘",how:"Place your dominant hand in a thumbs-up shape on the open palm of your other hand, then lift both hands slightly.",use:"Use this when asking someone for assistance."},
{name:"Water",category:"Daily needs",emoji:"💧",how:"Form the ASL letter W with your dominant hand and tap the side of your chin with your index finger.",use:"Use this to ask for water or talk about water."},
{name:"Eat",category:"Daily needs",emoji:"🍎",how:"Bring the fingertips of your dominant hand together with your thumb, then tap them near your mouth.",use:"Use this to talk about eating or food."},
{name:"Bathroom",category:"Daily needs",emoji:"🚻",how:"Form the ASL letter T with your hand and give it a small side-to-side movement.",use:"Use this to ask where the bathroom is or say you need to go."},
{name:"Home",category:"Daily needs",emoji:"🏠",how:"Bring the fingertips of your open hand near your mouth, then move them toward your cheek.",use:"Use this when talking about your home."},
{name:"Love",category:"Feelings",emoji:"❤️",how:"Cross both arms over your chest as if giving yourself a hug.",use:"Use this to express love or affection."},
{name:"Happy",category:"Feelings",emoji:"😊",how:"Place both open hands in front of your chest and move them upward in a light, repeated motion.",use:"Use this to express happiness."},
{name:"Sad",category:"Feelings",emoji:"😔",how:"Hold both open hands in front of your face and move them downward. Facial expression also contributes to the meaning.",use:"Use this to express sadness."},
{name:"I / Me",category:"People and questions",emoji:"🙋",how:"Point your index finger toward your own chest.",use:"Use this when referring to yourself."},
{name:"You",category:"People and questions",emoji:"👉",how:"Point your index finger toward the person you are addressing.",use:"Use this when referring to the person you are speaking to."},
{name:"What",category:"People and questions",emoji:"❓",how:"The sign is commonly made with both hands open and palms up, moving them slightly. Learn the exact form in a full ASL sentence.",use:"Use this to ask for information about something."},
{name:"Name",category:"People and questions",emoji:"🪪",how:"Hold your index and middle fingers on each hand extended. Tap the fingers of one hand across the fingers of the other hand.",use:"Use this when asking or talking about someone's name. Fingerspelling can be used for names."}
];
const cards=document.getElementById('cards'),search=document.getElementById('search'),category=document.getElementById('category');
function renderCards(){const q=search.value.trim().toLowerCase(),cat=category.value;const filtered=signs.filter(s=>(cat==='all'||s.category===cat)&&(s.name.toLowerCase().includes(q)||s.category.toLowerCase().includes(q)||s.how.toLowerCase().includes(q)||s.use.toLowerCase().includes(q)));document.getElementById('resultCount').textContent=`Showing ${filtered.length} of ${signs.length} signs`;cards.innerHTML=filtered.map(s=>`<article class="card"><div class="card-top"><span class="badge">${s.category}</span><span class="emoji" aria-hidden="true">${s.emoji}</span></div><h3>${s.name}</h3><div class="english">ASL VOCABULARY</div><p><b>✋ How to sign:</b> ${s.how}</p><p class="use"><b>🎯 When to use it:</b> ${s.use}</p></article>`).join('');if(!filtered.length)cards.innerHTML='<p>No matching signs found. Try another search.</p>';}
search.addEventListener('input',renderCards);category.addEventListener('change',renderCards);renderCards();
const tabs=[...document.querySelectorAll('.tab')];tabs.forEach(tab=>tab.addEventListener('click',()=>{tabs.forEach(t=>t.classList.toggle('active',t===tab));document.getElementById('learnView').classList.toggle('hidden',tab.dataset.view!=='learn');document.getElementById('quizView').classList.toggle('hidden',tab.dataset.view!=='quiz');}));document.getElementById('totalCount').textContent=signs.length;
let questions=[],questionIndex=0,score=0,answered=false;
const questionEl=document.getElementById('question');
const clueEl=document.getElementById('clue');
const answersEl=document.getElementById('answers');
const feedbackEl=document.getElementById('feedback');
const nextButton=document.getElementById('nextQuestion');
const restartButton=document.getElementById('restartQuiz');
const signVisual=document.getElementById('signVisual');
const signPicture=document.getElementById('signPicture');
const explanation=document.getElementById('explanation');

// These visual cues are illustrative symbols, not photographic demonstrations of ASL handshapes.
const visualCues={
  "Hello":"👋", "Goodbye":"🖐️", "Thank you":"🙏", "Please":"✋", "Sorry":"✊",
  "Yes":"👍", "No":"🤏", "Can":"💪", "Help":"🙌", "Water":"🖖",
  "Eat":"🤌", "Bathroom":"🤙", "Home":"🫳", "Love":"🤟", "Happy":"👐",
  "Sad":"👇", "I / Me":"☝️", "You":"👉", "What":"🤷", "Name":"✌️"
};
function shuffle(items){return [...items].sort(()=>Math.random()-.5)}
function startQuiz(){
  questions=shuffle(signs).slice(0,10);questionIndex=0;score=0;answered=false;
  document.getElementById('score').textContent=score;
  restartButton.classList.add('hidden');nextButton.classList.add('hidden');
  showQuestion();
}
function showQuestion(){
  answered=false;feedbackEl.textContent='';feedbackEl.style.color='';
  nextButton.classList.add('hidden');explanation.classList.add('hidden');
  const current=questions[questionIndex];
  document.getElementById('questionNumber').textContent=`Question ${questionIndex+1} of ${questions.length}`;
  document.getElementById('progressBar').style.width=`${questionIndex/questions.length*100}%`;
  questionEl.textContent='Which ASL sign is shown in the picture?';
  clueEl.textContent='Study the visual cue and choose the matching English sign.';
  signVisual.textContent=visualCues[current.name]||current.emoji;
  signPicture.setAttribute('aria-label',`Illustrative visual cue for an ASL sign. Question ${questionIndex+1}.`);
  const choices=shuffle([current,...shuffle(signs.filter(s=>s!==current)).slice(0,3)]);
  answersEl.innerHTML='';
  choices.forEach(choice=>{
    const b=document.createElement('button');b.className='answer';b.textContent=choice.name;
    b.addEventListener('click',()=>chooseAnswer(b,choice===current,current));
    answersEl.appendChild(b);
  });
}
function chooseAnswer(button,isCorrect,correctSign){
  if(answered)return;answered=true;
  [...answersEl.children].forEach(b=>{b.disabled=true;if(b.textContent===correctSign.name)b.classList.add('correct')});
  if(isCorrect){score++;feedbackEl.textContent='Correct! Well done. 👏';feedbackEl.style.color='var(--green)';}
  else{button.classList.add('wrong');feedbackEl.textContent=`Not quite. The correct answer is: ${correctSign.name}.`;feedbackEl.style.color='var(--red)';}
  explanation.innerHTML=`<strong>How to form “${correctSign.name}”</strong>${correctSign.how}<br><strong>When to use it</strong>${correctSign.use}`;
  explanation.classList.remove('hidden');
  document.getElementById('score').textContent=score;
  nextButton.classList.remove('hidden');
  nextButton.textContent=questionIndex===questions.length-1?'See your results':'Next question →';
}
nextButton.addEventListener('click',()=>{
  if(questionIndex<questions.length-1){questionIndex++;showQuestion();}
  else{
    questionEl.textContent=`Your result: ${score} out of ${questions.length}`;
    clueEl.textContent=score>=8?'Excellent work! Keep practicing your ASL vocabulary.':'Good start! Review the sign cards and try again.';
    signVisual.textContent='🏆';signPicture.setAttribute('aria-label','Quiz results trophy');
    answersEl.innerHTML='';feedbackEl.textContent='';explanation.classList.add('hidden');
    nextButton.classList.add('hidden');restartButton.classList.remove('hidden');
    document.getElementById('progressBar').style.width='100%';
  }
});
restartButton.addEventListener('click',startQuiz);
startQuiz();
