window.onload = () =>{
    let scrollpos = window.scrollY; 
    const about = document.querySelector("#about > div")
    const add_class_on_scroll = (dom) => dom.classList.add("come-in")  
    window.addEventListener('scroll', function() { 
      scrollpos = window.scrollY; 
      add_class_on_scroll(about);

    }) 

    document.querySelector('.pf-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

    // 열기/닫기 토글 + 바깥 클릭/ESC 닫기
(function(){
  const panel   = document.getElementById('megaPanel');
  const btns    = document.querySelectorAll('.dropbtn');
  const sections= panel.querySelectorAll('.panel-section');

  function showPanel(tab){
      console.log("showPanel tab:",tab);

    // 모든 섹션 숨김
    sections.forEach(s => s.classList.remove('is-active'));
    // 대상 섹션만 표시
    const target = panel.querySelector('#panel-' + tab);
      console.log("target:",target);

    if (target) {
      target.classList.add('is-active');
      panel.classList.add('open');
      panel.setAttribute('aria-hidden', 'false');
    }
  }

  function closePanel(){
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
  }

  // 버튼 클릭 → 내용만 교체, 위치는 고정
  btns.forEach(b=>{
    b.addEventListener('click', (e)=>{
      const tab = e.currentTarget.dataset.tab;
            console.log("tab:",tab);
            console.log("panel.classList:",panel.classList);

      // 이미 열려 있고 같은 탭이면 닫기 토글
      if (panel.classList.contains('open')) {
        const active = panel.querySelector('.panel-section.is-active');
        if (active && active.id === 'panel-' + tab) { closePanel(); return; }
      }
      showPanel(tab);
    });
  });

  // 바깥 클릭/ESC로 닫기
  document.addEventListener('click', (e)=>{
    if (!panel.contains(e.target) && !e.target.closest('.dropbtn')) closePanel();
  });
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closePanel(); });
})();


} 

