
document.querySelector('.menu-toggle')?.addEventListener('click',()=>document.querySelector('nav')?.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('nav')?.classList.remove('open')));
const form=document.querySelector('#quote-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Ajánlatkérés – EzerTech Szerviz Kft.');const body=encodeURIComponent(
`Név: ${d.get('name')}\nTelefonszám: ${d.get('phone')}\nE-mail: ${d.get('email')}\nHelyszín: ${d.get('place')}\nKért szolgáltatás: ${d.get('service')}\nÜzenet:\n${d.get('message')}`);
window.location.href=`mailto:ezertech@icloud.com?subject=${subject}&body=${body}`;document.querySelector('#form-note').textContent='Megnyílik az Ön levelezőprogramja az előre kitöltött ajánlatkéréssel. Küldés előtt ellenőrizze az adatokat.';});}
