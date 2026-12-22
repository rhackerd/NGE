// Shared by every page: labels stacked table cells on phones and adds Copy buttons to command blocks.
{
  for (const c of document.querySelectorAll('.stack tbody td'))
    c.dataset.l = c.closest('table').rows[0].cells[c.cellIndex]?.textContent || '';
  for (const pre of document.querySelectorAll('pre.cmd')) {
    const box = document.createElement('div'); box.className = 'code';
    const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Copy';
    pre.before(box); box.append(b, pre);
    b.onclick = async () => {
      try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Copied'; }
      catch { getSelection().selectAllChildren(pre); b.textContent = 'Selected'; }
      setTimeout(() => b.textContent = 'Copy', 1500);
    };
  }
}
