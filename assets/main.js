document.addEventListener('DOMContentLoaded',function(){
 const menu=document.querySelector('.menu-btn'),nav=document.querySelector('.navlinks');
 if(menu&&nav){menu.addEventListener('click',function(){const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});}
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 const form=document.querySelector('[data-whatsapp-form]');
 if(form){form.addEventListener('submit',function(e){e.preventDefault();const d=new FormData(form);const msg=['Hello Velora Microns LLP, I have a product enquiry.','Name: '+(d.get('name')||''),'Company: '+(d.get('company')||''),'Email: '+(d.get('email')||''),'Phone: '+(d.get('phone')||''),'Product: '+(d.get('product')||''),'Requirement: '+(d.get('message')||'')].join('\n');window.open('https://wa.me/919119711811?text='+encodeURIComponent(msg),'_blank','noopener');});}
});
