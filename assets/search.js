(function () {
  var q = new URLSearchParams(location.search).get('s') || '';
  var input = document.getElementById('s'); if (input) input.value = q;
  var note = document.getElementById('result-note'), tl = document.querySelector('main.timeline');
  if (!q.trim()) { note.textContent = '輸入關鍵字搜尋說說。'; return; }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  fetch('/search.json').then(function (r) { return r.json(); }).then(function (all) {
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    var hits = all.filter(function (m) { var t = m[2].toLowerCase(); return words.every(function (w) { return t.indexOf(w) > -1; }); });
    note.textContent = '「' + q + '」找到 ' + hits.length + ' 條' + (hits.length > 200 ? '，只顯示最新 200 條' : '');
    var html = '', last = null;
    hits.slice(0, 200).forEach(function (m) {
      var d = new Date((m[1] + 8 * 3600) * 1000), y = d.getUTCFullYear();
      if (y !== last) { html += '<div class="year-sep">' + y + '</div>'; last = y; }
      var t = esc(m[2]).replace(/!\[[^\]]*\]\([^)]*\)/g, '🖼').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
      var hh = ('0' + d.getUTCHours()).slice(-2), mm = ('0' + d.getUTCMinutes()).slice(-2);
      html += '<article class="moment"><a class="meta" href="/m/' + m[0] + '/"><time>' + (d.getUTCMonth() + 1) + '月' + d.getUTCDate() + '日 ' + hh + ':' + mm + '</time></a><div class="card"><p>' + t + '</p></div></article>';
    });
    tl.innerHTML = html;
  }).catch(function () { note.textContent = '搜尋載入失敗。'; });
})();
