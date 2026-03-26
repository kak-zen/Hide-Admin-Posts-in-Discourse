// ==UserScript==
// @name         Hide posts in TechEnclave
// @namespace    custom.hide.posts
// @match        *://*/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==
(function(){
  'use strict';

  /* =======================
      CONFIG
  ======================= */
  const TARGET_USERNAMES = [
    'Renegade',
    'User2',
    'User3',
    'User4',
    // add as many as you want
  ];

  const TARGET_SITE = 'techenclave.com';

  // Only run on target site
  if (!location.hostname.includes(TARGET_SITE)) return;

  // Convert to Set (fast lookup)
  const TARGETS = new Set(
    TARGET_USERNAMES.map(u => u.toLowerCase())
  );

  function matchName(el){
    if(!el) return '';
    return el.textContent.replace(/\s+/g,' ').trim().toLowerCase();
  }

  function createPlaceholder(username){
    const box = document.createElement('div');
    box.style.border = '1px solid #444';
    box.style.padding = '10px';
    box.style.margin = '10px 0';
    box.style.borderRadius = '6px';
    box.style.background = '#1e1e1e';
    box.style.color = '#ccc';
    box.style.fontStyle = 'italic';

    box.textContent = `Post from ${username} is hidden`;
    return box;
  }

  function hidePosts(root=document){
    const containers = root.querySelectorAll('article.post, .topic-post, .regular');

    containers.forEach(post=>{
      if(post.dataset.processed) return;
      post.dataset.processed = "true";

      const userEl =
        post.querySelector('.username') ||
        post.querySelector('a[href*="/u/"]') ||
        post.querySelector('.creator') ||
        post.querySelector('.names') ||
        post.querySelector('.post-username');

      const name = matchName(userEl);

      // 🔥 O(1) lookup instead of O(n)
      if(TARGETS.has(name)){
        let el = post;

        while(el && !el.classList.contains('topic-post') && el.tagName.toLowerCase() !== 'article'){
          el = el.parentElement;
        }

        const targetEl = el || post;

        if(targetEl.dataset.hiddenReplaced) return;
        targetEl.dataset.hiddenReplaced = "true";

        const placeholder = createPlaceholder(name);

        targetEl.innerHTML = '';
        targetEl.appendChild(placeholder);
      }
    });
  }

  hidePosts();

  new MutationObserver((mutations)=>{
    mutations.forEach(mutation=>{
      mutation.addedNodes.forEach(node=>{
        if(node.nodeType === 1){
          hidePosts(node);
        }
      });
    });
  }).observe(document.body,{childList:true,subtree:true});
})();