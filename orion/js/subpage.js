document.addEventListener("DOMContentLoaded",function(){
 const header=document.querySelector(".sub-site-header");
 const toggle=document.querySelector(".sub-menu-toggle");
 const overlay=document.querySelector(".sub-menu-overlay");
 if(header&&toggle&&overlay){
  const open=()=>{overlay.classList.add("is-open");overlay.setAttribute("aria-hidden","false");toggle.setAttribute("aria-expanded","true");};
  const close=()=>{overlay.classList.remove("is-open");overlay.setAttribute("aria-hidden","true");toggle.setAttribute("aria-expanded","false");};
  toggle.addEventListener("click",()=>toggle.getAttribute("aria-expanded")==="true"?close():open());
  header.addEventListener("mouseleave",()=>{if(window.innerWidth>900)close();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
  overlay.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
 }
 document.querySelectorAll(".news-category button").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".news-category button").forEach(b=>b.classList.toggle("active",b===button));
  const filter=button.dataset.filter;
  document.querySelectorAll(".sub-news-grid article").forEach(card=>card.hidden=filter!=="all"&&card.dataset.category!==filter);
 }));
 document.querySelectorAll(".faq-list details").forEach(detail=>detail.addEventListener("toggle",()=>{
  const mark=detail.querySelector("summary span");if(mark)mark.textContent=detail.open?"−":"＋";
 }));
});