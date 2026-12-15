(() => {
  'use strict';
  const projects = window.PORTFOLIO_PROJECTS || [];
  const grid = document.getElementById('projectsGrid');
  const layer = document.getElementById('caseLayer');
  const content = document.getElementById('caseContent');
  const filterStatus = document.getElementById('filterStatus');
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const baseTitle = document.title;
  let chosenYear = 'all';
  let previousFocus = null;

  const escapeHTML = (value='') => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const attrs = escapeHTML;
  const pathImg = (name) => `assets/images/${encodeURIComponent(name)}.webp`;
  const pathVideo = (name) => `assets/videos/${encodeURIComponent(name)}`;
  const pathReport = (name) => `assets/reports/${encodeURIComponent(name)}`;

  function cardMarkup(p, i) {
    const image = p.cover
      ? `<img src="${pathImg(p.cover)}" alt="${attrs(p.title)} — original project evidence" loading="lazy" decoding="async" />`
      : `<div class="devops-pattern" aria-hidden="true"><span>{ code }</span></div>`;
    const tags = (p.labels || []).slice(0,3).map(s=>`<span>${escapeHTML(s)}</span>`).join('');
    return `<article class="project-card" data-year="${p.year}" style="animation-delay:${Math.min(i%4,3)*.04}s">
      <a class="card-hit" href="#project/${attrs(p.id)}" aria-label="Explore ${attrs(p.title)} case study">
        <div class="card-visual${p.id==='mad'?' vertical':''}">${image}<span class="card-stamp">Y${p.year.toString().padStart(2,'0')} / ${escapeHTML(p.number)}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
        <div class="card-info"><div class="card-overline"><span>${escapeHTML(p.category)}</span><span>${p.video?'▶ VIDEO':p.report?'↗ REPORT':'COURSEWORK'}</span></div><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.subtitle)}</p><div class="card-tags">${tags}</div></div>
      </a></article>`;
  }
  grid.innerHTML = projects.map(cardMarkup).join('');
  function setFilter(value, shouldScroll = false) {
    chosenYear = value;
    filterButtons.forEach(button => {const active=button.dataset.filter===value;button.classList.toggle('active',active);button.setAttribute('aria-pressed', String(active));});
    const cards = Array.from(grid.querySelectorAll('.project-card'));
    let count = 0;
    cards.forEach(card => {const show=value==='all'||card.dataset.year===value;card.hidden=!show;if(show) count++;});
    filterStatus.textContent = value==='all' ? `Showing all ${count} projects` : `Showing ${count} Year ${value} project${count===1?'':'s'}`;
    if(shouldScroll) document.getElementById('work').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  }
  filterButtons.forEach(button => button.addEventListener('click',()=>setFilter(button.dataset.filter)));
  document.querySelectorAll('[data-year-link]').forEach(link => link.addEventListener('click',()=>setFilter(link.dataset.yearLink)));

  const listItems = (items) => `<ul>${items.map(s=>`<li>${escapeHTML(s)}</li>`).join('')}</ul>`;
  function renderCase(p) {
    const mainImage = p.cover || 'scds-dashboard';
    const second = p.visual || p.cover;
    const photo = p.cover ? `<div class="case-hero-photo"><img src="${pathImg(mainImage)}" alt="Project demonstration or presentation for ${attrs(p.title)}" /></div>` : '';
    const gallery = second && p.cover ? `<div class="case-gallery"><figure><img loading="lazy" src="${pathImg(p.cover)}" alt="Visual documentation from ${attrs(p.title)}" /><figcaption>01 / Project visual or demonstration still</figcaption></figure><figure><img loading="lazy" src="${pathImg(second)}" alt="Project evidence or development documentation" /><figcaption>02 / Design, documentation or system detail</figcaption></figure></div>` : '';
    const video = p.video ? `<figure class="case-video"><video controls preload="none" playsinline poster="${pathImg(p.cover)}"><source src="${pathVideo(p.video)}" type="video/mp4" />Your browser does not support local MP4 playback.</video><figcaption>Project demonstration · embedded locally for offline playback. Press play to watch.</figcaption></figure>` : '';
    const evidence = [p.report ? `<a href="${pathReport(p.report)}" target="_blank" rel="noopener">Read project report <span aria-hidden="true">↗</span></a>` : '',p.video?`<a href="${pathVideo(p.video)}" target="_blank" rel="noopener">Open demonstration video <span aria-hidden="true">↗</span></a>`:'',p.external?`<a href="${attrs(p.external)}" target="_blank" rel="noopener noreferrer">${escapeHTML(p.externalLabel||'External project site')} <span aria-hidden="true">↗</span></a>`:''].filter(Boolean).join('');
    const fallback = p.report || p.video ? '' : `<p class="evidence-note">A dedicated document or video was not included with the materials used for this entry. The write-up describes the learning topics supplied.</p>`;
    content.innerHTML = `<header class="case-head"><div class="case-kicker">PROJECT ${p.number} &nbsp; / &nbsp; YEAR ${p.year} &nbsp; / &nbsp; ${escapeHTML(p.category)}</div><h2 id="caseTitle">${escapeHTML(p.title)}<em>.</em></h2><div class="case-intro"><p>${escapeHTML(p.lead)}</p><div class="case-meta"><div><span>Module / event</span><strong>${escapeHTML(p.module)}</strong></div><div><span>My role</span><strong>${escapeHTML(p.role)}</strong></div><div><span>Technologies</span><strong>${escapeHTML(p.labels.join(' · '))}</strong></div></div></div></header>
      ${photo}
      <div class="case-body">
       <div class="case-narrative"><div class="side-label">01 / THE CHALLENGE</div><div><h3>Start with a question.</h3><p>${escapeHTML(p.challenge)}</p></div></div>
       <div class="case-narrative"><div class="side-label">02 / WHAT WE MADE</div><div><h3>From an idea to a solution.</h3><p>${escapeHTML(p.solution)}</p></div></div>
       <div class="case-narrative"><div class="side-label">03 / MY PART</div><div><h3>My contribution.</h3>${listItems(p.contributions)}</div></div>
       <div class="case-narrative"><div class="side-label">04 / MY TAKEAWAY</div><div><h3>What I learned.</h3><p>${escapeHTML(p.learning)}</p></div></div>
       <div class="side-label" style="margin-bottom:23px">05 / THE PROCESS</div><div class="process-grid">${p.steps.map((s,i)=>`<div class="process-item"><span>${String(i+1).padStart(2,'0')}</span><p>${escapeHTML(s)}</p></div>`).join('')}</div>
       ${gallery||video?`<div class="side-label">06 / PROJECT EVIDENCE</div><h3 class="case-media-title">A closer <em>look.</em></h3>${gallery}${video}`:''}
       <div class="evidence-section"><span class="side-label">LOOK FURTHER</span><h3>Original work & documentation</h3><p>The original coursework visuals and demonstration media are provided for transparency. PDF copies are optimised for comfortable viewing on phones and browsers.</p><div class="evidence-links">${evidence || '<span class="side-label">Documentation not yet available</span>'}</div><p class="evidence-note">${escapeHTML(p.notes||'')}</p>${fallback}</div>
      </div>`;
  }
  function showCase(id) {
    const p = projects.find(pr=>pr.id===id);
    if(!p){location.replace('#work');return;}
    if(layer.hidden){previousFocus=document.activeElement;}
    renderCase(p);
    layer.hidden=false;
    layer.scrollTop=0;
    document.body.classList.add('locked');
    document.title = `${p.title} — Ang Sue-E Portfolio`;
    layer.querySelector('.case-surface').focus({preventScroll:true});
  }
  function hideCase(){
    if(layer.hidden)return;
    layer.hidden=true;
    content.innerHTML='';
    document.body.classList.remove('locked');
    document.title=baseTitle;
    if(previousFocus && previousFocus.isConnected){previousFocus.focus({preventScroll:true});} else document.getElementById('work').focus?.({preventScroll:true});
  }
  function syncHash(){
    const hash=decodeURIComponent(location.hash||'');
    if(hash.startsWith('#project/'))showCase(hash.slice('#project/'.length));
    else hideCase();
  }
  window.addEventListener('hashchange',syncHash);
  syncHash();
  layer.addEventListener('keydown',(e)=>{
    if(e.key==='Escape'){location.hash='#work';return;}
    if(e.key==='Tab'){
      const focusable=Array.from(layer.querySelectorAll('a,button,video,[tabindex]:not([tabindex="-1"])')).filter(el=>!el.hasAttribute('disabled'));
      const first=focusable[0],last=focusable[focusable.length-1];
      if(!first)return;
      if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus();}
    }
  });
  document.getElementById('menuToggle').addEventListener('click',()=>{
    const menu=document.getElementById('navMenu'); const active=menu.classList.toggle('open');
    document.getElementById('menuToggle').setAttribute('aria-expanded',String(active));
  });
  document.getElementById('navMenu').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    document.getElementById('navMenu').classList.remove('open');
    document.getElementById('menuToggle').setAttribute('aria-expanded','false');
  }));
  const prog=document.getElementById('readingProgress');
  let queued=false;
  window.addEventListener('scroll',()=>{
    if(queued)return;queued=true;
    requestAnimationFrame(()=>{const total=document.documentElement.scrollHeight-innerHeight;prog.style.width = `${total<=0?0:Math.min(100,Math.max(0,scrollY/total*100))}%`;queued=false;});
  },{passive:true});
  document.getElementById('yearNow').textContent=String(new Date().getFullYear());
})();
