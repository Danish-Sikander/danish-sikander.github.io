const theme = document.querySelector('#theme');
function setTheme(light) {
  document.documentElement.classList.toggle('light', light);
  theme.textContent = light ? '☾' : '☼';
  theme.title = light ? 'Use dark theme' : 'Use light theme';
  theme.setAttribute('aria-label', theme.title);
}
theme.hidden = false;
try { setTheme(localStorage.getItem('portfolio-theme') === 'light'); } catch {}
theme.addEventListener('click', () => {
  const light = !document.documentElement.classList.contains('light');
  setTheme(light);
  try { localStorage.setItem('portfolio-theme', light ? 'light' : 'dark'); } catch {}
});
const $ = (q,root=document)=>root.querySelector(q)
const paths=[
'M3 4h18v13H3z M12 17v4 M7 21h10 M6 8l3 3-3 3 M12 14h4',
'M5 5h14v14H5z M9 9h6v6H9z M9 2v3 M15 2v3 M9 19v3 M15 19v3 M2 9h3 M2 15h3 M19 9h3 M19 15h3',
'M9 2h6v6H9z M12 8v5 M5 16v-3h14v3 M2 16h6v6H2z M16 16h6v6h-6z',
'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l7 7 M6 10h2l2-3 2 6 2-3',
'M12 2l9 4v6q-1 6-9 10-8-4-9-10V6z M8 12l3 3 5-6',
'M4 14v-3a8 8 0 0 1 16 0v7q0 3-8 3 M4 11h4v6H4z M16 11h4v6h-4z']
const icon=i=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[i]}"/></svg>`
$('.qualities').innerHTML=['Technical Problem-Solving','Customer-Focused Support','Continuous Learning','Practical IT Experience'].map((v,i)=>`<article>${icon([3,5,0,1][i])}<h3>${v}</h3></article>`).join('')
const skills=[
['Operating Systems','Windows 10/11, installation, configuration and system recovery.','Personal practice','Installation|Check storage and backups before setup.','Recovery|Separate a boot fault from a sign-in issue.'],
['Hardware & Infrastructure','PC assembly, component upgrades, BIOS/UEFI and peripherals.','Personal practice','Assembly|Match socket and memory type to the board.','Peripherals|Try a known working cable before replacing a device.'],
['Networking','TCP/IP, DNS, DHCP, Wi-Fi, routers and access points.','Home networking','DHCP|Assigns network settings automatically.','DNS|Looks up the address associated with a name.'],
['Troubleshooting & Diagnostics','PowerShell, Command Prompt, Event Viewer, Device Manager, Wireshark and Nmap.','Practice and training','Device Manager|Check driver status and hardware warnings.','Wireshark|Inspect packet exchanges in an authorised lab.'],
['Virtualisation & Security','VirtualBox, virtual machines, TPM, Secure Boot and cybersecurity fundamentals.','Personal practice and training','VirtualBox|Run a separate guest operating system.','Secure Boot|Check the boot software against trusted signatures.'],
['IT Service Management','Incident management, ticket prioritisation, escalation, documentation and customer support.','Level 3 training','Prioritisation|Assess impact and urgency together.','Escalation|Record symptoms, checks and results for the next technician.']]
function choices(items){
 return items.map((s,i)=>`<button data-tip="${s.split('|')[1]}" aria-pressed="${!i}">${s.split('|')[0]}</button>`).join('')
}
$('.cards').innerHTML=skills.map(([name,summary,source,...tags],i)=>`<article>${icon(i)}<p class="label">${source}</p><h3>${name}</h3><p>${summary}</p><details><summary>Explore concepts</summary><div class="choices">${choices(tags)}<output>${tags[0].split('|')[1]}</output></div></details></article>`).join('')
const cases=[
['Windows 11 Deployment & Recovery','I’ve installed Windows, updated drivers and investigated boot faults.','Get Windows running and check the installation before handing the PC back.','Windows Setup · Windows Recovery Environment · Device Manager','Deployment and fault isolation',
['Prepare|Confirm the backup is readable and check installation requirements.','Install|Check the target disk before choosing installation options.','No boot device|Does UEFI detect the drive? If absent, investigate the connection. If present, check Windows Boot Manager.','Windows loops|If the drive is visible and Windows starts loading, try Startup Repair in the recovery environment. Keep recovery keys available.','Verify|Apply updates, check Device Manager for warnings and restart twice to confirm consistent startup.']],
['Home Network Infrastructure','I’ve configured home networking equipment and investigated Wi-Fi and internet faults.','Identify where a connection breaks by comparing wired and wireless devices.','Router · access point · powerline adapters · Command Prompt','Network configuration and diagnosis',
['Internet|If all devices lose access, check the service status and router uplink.','Router|Routes traffic between the local network and the internet. Check whether a wired client can reach it.','Powerline|A pair of adapters can carry the local link over mains wiring. Compare link lights at each end.','Access point|Bridges Wi-Fi clients to the wired network. Compare signal near the access point with the problem location.','Devices|Compare two clients. A single failure suggests checking that device first.','DHCP|Use ipconfig to check for a lease and default gateway before investigating name resolution.','DNS|If a known address works but names fail, compare the result of nslookup with normal browsing.']],
['Printer Troubleshooting & Resolution','I’ve resolved printer faults as part of informal support. The symptoms below are simulated.','Restore printing with the least disruption to other users.','Windows print queue · printer status panel · drivers','Symptom assessment and resolution checks',
['Offline|Check power, paper and the status panel. If ready, check the connection before reinstalling software.','Network fault|Compare another client on the same network. If both fail, check the printer connection and network status.','Jobs stuck|Confirm the selected printer. Resume a paused queue and retry your own job without deleting other users’ work.','Garbled output|Compare a local self-test with a Windows test page. If only Windows fails, verify the model and driver.','Test page|Print a test page and retry the original document. If only that file fails, investigate the application.']],
['PC Hardware & System Security','I’ve assembled and upgraded PCs and enabled TPM and Secure Boot in firmware.','Understand how components work together from power-on to Windows startup.','BIOS/UEFI · TPM · Secure Boot','Component compatibility and boot security',
['Power supply|Provides regulated power to the board and components.','Motherboard|Connects the processor, memory, storage and expansion slots.','Processor|Executes firmware instructions and later runs the operating system.','RAM|Holds active code and data. A memory fault may interrupt startup checks.','Graphics card|Drives display output. Check the selected display input and connector when the screen stays blank.','BIOS/UEFI|Initialises hardware and finds a boot entry.','TPM|Can store measurements of the startup chain and protect keys.','Secure Boot|UEFI verifies signed boot components against its trust policy before execution.','Storage|The boot manager loads Windows from the system drive.']],
['IT Support Home Lab','I’ve configured virtual machines for independent troubleshooting practice.','Use an isolated Windows guest to investigate a fault and repeat the exercise.','VirtualBox · Windows · virtual network adapters','Virtual machine setup and controlled diagnosis',
['Host PC|Reserve enough memory and disk space for the host before allocating resources.','VirtualBox|Configure virtual CPU, RAM and a virtual disk. Keep shared folders disabled for isolation.','Windows guest|Install from authorised media and take a clean snapshot before an exercise.','Virtual network|Use an internal network for guest-to-guest practice without an internet route.','Exercise 1 · No link|Simulate a disconnected virtual cable. Check adapter state, reconnect it and retest between guests.','Exercise 2 · No lease|With the link up, check whether a DHCP service exists on the isolated segment. Compare settings and restore the snapshot afterwards.']]]
function project(root,i){
 const [name,story,goal,tools,skill,nodes]=cases[i]
 root.innerHTML=`<div class="rail">${cases.map(([n],j)=>`<button data-project="${j}" aria-pressed="${j===i}">0${j+1}　${n}</button>`).join('')}</div>
 <article class="case"><div><p class="label">Personal experience</p><h3>${name}</h3><p>${story}</p><p><strong>Objective</strong> · ${goal}</p><details><summary>Approach, tools &amp; skills</summary><p>${['Check readiness, install, then follow the symptom to the appropriate recovery check.','Trace the path from the router to the client before testing network services.','Compare local and network printing, then retest the original job.','Follow the boot sequence from power delivery to the operating system.','Record a baseline, change one virtual setting and compare the result.'][i]}</p><p>${tools}</p><p>${skill}</p></details></div>
 <div class="choices diagram map${i}"><p class="label">Illustration · ${['Choose a startup stage','Trace a sample network','Investigate a symptom','Explore the boot sequence','Explore a sample lab'][i]}</p><div class="nodes">${choices(nodes)}</div><output>${nodes[0].split('|')[1]}</output><button data-step>Next ${['stage','component','check','component','step'][i]} →</button></div></article>`
 if(trees[i]){
  const box=document.createElement("div")
  box.dataset.tree=i
  box.setAttribute('aria-live','polite')
  $(".case>div",root).append(box)
  branch(box,0)
 }
}

document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.hasAttribute('data-project')){
  const root=b.closest('.projects')
  project(root,+b.dataset.project)
  root.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
 const box=b.closest('.choices')
 if(!box)return
 if(b.hasAttribute('data-step')){
  const list=[...box.querySelectorAll('[data-tip]')]
  list[(list.findIndex(n=>n.matches('[aria-pressed=true]'))+1)%list.length].click()
 }else if(b.dataset.tip){
  box.querySelectorAll('[data-tip]').forEach(n=>n.setAttribute('aria-pressed',n===b))
  $('output',box).textContent=b.dataset.tip
 }
})
const tour=$('dialog'),stage=$('#stage'),select=$('select'),play=$('#play')
const chapters=[...document.querySelectorAll('main section')]
let current=0,timer,scene
const motion=matchMedia('(prefers-reduced-motion: no-preference)')
chapters.forEach((section,i)=>{
 select.add(new Option((i+1)+' / '+['Introduction','About me','Technical skills','Projects','Experience','Education','Contact'][i],i))
})
function run(active){
 clearInterval(timer)
 timer=null
 if(active)timer=setInterval(()=>{
  if(current===3){
   const next=$('.rail [aria-pressed=true]',stage).nextElementSibling
   if(next){project($('.projects',stage),+next.dataset.project);return}
  }
  show(current+1)
 },current===3?14000:16000)
 play.textContent=timer?'Pause':'Resume'
}
function show(i){
 if(i>=7){tour.close();return}
 const active=!!timer
 current=select.selectedIndex=i
 $('progress').value=i+1
 $('#prev').disabled=!i
 $('#next').textContent=i===6?'Finish':'Next'
 play.hidden=i===6
 scene=chapters[i].cloneNode(true)
 scene.removeAttribute('id')
 const desk=scene.querySelector('.desk')
 if(desk){
  desk.removeAttribute('id')
  scene.querySelector('a[href="#challenge"]').onclick=e=>{e.preventDefault();run(false);desk.querySelector('button')?.focus();desk.scrollIntoView({block:'start'})}
 }
 scene.querySelector('#launch')?.remove()
 scene.querySelector('.actions a[href="#work"]')?.addEventListener('click', e=>{e.preventDefault();show(3)})
 scene.querySelector('.actions a[href="#contact"]')?.addEventListener('click', e=>{e.preventDefault();show(6)})
 scene.querySelectorAll('details').forEach(d=>d.open=true)
 if(i===3)project($('.projects',scene),0)
 stage.replaceChildren(scene)
 if(motion.matches)scene.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'})
 stage.scrollTop=0
 stage.setAttribute('aria-label',select.value+' '+select.selectedOptions[0].text)
 run(active&&i<6)
}
$('#launch').onclick=()=>{
 tour.showModal()
 show(0)
 run(motion.matches)
}
$('#exit').onclick=()=>tour.close()
tour.onclose=()=>{run(false);stage.replaceChildren()}
$('#restart').onclick=()=>{show(0);run(motion.matches)}
$('#prev').onclick=()=>show(Math.max(0,current-1))
$('#next').onclick=()=>show(current+1)
select.onchange=()=>show(select.selectedIndex)
play.onclick=()=>run(!timer)
stage.tabIndex=0
for(const event of ['click','wheel','touchstart','focusin'])stage.addEventListener(event,()=>run(false),{passive:true})
tour.onkeydown=e=>{
 if(e.target.closest('select,button,a,input,textarea,summary'))return
 if(e.key==='ArrowRight')$('#next').click()
 if(e.key==='ArrowLeft')$('#prev').click()
 if(e.key===' '&&e.target===stage){e.preventDefault();play.click()}
}
$('#full').hidden=!document.fullscreenEnabled
$('#full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').hidden=true}
}
document.onfullscreenchange=()=>$('#full').textContent=document.fullscreenElement?'Windowed':'Fullscreen'
tour.addEventListener('close',()=>{if(document.fullscreenElement)document.exitFullscreen()})
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){
  e.target.classList.add('seen')
  document.querySelectorAll('header a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))
 }
}),{rootMargin:'-12% 0px -35%'})
chapters.forEach(s=>observer.observe(s))
const trees={
 1:[
 ['A laptop has no internet. Can other devices browse on the same Wi-Fi?', 'Yes',1,'No',2],
 ['Does ipconfig show a 169.254.x.x address?', 'Yes',3,'No',4],
 ['Compare a wired device with Wi-Fi. If both fail, check the router’s connection status and any provider outage before changing settings.'],
 ['The laptop may have missed its DHCP lease. Reconnect to the correct network and check for a valid address and default gateway. Then retry the site.'],
 ['Check gateway reachability and use nslookup to test name resolution. Compare the result with a working device.']],
 3:[
 ['A PC shows a blank screen after a RAM upgrade. Can you see the firmware setup screen?', 'Yes',1,'No',2],
 ['Does firmware report the expected amount of memory?', 'Yes',3,'No',4],
 ['Check monitor input and cable, then check the motherboard diagnostic indicators. Power off and unplug before handling components.'],
 ['Check the boot device and record any startup error. Once Windows loads, run a memory diagnostic and verify stability.'],
 ['Power off and unplug. Check the manual for compatible modules and slot order before reseating the memory. Recheck the total in firmware.']],
 4:[
 ['A new virtual machine cannot get online. Can the host browse?', 'Yes',1,'No',2],
 ['Is the virtual adapter enabled and connected to NAT?', 'Yes',3,'No',4],
 ['Resolve the host connection first, then repeat the same test inside the guest.'],
 ['Check the guest IP address, gateway and DNS. Compare access by address and hostname to isolate a name resolution issue.'],
 ['If internet access is intended, shut down the guest and enable NAT with the virtual cable connected. Restart and verify connectivity. Keep isolated labs offline.']],
 0:[
 ['Windows will not start. Does firmware detect the drive?', 'Yes',1,'No',2],
 ['Does Windows begin loading?', 'Yes',3,'No',4],
 ['Check drive connections with power disconnected or seek hardware support. Avoid reinstalling onto an undetected drive.'],
 ['Try Startup Repair, then confirm a normal restart and check drivers.'],
 ['Check that the correct Windows Boot Manager entry is selected before changing the installation.']],
 2:[
 ['Can the printer produce a local self-test page?', 'Yes',1,'No',2],
 ['Can another computer print to it?', 'Yes',3,'No',4],
 ['Resolve panel warnings, paper jams or supply issues first. Repeat the local test.'],
 ['Is the job waiting in a paused queue?', 'Yes',5,'No',6],
 ['Check the shared connection and printer network status. Retry from two clients.'],
 ['Resume the queue and verify that the original document prints.'],
 ['Check printer selection and the model-specific driver, then print a Windows test page.']]
}
function branch(box,index){
 const [question,a,x,b,y]=trees[box.dataset.tree][index]
 box.innerHTML='<p class="label">Practice scenario</p><p>'+question+'</p>'
 for(const [label,target] of a?[[a,x],[b,y]]:[['Try again',0]]){
  const button=document.createElement('button')
  button.textContent=label
  button.onclick=()=>{branch(box,target);$('button',box).focus()}
  box.append(button)
 }
}

project($('.projects'),0)
