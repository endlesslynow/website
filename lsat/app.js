const $ = id => document.getElementById(id);
const dialog = document.querySelector('dialog');
const days = weeks.flatMap(([topic, rows]) => rows.map(([label,title,links,review,kind]) => ({
  label,title,links,review,kind,date:new Date(2026, 11 + ['Dec','Jan','Feb','Mar','Apr'].indexOf(label.slice(4,7)), Number(label.slice(8)))
})));
function read(key) {
  try { return localStorage.getItem('lsat.'+key) || ''; } catch { return ''; }
}
function save(key,value) {
  try { localStorage.setItem('lsat.'+key,value); }
  catch { $('mode').textContent='Browser storage unavailable. Changes will be lost on reload.'; }
}
// Ticks saved before 22 December 2026 are found through oldPlaces in plan.js and the list below.
// Previous checkbox positions for tasks moved in the balanced plan.
const moved = {
  "0-0": "1-0",
  "0-1": "0-0",
  "1-0": "1-1",
  "1-1": "1-2",
  "1-2": "1-3",
  "1-3": "1-4",
  "1-4": "1-5",
  "1-5": "1-6",
  "8-4": "12-4",
  "8-5": null,
  "9-4": "10-0",
  "9-5": "10-1",
  "10-0": "10-2",
  "10-1": "10-3",
  "10-2": "10-4",
  "10-3": "10-5",
  "10-4": "10-6",
  "10-5": "11-0",
  "10-6": "11-1",
  "10-7": "11-2",
  "10-8": "11-3",
  "10-9": "11-8",
  "10-10": "11-9",
  "11-0": "11-4",
  "11-1": "11-5",
  "11-2": "11-6",
  "11-3": "11-7",
  "11-4": "11-10",
  "11-5": "11-11",
  "11-6": "11-12",
  "11-7": "11-13",
  "11-8": "10-7",
  "12-4": "12-5",
  "12-5": "12-6",
  "12-6": "12-7",
  "12-7": "12-9",
  "12-8": "12-10",
  "12-9": "12-11",
  "12-10": "14-4",
  "13-7": "12-12",
  "13-8": "12-13",
  "13-9": "12-14",
  "14-4": "15-0",
  "14-5": "16-4",
  "14-6": null,
  "15-0": "15-1",
  "15-1": "15-2",
  "15-2": "15-3",
  "15-3": "15-4",
  "15-4": "15-5",
  "15-5": "15-6",
  "15-6": "15-7",
  "15-7": "15-8",
  "15-8": "15-9",
  "15-9": "15-10",
  "15-10": "15-11",
  "16-4": "16-5",
  "16-5": "16-6",
  "16-6": "16-8",
  "16-7": "16-9",
  "16-8": "16-10",
  "16-9": "17-0",
  "17-0": "17-1",
  "17-1": "17-2",
  "17-2": "17-3",
  "17-3": "17-4",
  "17-4": "17-5",
  "17-5": "17-6",
  "17-6": "17-7",
  "17-7": "17-8",
  "17-8": "17-9",
  "17-9": "17-10",
  "18-9": "18-11",
  "19-5": "15-12",
  "19-6": "15-13",
  "19-7": "20-0",
  "19-8": "20-1",
  "20-0": "20-2",
  "20-1": "20-3",
  "20-2": "20-4",
  "20-3": "20-5",
  "20-4": "20-6",
  "20-5": "20-7",
  "20-6": "20-8",
  "20-7": "20-9",
  "20-8": "20-10",
  "20-9": "20-11",
  "20-10": "20-12",
  "23-6": "18-10",
  "23-7": "20-13",
  "23-8": "20-14",
  "23-9": "20-15",
  "23-10": "20-16",
  "23-11": "18-9",
  "26-5": null,
  "28-0": null,
  "28-1": "28-0",
  "28-2": "28-1",
  "28-3": "28-2",
  "28-4": "28-3",
  "28-5": "28-4",
  "28-6": "28-5",
  "28-7": "28-6",
  "29-4": "33-5",
  "29-5": "33-6",
  "29-6": "33-7",
  "31-0": null,
  "31-1": "31-0",
  "31-2": "31-1",
  "31-3": "31-2",
  "31-4": "31-3",
  "31-5": "31-4",
  "31-6": null,
  "33-5": "33-8",
  "34-0": null,
  "44-0": null,
  "34-1": "34-0",
  "34-2": "34-1",
  "34-3": "34-2",
  "40-0": null,
  "41-0": null,
  "43-0": null
};
const lessons = [];
function markToday(){
  const now = new Date();
  now.setHours(0,0,0,0);
  lessons.forEach((lesson,i)=>{
    const today = +days[i].date === +now;
    lesson.classList.toggle('today',today);
    lesson.querySelector('.tag').textContent=today ? 'Today' : '';
  });
  const next=days.findIndex(day=>day.date>=now);
  $('today').textContent=next<0?'Final check':+days[next].date===+now?'Today':'Next session';
  return next<0?days.length-1:next;
}
const quizBoxes={};
function sheetBlock(sheet){
  const block=document.createElement('div');
  block.innerHTML=`<h3 class="activity">Notes and tests</h3>`;
  const activities=[['read','#sheet-','Read the notes'],['quiz','#quiz-','Take Practice Test'],['real','#real-','Real Quiz']];
  if(secondRealQuizzes[sheet.n])activities.push(['real2','#real2-','Real Quiz 2']);
  activities.forEach(([kind,href,text])=>{
    const task=document.createElement('div');
    task.className='task';
    task.innerHTML='<label><input type="checkbox"></label><a></a>';
    const link=task.querySelector('a');
    link.href=href+sheet.n;
    link.textContent=text;
    const detail=document.createElement('small');
    detail.textContent=sheet.title+(kind!=='read'&&read(kind+'.'+sheet.n+'.score')?' · last score '+read(kind+'.'+sheet.n+'.score'):'');
    link.append(detail);
    const box=task.querySelector('input');
    const key='sheet.'+sheet.n+'.'+kind;
    box.checked=read(key)==='yes';
    box.setAttribute('aria-label','Complete '+text+', '+sheet.title);
    box.onchange=()=>save(key,box.checked?'yes':'no');
    if(kind!=='read')quizBoxes[kind+sheet.n]={box,detail};
    block.append(task);
  });
  return block;
}

// Same layout for a lesson that still has to be written. It becomes a normal lesson once lessons.js has it.
function unwrittenBlock(){
  const block=document.createElement('div');
  block.innerHTML='<h3 class="activity">Notes and tests</h3>'+['Read the notes','Take Practice Test','Real Quiz'].map(text=>
    `<div class="task"><label><input type="checkbox" disabled aria-label="${text}, not written yet"></label><span class="unwritten">${text}<small>Not written yet</small></span></div>`).join('');
  return block;
}

function makeLesson(day,i){
  const lesson=document.createElement('details');
  lesson.innerHTML=`
    <summary>
      <span class="meta">${i<days.length-1?'Day '+(i+1)+' · ':''}<time>${day.label}</time><span class="tag"></span></span>
      <strong>${day.title}</strong>
    </summary>
    <div class="body">
      <div class="tasks"></div>
      <div class="instructions">${day.review}</div>
    </div>`;
  const container=lesson.querySelector('.tasks');
  const links=day.links.map(html=>{
    const temp=document.createElement('div');
    temp.innerHTML=html;
    const link=temp.querySelector('a');
    const info=link.nextSibling?.textContent.trim();
    if(info)link.dataset.length=info.slice(1,-1);
    return link;
  });
  // The notes and test for this day's lesson come first, then every other link.
  const sheets=studySheets.filter(sheet=>links.some(link=>link.href===sheet.video));
  sheets.forEach(sheet=>container.append(sheetBlock(sheet)));
  if(day.kind==='lesson'&&!sheets.length)container.append(unwrittenBlock());
  // Optional links stay hidden until opened. The day's instructions go inside too.
  const optional=document.createElement('details');
  optional.className='optional';
  optional.innerHTML='<summary>Optional links</summary>';
  const tasks=document.createElement('div');
  optional.append(tasks);
  const instructions=lesson.querySelector('.instructions');
  if(day.kind==='lesson'){
    container.append(optional);
    optional.append(instructions);
  }
  // Practice days show their tasks and instructions straight away.
  else if(links.length)container.append(tasks);
  const positions=links.map((_,n)=>n);
  let group='';
    positions.forEach((n,j)=>{
      const link=links[n];
      const task=document.createElement('div');
      task.className='task';
      task.innerHTML='<label><input type="checkbox"></label>';
      const prefix=link.textContent.split(' – ')[0]+' – ';
      if(prefix!==group){
        group=links[positions[j+1]]?.textContent.startsWith(prefix)?prefix:'';
        if(group){
          const heading=document.createElement('h3');
          heading.textContent=group.slice(0,-3);
          tasks.append(heading);
        }
      }
      if(group){
        link.setAttribute('aria-label',link.textContent);
        link.textContent=link.textContent.slice(group.length);
      }
      if(link.pathname.endsWith('-sample-questions')){
        const text=link.textContent;
        const numbers=text.match(/Q[0-9–]+(?: and Q[0-9–]+)?/)[0];
        const section=text.includes(' RC ')?'RC':'LR';
        const detail=document.createElement('small');
        detail.textContent='LSAC '+section+' sample'+(text.includes('with explanations')?' with explanations':'');
        const action=text.includes('recheck')?'Recheck ':text.includes('first attempt')?'First attempt · ':'';
        link.textContent=action+(numbers.length>3 && /[– ]/.test(numbers)?'Questions ':'Question ')+numbers.replaceAll('Q','');
        link.append(detail);
      }
      if(link.dataset.length){
        const length=document.createElement('small');
        length.textContent=link.dataset.length;
        link.append(length);
      }
      task.append(link);
      const box=task.querySelector('input');
      const position=oldPlaces[i][n];
      const oldKey=Object.hasOwn(moved,position)?moved[position]:position;
      const key='spread.'+i+'-'+n;
      box.checked=(read(key) || read('balanced.'+position) || (oldKey && read(oldKey)))==='yes';
      box.setAttribute('aria-label','Complete '+(link.getAttribute('aria-label')||link.firstChild.textContent));
      box.onchange=()=>save(key,box.checked?'yes':'no');
      tasks.append(task);
    });
  lessons.push(lesson);
  $('schedule').append(lesson);
}
weeks.forEach(([topic,rows],w)=>{
  const heading=document.createElement('h2');
  heading.textContent=w===weeks.length-1?'April 2027':`Part ${w+1} · ${topic}`;
  $('schedule').append(heading);
  rows.forEach(()=>makeLesson(days[lessons.length],lessons.length));
});
markToday();
const saved=read('open');
lessons.forEach((lesson,i)=>{
  lesson.open=saved?saved.split(',').includes(String(i)):lesson.classList.contains('today');
  lesson.ontoggle=()=>save('open',lessons.map((item,j)=>item.open?j:'').join(','));
});
$('today').onclick=()=>{
  const lesson=lessons[markToday()];
  lesson.open=true;
  lesson.scrollIntoView({block:'start'});
  lesson.querySelector('summary').focus({preventScroll:true});
};
function refreshAtMidnight(){
  const now=new Date();
  const tomorrow=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  setTimeout(()=>{markToday();refreshAtMidnight();},tomorrow-now+100);
}
refreshAtMidnight();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)markToday();});
refs.preptests=['PrepTests',`
  <input id="find-test" type="search" aria-label="Find a PrepTest" placeholder="Test number or June 2007">
  <div id="test-list"></div>`];
function showTests(){
  const search=$('find-test');
  const tests=[...Array.from({length:90},(_,i)=>90-i),200706];
  search.oninput=()=>{
    const term=search.value.toLowerCase().replace(/^(?:preptest|pt|test|pdf)\s*/,'').trim();
    $('test-list').innerHTML=tests.map(id=>{
      const label=id===200706?'June 2007':String(id);
      const format=id<=28 || (id>=39 && id<=51)?'jpg':'html';
      if(!label.toLowerCase().includes(term))return '';
      return `<div class="test-row">
        <a target="_blank" rel="noopener" href="pdfs/pt${id}.pdf">PrepTest ${label} <small>PDF</small></a>
        <a target="_blank" rel="noopener" href="keys/pt${id}.${format}" aria-label="Answer key for PrepTest ${label}">Answer key</a>
      </div>`;
    }).join('')||'<p>No matches. Try 1 through 90 or June 2007.</p>';
  };
  search.oninput();
}
refs.resources=['Resources',Object.entries(refs).map(([id,[title]])=>`<a href="#${id}">${title}</a>`).join('')+
  '<h3>Notes</h3>'+studySheets.map(l=>`<a href="#sheet-${l.n}">${l.n}. ${l.title}</a>`).join('')];
studySheets.forEach(l=>{
  const second=secondRealQuizzes[l.n];
  if(second)refs['real2-'+l.n]=['Real Quiz 2 · '+l.title,''];
  const extra=second?` · <a href="#real2-${l.n}">Real Quiz 2</a>`:'';
  refs['sheet-'+l.n]=['Notes '+l.n+' · '+l.title,`<p class="sheet-top"><a target="_blank" rel="noopener" href="${l.video}">Watch the video lesson</a> · <a href="#quiz-${l.n}">Take Practice Test</a> · <a href="#real-${l.n}">Real Quiz</a>${extra}</p><div class="notes">${l.notes}</div>`];
  refs['real-'+l.n]=['Real Quiz '+l.n+' · '+l.title,''];
  refs['quiz-'+l.n]=['Practice Test '+l.n+' · '+l.title,''];
});
function openReference(){
  const id=location.hash.slice(1);
  if(!Object.hasOwn(refs,id)){dialog.close();return;}
  const [title,html]=refs[id];
  const quiz=id.match(/^(quiz|real|real2)-(\d+)$/);
  dialog.classList.toggle('quiz',!!quiz);
  $('heading').textContent=title;
  $('content').innerHTML=html;
  if(id==='preptests')showTests();
  if(quiz)buildQuiz(Number(quiz[2]),quiz[1]);
  if(!dialog.open)dialog.showModal();
  $('content').scrollTop=0;
}
$('close').onclick=()=>{clearReference();dialog.close();};
function clearReference(){ history.replaceState(null,'',location.href.split('#')[0]); }
dialog.oncancel=clearReference;
window.onhashchange=openReference;

openReference();



// Drawn faces, so right and wrong never depend on color alone.
function face(happy){
  return `<svg class="face" viewBox="0 0 32 32" role="img" aria-label="${happy?'Correct':'Incorrect'}"><circle cx="16" cy="16" r="14"/><path d="M11 11.5v2M21 11.5v2M9.5 ${happy?'19q6.5 7 13 0':'23q6.5 -7 13 0'}"/></svg>`;
}

function buildQuiz(n,kind){
  const real=kind!=='quiz';
  const questions=kind==='real2'?secondRealQuizzes[n]:real?realQuizzes[n]:quizzes[n];
  const box=$('content');
  let answered=0,right=0;
  questions.forEach((row,q)=>{
    const [exam,section,page,number]=row;
    const [passage,question,why,...answers]=real?[row[4],row[5],row[8],...row[6]]:row;
    const correct=real?row[7]:0;
    const block=document.createElement('div');
    block.className='question';
    block.innerHTML='<div class="side"><h3 class="number"></h3><p class="source" hidden></p><div class="passage"></div><p class="ask"></p></div><div class="side"><h3 class="number">Answers</h3><div class="choices"></div><div class="letters"></div></div><p class="why" hidden></p>';
    block.querySelector('.number').textContent='Question '+(q+1)+' of '+questions.length;
    if(real){
      const source=block.querySelector('.source');
      if(kind==='real2'){
        const link=document.createElement('a');
        link.href='pdfs/pt'+exam.split(' ')[1]+'.pdf#page='+page;
        link.target='_blank';
        link.rel='noopener';
        link.textContent=exam+' · Section '+section+' · Q'+number+' · PDF p. '+page;
        source.append(link);
      }else source.textContent=exam+' LSAT · Logical Reasoning '+section+' · Q'+number+' · PDF p. '+page;
      source.hidden=false;
    }
    passage.split('\n\n').forEach(text=>{const p=document.createElement('p');p.textContent=text;block.querySelector('.passage').append(p);});
    block.querySelector('.ask').textContent=question;
    // Put the right answer (index 0) in a fixed but varied spot for each question.
    const spot=((Math.imul(n*131+q*17+7,2654435761)>>>0)>>>8)%answers.length;
    const order=answers.slice(1).map((_,i)=>i+1);
    if(real)order.unshift(0);
    else order.splice(spot,0,0);
    // The answers are plain text that can be highlighted. The letters below them are the buttons.
    order.forEach((i,place)=>{
      const letter='ABCDE'[place];
      const choice=document.createElement('p');
      choice.className='choice';
      choice.innerHTML='<b></b><span></span>';
      choice.querySelector('b').textContent=letter;
      choice.querySelector('span').textContent=answers[i];
      block.querySelector('.choices').append(choice);
      const button=document.createElement('button');
      button.textContent=letter;
      button.setAttribute('aria-label','Choose '+letter);
      button.onclick=()=>{
        const buttons=block.querySelectorAll('.letters button');
        const mark=(at,name)=>{buttons[at].classList.add(name);const choice=block.querySelectorAll('.choice')[at];choice.classList.add(name);choice.insertAdjacentHTML('beforeend',face(name==='right'));};
        buttons.forEach(b=>b.disabled=true);
        mark(order.indexOf(correct),'right');
        if(i!==correct)mark(place,'wrong');
        const note=block.querySelector('.why');
        note.textContent=(i===correct?'Right. ':'Not quite. ')+why;
        note.insertAdjacentHTML('afterbegin',face(i===correct));
        note.hidden=false;
        answered++;
        if(i===correct)right++;
        if(answered===questions.length)finish();
      };
      block.querySelector('.letters').append(button);
    });
    box.append(block);
  });
  const result=document.createElement('p');
  result.className='result';
  box.append(result);
  function finish(){
    const score=right+' of '+questions.length;
    result.innerHTML='You got '+score+' right. ';
    const again=document.createElement('a');
    again.href='#sheet-'+n;
    again.textContent=right<questions.length?'Read the notes again':'Back to the notes';
    result.append(again);
    if(!real || (kind==='real' && secondRealQuizzes[n])){
      const next=document.createElement('a');
      next.href=(real?'#real2-':'#real-')+n;
      next.textContent=real?'Real Quiz 2':'Real Quiz';
      result.append(' · ',next);
    }
    save(kind+'.'+n+'.score',score);
    save('sheet.'+n+'.'+kind,'yes');
    const shown=quizBoxes[kind+n];
    if(shown){shown.box.checked=true;shown.detail.textContent=studySheets[n-1].title+' · last score '+score;}
  }
}
