/* 筑牢大国粮仓服务"六个龙江"：项目牵引的寒地农业经营价值决策虚实融合课程群 · 全站共享脚本 */
(function(){
  'use strict';
  var docEl = document.documentElement;

  /* 1. 嵌入检测与独立打开 */
  function isEmbedded(){
    var embedded = false;
    try { embedded = window.self !== window.top; } catch(e) { embedded = true; }
    if (location.search.indexOf('embed=1') > -1) embedded = true;
    return embedded;
  }
  docEl.classList.toggle('is-embedded', isEmbedded());
  var popout = document.getElementById('popoutBtn');
  if (popout) popout.addEventListener('click', function(){
    window.open(location.href.replace(/([?&])embed=1&?/, '$1'), '_blank', 'noopener');
  });

  /* 2. 向博达网站群父页面上报高度（用于 iframe 自动撑高） */
  function reportHeight(){
    try {
      if (window.self !== window.top) {
        window.parent.postMessage({
          type: 'vsb-gcourse-height',
          height: Math.ceil(docEl.scrollHeight)
        }, '*');
      }
    } catch(e) {}
  }
  window.addEventListener('load', reportHeight);
  window.addEventListener('hashchange', reportHeight);
  window.addEventListener('resize', reportHeight);
  if ('ResizeObserver' in window) {
    try { new ResizeObserver(reportHeight).observe(document.body); } catch(e) {}
  }

  /* 3. 一级栏目悬停弹出二级标题 + 导航高亮 */
  var COL_MENU = {
    overview: [
      ['home.html?v=20261225ab#portals', '六大栏目入口与项目接力链'],
      ['home.html?v=20261225ab#rationale', '改革缘起与建设定位'],
      ['home.html?v=20261225ab#chain', '贯穿式项目设计与五段接力']
    ],
    courses: [
      ['courses.html?v=20261225ab#courses', '五门核心课程'],
      ['c5-methodology.html?v=20261225ab', '《应用经济学研究方法论》课程详情'],
      ['obe.html?v=20261225ab#obe', '能力达成矩阵与「两性一度」对标'],
      ['obe.html?v=20261225ab#logic', '模块化重构与知识能力图谱'],
      ['team.html?v=20261225ab#team', '「校内教师 + 企业专家 + 期刊科研人员」三元协同']
    ],
    guidebook: [
      ['guidebook.html?v=20261225ab#source', '项目来源与任务拆解'],
      ['guidebook.html?v=20261225ab#through', '分章任务说明与实施闭环'],
      ['guidebook.html?v=20261225ab#update', '产业内容年度更新机制']
    ],
    'student-guidebook': [
      ['student-guidebook.html?v=20261225ab#map', '课程群学习地图'],
      ['student-guidebook.html?v=20261225ab#learn', '怎么学、怎么做'],
      ['student-guidebook.html?v=20261225ab#submit', '怎么交：成果清单与提交规范'],
      ['student-guidebook.html?v=20261225ab#evaluate', '怎么评：五节点全过程评价与五维量表']
    ],
    resources: [
      ['resources.html?v=20261225ab#resources', '申报支撑材料与共享资源导览'],
      ['resources.html?v=20261225ab#data', '平台公开数据与统计口径说明']
    ],
    projects: [
      ['projects.html?v=20261225ab#source', '真实项目来源与产业支撑'],
      ['projects.html?v=20261225ab#chain', 'P1—P5 阶段成果链与交接关系'],
      ['projects.html?v=20261225ab#templates', '项目资源包与运行保障'],
      ['assessment.html?v=20261225ab#eval', '全过程多元考核评价体系'],
      ['assessment.html?v=20261225ab#outcomes', '课程特色与创新、预期建设成果']
    ]
  };
  Array.prototype.forEach.call(document.querySelectorAll('.navbar .nav-item'), function(item){
    var a = item.querySelector('a[data-col]');
    if (!a) return;
    var list = COL_MENU[a.getAttribute('data-col')];
    if (!list || !list.length) return;
    var drop = document.createElement('div');
    drop.className = 'nav-drop';
    drop.setAttribute('role', 'menu');
    var html = '';
    for (var i = 0; i < list.length; i++) {
      html += '<a href="' + list[i][0] + '" role="menuitem"><span>' + list[i][1] + '</span></a>';
    }
    drop.innerHTML = html;
    item.appendChild(drop);
  });

  var links = Array.prototype.slice.call(document.querySelectorAll('.navbar a[data-col]'));
  var sublinks = Array.prototype.slice.call(document.querySelectorAll('.nav-drop a[href]'));
  function syncNav(){
    var page = location.pathname.split('/').pop() || 'home.html';
    var col = document.body.getAttribute('data-column') || '';
    links.forEach(function(a){
      var active = col ? a.getAttribute('data-col') === col : a.getAttribute('href') === page;
      a.classList.toggle('is-active', active);
    });
    var hash = location.hash || '';
    function cleanHref(h){ return h.replace(/\?v=[^#]*/, ''); }
    var matched = false;
    sublinks.forEach(function(a){
      var href = a.getAttribute('href');
      var active = !!hash && cleanHref(href) === page + hash;
      if (active) matched = true;
      a.classList.toggle('is-active', active);
    });
    if (!matched) {
      var home = sublinks.filter(function(a){
        var item = a.closest ? a.closest('.nav-item') : null;
        var top = item ? item.querySelector('a[data-col]') : null;
        return top && top.classList.contains('is-active') && cleanHref(a.getAttribute('href')).split('#')[0] === page;
      })[0];
      if (home) home.classList.add('is-active');
    }
    reportHeight();
  }
  syncNav();
  window.addEventListener('hashchange', syncNav);

  /* 4. 项目接力链阶段切换（仅首页存在） */
  var STAGES = {
    P1: {
      color:'var(--p1)', code:'P1', kicker:'子项目一 · 产业研判',
      title:'回答「种什么、谁来种、怎么组织」',
      desc:'对接《农业经济管理》，以农投集团粮食基地与土地托管业务为原型，完成资源禀赋与政策约束分析，为后续财务投入与市场方案划定可行边界。',
      tasks:['寒地资源禀赋与粮食产业环境诊断','土地托管与利益联结机制设计','经营主体形态选择与政策约束识别','对接农投集团产业导师开展中期检查'],
      deliver:'《产业环境诊断报告》',
      sub:'作为 P2 财务测算的投入边界与参数依据，进入统一成果模板归档。'
    },
    P2: {
      color:'var(--p2)', code:'P2', kicker:'子项目二 · 财务测算',
      title:'回答「钱从哪来、投不投、账怎么算」',
      desc:'对接《财务管理》，以 P1 产业诊断结论为输入，对基地建设与仓储设施投资进行估算与评价，把产业判断转化为可复核的财务证据。',
      tasks:['基地与仓储设施投资估算与资金筹措','成本核算与价格波动、存货风险测算','盈利能力、回收期与资金平衡评价','形成涉农资金管控与财务可行性结论'],
      deliver:'《项目财务可行性报告》',
      sub:'为 P3 定价促销与渠道预算提供成本底线和投入产出约束。'
    },
    P3: {
      color:'var(--p3)', code:'P3', kicker:'子项目三 · 市场变现',
      title:'回答「卖给谁、怎么卖、卖什么价」',
      desc:'对接国家级课程思政示范课程《农产品市场营销》，围绕「黑土优品」「金谷农场」品牌运营，设计可落地的市场与渠道方案。',
      tasks:['目标市场定位与区域公用品牌协同','渠道设计、订单农业与产销对接方案','定价促销与投入产出测算','融入粮安天下、助农增收、诚信经营思政主线'],
      deliver:'《品牌与营销策划方案》',
      sub:'将销量、价格与渠道成本参数输入 P4 虚拟仿真系统接受情景检验。'
    },
    P4: {
      color:'var(--p4)', code:'P4', kicker:'子项目四 · 仿真推演',
      title:'回答「方案到底行不行」',
      desc:'对接《北方寒地生态农场经营决策虚拟仿真实验》，把前三阶段方案参数导入仿真系统，在低温冷害、粮价波动、农资涨价等可控情景下多轮推演并迭代。',
      tasks:['导入前三项成果参数与集团农场经营参数','低温冷害、粮价波动、农资涨价情景推演','40 个决策点经营操作与绩效对比','依据推演结论回流修订产业、财务与营销方案'],
      deliver:'《经营仿真推演与优化报告》',
      sub:'作为综合答辩方案可信度的核心证据，形成「方案—推演—迭代」闭环。'
    },
    P5: {
      color:'var(--p5)', code:'P5', kicker:'子项目五 · 结论验证',
      title:'回答「结论是否站得住、能否被检验」',
      desc:'对接《应用经济学研究方法论》，以真实经营数据对产业研判、财务测算与仿真推演结论开展实证检验，训练研究设计、数据收集与统计分析能力，产出《产业链经营实证分析报告》。',
      tasks:['研究选题、文献综述与研究设计','数据收集方案与常用统计分析方法运用','双重差分、断点回归等微案例实证研讨','实证结论校验前序方案并回流修订仿真参数'],
      deliver:'《产业链经营实证分析报告》',
      sub:'作为综合答辩方案可信度的实证佐证，支撑「方案—推演—实证—迭代」闭环。'
    },
    CX: {
      color:'var(--cx)', code:'CX', kicker:'综合环节 · 联合评审',
      title:'以「能不能解决真问题」检验全链条方案',
      desc:'由校内教师、农投集团专家与期刊科研人员组成评审组，按五维量表对全链条决策方案与仿真推演优化报告进行联合评审。',
      tasks:['提交全链条决策方案与仿真推演优化报告','校企联合答辩与五维量表评分','形成问题清单反馈至下届任务书与教学内容','优秀成果转化为案例素材、成果集与竞赛作品'],
      deliver:'全链条决策方案 · 优秀成果集',
      sub:'实现「评价—反馈—改进」持续改进闭环，支撑课程群年度迭代。'
    }
  };
  var stageButtons = Array.prototype.slice.call(document.querySelectorAll('.g-stage, .stage'));
  var detail = document.getElementById('stageDetail');
  var tasksEl = document.getElementById('stageTasks');
  var deliverEl = document.getElementById('stageDeliver');
  var subEl = document.getElementById('stageSub');
  function selectStage(code){
    var s = STAGES[code];
    if (!s || !detail) return;
    detail.style.setProperty('--detail-color', s.color);
    detail.querySelector('.detail-kicker .badge').textContent = s.code;
    detail.querySelector('.detail-kicker span:last-child').textContent = s.kicker;
    detail.querySelector('.detail-title').textContent = s.title;
    detail.querySelector('.detail-desc').textContent = s.desc;
    tasksEl.innerHTML = s.tasks.map(function(t){ return '<li>' + t + '</li>'; }).join('');
    deliverEl.textContent = s.deliver;
    subEl.textContent = s.sub;
    stageButtons.forEach(function(b){
      var active = b.getAttribute('data-stage') === code;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    reportHeight();
  }
  stageButtons.forEach(function(b){
    b.addEventListener('click', function(){ selectStage(b.getAttribute('data-stage')); });
  });
  document.querySelectorAll('.cover-svg .node').forEach(function(n){
    function go(){ selectStage(n.getAttribute('data-stage')); var el = document.getElementById('chain'); if (el) el.scrollIntoView({behavior:'smooth',block:'start'}); }
    n.addEventListener('click', go);
    n.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });

  /* 5. 课程筛选与检索（仅课程页存在） */
  var filter = 'all', keyword = '';
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#courseGrid .course'));
  var empty = document.getElementById('courseEmpty');
  var search = document.getElementById('courseSearch');
  function applyFilter(){
    var shown = 0;
    cards.forEach(function(c){
      var stageOk = filter === 'all' || c.getAttribute('data-stage') === filter;
      var key = (c.getAttribute('data-key') || '') + ' ' + c.textContent;
      var kwOk = !keyword || key.toLowerCase().indexOf(keyword) > -1;
      var ok = stageOk && kwOk;
      c.classList.toggle('is-hidden', !ok);
      if (ok) shown++;
    });
    if (empty) empty.classList.toggle('is-show', shown === 0);
    reportHeight();
  }
  chips.forEach(function(ch){
    ch.addEventListener('click', function(){
      filter = ch.getAttribute('data-filter');
      chips.forEach(function(x){ x.classList.toggle('is-active', x === ch); });
      applyFilter();
    });
  });
  if (search) search.addEventListener('input', function(){ keyword = search.value.trim().toLowerCase(); applyFilter(); });

  /* 6. 资源中心分类与关键词检索（仅资源页存在） */
  var resChips = Array.prototype.slice.call(document.querySelectorAll('#resFilter [data-res-filter]'));
  var resCards = Array.prototype.slice.call(document.querySelectorAll('#resCatalog .res'));
  var resEmpty = document.getElementById('resEmpty');
  var resSearch = document.getElementById('resSearch');
  if (resChips.length && resCards.length){
    var resCat = 'all', resKw = '';
    function applyRes(){
      var shown = 0;
      resCards.forEach(function(c){
        var catOk = resCat === 'all' || c.getAttribute('data-cat') === resCat;
        var text = (c.getAttribute('data-key') || '') + ' ' + c.textContent;
        var kwOk = !resKw || text.toLowerCase().indexOf(resKw) > -1;
        var ok = catOk && kwOk;
        c.classList.toggle('is-hidden', !ok);
        if (ok) shown++;
      });
      if (resEmpty) resEmpty.classList.toggle('is-show', shown === 0);
      reportHeight();
    }
    resChips.forEach(function(ch){
      ch.addEventListener('click', function(){
        resCat = ch.getAttribute('data-res-filter');
        resChips.forEach(function(x){ x.classList.toggle('is-active', x === ch); });
        applyRes();
      });
    });
    if (resSearch) resSearch.addEventListener('input', function(){ resKw = resSearch.value.trim().toLowerCase(); applyRes(); });
  }

  /* 7. 页眉用户身份与权限胶囊（占据原「打印」按钮位置） */
  (function(){
    var VER = '20261225ab';
    var COLORS = { student:'#1e5aa8', teacher:'#1c7357', mentor:'#574995', admin:'#9a6420' };
    var host = document.querySelector('.mast-actions');
    var sess = null;
    try {
      var raw = localStorage.getItem('neau_course_session_v1');
      var obj = raw ? JSON.parse(raw) : null;
      if (obj && obj.account && obj.role) sess = obj;
    } catch(e) { sess = null; }

    /* 机构条右侧的「平台登录」入口：已登录时收起，身份信息统一显示在页眉 */
    var entry = document.querySelector('[data-login-entry]');
    if (entry) entry.classList.toggle('is-off', !!sess);
    if (!host) return;

    var wrap = document.createElement('span');
    wrap.className = 'mh-user-wrap';

    if (!sess) {
      wrap.innerHTML = '<a class="mh-user" href="index.html?v=' + VER + '" title="尚未登录，点击前往登录页">' +
        '<span class="mh-avatar mh-avatar-guest">未</span><b>未登录</b><span class="mh-role">去登录</span><i class="mh-caret"></i></a>';
    } else {
      var color = COLORS[sess.role] || '#0a2342';
      wrap.innerHTML =
        '<span class="mh-user" id="mhUser" role="button" tabindex="0" aria-haspopup="true" aria-expanded="false" title="' + (sess.unit || sess.roleLabel) + '">' +
          '<span class="mh-avatar" style="background:' + color + '">' + sess.name.charAt(0) + '</span>' +
          '<b>' + sess.name + '</b>' +
          '<span class="mh-role ' + sess.role + '">' + sess.roleLabel + '</span>' +
          '<i class="mh-caret"></i>' +
        '</span>' +
        '<span class="mh-menu" id="mhMenu" role="menu">' +
          '<span class="mh-menu-head"><b>' + sess.name + '</b><small>' + (sess.unit || sess.roleLabel) + '</small></span>' +
          '<a role="menuitem" href="workspace.html?v=' + VER + '"><svg class="ico"><use href="#i-target"/></svg>我的工作台 · ' + sess.roleLabel + '</a>' +
          '<a role="menuitem" href="login.html?v=' + VER + '"><svg class="ico"><use href="#i-users"/></svg>切换账号</a>' +
          '<button type="button" role="menuitem" id="mhLogout"><svg class="ico"><use href="#i-loop"/></svg>退出登录</button>' +
        '</span>';
    }

    var cta = host.querySelector('.btn-primary');
    if (cta) host.insertBefore(wrap, cta); else host.appendChild(wrap);

    var chip = wrap.querySelector('.mh-user');
    var menu = wrap.querySelector('.mh-menu');
    if (!chip || !menu) return;
    function closeMenu(){ menu.classList.remove('is-open'); chip.setAttribute('aria-expanded', 'false'); }
    function openMenu(){ menu.classList.add('is-open'); chip.setAttribute('aria-expanded', 'true'); }
    chip.addEventListener('click', function(e){
      e.stopPropagation();
      if (menu.classList.contains('is-open')) closeMenu(); else openMenu();
    });
    chip.addEventListener('keydown', function(e){
      var k = e.key || '';
      if (k === 'Enter' || k === ' ' || k === 'Spacebar') { e.preventDefault(); chip.click(); }
    });
    document.addEventListener('click', function(e){ if (!wrap.contains(e.target)) closeMenu(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeMenu(); });
    var out = wrap.querySelector('#mhLogout');
    if (out) out.addEventListener('click', function(){
      try { localStorage.removeItem('neau_course_session_v1'); } catch(e) {}
      location.replace('index.html?v=' + VER);
    });
  })();
})();
