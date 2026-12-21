(() => {
const tickets=[
{title:'INC-001 · Windows startup',user:'One colleague cannot start their PC; a spare is available.',priority:2,options:['Reinstall Windows immediately','Check error message and whether UEFI detects storage','Disable Secure Boot permanently'],correct:1,feedback:'Establish the symptom and check storage detection before attempting recovery. Confirm backups and recovery keys before changes.',verify:'Confirm normal startup and access to required applications.'},
{title:'INC-002 · Office connectivity',user:'All staff in one office have lost network access; work is blocked.',priority:0,options:['Check scope, switch uplink and escalate shared outage','Reset every workstation','Change DNS on one random PC'],correct:0,feedback:'A shared outage warrants urgent escalation and infrastructure checks. Avoid disruptive changes without authorisation.',verify:'Confirm connectivity on multiple affected devices and update the incident owner.'},
{title:'INC-003 · Printer queue',user:'One user cannot print; colleagues can print successfully.',priority:2,options:['Delete every queued job','Replace the office printer','Check selected printer and the affected user’s queue'],correct:2,feedback:'A single-user issue suggests checking the local configuration before touching shared infrastructure.',verify:'Print a test page and retry the original document.'},
{title:'INC-004 · Suspicious email',user:'A colleague reports a suspicious attachment they have not opened.',priority:1,options:['Open the attachment to investigate','Report through the security process and preserve evidence','Forward it to everyone'],correct:1,feedback:'Do not open or distribute suspicious content. Follow the security reporting process and escalate promptly.',verify:'Confirm security team receipt and advise the user not to interact with the message.'}
];
function mount(root){
let i=0,step=0,score=0,priority=-1,action=-1;
const render=()=>{
const t=tickets[i];root.replaceChildren();
const add=(tag,txt)=>{const n=document.createElement(tag);n.textContent=txt;root.append(n);return n};
const btn=(txt,fn)=>{const n=add('button',txt);n.type='button';n.onclick=()=>{fn();root.querySelector('h4')?.focus()};return n};
add('p','Ticket '+(i+1)+' of '+tickets.length+' · Practice score '+score+'/'+(tickets.length*2));
const h=add('h4',t.title);h.tabIndex=-1;
add('p',t.user);
if(step===0){add('p','Select priority (illustrative impact and urgency policy).');['High — widespread disruption','Medium — security concern or significant impact','Low — isolated issue with workaround'].forEach((p,j)=>btn(p,()=>{priority=j;score+=+(j===t.priority);step=1;render()}))}
if(step===1){add('p',priority===t.priority?'Priority matches this exercise.':'Review impact and urgency; the expected priority is '+['high','medium','low'][t.priority]+'.');add('p','Choose your first action.');t.options.forEach((a,j)=>btn(a,()=>{action=j;score+=+(j===t.correct);step=2;render()}))}
if(step===2){add('p',action===t.correct?'Appropriate first action.':'A safer first action is: '+t.options[t.correct]);add('p',t.feedback);add('h4','Verification and handover');add('p',t.verify);add('p','Record the reported symptom, scope, priority, checks performed, results and next owner. Never mark a ticket resolved without verification.');btn(i===tickets.length-1?'Finish challenge':'Next ticket',()=>{if(i===tickets.length-1){step=3}else{i++;step=0}render()})}
if(step===3){add('p','Challenge complete. Score: '+score+'/'+(tickets.length*2)+'. This is a learning exercise, not a professional certification.');btn('Restart challenge',()=>{i=0;step=0;score=0;render()})}
};render()
}
document.querySelectorAll('.desk-app').forEach(mount);
const stage=document.querySelector('#stage');
if(stage)new MutationObserver(()=>{const root=stage.querySelector('.desk-app');if(root&&!root.dataset.ready){root.dataset.ready='true';mount(root)}}).observe(stage,{childList:true});
})();