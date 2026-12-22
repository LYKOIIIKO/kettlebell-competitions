// Prototype #20. Single tournament draft for setup and scoring. No storage.
const christmas=(()=>{
 const $=s=>document.querySelector(s)
 const groups=[
 {name:'Мужчины',age:'18+',weights:[16,24,32],cuts:[[90],[80,90],[90]],reps:[130,115,90],mode:'reps',pool:'split'},
 {name:'Ветераны',age:'40–50',weights:[16,20,24],cuts:[[],[],[]],reps:[140,120,105],mode:'kg',pool:'all'},
 {name:'Ветераны',age:'51+',weights:[16,20,24],cuts:[[],[],[]],reps:[128,113,91],mode:'kg',pool:'all'},
 {name:'Женщины',age:'18+',weights:[8,10,12],cuts:[[60],[60],[60]],reps:[200,172,140],mode:'kg',pool:'joint'},
 {name:'Жим · мужчины',age:'18+',weights:[null],cuts:[[]],equipment:'bell',load:10,reps:[55],mode:'reps',pool:'split'},
 {name:'Жим · женщины',age:'18+',weights:[null],cuts:[[]],equipment:'bell',load:4,reps:[48],mode:'reps',pool:'split'}
 ]
 const cfg={day:'2027-01-09',weigh:'10:00',opening:'10:40',minutes:12,pressMin:5,threshold:3,men:3,women:1,method:'places',nomination:'class',eligible:'vets',count:2,merge:''}
 let active=0
 const num=x=>String(x).replace('.',',')
 const field=(title,key,type='number',min=0,step=1)=>'<label>'+title+'<input type="'+type+'" data-x="'+key+'" value="'+cfg[key]+'" '+(type==='number'?'min="'+min+'" step="'+step+'"':'')+'></label>'
 const select=(title,key,value,options)=>'<label>'+title+'<select data-x="'+key+'">'+options.map(([id,text])=>'<option value="'+id+'" '+((value||'')===id?'selected':'')+'>'+text+'</option>').join('')+'</select></label>'
 const grid=x=>'<div class="grid">'+x+'</div>'
 const tag=t=>'<span class="tag">'+t+'</span>'
 const pending=['','Уточнить']
 const date=s=>s.split('-').reverse().join('.')
 const groupName=g=>g.name+' · '+g.age
 const labels=arr=>arr.length?arr.map(x=>'до '+x).concat('свыше '+arr.at(-1)).join(', ')+' кг':'Без весовых категорий'
 const bell=w=>w?w+' кг':'Снаряд не указан'
 const valid=n=>Number.isInteger(n)&&n>=0
 const sameCuts=g=>g.cuts.every(a=>String(a)===String(g.cuts[0]))
 const hasCuts=g=>g.cuts.some(a=>a.length)
 function choices(g){
  if(g.weights.length===1)return [['split',hasCuts(g)?'По весовым категориям':'Общий зачёт группы']]
  const options=[['split',hasCuts(g)?'Отдельно для каждой гири и весовой категории':'Отдельно для каждой гири']]
  if(hasCuts(g)&&sameCuts(g))options.push(['joint','По весовым категориям, все гири вместе'])
  return [...options,['all','Общий зачёт группы']]
 }
 function radios(title,key,current,options){
  if(options.length===1)return ''
  return '<fieldset><legend>'+title+'</legend>'+options.map(([id,text])=>'<label><input type="radio" name="'+key+'" data-x="'+key+'" value="'+id+'" '+(current===id?'checked':'')+'>'+text+'</label>').join('')+'</fieldset>'
 }
 function distribution(g){
  return radios('Как распределять места?','pool',g.pool,choices(g))
 }
 function badCuts(g){
 return g.cuts.some(a=>a.some((x,i)=>!(x>0)||i>0&&x<=a[i-1]))
 }
 function issues(){
 const out=[]
 if(groups.some(g=>g.pool!=='all'&&badCuts(g)))out.push('Проверьте границы весовых категорий. Они должны идти по возрастанию.')
 if(!cfg.day||!cfg.weigh||!cfg.opening||cfg.weigh>cfg.opening)out.push('Укажите дату турнира и время взвешивания не позднее открытия.')
 if(groups.slice(4).some(g=>!g.equipment||!(g.load>0)))out.push('Уточните снаряд и его вес для жима.')
 if(groups.some(g=>g.pool==='joint'&&!sameCuts(g)))out.push('Для общего зачёта по категориям нужны одинаковые границы.')
 if(!cfg.nomination)out.push('Что считается разными номинациями для четырёх командных результатов?')
 if(!cfg.eligible)out.push('Участвуют ли ветераны и группа жима в командном зачёте?')
 if(!cfg.method)out.push('Как привести подъёмы и тоннаж к общему командному результату?')
 if(cfg.men!==3||cfg.women!==1)out.push('Проверить командные квоты. В положении указаны 3 мужчины и 1 женщина.')
 if(![cfg.minutes,cfg.pressMin,cfg.threshold].every(n=>valid(n)&&n>0))out.push('Проверьте длительность упражнений и порог объединения.')
 return out
 }
 function schedule(){
  return '<section class="card plan"><h2>Расписание</h2><div class="grid">'+field('Дата турнира','day','date')+field('Начало взвешивания','weigh','time')+field('Открытие соревнований','opening','time')+'</div></section>'
 }
 function awards(g){
  const bells=g.weights.join(' / ')+' кг'
  if(g.pool==='all')return [[bells,'Все участники группы',1]]
  if(badCuts(g)||g.pool==='joint'&&!sameCuts(g))return []
  if(g.pool==='joint')return [[bells,labels(g.cuts[0]),g.cuts[0].length+1]]
  return g.weights.map((w,i)=>[w?bell(w):apparatus(g),labels(g.cuts[i]),g.cuts[i].length+1])
 }
 const countSets=rows=>rows.reduce((total,row)=>total+row[2],0)
 function preview(g){
  const rows=awards(g),total=countSets(rows)
  const head=tag('Награждение · число комплектов')+'<h3>'+groupName(g)+'</h3>'
  if(!total)return head+warn('Проверьте границы категорий.')
  return head+rows.map(([name,description,n])=>score(name,n,description)).join('')+
   '<div class="awardTotal">Комплектов наград · '+total+'</div><p>Золото, серебро и бронза в каждом зачёте.</p>'
 }
 function summary(){
  const counts=groups.map(g=>countSets(awards(g)))
  const total=counts.reduce((sum,n)=>sum+n,0)
  return '<h2>Награды за личный зачёт</h2><p>Число комплектов по группам</p><div class="columns"><div>'+groups.map((g,i)=>score(groupName(g),counts[i]||'—')).join('')+
   '</div><aside>'+(counts.includes(0)?warn('Проверьте границы категорий для расчёта наград.'):
   '<h3>Комплектов наград · '+total+'</h3><div class="medals">До '+total*3+' медалей</div><p>Золото · '+total+' &nbsp; Серебро · '+total+' &nbsp; Бронза · '+total+'</p>')+
   '<p>До объединения малочисленных категорий. Командные награды сюда не входят.</p></aside></div>'
 }
 function equipment(g){
 return select('Снаряд','equipment',g.equipment,[pending,['bell','Гиря'],['dumbbell','Гантель'],['either','Гиря или гантель']])+
 '<label>Вес снаряда, кг<input type="number" step="any" min="0.01" data-x="load" value="'+(g.load??'')+'" placeholder="Уточнить"></label>'
 }
 function apparatus(g){
 return ({bell:'Гиря',dumbbell:'Гантель',either:'Гиря или гантель'}[g.equipment]||'Уточнить снаряд')+(g.load>0?' · '+num(g.load)+' кг':'')
 }
 function cutEditor(g){
 if(!g.cuts.some(a=>a.length))return ''
 return '<details id="cutEditor"><summary>Границы категорий</summary><p>Вес на границе относится к следующей категории. При совместном зачёте по категориям границы меняются для всех гирь сразу.</p>'+g.cuts.map((a,i)=>'<div class="xr"><b>'+bell(g.weights[i])+'</b>'+a.map((x,j)=>'<label>До, кг<input type="number" min="1" data-x="cut'+i+'_'+j+'" value="'+x+'"></label>').join('')+'</div>').join('')+'</details>'
 }
 function settings(){
  const g=groups[active],press=active>=4
  const rows=g.weights.map((w,i)=>'<div class="xr"><b>'+(press?'Жим':bell(w))+'</b><small data-cut="'+i+'"></small><label>Подъёмы<input type="number" min="0" step="1" data-x="rep'+i+'" value="'+g.reps[i]+'"></label></div>').join('')
  const tabs=groups.map((item,i)=>'<button data-group="'+i+'" aria-pressed="'+(i===active)+'" class="'+(i===active?'primary':'')+'">'+groupName(item)+'</button>').join('')
  return '<div class="tabs">'+tabs+'</div><div class="columns"><div><div class="row"><div><h3>'+(press?'Жим гири или гантели':'Армейский рывок')+'</h3><p>Смена рук без ограничений</p></div>'+
   field('Время, мин',press?'pressMin':'minutes','number',1)+'</div><p>Время общее для всех групп упражнения.</p>'+
   (press?'<p>Сравниваем по числу подъёмов отдельно у мужчин и женщин.</p>'+equipment(g):
    radios('Как определить победителя?','mode',g.mode,[['reps','По количеству подъёмов'],['kg','По тоннажу']]))+
   '<div id="distribution">'+distribution(g)+'</div>'+cutEditor(g)+'</div><aside id="awards" aria-live="polite"></aside></div>'+
   '<details class="line"><summary>Пример расчёта</summary><div class="columns"><div>'+rows+'</div><aside id="xcalc"></aside></div></details>'
 }
 // Sample athletes in bell order. Compare only within one personal standing.
 function compare(a,b){
  return b.value-a.value || a.weight-b.weight || a.lot-b.lot
 }
 function calculation(){
 const g=groups[active],unit=g.mode==='kg'?' кг':' под.'
 const values=g.weights.map((w,i)=>g.reps[i]*(g.mode==='kg'?w:1))
 let html=tag('Пример расчёта')+'<h3>'+groupName(g)+'</h3>'
 if(!g.reps.every(valid))return html+warn('Введите целое число подъёмов для каждой строки.')
 html+=values.map((n,i)=>score(active>=4?apparatus(g):bell(g.weights[i]),n+unit,g.mode==='kg'?g.reps[i]+' × '+g.weights[i]+' кг':'')).join('')
 if(g.pool==='split')return html+'<p>'+(active>=4?'Отдельный зачёт по полу.':hasCuts(g)?'У каждой гири свои весовые категории.':'У каждой гири свой зачёт.')+'</p>'
 const ranked=values.map((value,i)=>({value,i,weight:[56,55,55][i],lot:[1,3,2][i]})).sort(compare)
 const best=ranked[0]
 html+='<p>'+(g.pool==='all'?'Общий зачёт группы':'Пример для одной весовой категории')+'</p>'
 if(best.value===ranked[1].value){
  html+=ranked.filter(r=>r.value===best.value).map(r=>'<p>Гиря '+bell(g.weights[r.i])+' · вес '+r.weight+' кг · жребий № '+r.lot+'</p>').join('')
  if(!compare(best,ranked[1]))return html+warn('Требуется решение судей.')
  html+='<p>При равенстве сравниваем собственный вес, затем очередь по жеребьёвке.</p>'
 }
 return html+'<b>Лучший результат — '+best.value+unit+' · гиря '+bell(g.weights[best.i])+'</b>'
 }
function teamPanel(){
 return '<section class="card"><h2>Командный зачёт</h2><p>Четыре лучших результата в разных номинациях. Для проверки используем вымышленные личные места.</p><div class="columns"><div>'+grid(field('Мужчины','men')+field('Женщины','women'))+select('Разные номинации','nomination',cfg.nomination,[pending,['weight','Разный вес гирь'],['class','Группа, гиря и категория'],['group','Разные группы']])+select('Кого учитывать','eligible',cfg.eligible,[pending,['base','Основные мужчины и женщины'],['vets','Мужчины, женщины и ветераны'],['all','Все группы, включая жим']])+select('Способ подсчёта','method',cfg.method,[pending,['places','Наименьшая сумма мест'],['points','Очки за места · пример']])+'<p>Варианты для обсуждения. Подъёмы и килограммы напрямую не складываются.</p></div><aside id="xteam"></aside></div></section>'
 }
 function teamResult(){
 const entries=[
 ['Иван',0,24,76,1],['Павел',0,24,85,2],['Андрей',0,16,88,3],['Денис',0,32,93,4],['Мария',3,10,57,2],['Анна',3,12,65,3],['Виктор',1,20,78,1],['Ольга',5,null,70,1]]
 const ready=groups.every(g=>awards(g).length)&&cfg.method&&cfg.nomination&&cfg.eligible&&valid(cfg.men)&&valid(cfg.women)&&cfg.men+cfg.women===4
 let result=0,counts=[0,0],seen=new Set(),list=''
 for(const [name,i,w,kg,place] of entries.sort((a,b)=>a[4]-b[4])){
 const sex=i===3||i===5?1:0,g=groups[i],limits=g.pool==='all'?[]:g.cuts[g.weights.indexOf(w)],cat=limits.find(x=>kg<x)
 const category=limits.length?(cat?'до '+cat:'свыше '+limits.at(-1)):''
 const key=cfg.nomination==='group'?i:cfg.nomination==='weight'?w:[i,w,category].join('/')
 const eligible=cfg.eligible==='all'||(cfg.eligible==='vets'&&i<4)||(cfg.eligible==='base'&&(i===0||i===3))
 const reason=cfg.eligible&&!eligible?'Вне состава':!ready?'':seen.has(key)?'Повтор номинации':counts[sex]>=(sex?cfg.women:cfg.men)?'Квота заполнена':'В зачёте'
 if(reason==='В зачёте'){seen.add(key);counts[sex]++;result+=cfg.method==='places'?place:[0,36,30,25,20][place]}
 list+=score(name,place+' место',[g.name,w?bell(w):apparatus(g),category,reason].filter(Boolean).join(' · '))
 }
 const heading=!ready?warn('Отбор и сумма ждут решения по правилам.'):(counts[0]+counts[1]<4?warn('Квота не заполнена. Итог не определён.'):'<h3>Пробная сумма — '+result+'</h3>')+(cfg.method==='points'?'<p>Пример шкалы за места с 1-го по 4-е — 36, 30, 25, 20.</p>':'')
 return heading+'<details><summary>Пример команды · 8 участников</summary>'+list+'</details>'
 }
 function mergePanel(){
 return '<section class="card"><h2>Малочисленные категории</h2><div class="grid">'+field('Порог, человек','threshold','number',1)+'<p>Если участников меньше, судьи могут объединить соседние категории.</p></div><details><summary>Пример решения судей</summary><div class="columns"><div>'+field('Заявлено в примере','count')+select('Решение судей в примере','merge',cfg.merge,[['','Ещё не принято'],['keep','Оставить отдельно'],['join','Объединить с соседней категорией']])+'</div><aside id="xmerge"></aside></div></details></section>'
 }
 function mergeResult(){
 if(!valid(cfg.count)||!valid(cfg.threshold)||!cfg.threshold)return warn('Проверьте число участников и порог.')
 if(cfg.count>=cfg.threshold)return 'Порог достигнут. Категория остаётся отдельной.'
 return '<b>Участников меньше '+cfg.threshold+'</b><p>'+({join:'Пример решения — общий зачёт с соседней категорией. Исходная категория сохраняется.',keep:'Судьи оставили отдельный зачёт.'}[cfg.merge]||'Объединение возможно только по решению судей.')+'</p>'
 }
 function update(){
 const g=groups[active]
 document.querySelectorAll('[data-cut]').forEach(el=>el.textContent=g.pool==='all'?'Общий зачёт':labels(g.cuts[el.dataset.cut]))
 $('#xcalc').innerHTML=awards(g).length?calculation():warn('Проверьте границы категорий.')
 const editor=$('#cutEditor')
 if(editor)editor.hidden=g.pool==='all'
 $('#awards').innerHTML=preview(g)
 $('#summary').innerHTML=summary()
 $('#questions').hidden=$('#jump').hidden=!issues().length
 $('#xteam').innerHTML=teamResult()
 $('#xmerge').innerHTML=mergeResult()
 const pendingItems=issues()
 $('#questions').innerHTML='<h2>Обсудить отдельно · '+pendingItems.length+'</h2><ul>'+pendingItems.map(x=>'<li>'+x+'</li>').join('')+'</ul><p>Варианты в форме служат для проверки. Утверждение итогов и публикация отключены.</p>'
 $('#jump').textContent='К обсуждению · '+pendingItems.length
 $('#when').textContent=[date(cfg.day),'Солигорск · ФОК, ул. К. Заслонова, 56'].filter(Boolean).join(' · ')
 }
 function drawGroup(){
 $('#settings').innerHTML=settings()

 update()
 }
 function start(){
 document.body.className='B christmas'
 $('nav').remove()
 const main=$('main')
 main.innerHTML='<div class="row"><h1>Рождественский рывок</h1><button id="jump"></button></div><p id="when"></p><p>IX открытый лично-командный турнир · Черновик по положению 2027 года</p>'+schedule()+'<section class="card"><h2>Личный зачёт</h2><div id="settings"></div></section>'+mergePanel()+teamPanel()+'<section class="card" id="summary"></section><section id="questions" class="card"></section><div class="row bottom"><small>Прототип · Изменения до перезагрузки</small><a href="?examples=1&variant=B">Другие примеры расчёта →</a></div>'
 drawGroup()
 $('#jump').onclick=()=>$('#questions').scrollIntoView()
 main.addEventListener('click',e=>{
 if(e.target.dataset.group===undefined)return
 active=Number(e.target.dataset.group);drawGroup()
 })
 main.addEventListener('input',e=>{
 const k=e.target.dataset.x
 if(!k)return
 const x=e.target.type==='number'&&e.target.value!==''?Number(e.target.value):e.target.value
 if(k.startsWith('cut')){
 const [i,n]=k.slice(3).split('_').map(Number)
 const g=groups[active]
 if(g.pool==='joint'){
  g.cuts.forEach((cuts,j)=>{
   cuts[n]=x
   if(j!==i)$('[data-x="cut'+j+'_'+n+'"]').value=x
  })
 }else g.cuts[i][n]=x
 $('#distribution').innerHTML=distribution(g)
 }else if(k.startsWith('rep'))groups[active].reps[+k.slice(3)]=x
 else if(['pool','mode','load','equipment','division'].includes(k))groups[active][k]=x
 else cfg[k]=x
 update()
 })
 }
 return {start}
})()
