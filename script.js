(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var el=function(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Capabilities ---------- */
var CAPS=[
 {t:'Administration & Operations',d:'Directing workforce operations, administrative policy and large-scale office management for installations, squadrons and commands.',tags:['Workforce operations','Policy & compliance','Records management','Project scheduling','Facilities oversight','Logistics workflows','Personnel distribution & manpower','Emergency management'],win:'Senior administrative executive for U.S. Naval Station Guantanamo Bay, Cuba.',org:'U.S. Naval Station Guantanamo Bay'},
 {t:'Training & Curriculum Design',d:'Designing, scheduling and evaluating training pipelines and qualification standards used by thousands of service members.',tags:['Curriculum development','Subject matter expertise','Skill certification','Training pipelines','Evaluation benchmarks','Blended learning'],win:'Primary SME and designer of the Navy Reserve Personnel Qualification Standard framework.',org:'Navy Reserve Forces'},
 {t:'Leadership Development',d:'Teaching values-based, situational and early-career leadership — from petty officers to managers bridging junior staff and officers.',tags:['Values-based leadership','Situational leadership','Active listening','Accountability','Decision-making','Mentoring','Resilience building'],win:'Instructor for “Teaching to the Creed” and petty officer leadership development courses.',org:'U.S. Navy'},
 {t:'Legal & Compliance',d:'Regulatory compliance, workplace investigations, legal research and drafting formal legal briefs.',tags:['Regulatory compliance','Investigations','Legal research','Legal briefs','Compliance auditing','Paralegal support'],win:'Certified Legal Officer (Manama, Bahrain, 2023); shipboard Legal Clerk aboard U.S.S. Iwo Jima.',org:'Legal Officer Certification'},
 {t:'Security & Risk',d:'Corporate-level security frameworks, information protection, organizational risk assessment and personnel security management.',tags:['Naval Security Manager','Information protection','Risk assessment','Personnel security','IT security oversight','Policy compliance'],win:'Oversaw IT security and operations at PEO EIS and now oversees personnel security management at NAVSTA Guantanamo Bay.',org:'Program Executive Office, EIS · NAVSTA GTMO'},
 {t:'Counseling & Career Advising',d:'Employee counseling, performance metrics, financial readiness and professional transition support.',tags:['Career counseling','Financial advising','Crisis counseling','Performance metrics','Resilience training','Adult education'],win:'Resilience Building Leadership Professional – Certified Trainer; Professional & Kindred Counselor apprenticeship.',org:'Career & financial readiness'},
 {t:'Community & Civic Leadership',d:'Governance and service at the neighborhood level, public speaking and community outreach.',tags:['Board governance','Public speaking','Community relations','Volunteer service','Media interviews','Mentorship'],win:'Board Secretary, Eagles Hammock Board of Directors — certified under Section 720, Florida Statutes.',org:'Jacksonville, FL'}
];
var capList=$('#capList'),capDetail=$('#capDetail');
function showCap(i){
  var c=CAPS[i];
  [].forEach.call(capList.children,function(b,j){b.setAttribute('aria-selected',j===i)});
  capDetail.innerHTML='<span class="n">0'+(i+1)+'</span><h3>'+c.t+'</h3><p>'+c.d+'</p>'+
   '<h4>Areas of expertise</h4><ul class="tags">'+c.tags.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'+
   '<h4>Significant achievement</h4><p class="win">'+c.win+'</p>';
}
CAPS.forEach(function(c,i){
  var b=el('button','cap-item','<span class="n">0'+(i+1)+'</span><span>'+c.t+'</span><span class="arr">→</span>');
  b.setAttribute('role','tab');
  b.addEventListener('click',function(){showCap(i)});
  b.addEventListener('mouseenter',function(){if(window.matchMedia('(hover:hover)').matches)showCap(i)});
  capList.appendChild(b);
});
showCap(0);

/* ---------- Career ascent ---------- */
var JOBS=[
 {y:'2002–2011',r:'Admin, Personnel & Training Clerk',o:'Various Navy Reserve Units · multiple locations',s:'Enlisted in 2002 and built her foundation in clerical procedures, records management and customer communications across multiple Reserve units.',a:['Executed records management and personnel procedures','Managed travel systems (DTS) and customer communications','Earned the Joint Service Commendation Medal (2011) and two Navy Achievement Medals','Provided career counseling to Reserve Sailors','Deployed to Afghanistan as an Individual Augmentee in support of Operation Enduring Freedom']},
 {y:'2011–2015',r:'Operations Department Lead',o:'Program Executive Office, Enterprise Information Systems · Arlington, VA',s:'Coordinated day-to-day administrative operations, logistics applications and information workflows in a high-tempo systems environment.',a:['Oversaw information technology security and operations','Beta tested Sea Warrior programs','Coordinated a Base Realignment and Closure initiative in the National Capital Region']},
 {y:'2015–2018',r:'Administration & Personnel Lead · Legal Clerk',o:'U.S.S. Iwo Jima (LHD 7) · Mayport, FL',s:'Served as Administration & Personnel Lead and Legal Clerk, managing shipboard HR operations, record-keeping, crisis counseling and paralegal support.',a:['Deployed to the Fifth Fleet AOR for Operation Inherent Resolve','Named Sailor of the Year, FY 2017','Awarded the Military Outstanding Volunteer Service Medal (2015)']},
 {y:'2018–2021',r:'Training Department Lead Chief',o:'Commander, Navy Reserve Forces Command · Norfolk, VA',s:'Designed, scheduled and evaluated professional development, training pipelines and skill-certification programs for thousands of Navy Reserve personnel.',a:['Led training for Navy Reserve personnel nationwide','Earned Lean Six Sigma Green Belt (2019)','Curriculum Developer & SME for the Reserve PQS framework (2020)']},
 {y:'2021–2023',r:'Administrative Department Head',o:'Maritime Expeditionary Security Squadron · Jacksonville, FL',s:'Oversaw regional career development services, personnel coaching, compliance auditing and project scheduling for multi-tiered teams.',a:['Deployed to the Fifth Fleet AOR for Operation Inherent Resolve','Completed the Career Information & Advising Academy (2021)','Certified as a Resilience Building Leadership Professional – Trainer (2021)']},
 {y:'2023–2024',r:'Administrative Department Head',o:'Maritime Expeditionary Group · Manama, Bahrain',s:'Directed multinational and regional administrative programs, multi-stakeholder strategic communication and executive-level personnel readiness.',a:['Earned Legal Officer Certification in Manama (2023)','Served as invited podcast guest, “Woman in Leadership” (University of Alabama, 2024)','Keynote speaker, Employee of the Quarter luncheon (2024)']},
 {y:'2025–Present',r:'Administrative Department Director',o:'U.S. Naval Station Guantanamo Bay, Cuba',s:'Senior administrative executive directing workforce operations, regulatory administrative policy, compliance and office management.',a:['Commissioned Chief Warrant Officer (2025); graduated the Chief Warrant Officer Academy, Newport, RI','Oversees Facilities, DEERS/RAPIDS, Travel Management, Public Affairs, Personnel Distribution/Manpower and Personnel Security','Completed M.S. in Organizational Leadership, Johns Hopkins University (2025)']}
];
var steps=$('#steps'),spot=$('#spot'),playBtn=$('#playBtn'),stepCount=$('#stepCount');
var cur=0,playing=!reduce,timer=null;
function render(i,animate){
  cur=i;var j=JOBS[i];
  [].forEach.call(steps.children,function(li,k){if(k===i)li.setAttribute('aria-current','true');else li.removeAttribute('aria-current')});
  spot.innerHTML='<span class="meta">'+j.y+'</span><h3>'+j.r+'</h3><p class="org">'+j.o+'</p><p>'+j.s+'</p><h4>Key accomplishments</h4><ul>'+j.a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>';
  stepCount.textContent=('0'+(i+1)).slice(-2)+' OF 0'+JOBS.length;
  if(animate&&!reduce){spot.classList.remove('fade');void spot.offsetWidth;spot.classList.add('fade')}
}
JOBS.forEach(function(j,i){
  var li=el('li','step','<button type="button"><span class="yr">'+j.y+'</span><span class="rl">'+j.r+'</span></button>');
  li.firstChild.addEventListener('click',function(){stop();render(i,true)});
  steps.appendChild(li);
});
function tick(){render((cur+1)%JOBS.length,true)}
function start(){playing=true;playBtn.textContent='Pause ascent';clearInterval(timer);timer=setInterval(tick,6000)}
function stop(){playing=false;playBtn.textContent='Resume ascent';clearInterval(timer)}
playBtn.addEventListener('click',function(){playing?stop():start()});
render(0,false);
if(playing)start();else playBtn.textContent='Resume ascent';

/* ---------- Experience index ---------- */
var IDX=[
 {c:'Education',y:'2020–2025',t:'M.S. Organizational Leadership',w:'The Johns Hopkins University, Keiger School · Baltimore, MD',d:'Advanced study of business leadership ethics, organizational communication and strategic problem-solving.'},
 {c:'Education',y:'2012–2016',t:'B.S. Technical Management',w:'DeVry University · Addison, IL',d:'Concentration in Operations Management: workflow design, systems management, operational decision making and leading diverse teams.'},
 {c:'Military Education',y:'2025',t:'Chief Warrant Officer Academy',w:'Newport, RI',d:'Executive leadership, strategic organizational ethics and policy implementation.'},
 {c:'Military Education',y:'2023',t:'Legal Officer Certification',w:'Manama, Bahrain',d:'Regulatory compliance, workplace investigations, legal research and drafting formal legal briefs.'},
 {c:'Military Education',y:'2021',t:'Career Information & Advising Academy',w:'Dam Neck, VA',d:'Employee counseling, performance metrics and professional transition support.'},
 {c:'Military Education',y:'2015',t:'Navy Instructor Training Course',w:'Kings Bay, GA',d:'Certified to deliver lectures, lead seminar-style case studies and facilitate adult learning in blended classrooms.'},
 {c:'Military Education',y:'2013',t:'Financial Advising Certification',w:'Naval Station Anacostia, Washington, DC',d:'Counseling personnel on budgeting, consumer awareness and fiscal planning; maintained through teaching financial readiness classes.'},
 {c:'Military Education',y:'2012',t:'Naval Security Manager',w:'Arlington, VA',d:'Corporate-level security frameworks, regulatory policy compliance, information protection and organizational risk assessment.'},
 {c:'Certifications',y:'2023',t:'Professional & Kindred Counselor',w:'U.S. MAPS · 4,000-hour apprenticeship',d:'Apprenticeship in professional counseling practice.'},
 {c:'Certifications',y:'2021',t:'Resilience Building Leadership Professional (RBLP-T), Level 3',w:'Certified Trainer',d:'Certified to train resilience-focused leadership.'},
 {c:'Certifications',y:'2019',t:'Lean Six Sigma Green Belt',w:'Issued by the Department of the Navy',d:'Process improvement and operational efficiency methods.'},
 {c:'Platforms & Tools',y:'Skills',t:'Business Applications',w:'Microsoft Office Suite',d:'Word, Excel, PowerPoint, Outlook, Teams and Project.'},
 {c:'Platforms & Tools',y:'Skills',t:'Data & Learning Platforms',w:'Blackboard · Canvas · DTS · ETMS2',d:'Specialized security software, travel log databases (DTS), executive-level task management (ETMS2) and digital records archives.'}
];
var cats=['All'].concat(IDX.map(function(x){return x.c}).filter(function(v,i,a){return a.indexOf(v)===i}));
var activeCat='All';
var chips=$('#idxChips'),grid=$('#idxGrid'),search=$('#idxSearch'),empty=$('#idxEmpty');
cats.forEach(function(c){
  var b=el('button','chip',c);b.type='button';b.setAttribute('aria-pressed',c==='All');
  b.addEventListener('click',function(){activeCat=c;[].forEach.call(chips.children,function(x){x.setAttribute('aria-pressed',x===b)});drawIdx()});
  chips.appendChild(b);
});
function drawIdx(){
  var q=search.value.trim().toLowerCase(),n=0;grid.innerHTML='';
  IDX.forEach(function(x){
    if(activeCat!=='All'&&x.c!==activeCat)return;
    if(q&&(x.t+' '+x.w+' '+x.d+' '+x.c).toLowerCase().indexOf(q)<0)return;
    n++;grid.appendChild(el('div','idx-card','<span class="y">'+x.y+'</span><h3>'+x.t+'</h3><div class="w">'+x.w+'</div><p>'+x.d+'</p><span class="cat">'+x.c+'</span>'));
  });
  empty.hidden=n>0;
}
search.addEventListener('input',drawIdx);drawIdx();

/* ---------- Record ---------- */
var REC=[
 {g:'Teaching',k:'Teaching · 2022–2024',t:'Values-Based Leadership Instructor',w:'“Teaching to the Creed” · U.S. Navy',d:'Trained managers to act as the vital link between junior staff and officers, building clear communication and mutual trust, and taught leaders to make difficult decisions grounded in a shared code of ethics rather than only a rulebook.',f:1},
 {g:'Teaching',k:'Teaching · 2020–2022',t:'Curriculum Developer & Subject Matter Expert',w:'Navy Reserve Personnel Qualification Standard',d:'Primary SME and designer of the Navy Reserve’s standardized professional competency framework, setting training and evaluation benchmarks for thousands of service members nationwide.'},
 {g:'Teaching',k:'Teaching · 2016–2018',t:'Leadership Development Instructor',w:'Second Class / Third Class Petty Officer Leadership Courses',d:'Taught workshops on workplace decision-making, professional accountability, active listening and situational leadership for early- and mid-career leaders.'},
 {g:'Speaking',k:'Keynote · 2024',t:'Employee of the Quarter Recognition Luncheon',w:'Jacksonville, FL',d:'Highlighted leadership excellence, career and personal pathways, peer appreciation strategies and building a team culture of success.',f:1},
 {g:'Speaking',k:'Guest speaker · 2018',t:'Career Development and Public Service',w:'Multiple Locations, Queens, NY',d:'Represented the military in an official capacity to foster community relations, presenting on leadership, decision-making and career pathways to emerging students.'},
 {g:'Speaking',k:'Podcast · 2024',t:'“Woman in Leadership”',w:'Gender Studies podcast · University of Alabama',d:'Interviewed by Ms. U-Conjay Nelson on gender and organizational leadership, career milestones, navigating systemic workplace barriers and the impact of media representation on professional women.'},
 {g:'Honors & Service',k:'Honor · 2017',t:'Sailor of the Year (FY 2017)',w:'U.S.S. Iwo Jima',d:'Recognized as the top Sailor aboard the ship for the fiscal year.',f:1},
 {g:'Honors & Service',k:'Honors',t:'Decorations & Medals',w:'Joint Service Commendation Medal (2011) · Navy & Marine Corps Commendation Medal (2) · Navy & Marine Corps Achievement Medal (4)',d:'Also awarded the Military Outstanding Volunteer Service Medal (2015), plus various unit and campaign awards.'},
 {g:'Honors & Service',k:'Civic · 2022–Present',t:'Board Secretary',w:'Eagles Hammock Board of Directors · Jacksonville, FL',d:'Certified under Section 720 of the Florida Statutes.'},
 {g:'Honors & Service',k:'Civic · 2016–2017',t:'Board Treasurer',w:'Copper Hill Homeowners Board of Directors · Jacksonville, FL',d:'Elected board officer of the homeowners association.'}
];
var rGroups=['All'].concat(REC.map(function(x){return x.g}).filter(function(v,i,a){return a.indexOf(v)===i}));
var recTabs=$('#recTabs'),recGrid=$('#recGrid'),recCat='All';
rGroups.forEach(function(g){
  var b=el('button','chip',g);b.type='button';b.setAttribute('aria-pressed',g==='All');
  b.addEventListener('click',function(){recCat=g;[].forEach.call(recTabs.children,function(x){x.setAttribute('aria-pressed',x===b)});drawRec()});
  recTabs.appendChild(b);
});
function drawRec(){
  recGrid.innerHTML='';
  REC.forEach(function(x){
    if(recCat!=='All'&&x.g!==recCat)return;
    var c=el('article','rec'+(x.f&&recCat!=='All'?' featured':''),'<span class="k">'+x.k+'</span><h3>'+x.t+'</h3><div class="w">'+x.w+'</div><p>'+x.d+'</p>');
    recGrid.appendChild(c);
  });
}
drawRec();

/* ---------- misc ---------- */
var hdr=$('#siteHeader');
function onScroll(){hdr.classList.toggle('solid',window.scrollY>40)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

function countUp(n){
  var target=+n.dataset.count,suf=n.dataset.suffix||'';
  if(reduce){n.textContent=target+suf;return}
  var t0=null;(function f(t){t0=t0||t;var p=Math.min((t-t0)/1400,1);n.textContent=Math.round(target*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)})(performance.now());
}
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.dataset&&e.target.dataset.count)countUp(e.target);io.unobserve(e.target)}})},{threshold:.2}):null;
document.querySelectorAll('section .wrap > *').forEach(function(n){n.classList.add('reveal');io?io.observe(n):n.classList.add('in')});
document.querySelectorAll('[data-count]').forEach(function(n){io?io.observe(n):(n.textContent=n.dataset.count+(n.dataset.suffix||''))});

$('#yr').textContent=new Date().getFullYear();
})();
