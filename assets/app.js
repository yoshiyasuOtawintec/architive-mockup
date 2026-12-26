// ARCHITIVE モック 共通スクリプト
(function () {
  // サイドメニュー（全画面共通）
  var MENU = [
    { group: 'ホーム', items: [['top', 'TOPメニュー', 'top.html']] },
    { group: '相談・書類・法令', items: [['chat', '相談チャット', 'chat.html'], ['document', '書類作成', 'document.html'], ['law', '法令の確認', 'law.html']] },
    { group: '資料・積算', items: [['library', '社内資料の図書館', 'library.html'], ['import', '資料の取り込み', 'import.html'], ['estimate', '簡易な一次積算', 'estimate.html']] },
    { group: '管理', items: [['knowledge', '学習（知識の承認）', 'knowledge.html'], ['admin', '利用者管理', 'admin.html']] }
  ];

  var nav = document.querySelector('nav.sidebar');
  if (nav) {
    var active = nav.getAttribute('data-active');
    var html = '<a class="brand" href="top.html"><img src="assets/img/icon.png" alt=""><span>ARCHITIVE</span></a>';
    MENU.forEach(function (g) {
      html += '<div class="nav-group">' + g.group + '</div>';
      g.items.forEach(function (it) {
        html += '<a class="nav-link' + (it[0] === active ? ' active' : '') + '" href="' + it[2] + '">' + it[1] + '</a>';
      });
    });
    html += '<div class="nav-spacer"></div><a class="nav-link nav-logout" href="index.html">ログアウト</a>';
    nav.innerHTML = html;
  }

  // 切り替えボタン（通常／重要、Word／Excel など）
  document.querySelectorAll('.toggle').forEach(function (group) {
    group.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        group.querySelectorAll('button').forEach(function (b) { b.classList.remove('on'); });
        btn.classList.add('on');
        var target = group.getAttribute('data-target');
        if (target) {
          document.querySelectorAll('[data-show="' + target + '"]').forEach(function (el) {
            el.textContent = btn.getAttribute('data-value');
          });
        }
      });
    });
  });
})();
