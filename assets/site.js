
(function(){
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".primary-nav a").forEach(a=>{
    if(a.getAttribute("href")===current){a.setAttribute("aria-current","page");}
  });

  const q=document.getElementById("evidence-query");
  const status=document.getElementById("evidence-status");
  const list=document.getElementById("evidence-list");
  if(q&&status&&list){
    const items=Array.from(list.querySelectorAll(".evidence-item"));
    const count=document.getElementById("evidence-count");
    const empty=document.getElementById("evidence-empty");
    const update=()=>{
      const term=q.value.trim().toLowerCase();
      const cls=status.value;
      let shown=0;
      items.forEach(item=>{
        const matchText=(item.textContent+" "+(item.dataset.search||"")).toLowerCase().includes(term);
        const matchStatus=cls==="all"||item.dataset.status===cls;
        const visible=matchText&&matchStatus;
        item.hidden=!visible;
        if(visible)shown++;
      });
      count.textContent="Showing "+shown+" of "+items.length+" evidence items";
      empty.hidden=shown!==0;
    };
    q.addEventListener("input",update);
    status.addEventListener("change",update);
    update();
  }

  const tf=document.getElementById("timeline-filter");
  const tl=document.getElementById("timeline-list");
  if(tf&&tl){
    const items=Array.from(tl.querySelectorAll(".timeline-event"));
    const count=document.getElementById("timeline-count");
    const empty=document.getElementById("timeline-empty");
    const update=()=>{
      let shown=0;
      items.forEach(item=>{
        const visible=tf.value==="all"||item.dataset.year===tf.value;
        item.hidden=!visible;
        if(visible)shown++;
      });
      count.textContent="Showing "+shown+" timeline events";
      empty.hidden=shown!==0;
    };
    tf.addEventListener("change",update);
    update();
  }
})();
