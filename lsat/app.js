const $ = id => document.getElementById(id);
const dialog = document.querySelector('dialog');
const days = weeks.flatMap(([topic, rows]) => rows.map(([label,title,links,review,minutes]) => ({
  label,title,links,review,minutes,date:new Date(2026, 11 + ['Dec','Jan','Feb','Mar','Apr'].indexOf(label.slice(4,7)), Number(label.slice(8)))
})));
function read(key) {
  try { return localStorage.getItem('lsat.'+key) || ''; } catch { return ''; }
}
function save(key,value) {
  try { localStorage.setItem('lsat.'+key,value); }
  catch { $('mode').textContent='Browser storage unavailable. Changes will be lost on reload.'; }
}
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
const activityNames={
  Khan:'Khan Academy',retry:'Retry earlier questions',score:'Score the test',
  break:'Break after section 2','score and flag':'Score and flag questions',
  'per LR section (two sections)':'Review both LR sections',
  'per RC section (two sections)':'Review both RC sections',
  'per scored section (three sections)':'Review all 3 scored sections',
  'LR 1':'Review LR 1','LR 2':'Review LR 2',science:'Science passage',
  views:'Compare views',flaws:'Identify flaws',check:'Check answers',
  'baseline review':'Review the baseline test',samples:'Sample questions',
  'timed':'Timed section',analyze:'Analyze mistakes',evidence:'Find evidence',
  'compare and prioritize':'Compare scores and choose skills'
};

// Each entry pairs a time block with the zero-based links it covers.
// Keep the original link positions for saved checkmarks.
function activitySequence(day,links,activities){
  const blocks=activities.map((_,i)=>[i,[]]);
  const all=links.map((_,i)=>i);
  if(!blocks.length)return [];
  if([25,36,46].includes(day))return [[0,all],[1,[]],[2,[]]];
  if(day===29)return [[1,[0]],[0,[1,2,3,4]],[2,[5,6]],[3,[7]],[4,[]]];
  const assignments={
    1:[0,1],27:[0,0,0,0,1,2],30:[0,0,1,2,3,3,3],
    34:[0,0,0,1,1,2],35:[0,2,3,4],37:[0,0],38:[0,0],
    39:[0,1,2],40:[0,1,2],47:[0,1,1,1,1,1,1],
    48:[0,1,2],49:[0,1,2],50:[2,0,1]
  };
  if(activities[0].name==='Khan' && !assignments[day]){
    const runs=[];
    links.forEach((link,n)=>{
      const index=link.hostname==='www.khanacademy.org'?0:1;
      if(runs.at(-1)?.[0]!==index)runs.push([index,[]]);
      runs.at(-1)[1].push(n);
    });
    return [...runs,...blocks.slice(2)];
  }
  all.forEach(n=>blocks[assignments[day]?.[n] ?? 0][1].push(n));
  return blocks;
}

const quizBoxes={};
function sheetBlock(sheet){
  const block=document.createElement('div');
  block.innerHTML=`<h3 class="activity">Study sheet and quiz<span>15 min</span></h3>`;
  [['read','#sheet-','Read the study sheet'],['quiz','#quiz-','Take the quiz']].forEach(([kind,href,text])=>{
    const task=document.createElement('div');
    task.className='task';
    task.innerHTML='<label><input type="checkbox"></label><a></a>';
    const link=task.querySelector('a');
    link.href=href+sheet.n;
    link.textContent=text;
    const detail=document.createElement('small');
    detail.textContent=sheet.title+(kind==='quiz'&&read('quiz.'+sheet.n+'.score')?' · last score '+read('quiz.'+sheet.n+'.score'):'');
    link.append(detail);
    const box=task.querySelector('input');
    const key='sheet.'+sheet.n+'.'+kind;
    box.checked=read(key)==='yes';
    box.setAttribute('aria-label','Complete '+text+', '+sheet.title);
    box.onchange=()=>save(key,box.checked?'yes':'no');
    if(kind==='quiz')quizBoxes[sheet.n]={box,detail};
    block.append(task);
  });
  return block;
}

function makeLesson(day,i){
  const lesson=document.createElement('details');
  lesson.innerHTML=`
    <summary>
      <span class="meta">${i<50?'Day '+(i+1)+' · ':''}<time>${day.label}</time><span class="tag"></span></span>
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
  const activities=day.minutes.map(block=>{
    const [minutes,...words]=block.split(' ');
    return {minutes,name:words.join(' ')};
  });
  const sequence=activitySequence(i+1,links,activities);
  const seen=new Set();
  let group='',tasks;
  for(const [index,positions] of sequence){
    const {name,minutes}=activities[index];
    const heading=document.createElement('h3');
    heading.className='activity';
    const label=activityNames[name] || name[0].toUpperCase()+name.slice(1);
    heading.textContent=label;
    const time=document.createElement('span');
    time.textContent=seen.has(index)?'Continued':minutes+' min'+
      (name.startsWith('per ')?' each':sequence.filter(([j])=>j===index).length>1?' total':'');
    seen.add(index);
    heading.append(time);
    container.append(heading);
    tasks=document.createElement('div');
    if(positions.length)container.append(tasks);
    group='';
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
      if(i===0 && n===1)link.textContent='Open the April 2022 test';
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
      const position=i+'-'+n;
      const oldKey=Object.hasOwn(moved,position)?moved[position]:position;
      const key='balanced.'+position;
      box.checked=(read(key) || (oldKey && read(oldKey)))==='yes';
      box.setAttribute('aria-label','Complete '+(link.getAttribute('aria-label')||link.firstChild.textContent));
      box.onchange=()=>save(key,box.checked?'yes':'no');
      tasks.append(task);
    });
    positions.forEach(n=>{
      const sheet=studySheets.find(l=>l.video===links[n].href);
      if(sheet)container.append(sheetBlock(sheet));
    });
  }
  if(activities.length && !activities.some(a=>a.name==='break')){
    const note=document.createElement('p');
    note.className='break';
    note.textContent='Take a 10-minute break when you need it.';
    container.append(note);
  }
  lessons.push(lesson);
  $('schedule').append(lesson);
}
weeks.forEach(([topic,rows],w)=>{
  const heading=document.createElement('h2');
  heading.textContent=w===10?'April 2027':`Part ${w+1} · ${topic}`;
  $('schedule').append(heading);
  rows.forEach(()=>makeLesson(days[lessons.length],lessons.length));
});
markToday();
const saved=read('expanded');
lessons.forEach((lesson,i)=>{
  lesson.open=saved?saved.split(',').includes(String(i)):lesson.classList.contains('today');
  lesson.ontoggle=()=>save('expanded',lessons.map((item,j)=>item.open?j:'').join(','));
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
refs.resources=['Resources',Object.entries(refs).map(([id,[title]])=>`<a href="#${id}">${title}</a>`).join('')+
  '<h3>Study sheets</h3>'+studySheets.map(l=>`<a href="#sheet-${l.n}">${l.n}. ${l.title}</a>`).join('')];
studySheets.forEach(l=>{
  refs['sheet-'+l.n]=['Study sheet '+l.n+' · '+l.title,`<p class="sheet-top"><a target="_blank" rel="noopener" href="${l.video}">Watch the video lesson</a> · <a href="#quiz-${l.n}">Take the quiz</a></p><div class="notes">${l.notes}</div>`];
  refs['quiz-'+l.n]=['Quiz '+l.n+' · '+l.title,''];
});
function openReference(){
  const id=location.hash.slice(1);
  if(!Object.hasOwn(refs,id)){dialog.close();return;}
  const [title,html]=refs[id];
  $('heading').textContent=title;
  $('content').innerHTML=html;
  if(id.startsWith('quiz-'))buildQuiz(Number(id.slice(5)));
  if(!dialog.open)dialog.showModal();
  $('content').scrollTop=0;
}
$('close').onclick=()=>{clearReference();dialog.close();};
function clearReference(){ history.replaceState(null,'',location.href.split('#')[0]); }
dialog.oncancel=clearReference;
window.onhashchange=openReference;

openReference();



function buildQuiz(n){
  const questions=quizzes[n];
  const box=$('content');
  let answered=0,right=0;
  questions.forEach(([question,why,...answers],q)=>{
    const block=document.createElement('div');
    block.className='question';
    block.innerHTML='<p class="ask"></p><div class="choices"></div><p class="why" hidden></p>';
    block.querySelector('.ask').textContent=(q+1)+'. '+question;
    // Put the right answer (index 0) in a fixed but varied spot for each question.
    const spot=((Math.imul(n*131+q*17+7,2654435761)>>>0)>>>8)%answers.length;
    const order=answers.slice(1).map((_,i)=>i+1);
    order.splice(spot,0,0);
    order.forEach(i=>{
      const button=document.createElement('button');
      button.textContent=answers[i];
      button.onclick=()=>{
        block.querySelectorAll('button').forEach(b=>b.disabled=true);
        block.querySelectorAll('button')[order.indexOf(0)].classList.add('right');
        if(i!==0)button.classList.add('wrong');
        const note=block.querySelector('.why');
        note.textContent=(i===0?'Right. ':'Not quite. ')+why;
        note.hidden=false;
        answered++;
        if(i===0)right++;
        if(answered===questions.length)finish();
      };
      block.querySelector('.choices').append(button);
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
    again.textContent=right<questions.length?'Read the study sheet again':'Back to the study sheet';
    result.append(again);
    save('quiz.'+n+'.score',score);
    save('sheet.'+n+'.quiz','yes');
    const shown=quizBoxes[n];
    if(shown){shown.box.checked=true;shown.detail.textContent=studySheets[n-1].title+' · last score '+score;}
  }
}
