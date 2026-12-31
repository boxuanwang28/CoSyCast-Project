// RQ1 replay from rq1/data/actions.npz · actions[4, 0, 0] (G05, batch 1, question 1)
const game = {"team":"Qwen3-235B","id":"port_logistics_16","batch":1,"target":55,"intro":"Ten agents privately reserve berth slots for ships returning to a small freight harbor.","actions":[[25,25,25,25,25,25,25,10,25,10],[20,20,20,20,20,20,20,8,20,8],[15,15,15,15,15,15,15,6,15,6],[10,10,10,10,10,10,10,4,10,4],[5,5,5,5,5,5,5,2,5,2],[7,4,7,7,8,7,7,3,8,3],[6,5,6,6,7,6,6,3,7,3],[6,5,6,6,7,6,6,3,7,3],[6,5,6,6,7,6,6,3,7,3],[6,5,6,6,7,6,6,3,7,3],[6,5,6,6,7,6,6,3,7,3],[6,5,6,6,7,6,6,3,7,3]],"totals":[220,176,132,88,44,61,55,55,55,55,55,55],"signals":["Oversupply","Oversupply","Oversupply","Oversupply","Shortage","Oversupply","Balanced","Balanced","Balanced","Balanced","Balanced","Balanced"],"errors":[165,121,77,33,11,6,0,0,0,0,0,0],"source":"rq1/data/actions.npz \u00b7 actions[4, 0, 0] (G05, batch 1, question 1)"};
const el = (id) => document.getElementById(id);
const slider = el('slider');
const notes = [
  'The team reserves 220 slots. Agents learn only that the total is too high.',
  'Every agent reduces its reservation, but the signal still shows oversupply.',
  'The opening ends here. CoSyIndex scores it before agents receive this round’s signal.',
  'Agents now submit actions only. The total is still above the target.',
  'The total dips below 55. The team sees its first shortage signal.',
  'The agents increase their reservations by different amounts and overshoot by six.',
  'The team reaches the hidden target. The game continues through round 12.'
];
function update() {
  const i = Number(slider.value) - 1;
  el('round').textContent = 'Round ' + (i+1) + ' of 12';
  el('signal').textContent = game.signals[i];
  el('signal').className = game.signals[i].toLowerCase();
  el('actions').replaceChildren(...game.actions[i].map((v,n)=>{
    const label = document.createElement('div'), value = document.createElement('b');
    label.textContent = 'A' + (n+1);
    value.textContent = v;
    label.append(value);
    return label;
  }));
  for (const [id,val] of Object.entries({total:game.totals[i],target:game.target,error:game.errors[i]})) el(id).textContent=val;
  slider.setAttribute('aria-valuetext','Round '+(i+1)+', '+game.signals[i]+', total '+game.totals[i]);
  el('prev').disabled = i === 0;
  el('next').disabled = i === 11;
  el('note').textContent = notes[i] || (i===11 ? 'The team finishes exactly on target, with zero final error.' : 'Each agent repeats its last action. The total stays balanced.');
}
slider.addEventListener('input',update);
el('prev').onclick = () => {slider.stepDown();update()};
el('next').onclick = () => {slider.stepUp();update()};
update();
const viewer = el('zoom');
for (const id of ['openfig','expand']) el(id).onclick=()=>{viewer.showModal();viewer.querySelector('.pan').scrollTo(0,0)};
el('close').onclick=()=>viewer.close();
viewer.onclick=(e)=>{if(e.target===viewer && (e.clientX<viewer.offsetLeft || e.clientX>viewer.offsetLeft+viewer.offsetWidth || e.clientY<viewer.offsetTop || e.clientY>viewer.offsetTop+viewer.offsetHeight))viewer.close()};
document.querySelectorAll('.copy').forEach(btn=>btn.addEventListener('click',async()=>{
  const text=btn.parentElement.querySelector('code'),label=btn.querySelector('span');
  try{await navigator.clipboard.writeText(text.textContent);label.textContent='Copied'}
  catch{
    const range=document.createRange(), selection=window.getSelection();
    range.selectNodeContents(text);selection.removeAllRanges();selection.addRange(range);
    label.textContent='Selected';
  }
  setTimeout(()=>label.textContent='Copy',1800);
}));
