// ==UserScript==
// @name         Hide posts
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
  const TARGET_USERNAME = '';       // change this
  const TARGET_SITE = '';    // change this

  // Only run on target site
  if (!location.hostname.includes(TARGET_SITE)) return;

  const TARGET = TARGET_USERNAME.toLowerCase();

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

      if(name === TARGET){
        let el = post;

        while(el && !el.classList.contains('topic-post') && el.tagName.toLowerCase() !== 'article'){
          el = el.parentElement;
        }

        const targetEl = el || post;

        if(targetEl.dataset.hiddenReplaced) return;
        targetEl.dataset.hiddenReplaced = "true";

        const placeholder = createPlaceholder(TARGET_USERNAME);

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