const $ = id => document.getElementById(id);
const dialog = document.querySelector('dialog');
const days = weeks.flatMap(([topic, rows]) => rows.map(([label,title,links,review,minutes]) => ({
  label,title,links,review,minutes,date:new Date(2026, 11 + ['Dec','Jan','Feb','Mar'].indexOf(label.slice(4,7)), Number(label.slice(8)))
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
  if(day.minutes.length){
    const budget=document.createElement('ul');
    budget.className='budget';
    budget.setAttribute('aria-label','Time plan');
    const blocks=[...day.minutes];
    if(!blocks.includes('10 break'))blocks.push('10 break');
    for(const block of blocks){
      const item=document.createElement('li');
      const split=block.indexOf(' ');
      item.innerHTML='<b>'+block.slice(0,split)+' min</b> '+block.slice(split+1);
      budget.append(item);
    }
    lesson.querySelector('.body').prepend(budget);
  }
  const tasks=lesson.querySelector('.tasks');
  const links=day.links.map(html=>{
    const temp=document.createElement('div');
    temp.innerHTML=html;
    const link=temp.querySelector('a');
    const info=link.nextSibling?.textContent.trim();
    if(info)link.dataset.length=info.slice(1,-1);
    return link;
  });
  // Show repeated lesson names once, above their related links.
  let group='';
  links.forEach((link,n)=>{
    const task=document.createElement('div');
    task.className='task';
    task.innerHTML='<label><input type="checkbox"></label>';
    const prefix=link.textContent.split(' – ')[0]+' – ';
    if(prefix!==group){
      group=links[n+1]?.textContent.startsWith(prefix)?prefix:'';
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
  lessons.push(lesson);
  $('schedule').append(lesson);
}
weeks.forEach(([topic,rows],w)=>{
  const heading=document.createElement('h2');
  heading.textContent=w===10?'March 2027':`Week ${w+1} · ${topic}`;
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
refs.resources=['Resources',Object.entries(refs).map(([id,[title]])=>`<a href="#${id}">${title}</a>`).join('')];
function openReference(){
  const id=location.hash.slice(1);
  if(!Object.hasOwn(refs,id)){dialog.close();return;}
  const [title,html]=refs[id];
  $('heading').textContent=title;
  $('content').innerHTML=html;
  if(!dialog.open)dialog.showModal();
  $('content').scrollTop=0;
}
$('close').onclick=()=>{clearReference();dialog.close();};
function clearReference(){ history.replaceState(null,'',location.href.split('#')[0]); }
dialog.oncancel=clearReference;
window.onhashchange=openReference;

openReference();


