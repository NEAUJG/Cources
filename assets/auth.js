/* 筑牢大国粮仓服务"六个龙江"：项目牵引的寒地农业经营价值决策虚实融合课程群 · 登录与角色权限配置（教学模拟 / 校内评审用） */
(function (global) {
  'use strict';
  var SESSION_KEY = 'neau_course_session_v1';
  var LAST_KEY = 'neau_course_last_account';
  var VER = '20261225ab';

  var ACCOUNTS = [
    {
      account: '20240317', password: 'Stu@260317', name: '沈知遥', role: 'student',
      roleLabel: '学生', unit: '农业经济管理 2401 班',
      brief: '按学习地图完成 P1—P5 阶段任务与综合答辩，提交成果并归档证据袋'
    },
    {
      account: 'linshuhe', password: 'Tea@260418', name: '林书禾', role: 'teacher',
      roleLabel: '教师', unit: '《农业经济管理》课程组 · 副教授',
      brief: '组织课程教学与项目指导，审核阶段成果、发起交接并维护课程资源'
    },
    {
      account: 'guchengan', password: 'Men@260529', name: '顾承安', role: 'mentor',
      roleLabel: '企业导师', unit: '农投集团 · 粮食产业事业部',
      brief: '提供真实业务工单与脱敏经营数据，审阅产业判断与成果质量并参与答辩评分'
    },
    {
      account: 'admin', password: 'Adm@260601', name: '周砚清', role: 'admin',
      roleLabel: '管理员', unit: '课程群平台管理办公室',
      brief: '统筹平台配置、用户与角色管理、公告发布、资源审核、备份与权限审计'
    }
  ];

  var ROLES = {
    student: {
      label: '学生', cockpit: '学习驾驶舱', tone: 'blue',
      desc: '查看全部六大栏目与项目任务，按五节点全过程评价推进个人学习进度。',
      menu: [
        { label: '我的学习中心', href: 'student-center.html?v=' + VER },
        { label: '我的工作台', href: 'workspace.html?v=' + VER + '#overview' }
      ],
      stats: [
        { value: 'P1', unit: '当前阶段', label: '产业研判与诊断报告' },
        { value: '10/20/20/40/10', unit: '%', label: '五节点全过程评价权重' },
        { value: '1', unit: '项', label: '待提交阶段成果（教学模拟）' },
        { value: '0', unit: '项', label: '个人证据袋归档（教学模拟）' }
      ],
      allow: [
        '查看六大栏目、项目指导书、学生指导书与公开资源',
        '在「草稿」或「已退回」状态编辑本团队阶段成果与证据索引',
        '提交 P1—P5 阶段成果、参加 CX 综合答辩并查看评价反馈',
        '收藏、下载与导出共享资源，下载成果模板与评价量表'
      ],
      readonly: [
        '课程群驾驶舱公开指标、评价量表与项目资源包',
        '阶段交接记录与年度更新说明'
      ],
      deny: [
        '审核或退回成果、发起上下游阶段交接',
        '编辑或删除群级共享资源、发布课程公告',
        '配置课程平台、分配用户角色或执行数据备份与重置'
      ]
    },
    teacher: {
      label: '教师', cockpit: '教学驾驶舱', tone: 'teal',
      desc: '查看班级学情、各阶段成果与资源热度，履行指导、审核与交接职责。',
      menu: [
        { label: '学生用户管理', href: 'teacher-students.html?v=' + VER },
        { label: '教学驾驶舱', href: 'workspace.html?v=' + VER + '#overview' },
        { label: '课程群驾驶舱', href: 'workspace.html?v=' + VER + '#chain' },
        { label: '数据采集', href: 'workspace.html?v=' + VER + '#data' }
      ],
      stats: [
        { value: '3', unit: '门', label: '任教国家级一流课程' },
        { value: '3', unit: '项', label: '待审核阶段成果（教学模拟）' },
        { value: '2', unit: '项', label: '待发起阶段交接（教学模拟）' },
        { value: '12', unit: '次', label: '共享资源引用（教学模拟）' }
      ],
      allow: [
        '共享、引用、编辑任教课程的教学资源与案例库',
        '审核学生阶段成果、按五维量表评分并填写退回意见',
        '审核通过后发起 P1→P2→P3→P4→CX 上下游交接',
        '查看班级学情、测验结果与资源使用数据，发布课程公告'
      ],
      readonly: [
        '管理中心用户列表、角色分配与全量审计日志'
      ],
      deny: [
        '修改用户角色与平台全局配置',
        '执行全站数据备份、重置或删除审计记录'
      ]
    },
    mentor: {
      label: '企业导师', cockpit: '企业导师驾驶舱', tone: 'violet',
      desc: '以农投集团产业导师视角审阅学情、成果质量与资源使用，把关产业真实性。',
      menu: [
        { label: '产业成果审阅', href: 'mentor-review.html?v=' + VER },
        { label: '企业导师驾驶舱', href: 'workspace.html?v=' + VER + '#overview' },
        { label: '课程群驾驶舱', href: 'workspace.html?v=' + VER + '#chain' },
        { label: '数据采集', href: 'workspace.html?v=' + VER + '#data' }
      ],
      stats: [
        { value: '4', unit: '项', label: '在研企业工单（教学模拟）' },
        { value: '2', unit: '项', label: '待产业维度审阅（教学模拟）' },
        { value: '3', unit: '套', label: '脱敏经营数据集' },
        { value: '1', unit: '场', label: '综合答辩评审（教学模拟）' }
      ],
      allow: [
        '提出年度业务工单、脱敏经营数据与仿真情景参数更新建议',
        '审阅全部 P1—P5 阶段成果、证据索引与学生学情',
        '执行产业判断准确性维度审核，参与 CX 综合答辩四维评分',
        '查看、收藏与导出共享资源及成果模板'
      ],
      readonly: [
        '学生成果正文（审核期间只读，不直接改动学生提交内容）',
        '教学排课、测验成绩录入与课程公告管理'
      ],
      deny: [
        '直接编辑学生成果正文、修改或删除课程资源',
        '配置平台、分配用户角色或执行数据备份与重置'
      ]
    },
    admin: {
      label: '管理员', cockpit: '管理中心', tone: 'amber',
      desc: '拥有课程群全部平台配置、用户与角色、资源审核、公告发布及审计管理权限。',
      menu: [
        { label: '用户与角色管理', href: 'admin-users.html?v=' + VER },
        { label: '管理中心', href: 'workspace.html?v=' + VER + '#overview' },
        { label: '课程群驾驶舱', href: 'workspace.html?v=' + VER + '#chain' },
        { label: '数据采集', href: 'workspace.html?v=' + VER + '#data' }
      ],
      stats: [
        { value: '4', unit: '个', label: '预置评审账号' },
        { value: '6', unit: '个', label: '课程群栏目' },
        { value: '5', unit: '段', label: 'P1—P5 / CX 项目接力' },
        { value: '开启', unit: '', label: '操作审计日志（教学模拟）' }
      ],
      allow: [
        '配置六大栏目、课程平台与项目任务书内容',
        '管理用户账号与角色分配，重置忘记的密码',
        '审核群级共享资源、发布公告与年度更新说明',
        '执行数据备份与重置、查看全量操作审计日志'
      ],
      readonly: [],
      deny: []
    }
  };

  var PUBLIC_LINKS = [
    { label: '总览', href: 'home.html?v=' + VER },
    { label: '课程平台', href: 'courses.html?v=' + VER },
    { label: '项目指导书', href: 'guidebook.html?v=' + VER },
    { label: '学生指导书', href: 'student-guidebook.html?v=' + VER },
    { label: '资源中心', href: 'resources.html?v=' + VER },
    { label: '项目中心', href: 'projects.html?v=' + VER }
  ];

  function getSession() {
    try {
      var raw = global.localStorage.getItem(SESSION_KEY);
      var obj = raw ? JSON.parse(raw) : null;
      if (obj && obj.account && ROLES[obj.role]) return obj;
    } catch (e) {}
    return null;
  }
  function setSession(account, remember) {
    var hit = null;
    for (var i = 0; i < ACCOUNTS.length; i++) {
      if (ACCOUNTS[i].account === account) { hit = ACCOUNTS[i]; break; }
    }
    if (!hit) return null;
    var sess = {
      account: hit.account, name: hit.name, role: hit.role,
      roleLabel: hit.roleLabel, unit: hit.unit,
      loginAt: new Date().toISOString()
    };
    try {
      global.localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
      if (remember) global.localStorage.setItem(LAST_KEY, hit.account);
      else global.localStorage.removeItem(LAST_KEY);
    } catch (e) {}
    return sess;
  }
  function clearSession() {
    try { global.localStorage.removeItem(SESSION_KEY); } catch (e) {}
  }
  function getLastAccount() {
    try { return global.localStorage.getItem(LAST_KEY) || ''; } catch (e) { return ''; }
  }

  global.NEAU_AUTH = {
    VER: VER, ACCOUNTS: ACCOUNTS, ROLES: ROLES, PUBLIC_LINKS: PUBLIC_LINKS,
    getSession: getSession, setSession: setSession,
    clearSession: clearSession, getLastAccount: getLastAccount
  };
})(window);
