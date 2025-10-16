(function(){
  'use strict';
  var TABLE_SELECTOR = 'table.items';

  function attachToTable(table){
    if (!table || table.__rowClickInit) return;
    table.__rowClickInit = true;
    var tbody = table.querySelector('tbody');
    if (!tbody) return;

    // Delegated click handler for rows
    tbody.addEventListener('click', function(e){
      // ignore clicks on interactive elements
      if (e.target.closest && e.target.closest('a, button, input, select, textarea, label')) return;
      var tr = e.target.closest ? e.target.closest('tr') : null;
      if (!tr) return;
      var cb = tr.querySelector('td.checkbox-column input[type="checkbox"], td:first-child input[type="checkbox"]');
      if (!cb) return;
      cb.checked = !cb.checked;
      // dispatch change in case page listens
      cb.dispatchEvent(new Event('change', { bubbles: true }));
    }, false);

    // Make rows keyboard-focusable and toggle with Enter/Space
    function makeRowFocusable(r){
      if (!r.hasAttribute('tabindex')) r.setAttribute('tabindex','0');
      if (!r.__rowKeyHandlerAttached){
        r.__rowKeyHandlerAttached = true;
        r.addEventListener('keydown', function(e){
          if (e.key === ' ' || e.key === 'Enter'){
            e.preventDefault();
            var cb = r.querySelector('td.checkbox-column input[type="checkbox"], td:first-child input[type="checkbox"]');
            if (cb) { cb.checked = !cb.checked; cb.dispatchEvent(new Event('change', { bubbles: true })); }
          }
        });
      }
    }

    tbody.querySelectorAll && tbody.querySelectorAll('tr').forEach(makeRowFocusable);

    // MutationObserver to catch newly added rows
    var mo = new MutationObserver(function(muts){
      muts.forEach(function(mut){
        mut.addedNodes.forEach(function(node){
          if (node.nodeType !== 1) return;
          if (node.matches && node.matches('tr')) makeRowFocusable(node);
          else if (node.querySelectorAll) node.querySelectorAll('tr').forEach(makeRowFocusable);
        });
      });
    });
    mo.observe(tbody, { childList: true, subtree: false });

    // Optional: hook up header 'select all' checkbox if present
    try {
      var headerCb = table.querySelector('th.checkbox-column input[type="checkbox"][name$="_all"]');
      if (headerCb && !headerCb.__headerHandlerAttached){
        headerCb.__headerHandlerAttached = true;
        headerCb.addEventListener('change', function(){
          var checked = headerCb.checked;
          table.querySelectorAll('td.checkbox-column input[type="checkbox"]').forEach(function(c){ c.checked = checked; c.dispatchEvent(new Event('change',{ bubbles:true })); });
        });
      }
    } catch (e) { /* fail silently */ }
  }

  function init(root){
    try {
      var tables = (root || document).querySelectorAll(TABLE_SELECTOR);
      tables && tables.forEach && tables.forEach(attachToTable);
    } catch (e) { /* ignore errors on unexpected pages */ }
  }

  // initial
  init(document);

  // observe DOM for added tables
  var docObserver = new MutationObserver(function(muts){
    muts.forEach(function(mut){
      mut.addedNodes.forEach(function(node){
        if (node.nodeType !== 1) return;
        if (node.matches && node.matches(TABLE_SELECTOR)) attachToTable(node);
        else if (node.querySelectorAll && node.querySelectorAll(TABLE_SELECTOR).length) init(node);
      });
    });
  });
  docObserver.observe(document.documentElement || document, { childList: true, subtree: true });
})();
