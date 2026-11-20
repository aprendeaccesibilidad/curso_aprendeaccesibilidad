/* Selector visual de formación: botones auténticos, con foco de teclado y estado accesible. */
(function () {
 'use strict';
 const catalog = {
  especialista:['Especialista Universitario en Accesibilidad Digital','Itinerario integrado por M1–M5 (15 ECTS), con plazas de 8 a 16.','especialista-accesibilidad.html'],
  m1:['M1 · Fundamentos en Accesibilidad Digital','Comprender las barreras digitales, los perfiles de usuario y las bases de WCAG.','modulo1-fundamentos.html'],
  m2:['M2 · Diseño en Accesibilidad Digital','Diseñar interfaces y componentes inclusivos desde su concepción.','modulo2-diseno.html'],
  m3:['M3 · Codificación en Accesibilidad Digital','Desarrollar interfaces accesibles con HTML, CSS, JavaScript y ARIA.','modulo3-codificacion.html'],
  m4:['M4 · Evaluación en Accesibilidad Digital','Evaluar sitios web utilizando WCAG y comunicar los resultados de una auditoría.','modulo4-evaluacion.html'],
  m5:['M5 · Documentos Digitales Accesibles','Crear, evaluar y reparar documentos Word, PowerPoint y PDF.','modulo5-documentos.html'],
  ia:['IA + Accesibilidad: crear y evaluar','Microcredencial independiente, en preparación. No pertenece al Especialista.','ia-accesibilidad.html']
 };
 function init() {
  const buttons=[...document.querySelectorAll('#encuentra-curso .finder-tile[data-course]')];
  const title=document.getElementById('finder-course');
  const explanation=document.getElementById('finder-explanation');
  const link=document.getElementById('finder-link');
  if(!buttons.length || !title || !explanation || !link) return;
  function select(course) {
   const item=catalog[course]; if(!item) return;
   for(const b of buttons) b.setAttribute('aria-pressed',String(b.dataset.course===course));
   title.textContent=item[0];explanation.textContent=item[1];link.href=item[2];
   link.textContent=course==='ia'?'Ver microcredencial en preparación':'Ver esta formación';
  }
  for(const b of buttons) b.addEventListener('click',()=>select(b.dataset.course));
  select('especialista');
 }
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
 else init();
})();
