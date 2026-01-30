(() => {
  'use strict';
  const TABLE_SELECTOR = 'table.items';

  const attachToTable = (table) => {
    if (!table || table.__rowClickInit) return;
    table.__rowClickInit = true;
    const tbody = table.querySelector('tbody');
    if (!tbody) return;

    // Delegated click handler for rows
    tbody.addEventListener('click', (e) => {
      // ignore clicks on interactive elements
      if (e.target.closest && e.target.closest('a, button, input, select, textarea, label')) return;
      const tr = e.target.closest ? e.target.closest('tr') : null;
      if (!tr) return;
      const cb = tr.querySelector('td.checkbox-column input[type="checkbox"], td:first-child input[type="checkbox"]');
      if (!cb) return;
      cb.checked = !cb.checked;
      // dispatch change in case page listens
      cb.dispatchEvent(new Event('change', { bubbles: true }));
    }, false);

    // Make rows keyboard-focusable and toggle with Enter/Space
    const makeRowFocusable = (r) => {
      if (!r.hasAttribute('tabindex')) r.setAttribute('tabindex', '0');
      if (!r.__rowKeyHandlerAttached) {
        r.__rowKeyHandlerAttached = true;
        r.addEventListener('keydown', (e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            const cb = r.querySelector('td.checkbox-column input[type="checkbox"], td:first-child input[type="checkbox"]');
            if (cb) {
              cb.checked = !cb.checked;
              cb.dispatchEvent(new Event('change', { bubbles: true }));
            }
          }
        });
      }
    };

    if (tbody.querySelectorAll) {
      tbody.querySelectorAll('tr').forEach(makeRowFocusable);
    }

    // MutationObserver to catch newly added rows
    const mo = new MutationObserver((muts) => {
      muts.forEach((mut) => {
        mut.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.matches && node.matches('tr')) makeRowFocusable(node);
          else if (node.querySelectorAll) node.querySelectorAll('tr').forEach(makeRowFocusable);
        });
      });
    });
    mo.observe(tbody, { childList: true, subtree: false });

    // Optional: hook up header 'select all' checkbox if present
    try {
      const headerCb = table.querySelector('th.checkbox-column input[type="checkbox"][name$="_all"]');
      if (headerCb && !headerCb.__headerHandlerAttached) {
        headerCb.__headerHandlerAttached = true;
        headerCb.addEventListener('change', () => {
          const checked = headerCb.checked;
          table.querySelectorAll('td.checkbox-column input[type="checkbox"]').forEach((c) => {
            c.checked = checked;
            c.dispatchEvent(new Event('change', { bubbles: true }));
          });
        });
      }
    } catch (e) { /* fail silently */ }
  };

  const init = (root) => {
    try {
      const tables = (root || document).querySelectorAll(TABLE_SELECTOR);
      if (tables) tables.forEach(attachToTable);
    } catch (e) { /* ignore errors on unexpected pages */ }
  };

  // initial
  init(document);

  // observe DOM for added tables
  const docObserver = new MutationObserver((muts) => {
    muts.forEach((mut) => {
      mut.addedNodes.forEach((node) => {
        if (node.nodeType !== 1) return;
        if (node.matches && node.matches(TABLE_SELECTOR)) attachToTable(node);
        else if (node.querySelectorAll && node.querySelectorAll(TABLE_SELECTOR).length) init(node);
      });
    });
  });
  docObserver.observe(document.documentElement || document, { childList: true, subtree: true });
})();
