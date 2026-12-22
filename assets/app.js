/* Academic Personal Homepage — Zero-dependency Static Tabbed App */
(function () {
  'use strict';

  var DATA = window.__SITE_DATA__;
  if (!DATA) return;

  var I18N = {
    zh: {
      tabs: {
        overview: '概览',
        publications: '著作',
        projects: '项目',
        patents: '专利',
        awards: '奖励',
        cv: '经历',
        talks: '报告',
        people: '团队',
        'teaching-services': '教学与服务'
      },
      langSwitch: 'EN',
      themeLight: '浅色',
      themeDark: '深色',
      about: '简介',
      aboutSub: 'Biography',
      research: '研究方向',
      researchSub: 'Research Interests',
      news: '近期动态',
      newsSub: 'Recent News',
      selectedPubs: '代表性论文',
      selectedPubsSub: 'Selected Publications',
      projectsSec: '代表性项目',
      projectsSub: 'Selected Grants',
      eduExp: '教育与工作经历',
      eduExpSub: 'Education & Experience',
      awardsSec: '奖励与荣誉',
      awardsSub: 'Awards & Honors',
      servicesSec: '学术服务',
      servicesSub: 'Academic Services',
      teachingSec: '教学',
      teachingSub: 'Teaching',
      joinUs: '加入我们',
      joinUsSub: 'Join Us',
      joinCtaPrefix: '发送邮件至 ',
      openingsLabel: '招生与招聘',
      viewAll: '查看全部',
      home: '首页',
      backHome: '返回概览',
      searchPubs: '检索论文标题、作者、期刊/会议、年份、DOI…',
      searchProjects: '检索项目名称、来源单位、类别、编号…',
      searchPatents: '检索专利或标准名称、编号、发明人…',
      searchAwards: '检索奖励、荣誉名称或授予机构…',
      all: '全部',
      selectedOnly: '代表作',
      firstOrCorr: '一作 / 通讯',
      awardsOnly: '获奖论文',
      journal: '期刊',
      conference: '会议',
      papersSection: '论文',
      booksSection: '书籍',
      booksSub: '专著、教材与译著',
      allYears: '全部年份',
      reset: '重置筛选',
      showing: function (n, total) { return '显示 ' + n + ' / ' + total + ' 条'; },
      pubLegend: '注：加粗为本人，* 为通讯作者，# 为共同第一作者。',
      copyEmail: '点击复制邮箱',
      copyId: '复制',
      copied: '已复制到剪贴板',
      copyBib: '复制 BibTeX',
      close: '关闭',
      noMatch: '当前筛选条件下没有匹配记录。',
      researchProject: '科研项目',
      teachingProject: '教改项目',
      ongoingProjects: '在研项目',
      completedProjects: '已完成项目',
      grantNoPrefix: '编号 ',
      piOnly: '主持项目',
      piBadge: '主持',
      memberBadge: '参与',
      patentGranted: '已授权专利',
      patentPending: '已受理专利',
      software: '软件著作权',
      standard: '技术标准',
      award: '科研奖励',
      honor: '荣誉称号',
      book: '书籍',
      colIdx: '#',
      colName: '成果名称与编号',
      colType: '类型 / 状态',
      colDate: '时间',
      colRank: '本人位次',
      colRole: '角色',
      colFunder: '项目名称与来源',
      colProjectNo: '编号',
      colPeriod: '起止时间',
      education: '教育经历',
      experience: '工作经历',
      teaching: '主讲课程',
      talks: '学术报告',
      services: '学术服务',
      memberships: '学会会员',
      students: '指导学生',
      collaborators: '合作者',
      advisor: '导师',
      awardAdvisorBadge: '指导教师',
      updated: '更新于',
      showMoreNews: '展开全部动态',
      showLessNews: '收起',
      cvCn: '中文简历',
      cvEn: '英文简历',
      emailLabel: '邮箱',
      orcidLabel: 'ORCID',
      addressLabel: '地址',
      serviceCategories: {
        committee: '专委会服务',
        journal: '期刊服务',
        conference: '会议服务',
        expert: '专家库专家'
      },
      serviceGroups: {
        committee: '学术组织与专委职务',
        editorial: '期刊编委',
        chair: '会议主席',
        pc: '程序委员会委员',
        reviewer: '期刊审稿人',
        other: '其他学术服务'
      },
      studentGroups: {
        phd: '在读博士生',
        master: '在读硕士生',
        undergrad: '本科生',
        visiting: '访问学生',
        alumni: '已毕业学生'
      },
      kpiLabels: {
        papers: '发表论文',
        topPapers: '顶刊 / 顶会',
        projects: '承担项目',
        patents: '专利成果',
        awards: '获奖与荣誉',
        software: '软件著作权',
        standards: '参与标准'
      }
    },
    en: {
      tabs: {
        overview: 'Overview',
        publications: 'Publications',
        projects: 'Grants',
        patents: 'Patents',
        awards: 'Awards',
        cv: 'Experience',
        talks: 'Talks',
        people: 'People',
        'teaching-services': 'Teaching & Services'
      },
      langSwitch: '中文',
      themeLight: 'Light',
      themeDark: 'Dark',
      about: 'Biography',
      aboutSub: 'About',
      research: 'Research Interests',
      researchSub: 'Areas',
      news: 'Recent News',
      newsSub: 'Updates',
      selectedPubs: 'Selected Publications',
      selectedPubsSub: 'Highlights',
      projectsSec: 'Selected Grants',
      projectsSub: 'Funding',
      eduExp: 'Education & Experience',
      eduExpSub: 'Career',
      awardsSec: 'Awards & Honors',
      awardsSub: 'Recognition',
      servicesSec: 'Academic Services',
      servicesSub: 'Service',
      teachingSec: 'Teaching',
      teachingSub: 'Courses',
      joinUs: 'Join Us',
      joinUsSub: 'Openings',
      joinCtaPrefix: 'Send email to ',
      openingsLabel: 'Openings',
      viewAll: 'View all',
      home: 'Overview',
      backHome: 'Back to Overview',
      searchPubs: 'Filter papers by title, author, venue, year, or DOI…',
      searchProjects: 'Filter grants by title, funder, category, or ID…',
      searchPatents: 'Filter patents or standards by title, number, or inventor…',
      searchAwards: 'Filter awards or honors…',
      all: 'All',
      selectedOnly: 'Selected',
      firstOrCorr: '1st / Corr.',
      awardsOnly: 'Awards',
      journal: 'Journal',
      conference: 'Conference',
      papersSection: 'Papers',
      booksSection: 'Books',
      booksSub: 'Monographs, Textbooks & Translations',
      allYears: 'All Years',
      reset: 'Reset',
      showing: function (n, total) { return n + ' / ' + total + ' items'; },
      pubLegend: 'Self-author in bold; * corresponding author; # co-first author.',
      copyEmail: 'Click to copy email',
      copyId: 'Copy',
      copied: 'Copied to clipboard',
      copyBib: 'Copy BibTeX',
      close: 'Close',
      noMatch: 'No records match the current filter.',
      researchProject: 'Research Grant',
      teachingProject: 'Teaching Grant',
      ongoingProjects: 'Ongoing Grants',
      completedProjects: 'Completed Grants',
      grantNoPrefix: 'Grant No. ',
      piOnly: 'PI Only',
      piBadge: 'PI',
      memberBadge: 'Participant',
      patentGranted: 'Granted Patents',
      patentPending: 'Pending Patents',
      software: 'Software',
      standard: 'Standards',
      award: 'Awards',
      honor: 'Honors',
      book: 'Books',
      colIdx: '#',
      colName: 'Title & Identifier',
      colType: 'Type / Status',
      colDate: 'Date',
      colRank: 'Rank',
      colRole: 'Role',
      colFunder: 'Grant & Funder',
      colProjectNo: 'Grant No.',
      colPeriod: 'Period',
      education: 'Education',
      experience: 'Experience',
      teaching: 'Teaching',
      talks: 'Invited Talks',
      services: 'Academic Services',
      memberships: 'Memberships',
      students: 'Students',
      collaborators: 'Collaborators',
      advisor: 'Advisor',
      awardAdvisorBadge: 'Advisor',
      updated: 'Last updated',
      showMoreNews: 'Show all news',
      showLessNews: 'Show less',
      cvCn: 'CV (ZH)',
      cvEn: 'CV (EN)',
      emailLabel: 'Email',
      orcidLabel: 'ORCID',
      addressLabel: 'Address',
      serviceCategories: {
        committee: 'Committee Services',
        journal: 'Journal Services',
        conference: 'Conference Services',
        expert: 'Expert Committees'
      },
      serviceGroups: {
        committee: 'Committees & Appointments',
        editorial: 'Editorial Board',
        chair: 'Conference Chairs',
        pc: 'Program Committee',
        reviewer: 'Journal Reviewer',
        other: 'Other Services'
      },
      studentGroups: {
        phd: 'Ph.D. Students',
        master: 'Master Students',
        undergrad: 'Undergraduates',
        visiting: 'Visiting Students',
        alumni: 'Alumni'
      },
      kpiLabels: {
        papers: 'Publications',
        topPapers: 'Top-Tier Papers',
        projects: 'Grants',
        patents: 'Patents',
        awards: 'Awards & Honors',
        software: 'Software Copyrights',
        standards: 'Standards'
      }
    }
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    if (!url) return '';
    var s = String(url).trim();
    if (/^(https?:|mailto:|assets\/)/i.test(s)) return s;
    return '';
  }

  function pick(cn, en) {
    if (state.lang === 'zh') return (cn && cn.trim()) ? cn : (en || '');
    return (en && en.trim()) ? en : (cn || '');
  }

  function getInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('lang');
      if (q === 'zh' || q === 'en') return q;
      var saved = localStorage.getItem('academic_homepage_lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    return DATA.meta.defaultLang === 'zh' ? 'zh' : 'en';
  }

  function getInitialTheme() {
    try {
      var saved = localStorage.getItem('academic_homepage_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {}
    if (DATA.meta.defaultColorMode === 'light' || DATA.meta.defaultColorMode === 'dark') {
      return DATA.meta.defaultColorMode;
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function enabledTabs() {
    var order = ['overview', 'publications', 'projects', 'patents', 'awards', 'cv', 'talks', 'people', 'teaching-services'];
    var hasData = {
      overview: true,
      publications: (DATA.papers.length + DATA.books.length) > 0,
      projects: DATA.projects.length > 0,
      patents: (DATA.patents.length + DATA.standards.length) > 0,
      awards: (DATA.awards.length + DATA.honors.length) > 0,
      cv: (DATA.profile.education.length + DATA.profile.experience.length) > 0,
      talks: DATA.profile.talks.length > 0,
      people: DATA.profile.students.length > 0,
      'teaching-services': (DATA.profile.teaching.length + DATA.profile.services.length + DATA.profile.memberships.length) > 0
    };
    return order.filter(function (id) {
      if (id === 'overview') return true;
      return Boolean(DATA.meta.tabs[id]) && hasData[id];
    });
  }

  function readHashTab() {
    var raw = (window.location.hash || '').replace(/^#/, '').split('?')[0].trim();
    if (raw === 'services' || raw === 'teaching') raw = 'teaching-services';
    var valid = enabledTabs();
    return valid.indexOf(raw) >= 0 ? raw : 'overview';
  }

  var state = {
    lang: getInitialLang(),
    colorTheme: getInitialTheme(),
    tab: readHashTab(),
    menuOpen: false,
    newsExpanded: false,
    bibtexModal: null,
    pub: { q: '', type: 'all', role: false, selected: false, awards: false, tier: 'all', year: 'all' },
    proj: { q: '', kind: 'all', status: 'all', piOnly: false },
    pat: { q: '', filter: 'all' },
    awd: { q: '', kind: 'all' }
  };

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.colorTheme);
    document.documentElement.setAttribute('lang', state.lang === 'zh' ? 'zh-CN' : 'en');
    var nameEn = (DATA.person.nameEn || '').trim();
    var nameCn = (DATA.person.nameCn || '').trim();
    document.title = (nameEn && nameCn) ? (nameEn + ' (' + nameCn + ')') : (nameEn || nameCn || 'Academic Homepage');
  }

  function showToast(msg) {
    var existing = document.getElementById('site-toast');
    if (existing) existing.remove();
    var el = document.createElement('div');
    el.id = 'site-toast';
    el.className = 'toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 2000);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(I18N[state.lang].copied); }).catch(fallback);
    } else {
      fallback();
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast(I18N[state.lang].copied); } catch (e) {}
      ta.remove();
    }
  }

  function navigate(tab, presetFilter) {
    var valid = enabledTabs();
    if (valid.indexOf(tab) < 0) tab = 'overview';
    if (tab === 'publications' && presetFilter) {
      state.pub = { q: '', type: 'all', role: false, selected: false, awards: false, tier: presetFilter.tier || 'all', year: 'all' };
    }
    state.tab = tab;
    state.menuOpen = false;
    if (window.location.hash !== '#' + tab) {
      window.location.hash = '#' + tab;
    } else {
      render();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function formatEmailDisplay(email, obfuscate) {
    if (!email) return '';
    if (!obfuscate) return email;
    return email.replace(/@/g, ' [at] ').replace(/\./g, ' [dot] ');
  }

  function renderTopbar() {
    var t = I18N[state.lang];
    var tabs = enabledTabs();
    var brandName = pick(DATA.person.nameCn, DATA.person.nameEn);
    return (
      '<header class="topbar"><div class="container topbar-inner">' +
      '<a class="brand" href="#overview" data-nav="overview">' +
      '<span class="brand-name">' + esc(brandName) + '</span>' +
      '</a>' +
      '<nav class="nav-tabs" aria-label="Primary">' +
      tabs.map(function (id) {
        return (
          '<button type="button" class="nav-tab' + (state.tab === id ? ' active' : '') + '" data-nav="' + id + '">' +
          esc(t.tabs[id]) +
          '</button>'
        );
      }).join('') +
      '</nav>' +
      '<div class="topbar-actions">' +
      (DATA.meta.enableLangToggle
        ? '<button type="button" class="ctrl-btn" data-action="toggle-lang">' + esc(t.langSwitch) + '</button>'
        : '') +
      '<button type="button" class="ctrl-btn" data-action="toggle-theme" title="Toggle theme">' +
      (state.colorTheme === 'dark' ? '☀ ' + esc(t.themeLight) : '☾ ' + esc(t.themeDark)) +
      '</button>' +
      '<button type="button" id="mobile-menu-btn" class="ctrl-btn menu-toggle" data-action="toggle-menu" aria-expanded="' + (state.menuOpen ? 'true' : 'false') + '" aria-label="Menu">' +
      (state.menuOpen ? '✕' : '☰') +
      '</button>' +
      '</div></div>' +
      '<div id="mobile-nav-drawer" class="mobile-nav-drawer' + (state.menuOpen ? ' open' : '') + '">' +
      tabs.map(function (id) {
        return (
          '<button type="button" class="mobile-nav-item' + (state.tab === id ? ' active' : '') + '" data-nav="' + id + '">' +
          esc(t.tabs[id]) +
          '</button>'
        );
      }).join('') +
      '</div></header>' +
      '<div id="mobile-nav-backdrop" class="mobile-nav-backdrop' + (state.menuOpen ? ' open' : '') + '" data-action="close-menu"></div>'
    );
  }

  function localizePaperLevel(lv) {
    if (state.lang === 'zh') return lv;
    if (lv === '中科院1区') return 'CAS-T1';
    if (lv === '中科院2区') return 'CAS-T2';
    if (lv === '中科院3区') return 'CAS-T3';
    if (lv === '计算领域高质量科技期刊T1') return 'CCF-T1';
    if (lv === '计算领域高质量科技期刊T2') return 'CCF-T2';
    if (lv === '计算领域高质量科技期刊T3') return 'CCF-T3';
    return lv;
  }

  function localizePaperAwardNote(noteCn, noteEn) {
    if (state.lang === 'zh') return (noteCn && noteCn.trim()) ? noteCn : (noteEn || '');
    if (noteEn && noteEn.trim()) return noteEn;
    var s = String(noteCn || '').trim();
    if (s === '最佳演示论文奖') return 'Best Demo Paper Award';
    if (s === '最佳演示论文奖亚军') return 'Best Demo Runners up';
    if (s === '最佳论文奖') return 'Best Paper Award';
    return s;
  }

  function highlightText(cn, en) {
    var zh = String(cn || '').trim();
    var eng = String(en || '').trim();
    return state.lang === 'zh' ? (zh || eng) : (eng || (zh && !/[\u4e00-\u9fff]/.test(zh) ? zh : ''));
  }

  function highlightHtml(cn, en) {
    var text = highlightText(cn, en);
    return text ? '<div class="item-highlight">' + esc(text) + '</div>' : '';
  }

  function renderAuthorsHtml(paper) {
    var list = (state.lang === 'en' && paper.authorsEn && paper.authorsEn.length)
      ? paper.authorsEn
      : paper.authors;
    if (!list || !list.length) return '';
    return list.map(function (a) {
      var mark = (a.isCoFirst ? '<sup>#</sup>' : '') + (a.isCorresponding ? '<sup>*</sup>' : '');
      var nameHtml = a.isSelf ? '<span class="author-self">' + esc(a.name) + '</span>' : esc(a.name);
      return nameHtml + mark;
    }).join(', ');
  }

  function renderPaperItem(paper, opts) {
    var showFigure = Boolean(opts && opts.showFigure);
    var doiHref = safeUrl(paper.doiUrl);
    var codeHref = safeUrl(paper.codeUrl);
    var pdfHref = safeUrl(paper.pdfUrl);
    var figHref = showFigure ? safeUrl(paper.figureUrl) : '';
    var primaryHref = doiHref || pdfHref;
    var paperTitle = paper.title || '';
    if (state.lang === 'en' && paper.titleEn && paper.titleEn.trim()) {
      paperTitle = paper.titleEn.trim();
      if (paper.isChinese && !/\(in chinese\)/i.test(paperTitle)) {
        paperTitle += ' (in Chinese)';
      }
    }
    var presRaw = String(paper.presentationType || '').trim();
    var isInlinePres = /^(short paper|demo paper|short|demo)$/i.test(presRaw);
    if (isInlinePres) {
      var presLabel = /^short$/i.test(presRaw) ? 'Short Paper' : (/^demo$/i.test(presRaw) ? 'Demo Paper' : presRaw);
      if (paperTitle.toLowerCase().indexOf('(' + presLabel.toLowerCase() + ')') < 0) {
        paperTitle += ' (' + presLabel + ')';
      }
    }
    var venueLabel = (state.lang === 'en' && paper.venueEn && paper.venueEn.trim())
      ? paper.venueEn.trim()
      : (paper.venueDisplay || paper.venueShort || paper.venueFull || '');
    var awardLabel = localizePaperAwardNote(paper.awardNote, paper.awardNoteEn);
    var actionsHtml =
      (pdfHref ? '<a class="action-chip" href="' + esc(pdfHref) + '" target="_blank" rel="noopener noreferrer">PDF ↗</a>' : '') +
      (codeHref ? '<a class="action-chip" href="' + esc(codeHref) + '" target="_blank" rel="noopener noreferrer">Code ↗</a>' : '');
    var bodyHtml =
      '<div class="pub-title-row">' +
      (primaryHref
        ? '<a class="pub-title" href="' + esc(primaryHref) + '" target="_blank" rel="noopener noreferrer">' + esc(paperTitle) + '</a>'
        : '<span class="pub-title">' + esc(paperTitle) + '</span>') +
      (awardLabel ? '<span class="badge badge-award">★ ' + esc(awardLabel) + '</span>' : '') +
      '</div>' +
      '<div class="pub-authors">' + renderAuthorsHtml(paper) + '</div>' +
      '<div class="pub-venue">' +
      (venueLabel ? '<span class="venue-name">' + esc(venueLabel) + (paper.year ? ', ' + esc(paper.year) : '') + '</span>' : (paper.year ? '<span>' + esc(paper.year) + '</span>' : '')) +
      (presRaw && !isInlinePres && !/^(oral|poster)$/i.test(presRaw) ? '<span class="badge badge-teal">' + esc(presRaw) + '</span>' : '') +
      (paper.levels || []).map(function (lv) { return '<span class="badge badge-tier">' + esc(localizePaperLevel(lv)) + '</span>'; }).join('') +
      '</div>' +
      highlightHtml(paper.highlight, paper.highlightEn) +
      (actionsHtml ? '<div class="pub-actions">' + actionsHtml + '</div>' : '');
    if (figHref) {
      return (
        '<li class="pub-item has-figure">' +
        '<div class="pub-figure">' +
        '<img src="' + esc(figHref) + '" alt="' + esc(paperTitle) + '" loading="lazy" />' +
        '</div>' +
        '<div class="pub-body">' + bodyHtml + '</div>' +
        '</li>'
      );
    }
    return '<li class="pub-item">' + bodyHtml + '</li>';
  }

  function renderProjectRow(pr) {
    var t = I18N[state.lang];
    var title = pick(pr.title, pr.titleEn);
    var funder = [pick(pr.source, pr.sourceEn), pick(pr.category, pr.categoryEn)].filter(Boolean).join(' · ');
    var projectNoText = pr.projectNo ? pr.projectNo : '—';
    var periodText = pr.period || pr.year || '—';
    var roleText = pr.isPi ? t.piBadge : t.memberBadge;
    return (
      '<div class="project-row">' +
      '<div class="project-col-main">' +
      '<div class="project-title-line">' +
      '<span class="project-title">' + esc(title) + '</span>' +
      (pr.kind === 'teaching' ? '<span class="badge badge-teal">' + esc(t.teachingProject) + '</span>' : '') +
      '</div>' +
      (funder ? '<div class="project-col-funder">' + esc(funder) + '</div>' : '') +
      highlightHtml(pr.highlight, pr.highlightEn) +
      '</div>' +
      '<span class="project-col-no' + (pr.projectNo ? '' : ' is-empty') + '">' + esc(projectNoText) + '</span>' +
      '<span class="project-col-period">' + esc(periodText) + '</span>' +
      '<span class="project-col-role"><span class="badge ' + (pr.isPi ? 'badge-ok' : 'badge-type') + '">' + esc(roleText) + '</span></span>' +
      '</div>'
    );
  }

  function renderProjectGroups(list, showCount) {
    var t = I18N[state.lang];
    var ongoing = list.filter(function (pr) { return pr.ongoing !== false; });
    var completed = list.filter(function (pr) { return pr.ongoing === false; });
    var blocks = [];
    if (ongoing.length) {
      blocks.push(
        '<div class="ed-subblock"><div class="ed-subheading">' + esc(t.ongoingProjects) + (showCount === false ? '' : ' (' + ongoing.length + ')') + '</div>' +
        '<div class="project-list">' + ongoing.map(renderProjectRow).join('') + '</div></div>'
      );
    }
    if (completed.length) {
      blocks.push(
        '<div class="ed-subblock"><div class="ed-subheading">' + esc(t.completedProjects) + (showCount === false ? '' : ' (' + completed.length + ')') + '</div>' +
        '<div class="project-list">' + completed.map(renderProjectRow).join('') + '</div></div>'
      );
    }
    return blocks.join('');
  }

  function localizeCourseLevel(raw) {
    var v = String(raw || '').trim();
    if (!v) return '';
    var lower = v.toLowerCase();
    if (v === '本科生' || v === '本科' || lower === 'undergraduate' || lower === 'undergrad') {
      return state.lang === 'zh' ? '本科生' : 'Undergraduate';
    }
    if (v === '研究生' || lower === 'graduate' || lower === 'grad') {
      return state.lang === 'zh' ? '研究生' : 'Graduate';
    }
    if (v === '硕士生' || lower === 'master') {
      return state.lang === 'zh' ? '硕士生' : 'Master';
    }
    if (v === '博士生' || lower === 'phd' || lower === 'ph.d.') {
      return state.lang === 'zh' ? '博士生' : 'Ph.D.';
    }
    return v;
  }

  function localizeCourseLanguage(raw) {
    var v = String(raw || '').trim();
    if (!v) return '';
    if (state.lang === 'zh') return v;
    if (v === '全英文') return 'English';
    if (v === '双语') return 'Bilingual';
    if (v === '中文') return 'Chinese';
    return v;
  }

  function parseTeachingItem(tc) {
    var levelPatternLead = /^\s*[（(]\s*(本科生|本科|研究生|硕士生|博士生|Undergraduate|Graduate)\s*[)）]\s*/i;
    var levelPatternTrail = /\s*[（(]\s*(本科生|本科|研究生|硕士生|博士生|Undergraduate|Graduate)\s*[)）]\s*$/i;
    var rawTitle = pick(tc.courseCn, tc.courseEn);
    var extractedLevel = '';
    var m1 = levelPatternLead.exec(rawTitle);
    var m2 = levelPatternTrail.exec(rawTitle);
    if (m1) extractedLevel = m1[1];
    else if (m2) extractedLevel = m2[1];
    if (!extractedLevel && tc.courseCn) {
      var mc = levelPatternLead.exec(tc.courseCn) || levelPatternTrail.exec(tc.courseCn);
      if (mc) extractedLevel = mc[1];
    }
    if (!extractedLevel && tc.courseEn) {
      var me = levelPatternLead.exec(tc.courseEn) || levelPatternTrail.exec(tc.courseEn);
      if (me) extractedLevel = me[1];
    }
    var cleanTitle = rawTitle.replace(levelPatternLead, '').replace(levelPatternTrail, '').trim();
    return {
      title: cleanTitle || rawTitle,
      level: localizeCourseLevel(tc.level || extractedLevel),
      language: localizeCourseLanguage(tc.language)
    };
  }

  function localizePeriod(raw) {
    var s = String(raw || '').trim();
    if (!s) return '';
    if (state.lang === 'zh') {
      return s.replace(/\bPresent\b/gi, '至今');
    }
    var seasonMap = { '春': 'Spring', '夏': 'Summer', '秋': 'Fall', '冬': 'Winter' };
    var mSeason = /^(\d{4})\s*年\s*([春夏秋冬])(起)?$/.exec(s);
    if (mSeason) {
      return seasonMap[mSeason[2]] + ' ' + mSeason[1] + (mSeason[3] ? ' – Present' : '');
    }
    return s
      .replace(/至今/g, 'Present')
      .replace(/(\d{4}(?:\.\d{1,2})?)\s*年?起$/, '$1 – Present')
      .replace(/(\d{4})\s*年\s*(\d{1,2})\s*月/g, function (_, y, m) {
        return y + '.' + (m.length === 1 ? '0' + m : m);
      });
  }

  function renderTeachingRow(tc) {
    var parsed = parseTeachingItem(tc);
    var org = pick(tc.orgCn, tc.orgEn);
    return (
      '<div class="teaching-row">' +
      '<div class="timeline-period">' + esc(localizePeriod(tc.period)) + '</div>' +
      '<div class="teaching-main">' +
      '<div class="timeline-title">' + esc(parsed.title) + '</div>' +
      (org ? '<div class="timeline-meta">' + esc(org) + '</div>' : '') +
      '</div>' +
      '<div class="teaching-tags">' +
      '<span class="teaching-tag-slot">' + (parsed.level ? '<span class="badge badge-tier">' + esc(parsed.level) + '</span>' : '') + '</span>' +
      '<span class="teaching-tag-slot">' + (tc.code ? '<span class="badge badge-type mono-code">' + esc(tc.code) + '</span>' : '') + '</span>' +
      '<span class="teaching-tag-slot">' + (parsed.language ? '<span class="badge badge-teal">' + esc(parsed.language) + '</span>' : '') + '</span>' +
      '</div>' +
      '</div>'
    );
  }

  function stripServiceYears(venue) {
    if (!venue) return '';
    return String(venue)
      .replace(/\s*[\(（]\s*\d{4}(?:[\s,\u3001–\-]*\d{4})*\s*[\)）]/g, '')
      .replace(/\s{2,}/g, ' ')
      .replace(/\s+,/g, ',')
      .replace(/\s+、/g, '、')
      .trim();
  }

  function serviceCategoryOf(sv) {
    if (sv.group === 'editorial' || sv.group === 'reviewer') return 'journal';
    if (sv.group === 'chair' || sv.group === 'pc') return 'conference';
    var cn = String(sv.roleCn || '').trim();
    var en = String(sv.roleEn || '').trim().toLowerCase();
    if (sv.group === 'other' || cn.indexOf('专家') >= 0 || en.indexOf('expert') >= 0) return 'expert';
    return 'committee';
  }

  function serviceRoleRank(cat, sv) {
    var cn = String(sv.roleCn || '').trim();
    var en = String(sv.roleEn || '').trim().toLowerCase();
    if (cat === 'committee') {
      if (cn.indexOf('副主任委员') >= 0 || en.indexOf('vice chair') >= 0 || en.indexOf('deputy director') >= 0) return 2;
      if (cn.indexOf('主任委员') >= 0 || en === 'chair' || en.indexOf('committee chair') >= 0 || en.indexOf('director') >= 0) return 1;
      if (cn.indexOf('副总干事') >= 0 || cn.indexOf('副秘书长') >= 0 || en.indexOf('deputy secretary') >= 0) return 4;
      if (cn.indexOf('总干事') >= 0 || cn.indexOf('秘书长') >= 0 || en.indexOf('secretary') >= 0) return 3;
      if (cn.indexOf('执行委员') >= 0 || en.indexOf('executive') >= 0) return 5;
      if (cn.indexOf('青年委员') >= 0 || en.indexOf('youth') >= 0 || en.indexOf('young') >= 0) return 7;
      if (cn.indexOf('委员') >= 0 || en.indexOf('committee member') >= 0) return 6;
      return 99;
    }
    if (cat === 'journal') {
      if (cn.indexOf('副主编') >= 0 || en.indexOf('associate editor') >= 0) return 2;
      if (cn.indexOf('主编') >= 0 || en.indexOf('editor-in-chief') >= 0) return 1;
      if (cn.indexOf('编委') >= 0 || cn.indexOf('编辑') >= 0 || en.indexOf('editorial') >= 0 || en.indexOf('editor') >= 0) return 3;
      if (cn.indexOf('审稿') >= 0 || en.indexOf('reviewer') >= 0 || en.indexOf('referee') >= 0) return 4;
      return 99;
    }
    if (cat === 'conference') {
      if (cn.indexOf('程序主席') >= 0 || en.indexOf('program chair') >= 0) return 1;
      if (cn.indexOf('高级领域主席') >= 0 || en.indexOf('senior area chair') >= 0) return 2;
      if (cn.indexOf('领域主席') >= 0 || cn.indexOf('高级程序委员') >= 0 || en.indexOf('area chair') >= 0 || en.indexOf('senior pc') >= 0) return 3;
      if (cn.indexOf('宣传主席') >= 0 || en.indexOf('publicity chair') >= 0) return 4;
      if (cn.indexOf('分论坛主席') >= 0 || en.indexOf('session chair') >= 0) return 5;
      if (cn.indexOf('程序委员') >= 0 || en.indexOf('program committee') >= 0 || en === 'pc' || en.indexOf('pc member') >= 0) return 6;
      return 99;
    }
    return 99;
  }

  function mergeServicesByRole(cat, entries) {
    var groups = [];
    var groupByKey = {};
    var includeYears = cat === 'conference';
    var sep = (state.lang === 'zh' && (cat === 'committee' || cat === 'expert')) ? '、' : ', ';

    entries.forEach(function (entry) {
      var sv = entry.sv;
      var role = pick(sv.roleCn, sv.roleEn).trim();
      var roleKey = (role || String(sv.roleCn || sv.roleEn || '')).trim().toLowerCase();
      var g = groupByKey[roleKey];
      if (!g) {
        g = {
          role: role,
          roleCn: String(sv.roleCn || '').trim(),
          venues: [],
          venueMap: {}
        };
        groupByKey[roleKey] = g;
        groups.push(g);
      }
      var rawVenue = pick(sv.venue, sv.venueEn).trim();
      var cleanVenue = includeYears ? rawVenue : stripServiceYears(rawVenue);
      if (!cleanVenue) return;
      var vKey = cleanVenue.toLowerCase();
      var vEntry = g.venueMap[vKey];
      if (!vEntry) {
        vEntry = { venue: cleanVenue, years: [] };
        g.venueMap[vKey] = vEntry;
        g.venues.push(vEntry);
      }
      var yr = includeYears ? String(sv.years || '').trim() : '';
      if (yr && cleanVenue.indexOf(yr) < 0 && vEntry.years.indexOf(yr) < 0) {
        vEntry.years.push(yr);
      }
    });

    return groups.map(function (g) {
      var venueText = g.venues.map(function (v) {
        var sortedYears = v.years.slice().sort(function (a, b) { return a.localeCompare(b); });
        return sortedYears.length ? v.venue + ' (' + sortedYears.join(', ') + ')' : v.venue;
      }).join(sep);
      return { role: g.role, roleCn: g.roleCn, venue: venueText };
    }).filter(function (row) { return Boolean(row.venue); });
  }

  function renderServiceItemRow(cat, merged) {
    var t = I18N[state.lang];
    var role = merged.role;
    var venue = merged.venue;
    var catLabel = t.serviceCategories[cat] || '';
    if (cat === 'expert' && (!role || role === catLabel || merged.roleCn === '专家库专家')) {
      return '<div class="service-row" style="grid-template-columns:1fr"><div class="service-venue">' + esc(venue) + '</div></div>';
    }
    return (
      '<div class="service-row">' +
      '<div class="service-role">' + esc(role || '—') + '</div>' +
      '<div class="service-venue">' + esc(venue) + '</div>' +
      '</div>'
    );
  }

  function renderServiceGroups(list, headingCls) {
    var t = I18N[state.lang];
    var order = ['committee', 'journal', 'conference'];
    var cls = headingCls || 'ed-subheading';
    return order.map(function (cat) {
      var items = list
        .map(function (sv, idx) { return { sv: sv, idx: idx }; })
        .filter(function (entry) { return serviceCategoryOf(entry.sv) === cat; })
        .sort(function (a, b) {
          var ra = serviceRoleRank(cat, a.sv);
          var rb = serviceRoleRank(cat, b.sv);
          return ra !== rb ? ra - rb : a.idx - b.idx;
        });
      var merged = mergeServicesByRole(cat, items);
      if (!merged.length) return '';
      return (
        '<div class="ed-subblock"><div class="' + cls + '">' + esc(t.serviceCategories[cat] || cat) + '</div>' +
        '<div class="timeline">' +
        merged.map(function (row) { return renderServiceItemRow(cat, row); }).join('') +
        '</div></div>'
      );
    }).join('');
  }

  function renderAdvisorHtml(advisorCn, advisorEn, advisorUrl) {
    var t = I18N[state.lang];
    var adv = pick(advisorCn, advisorEn);
    if (!adv) return '';
    var href = safeUrl(advisorUrl);
    var advHtml = href
      ? '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(adv) + '</a>'
      : esc(adv);
    var sep = state.lang === 'zh' ? '：' : ': ';
    return esc(t.advisor) + sep + advHtml;
  }

  function renderOrgEntry(logoUrl, titleHtml, locText, metaHtml, subMetaHtml, noteHtml) {
    var logoHref = safeUrl(logoUrl);
    return (
      '<div class="org-entry">' +
      (logoHref ? '<div class="org-logo-box"><img src="' + esc(logoHref) + '" alt="" loading="lazy" /></div>' : '') +
      '<div class="org-entry-body">' +
      '<div class="org-entry-head">' +
      '<div class="timeline-title">' + titleHtml + '</div>' +
      (locText ? '<div class="org-entry-loc">' + esc(locText) + '</div>' : '') +
      '</div>' +
      (metaHtml ? '<div class="timeline-meta">' + metaHtml + '</div>' : '') +
      (subMetaHtml ? '<div class="timeline-meta">' + subMetaHtml + '</div>' : '') +
      (noteHtml ? '<div class="timeline-note">' + noteHtml + '</div>' : '') +
      '</div></div>'
    );
  }

  function renderOverview() {
    var t = I18N[state.lang];
    var p = DATA.person;
    var prof = DATA.profile;
    var primaryName = pick(p.nameCn, p.nameEn);
    var secondaryName = state.lang === 'zh' ? p.nameEn : p.nameCn;
    var titleText = pick(prof.titleCn, prof.titleEn);
    var labText = pick(prof.labCn, prof.labEn);
    var collegeText = pick(p.collegeCn, p.collegeEn);
    var orgText = pick(p.orgCn, p.orgEn);
    var officeText = pick(prof.officeCn, prof.officeEn);
    var interests = state.lang === 'zh'
      ? (prof.researchInterestsCn.length ? prof.researchInterestsCn : prof.researchInterestsEn)
      : (prof.researchInterestsEn.length ? prof.researchInterestsEn : prof.researchInterestsCn);
    var bio = pick(prof.bioCn, prof.bioEn);
    var openings = pick(prof.openingsCn, prof.openingsEn);

    var affilParts = [];
    if (labText) {
      var labHref = safeUrl(prof.labUrl);
      affilParts.push(labHref ? '<span><a href="' + esc(labHref) + '" target="_blank" rel="noopener noreferrer">' + esc(labText) + '</a></span>' : '<span>' + esc(labText) + '</span>');
    }
    if (collegeText) affilParts.push('<span>' + esc(collegeText) + '</span>');
    if (orgText) affilParts.push('<span>' + esc(orgText) + '</span>');

    var linksHtml = [];
    if (prof.links.homepage) linksHtml.push('<a class="link-btn" href="' + esc(safeUrl(prof.links.homepage)) + '" target="_blank" rel="noopener noreferrer">' + (state.lang === 'zh' ? '学校主页' : 'Institutional Page') + ' ↗</a>');
    if (prof.links.scholar) linksHtml.push('<a class="link-btn" href="' + esc(safeUrl(prof.links.scholar)) + '" target="_blank" rel="noopener noreferrer">Google Scholar ↗</a>');
    if (prof.links.dblp) linksHtml.push('<a class="link-btn" href="' + esc(safeUrl(prof.links.dblp)) + '" target="_blank" rel="noopener noreferrer">DBLP ↗</a>');
    if (prof.links.github) linksHtml.push('<a class="link-btn" href="' + esc(safeUrl(prof.links.github)) + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>');
    if (prof.links.cvCnUrl) linksHtml.push('<a class="link-btn" href="' + esc(safeUrl(prof.links.cvCnUrl)) + '" target="_blank" rel="noopener noreferrer">' + esc(t.cvCn) + ' ↗</a>');
    if (prof.links.cvEnUrl) linksHtml.push('<a class="link-btn" href="' + esc(safeUrl(prof.links.cvEnUrl)) + '" target="_blank" rel="noopener noreferrer">' + esc(t.cvEn) + ' ↗</a>');
    (prof.links.custom || []).forEach(function (cl) {
      var u = safeUrl(cl.url);
      if (!u) return;
      linksHtml.push('<a class="link-btn" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(pick(cl.labelCn, cl.labelEn)) + ' ↗</a>');
    });

    var avatarHtml = prof.avatarUrl
      ? '<img src="' + esc(safeUrl(prof.avatarUrl)) + '" alt="' + esc(primaryName) + '" />'
      : '<div class="portrait-fallback">' + esc((primaryName || 'A').slice(0, 1)) + '</div>';

    var newsItems = prof.news || [];
    var visibleNews = state.newsExpanded ? newsItems : newsItems.slice(0, 6);

    var selectedPapers = DATA.selectedPaperIds.map(function (id) {
      return DATA.papers.find(function (item) { return item.id === id; });
    }).filter(Boolean);
    if (!selectedPapers.length && DATA.papers.length) {
      selectedPapers = DATA.papers.slice(0, DATA.meta.selectedPaperLimit || 5);
    }

    var overviewProjects = DATA.projects.filter(function (pr) {
      return pr.level === '国家级';
    });
    var overviewAwards = DATA.awards.slice(0, 2);
    var overviewHonors = DATA.honors.slice(0, 2);
    var hasOverviewAwards = overviewAwards.length > 0 || overviewHonors.length > 0;
    var hasEduExp = prof.experience.length > 0 || prof.education.length > 0;
    var overviewServices = (prof.services || []).filter(function (sv) {
      if (sv.group === 'pc' || sv.group === 'reviewer') return false;
      if (serviceCategoryOf(sv) === 'committee' && serviceRoleRank('committee', sv) > 5) return false;
      return true;
    });
    var hasServices = overviewServices.length > 0;

    return (
      '<section class="hero">' +
      '<div class="hero-main">' +
      '<h1 class="hero-name">' + esc(primaryName) +
      (secondaryName && secondaryName !== primaryName ? '<span class="hero-alt-name">' + esc(secondaryName) + '</span>' : '') +
      '</h1>' +
      (titleText ? '<div class="hero-title">' + esc(titleText) + '</div>' : '') +
      (affilParts.length ? '<p class="hero-affil">' + affilParts.join('') + '</p>' : '') +
      '<div class="hero-meta">' +
      (prof.links.orcid
        ? (function () {
            var oid = prof.links.orcid.replace(/^https?:\/\/orcid\.org\//i, '');
            return (
              '<span class="meta-label">' + esc(t.orcidLabel) + '</span>' +
              '<span class="meta-val"><a class="mono-code" href="https://orcid.org/' + esc(oid) + '" target="_blank" rel="noopener noreferrer">' + esc(oid) + '</a></span>'
            );
          })()
        : '') +
      (prof.email ? '<span class="meta-label">' + esc(t.emailLabel) + '</span><span class="meta-val mono-code">' + esc(formatEmailDisplay(prof.email, prof.obfuscateEmail)) + '</span>' : '') +
      (officeText ? '<span class="meta-label">' + esc(t.addressLabel) + '</span><span class="meta-val">' + esc(officeText) + '</span>' : '') +
      '</div>' +
      '</div>' +
      (linksHtml.length ? '<div class="hero-links">' + linksHtml.join('') + '</div>' : '') +
      '<div class="portrait-wrap">' + avatarHtml + '</div>' +
      '</section>' +
      /* 1. 简介 */
      (bio
        ? '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.about) + '</h2><div class="ed-sub">' + esc(t.aboutSub) + '</div></div>' +
          '<div class="bio-prose">' + bio.split(/\n+/).filter(Boolean).map(function (para) { return '<p>' + esc(para) + '</p>'; }).join('') + '</div></section>'
        : '') +
      /* 可选：近期动态（若填写） */
      (newsItems.length
        ? '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.news) + '</h2><div class="ed-sub">' + esc(t.newsSub) + '</div>' +
          (newsItems.length > 6 ? '<button type="button" class="ed-more" data-action="toggle-news">' + esc(state.newsExpanded ? t.showLessNews : t.showMoreNews + ' (' + newsItems.length + ')') + '</button>' : '') +
          '</div><ul class="news-list">' +
          visibleNews.map(function (n) {
            var txt = esc(pick(n.textCn, n.textEn));
            var u = safeUrl(n.url);
            return '<li class="news-item"><span class="news-date">' + esc(n.date) + '</span><span>' + (u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + txt + '</a>' : txt) + '</span></li>';
          }).join('') +
          '</ul></section>'
        : '') +
      /* 2. 研究方向 */
      (interests.length
        ? '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.research) + '</h2><div class="ed-sub">' + esc(t.researchSub) + '</div></div>' +
          '<div class="interest-list" style="margin-top:0">' +
          interests.map(function (it) { return '<span class="interest-pill">' + esc(it) + '</span>'; }).join('') +
          '</div></section>'
        : '') +
      /* 3. 代表性论文 */
      (selectedPapers.length
        ? '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.selectedPubs) + '</h2><div class="ed-sub">' + esc(t.selectedPubsSub) + '</div>' +
          (DATA.papers.length > 0 ? '<button type="button" class="ed-more" data-nav="publications">' + esc(t.viewAll) + ' →</button>' : '') +
          '</div><div><ul class="pub-list">' +
          selectedPapers.map(function (paper) { return renderPaperItem(paper, { showFigure: true }); }).join('') +
          '</ul></div></section>'
        : '') +
      /* 4. 科研项目（在研 / 已完成） */
      (overviewProjects.length
        ? '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.projectsSec) + '</h2><div class="ed-sub">' + esc(t.projectsSub) + '</div>' +
          (DATA.projects.length > 0 ? '<button type="button" class="ed-more" data-nav="projects">' + esc(t.viewAll) + ' →</button>' : '') +
          '</div><div>' + renderProjectGroups(overviewProjects, false) + '</div></section>'
        : '') +
      /* 5. 教育与工作经历 */
      (hasEduExp
        ? '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.eduExp) + '</h2><div class="ed-sub">' + esc(t.eduExpSub) + '</div>' +
          '<button type="button" class="ed-more" data-nav="cv">' + esc(t.viewAll) + ' →</button>' +
          '</div><div>' +
          (prof.experience.length
            ? '<div class="ed-subblock"><div class="ed-subheading">' + esc(t.experience) + '</div><div class="timeline">' +
              prof.experience.map(function (ex) {
                var loc = pick(ex.locationCn, ex.locationEn);
                var org = pick(ex.orgCn, ex.orgEn);
                var note = pick(ex.noteCn, ex.noteEn);
                return '<div class="timeline-row' + (safeUrl(ex.logoUrl) ? ' has-logo' : '') + '"><div class="timeline-period">' + esc(localizePeriod(ex.period)) + '</div>' +
                  renderOrgEntry(ex.logoUrl, esc(pick(ex.roleCn, ex.roleEn)), loc, esc(org), '', note ? esc(note) : '') +
                  '</div>';
              }).join('') +
              '</div></div>'
            : '') +
          (prof.education.length
            ? '<div class="ed-subblock"><div class="ed-subheading">' + esc(t.education) + '</div><div class="timeline">' +
              prof.education.map(function (ed) {
                var loc = pick(ed.locationCn, ed.locationEn);
                var inst = pick(ed.institutionCn, ed.institutionEn);
                var note = pick(ed.noteCn, ed.noteEn);
                var advisorHtml = renderAdvisorHtml(ed.advisor, ed.advisorEn, ed.advisorUrl);
                return '<div class="timeline-row' + (safeUrl(ed.logoUrl) ? ' has-logo' : '') + '"><div class="timeline-period">' + esc(localizePeriod(ed.period)) + '</div>' +
                  renderOrgEntry(ed.logoUrl, esc(pick(ed.degreeCn, ed.degreeEn)), loc, esc(inst), advisorHtml, note ? esc(note) : '') +
                  '</div>';
              }).join('') +
              '</div></div>'
            : '') +
          '</div></section>'
        : '') +
      /* 6. 荣誉与奖励（严格按成果管理软件内顺序，分科研奖励与荣誉称号展示） */
      (hasOverviewAwards
        ? '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.awardsSec) + '</h2><div class="ed-sub">' + esc(t.awardsSub) + '</div>' +
          '<button type="button" class="ed-more" data-nav="awards">' + esc(t.viewAll) + ' →</button>' +
          '</div><div>' +
          (overviewAwards.length
            ? '<div class="ed-subblock"><div class="ed-subheading">' + esc(t.award) + '</div><div class="timeline">' +
              overviewAwards.map(function (aw) {
                var awTitle = pick(aw.displayTitle, aw.displayTitleEn);
                var awProj = pick(aw.projectName, aw.projectNameEn);
                var awOrg = pick(aw.org, aw.orgEn);
                var leftMeta = [awProj && awProj !== awTitle ? awProj : '', awOrg].filter(Boolean).join(' · ');
                var isAdvisor = aw.rankText === '指导教师';
                return (
                  '<div class="timeline-row">' +
                  '<div class="timeline-period">' + esc(aw.date || aw.year || '—') + '</div>' +
                  '<div><div class="entry-head-line"><span class="timeline-title">' + esc(awTitle) + '</span>' +
                  (isAdvisor ? '<span class="badge badge-teal">' + esc(t.awardAdvisorBadge) + '</span>' : '') +
                  '</div>' +
                  (leftMeta ? '<div class="timeline-meta">' + esc(leftMeta) + '</div>' : '') +
                  highlightHtml(aw.highlight, aw.highlightEn) +
                  '</div></div>'
                );
              }).join('') +
              '</div></div>'
            : '') +
          (overviewHonors.length
            ? '<div class="ed-subblock"><div class="ed-subheading">' + esc(t.honor) + '</div><div class="timeline">' +
              overviewHonors.map(function (h) {
                var hTitle = pick(h.displayTitle, h.displayTitleEn);
                var hOrg = pick(h.org, h.orgEn);
                return (
                  '<div class="timeline-row">' +
                  '<div class="timeline-period">' + esc(h.date || h.year || '—') + '</div>' +
                  '<div><div class="timeline-title">' + esc(hTitle) + '</div>' +
                  (hOrg ? '<div class="timeline-meta">' + esc(hOrg) + '</div>' : '') + highlightHtml(h.highlight, h.highlightEn) + '</div></div>'
                );
              }).join('') +
              '</div></div>'
            : '') +
          '</div></section>'
        : '') +
      /* 7. 学术服务（仅展示较高级别职务；程序委员/期刊审稿人/学会会员见全量教学与服务页） */
      (hasServices
        ? '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.servicesSec) + '</h2><div class="ed-sub">' + esc(t.servicesSub) + '</div>' +
          '<button type="button" class="ed-more" data-nav="teaching-services">' + esc(t.viewAll) + ' →</button>' +
          '</div><div>' +
          renderServiceGroups(overviewServices, 'ed-subheading') +
          '</div></section>'
        : '') +
      /* 8. 教学 */
      (prof.teaching.length
        ? '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.teachingSec) + '</h2><div class="ed-sub">' + esc(t.teachingSub) + '</div>' +
          '<button type="button" class="ed-more" data-nav="teaching-services">' + esc(t.viewAll) + ' →</button>' +
          '</div>' +
          '<div class="timeline">' +
          prof.teaching.map(renderTeachingRow).join('') +
          '</div></section>'
        : '') +
      /* 9. 加入我们 */
      (openings
        ? '<section class="ed-section" id="join"><div class="ed-heading"><h2>' + esc(t.joinUs) + '</h2><div class="ed-sub">' + esc(t.joinUsSub) + '</div></div>' +
          '<div><p class="join-prose" style="margin-bottom:0">' + esc(openings) + '</p></div></section>'
        : '')
    );
  }

  function renderPublications() {
    var t = I18N[state.lang];
    var f = state.pub;
    var all = DATA.papers;
    var allBooks = DATA.books || [];
    var years = Array.from(new Set(all.map(function (p) { return p.year; }).filter(Boolean))).sort(function (a, b) { return b - a; });
    var TIER_FILTER_ORDER = [
      'CCF-A', 'CCF-B', 'CCF-C',
      '中科院1区', '中科院2区', '中科院3区',
      '计算领域高质量科技期刊T1', '计算领域高质量科技期刊T2', '计算领域高质量科技期刊T3',
      'CAAI-A', 'CAAI-B', 'CAAI-C',
      'CIE-T1', 'CIE-T2', 'CIE-T3'
    ];
    var tiers = Array.from(new Set(all.reduce(function (acc, p) { return acc.concat(p.levels || []); }, []))).sort(function (a, b) {
      var ia = TIER_FILTER_ORDER.indexOf(a);
      var ib = TIER_FILTER_ORDER.indexOf(b);
      if (ia < 0) ia = 999;
      if (ib < 0) ib = 999;
      return ia !== ib ? ia - ib : a.localeCompare(b);
    });
    var hasAwards = all.some(function (p) { return Boolean(p.awardNote); });
    var hasSelected = DATA.selectedPaperIds.length > 0;
    var selectedSet = new Set(DATA.selectedPaperIds);
    var q = f.q.trim().toLowerCase();

    var filtered = all.filter(function (p) {
      if (f.type === 'journal' && p.venueType !== '期刊') return false;
      if (f.type === 'conference' && p.venueType !== '会议') return false;
      if (f.role && !p.isFirstOrCorr) return false;
      if (f.selected && !selectedSet.has(p.id)) return false;
      if (f.awards && !p.awardNote) return false;
      if (f.tier !== 'all') {
        if (f.tier === '__top__') {
          if (!p.isTop) return false;
        } else if ((p.levels || []).indexOf(f.tier) < 0) {
          return false;
        }
      }
      if (f.year !== 'all' && String(p.year || '') !== String(f.year)) return false;
      if (q && p.searchText.indexOf(q) < 0) return false;
      return true;
    });

    function localizeBookType(raw) {
      var v = String(raw || '').trim();
      if (!v || state.lang === 'zh') return v;
      if (v === '教材') return 'Textbook';
      if (v === '译著') return 'Translation';
      if (v === '专著') return 'Monograph';
      return v;
    }

    // 书籍区永远全量展示，不受下方论文检索与筛选影响
    var booksHtml = allBooks.length
      ? '<section class="pub-major-section">' +
        '<h2 class="pub-major-heading">' + esc(t.booksSection) + '<span>' + esc(t.booksSub) + ' · ' + allBooks.length + '</span></h2>' +
        '<div class="book-grid">' +
        allBooks.map(function (b) {
          var bTitle = pick(b.title, b.titleEn);
          var bPub = pick(b.publisher, b.publisherEn);
          var bHighlight = highlightText(b.highlight, b.highlightEn);
          var bType = localizeBookType(b.bookType);
          var coverHref = safeUrl(b.coverUrl);
          var coverHtml = coverHref
            ? '<img src="' + esc(coverHref) + '" alt="' + esc(bTitle) + '" loading="lazy" />'
            : '<div class="book-cover-fallback">' +
              '<div class="book-cover-fallback-title">' + esc(bTitle) + '</div>' +
              (bPub ? '<div class="book-cover-fallback-pub">' + esc(bPub) + '</div>' : '') +
              '</div>';
          var chosenAuthorList = state.lang === 'en' && b.authorListEn && b.authorListEn.length
            ? b.authorListEn
            : b.authorList;
          var authorsHtml = (chosenAuthorList && chosenAuthorList.length)
            ? chosenAuthorList.map(function (a) {
                return a.isSelf ? '<span class="author-self">' + esc(a.name) + '</span>' : esc(a.name);
              }).join(state.lang === 'zh' ? '、' : ', ')
            : esc(pick(b.authors, b.authorsEn));
          return (
            '<article class="book-card">' +
            '<div class="book-cover">' + coverHtml + '</div>' +
            '<div class="book-info">' +
            '<div class="book-meta-top">' +
            (bType ? '<span class="badge badge-teal">' + esc(bType) + '</span>' : '') +
            (b.date || b.year ? '<span class="book-year">' + esc(b.date || b.year) + '</span>' : '') +
            '</div>' +
            '<div class="book-title">' + esc(bTitle) + '</div>' +
            (authorsHtml ? '<div class="book-authors">' + authorsHtml + '</div>' : '') +
            (bHighlight
              ? '<div class="book-note"><span class="book-note-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg></span><span class="book-note-text">' + esc(bHighlight) + '</span></div>'
              : '') +
            (bPub ? '<div class="book-publisher">' + esc(bPub) + '</div>' : '') +
            '</div>' +
            '</article>'
          );
        }).join('') +
        '</div></section>'
      : '';

    var byYear = new Map();
    filtered.forEach(function (p) {
      var y = p.year || (state.lang === 'zh' ? '其他' : 'Other');
      if (!byYear.has(y)) byYear.set(y, []);
      byYear.get(y).push(p);
    });
    var yearKeys = Array.from(byYear.keys()).sort(function (a, b) {
      if (typeof a === 'number' && typeof b === 'number') return b - a;
      if (typeof a === 'number') return -1;
      if (typeof b === 'number') return 1;
      return 0;
    });

    var PAPER_TIER_ORDER = [
      'CCF-A',
      '中科院1区',
      '计算领域高质量科技期刊T1',
      'CAAI-A',
      'CCF-B',
      '中科院2区',
      '中科院3区',
      '计算领域高质量科技期刊T2',
      '计算领域高质量科技期刊T3',
      'CCF-C'
    ];
    function paperTierRank(p) {
      var lv = p.levels || [];
      for (var i = 0; i < PAPER_TIER_ORDER.length; i++) {
        if (lv.indexOf(PAPER_TIER_ORDER[i]) >= 0) return i;
      }
      return PAPER_TIER_ORDER.length;
    }

    var groupsHtml = yearKeys.map(function (y) {
      var list = byYear.get(y)
        .map(function (paper, idx) { return { paper: paper, idx: idx }; })
        .sort(function (a, b) {
          var ra = paperTierRank(a.paper);
          var rb = paperTierRank(b.paper);
          return ra !== rb ? ra - rb : a.idx - b.idx;
        })
        .map(function (entry) { return entry.paper; });
      var rows = list.map(function (paper) {
        return renderPaperItem(paper);
      }).join('');
      return '<div class="year-group"><h3 class="year-heading">' + esc(y) + '<span>' + list.length + '</span></h3><ul class="pub-list">' + rows + '</ul></div>';
    }).join('');

    var paperFilterHtml =
      '<div class="filter-panel">' +
      '<div class="filter-row">' +
      '<input id="pub-search" class="search-input" type="search" value="' + esc(f.q) + '" placeholder="' + esc(t.searchPubs) + '" />' +
      '<select id="pub-year" class="filter-select">' +
      '<option value="all">' + esc(t.allYears) + '</option>' +
      years.map(function (y) { return '<option value="' + y + '"' + (String(f.year) === String(y) ? ' selected' : '') + '>' + y + '</option>'; }).join('') +
      '</select>' +
      '<span class="result-counter">' + esc(t.showing(filtered.length, all.length)) + '</span>' +
      '</div>' +
      '<div class="filter-row">' +
      '<button type="button" class="pill-btn' + (f.type === 'all' ? ' active' : '') + '" data-pub-type="all">' + esc(t.all) + '</button>' +
      '<button type="button" class="pill-btn' + (f.type === 'journal' ? ' active' : '') + '" data-pub-type="journal">' + esc(t.journal) + '</button>' +
      '<button type="button" class="pill-btn' + (f.type === 'conference' ? ' active' : '') + '" data-pub-type="conference">' + esc(t.conference) + '</button>' +
      (hasSelected ? '<button type="button" class="pill-btn' + (f.selected ? ' active' : '') + '" data-pub-toggle="selected">' + esc(t.selectedOnly) + '</button>' : '') +
      '<button type="button" class="pill-btn' + (f.role ? ' active' : '') + '" data-pub-toggle="role">' + esc(t.firstOrCorr) + '</button>' +
      (hasAwards ? '<button type="button" class="pill-btn' + (f.awards ? ' active' : '') + '" data-pub-toggle="awards">★ ' + esc(t.awardsOnly) + '</button>' : '') +
      tiers.map(function (lv) {
        return '<button type="button" class="pill-btn' + (f.tier === lv ? ' active' : '') + '" data-pub-tier="' + esc(lv) + '">' + esc(localizePaperLevel(lv)) + '</button>';
      }).join('') +
      (f.q || f.type !== 'all' || f.role || f.selected || f.awards || f.tier !== 'all' || f.year !== 'all'
        ? '<button type="button" class="pill-btn" data-action="reset-pub">' + esc(t.reset) + '</button>'
        : '') +
      '</div></div>';

    var papersSectionHtml = all.length
      ? '<section class="pub-major-section">' +
        '<h2 class="pub-major-heading">' + esc(t.papersSection) + '<span>' + all.length + '</span></h2>' +
        paperFilterHtml +
        '<div class="pub-legend">' + esc(t.pubLegend) + '</div>' +
        (filtered.length ? groupsHtml : '<div class="empty-box">' + esc(t.noMatch) + '</div>') +
        '</section>'
      : '';

    return (
      '<div class="page-head"><div>' +
      '<div class="page-breadcrumb"><button type="button" data-nav="overview">' + esc(t.home) + '</button> / ' + esc(t.tabs.publications) + '</div>' +
      '<h1 class="page-title">' + esc(t.tabs.publications) + '</h1>' +
      '</div></div>' +
      booksHtml +
      papersSectionHtml
    );
  }

  function renderProjects() {
    var t = I18N[state.lang];
    var all = DATA.projects;
    var ongoing = all.filter(function (pr) { return pr.ongoing !== false; });
    var completed = all.filter(function (pr) { return pr.ongoing === false; });
    var sections = [];
    if (ongoing.length) {
      sections.push(
        '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.ongoingProjects) + '</h2></div>' +
        '<div class="project-list">' + ongoing.map(renderProjectRow).join('') + '</div></section>'
      );
    }
    if (completed.length) {
      sections.push(
        '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.completedProjects) + '</h2></div>' +
        '<div class="project-list">' + completed.map(renderProjectRow).join('') + '</div></section>'
      );
    }

    return (
      '<div class="page-head"><div>' +
      '<div class="page-breadcrumb"><button type="button" data-nav="overview">' + esc(t.home) + '</button> / ' + esc(t.tabs.projects) + '</div>' +
      '<h1 class="page-title">' + esc(t.tabs.projects) + '</h1>' +
      '</div></div>' +
      (sections.length ? sections.join('') : '<div class="empty-box">' + esc(t.noMatch) + '</div>')
    );
  }

  function renderPatents() {
    var t = I18N[state.lang];
    var f = state.pat;
    var q = f.q.trim().toLowerCase();
    var combined = [];
    DATA.patents.forEach(function (pt) {
      combined.push({
        kind: pt.granted ? 'granted' : 'pending',
        title: pt.title,
        sub: [pt.patentNo || pt.applicationNo, pt.inventors].filter(Boolean).join(' · '),
        badge: pt.granted ? (state.lang === 'zh' ? '已授权' : 'Granted') : (state.lang === 'zh' ? '已受理' : 'Pending'),
        badgeCls: pt.granted ? 'badge-ok' : 'badge-warn',
        date: pt.date || pt.year || '—',
        rank: pt.rankText || '—',
        searchText: pt.searchText,
        hl: highlightHtml(pt.highlight, pt.highlightEn)
      });
    });
    DATA.standards.forEach(function (st) {
      combined.push({
        kind: 'standard',
        title: st.title,
        sub: [st.standardNo, st.source].filter(Boolean).join(' · '),
        badge: st.level || t.standard,
        badgeCls: 'badge-tier',
        date: st.date || st.year || '—',
        rank: st.rankText || '—',
        searchText: st.searchText,
        hl: highlightHtml(st.highlight, st.highlightEn)
      });
    });

    var filtered = combined.filter(function (item) {
      if (f.filter !== 'all' && item.kind !== f.filter) return false;
      if (q && item.searchText.indexOf(q) < 0) return false;
      return true;
    });

    var grantedN = DATA.patents.filter(function (p) { return p.granted; }).length;
    var pendingN = DATA.patents.length - grantedN;

    return (
      '<div class="page-head"><div>' +
      '<div class="page-breadcrumb"><button type="button" data-nav="overview">' + esc(t.home) + '</button> / ' + esc(t.tabs.patents) + '</div>' +
      '<h1 class="page-title">' + esc(t.tabs.patents) + '</h1>' +
      '</div></div>' +
      '<div class="kpi-strip">' +
      (grantedN ? '<div class="kpi-card static"><span class="kpi-value">' + grantedN + '</span><span class="kpi-label">' + esc(t.patentGranted) + '</span></div>' : '') +
      (pendingN ? '<div class="kpi-card static"><span class="kpi-value">' + pendingN + '</span><span class="kpi-label">' + esc(t.patentPending) + '</span></div>' : '') +
      (DATA.standards.length ? '<div class="kpi-card static"><span class="kpi-value">' + DATA.standards.length + '</span><span class="kpi-label">' + esc(t.standard) + '</span></div>' : '') +
      '</div>' +
      '<div class="filter-panel"><div class="filter-row">' +
      '<input id="pat-search" class="search-input" type="search" value="' + esc(f.q) + '" placeholder="' + esc(t.searchPatents) + '" />' +
      '<button type="button" class="pill-btn' + (f.filter === 'all' ? ' active' : '') + '" data-pat-filter="all">' + esc(t.all) + '</button>' +
      (grantedN ? '<button type="button" class="pill-btn' + (f.filter === 'granted' ? ' active' : '') + '" data-pat-filter="granted">' + esc(t.patentGranted) + '</button>' : '') +
      (pendingN ? '<button type="button" class="pill-btn' + (f.filter === 'pending' ? ' active' : '') + '" data-pat-filter="pending">' + esc(t.patentPending) + '</button>' : '') +
      (DATA.standards.length ? '<button type="button" class="pill-btn' + (f.filter === 'standard' ? ' active' : '') + '" data-pat-filter="standard">' + esc(t.standard) + '</button>' : '') +
      '<span class="result-counter">' + esc(t.showing(filtered.length, combined.length)) + '</span>' +
      '</div></div>' +
      (filtered.length
        ? '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>' + esc(t.colIdx) + '</th><th>' + esc(t.colName) + '</th><th>' + esc(t.colType) + '</th><th>' + esc(t.colDate) + '</th><th>' + esc(t.colRank) + '</th></tr></thead><tbody>' +
          filtered.map(function (row, idx) {
            return (
              '<tr>' +
              '<td class="cell-mono td-idx">' + (idx + 1) + '</td>' +
              '<td class="td-main"><div class="cell-title">' + esc(row.title) + '</div>' + (row.sub ? '<div class="cell-sub">' + esc(row.sub) + '</div>' : '') + (row.hl || '') + '</td>' +
              '<td class="td-type"><span class="badge ' + row.badgeCls + '">' + esc(row.badge) + '</span></td>' +
              '<td class="cell-mono td-date">' + esc(row.date) + '</td>' +
              '<td class="cell-mono td-rank">' + esc(row.rank) + '</td>' +
              '</tr>'
            );
          }).join('') +
          '</tbody></table></div>'
        : '<div class="empty-box">' + esc(t.noMatch) + '</div>')
    );
  }

  function renderAwards() {
    var t = I18N[state.lang];
    var cols = [];

    if (DATA.awards.length) {
      cols.push(
        '<section class="awards-col">' +
        '<h2 class="awards-col-heading">' + esc(t.award) + '</h2>' +
        '<div>' +
        DATA.awards.map(function (a) {
          var aTitle = pick(a.displayTitle, a.displayTitleEn);
          var aProj = pick(a.projectName, a.projectNameEn);
          var aOrg = pick(a.org, a.orgEn);
          var leftOrg = [aProj && aProj !== aTitle ? aProj : '', aOrg].filter(Boolean).join(' · ');
          var dateStr = a.date || a.year || '—';
          var isAdvisor = a.rankText === '指导教师';
          return (
            '<div class="award-entry">' +
            '<div class="award-entry-title"><span>' + esc(aTitle) + '</span>' +
            (isAdvisor ? '<span class="badge badge-teal">' + esc(t.awardAdvisorBadge) + '</span>' : '') +
            '</div>' +
            '<div class="award-sub-grid is-honor">' +
            '<span class="award-sub-org">' + esc(leftOrg || '—') + '</span>' +
            '<span class="award-sub-date">' + esc(dateStr) + '</span>' +
            '</div>' +
            highlightHtml(a.highlight, a.highlightEn) +
            '</div>'
          );
        }).join('') +
        '</div></section>'
      );
    }

    if (DATA.honors.length) {
      cols.push(
        '<section class="awards-col">' +
        '<h2 class="awards-col-heading">' + esc(t.honor) + '</h2>' +
        '<div>' +
        DATA.honors.map(function (h) {
          var hTitle = pick(h.displayTitle, h.displayTitleEn);
          var hOrg = pick(h.org, h.orgEn);
          var dateStr = h.date || h.year || '—';
          return (
            '<div class="award-entry">' +
            '<div class="award-entry-title"><span>' + esc(hTitle) + '</span></div>' +
            '<div class="award-sub-grid is-honor">' +
            '<span class="award-sub-org">' + esc(hOrg || '—') + '</span>' +
            '<span class="award-sub-date">' + esc(dateStr) + '</span>' +
            '</div>' +
            highlightHtml(h.highlight, h.highlightEn) +
            '</div>'
          );
        }).join('') +
        '</div></section>'
      );
    }

    return (
      '<div class="page-head"><div>' +
      '<div class="page-breadcrumb"><button type="button" data-nav="overview">' + esc(t.home) + '</button> / ' + esc(t.tabs.awards) + '</div>' +
      '<h1 class="page-title">' + esc(t.tabs.awards) + '</h1>' +
      '</div></div>' +
      (cols.length
        ? '<div class="awards-two-col"' + (cols.length === 1 ? ' style="grid-template-columns:1fr"' : '') + '>' + cols.join('') + '</div>'
        : '<div class="empty-box">' + esc(t.noMatch) + '</div>')
    );
  }

  function renderCv() {
    var t = I18N[state.lang];
    var prof = DATA.profile;
    var sections = [];

    if (prof.experience.length) {
      sections.push(
        '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.experience) + '</h2></div><div class="timeline">' +
        prof.experience.map(function (ex) {
          var loc = pick(ex.locationCn, ex.locationEn);
          var org = pick(ex.orgCn, ex.orgEn);
          var note = pick(ex.noteCn, ex.noteEn);
          return '<div class="timeline-row' + (safeUrl(ex.logoUrl) ? ' has-logo' : '') + '"><div class="timeline-period">' + esc(localizePeriod(ex.period)) + '</div>' +
            renderOrgEntry(ex.logoUrl, esc(pick(ex.roleCn, ex.roleEn)), loc, esc(org), '', note ? esc(note) : '') +
            '</div>';
        }).join('') +
        '</div></section>'
      );
    }

    if (prof.education.length) {
      sections.push(
        '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.education) + '</h2></div><div class="timeline">' +
        prof.education.map(function (ed) {
          var loc = pick(ed.locationCn, ed.locationEn);
          var inst = pick(ed.institutionCn, ed.institutionEn);
          var note = pick(ed.noteCn, ed.noteEn);
          var advisorHtml = renderAdvisorHtml(ed.advisor, ed.advisorEn, ed.advisorUrl);
          return '<div class="timeline-row' + (safeUrl(ed.logoUrl) ? ' has-logo' : '') + '"><div class="timeline-period">' + esc(localizePeriod(ed.period)) + '</div>' +
            renderOrgEntry(ed.logoUrl, esc(pick(ed.degreeCn, ed.degreeEn)), loc, esc(inst), advisorHtml, note ? esc(note) : '') +
            '</div>';
        }).join('') +
        '</div></section>'
      );
    }

    return (
      '<div class="page-head"><div>' +
      '<div class="page-breadcrumb"><button type="button" data-nav="overview">' + esc(t.home) + '</button> / ' + esc(t.tabs.cv) + '</div>' +
      '<h1 class="page-title">' + esc(t.tabs.cv) + '</h1>' +
      '</div></div>' +
      (sections.length ? sections.join('') : '<div class="empty-box">' + esc(t.noMatch) + '</div>')
    );
  }

  function renderTeachingServices() {
    var t = I18N[state.lang];
    var prof = DATA.profile;
    var sections = [];

    if (prof.teaching.length) {
      sections.push(
        '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.teaching) + '</h2></div><div class="timeline">' +
        prof.teaching.map(renderTeachingRow).join('') +
        '</div></section>'
      );
    }

    if (prof.services.length) {
      var order = ['committee', 'journal', 'conference'];
      order.forEach(function (cat) {
        var items = prof.services
          .map(function (sv, idx) { return { sv: sv, idx: idx }; })
          .filter(function (entry) { return serviceCategoryOf(entry.sv) === cat; })
          .sort(function (a, b) {
            var ra = serviceRoleRank(cat, a.sv);
            var rb = serviceRoleRank(cat, b.sv);
            return ra !== rb ? ra - rb : a.idx - b.idx;
          });
        var merged = mergeServicesByRole(cat, items);
        if (!merged.length) return;
        sections.push(
          '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.serviceCategories[cat] || cat) + '</h2></div>' +
          '<div class="timeline">' +
          merged.map(function (row) { return renderServiceItemRow(cat, row); }).join('') +
          '</div></section>'
        );
      });
    }

    if (prof.memberships.length) {
      sections.push(
        '<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.memberships) + '</h2></div><div class="interest-list" style="margin-top:0">' +
        prof.memberships.map(function (m) {
          var lv = pick(m.levelCn, m.levelEn);
          var head = [m.org, lv].filter(Boolean).join(' ');
          return '<span class="interest-pill">' + esc(head) + (m.memberId ? ': <span class="mono-code">' + esc(m.memberId) + '</span>' : '') + '</span>';
        }).join('') +
        '</div></section>'
      );
    }

    return (
      '<div class="page-head"><div>' +
      '<div class="page-breadcrumb"><button type="button" data-nav="overview">' + esc(t.home) + '</button> / ' + esc(t.tabs['teaching-services']) + '</div>' +
      '<h1 class="page-title">' + esc(t.tabs['teaching-services']) + '</h1>' +
      '</div></div>' +
      (sections.length ? sections.join('') : '<div class="empty-box">' + esc(t.noMatch) + '</div>')
    );
  }

  function renderTalks() {
    var t = I18N[state.lang];
    var prof = DATA.profile;
    var byYear = new Map();
    prof.talks.forEach(function (tk) {
      var m = /(\d{4})/.exec(String(tk.date || ''));
      var y = m ? Number(m[1]) : (state.lang === 'zh' ? '其他' : 'Other');
      if (!byYear.has(y)) byYear.set(y, []);
      byYear.get(y).push(tk);
    });
    var yearKeys = Array.from(byYear.keys()).sort(function (a, b) {
      if (typeof a === 'number' && typeof b === 'number') return b - a;
      if (typeof a === 'number') return -1;
      if (typeof b === 'number') return 1;
      return 0;
    });

    var bodyHtml = yearKeys.length
      ? yearKeys.map(function (y) {
          var list = byYear.get(y);
          return (
            '<section class="ed-section"><div class="ed-heading"><h2>' + esc(y) + '</h2></div><div class="timeline">' +
            list.map(function (tk) {
              var loc = pick(tk.locationCn, tk.locationEn);
              var venue = pick(tk.venueCn, tk.venueEn);
              return (
                '<div class="timeline-row">' +
                '<div class="timeline-period">' + esc(tk.date) + '</div>' +
                '<div class="org-entry-body">' +
                '<div class="org-entry-head">' +
                '<div class="timeline-title">' + esc(pick(tk.titleCn, tk.titleEn)) + '</div>' +
                (loc ? '<div class="org-entry-loc">' + esc(loc) + '</div>' : '') +
                '</div>' +
                (venue ? '<div class="timeline-meta">' + esc(venue) + '</div>' : '') +
                highlightHtml(tk.highlightCn, tk.highlightEn) +
                '</div></div>'
              );
            }).join('') +
            '</div></section>'
          );
        }).join('')
      : '<div class="empty-box">' + esc(t.noMatch) + '</div>';

    return (
      '<div class="page-head"><div>' +
      '<div class="page-breadcrumb"><button type="button" data-nav="overview">' + esc(t.home) + '</button> / ' + esc(t.tabs.talks) + '</div>' +
      '<h1 class="page-title">' + esc(t.tabs.talks) + '</h1>' +
      '</div></div>' +
      bodyHtml
    );
  }

  function renderPeople() {
    var t = I18N[state.lang];
    var prof = DATA.profile;
    var sections = [];

    if (prof.students.length) {
      var order = ['phd', 'master', 'undergrad', 'visiting', 'alumni'];
      var body = order.map(function (g) {
        var list = prof.students.filter(function (st) { return st.group === g; });
        if (!list.length) return '';
        return (
          '<div class="people-group-title">' + esc(t.studentGroups[g] || g) + ' (' + list.length + ')</div>' +
          '<div class="people-grid">' +
          list.map(function (st) {
            var name = pick(st.nameCn, st.nameEn);
            var note = pick(st.noteCn, st.noteEn);
            var u = safeUrl(st.homepage);
            return (
              '<div class="person-tile">' +
              '<div class="person-tile-name">' + (u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(name) + ' ↗</a>' : esc(name)) + '</div>' +
              '<div class="person-tile-meta">' + esc([st.year, note].filter(Boolean).join(' · ')) + '</div>' +
              '</div>'
            );
          }).join('') +
          '</div>'
        );
      }).join('');
      sections.push('<section class="ed-section"><div class="ed-heading"><h2>' + esc(t.students) + '</h2></div><div>' + body + '</div></section>');
    }

    return (
      '<div class="page-head"><div>' +
      '<div class="page-breadcrumb"><button type="button" data-nav="overview">' + esc(t.home) + '</button> / ' + esc(t.tabs.people) + '</div>' +
      '<h1 class="page-title">' + esc(t.tabs.people) + '</h1>' +
      '</div></div>' +
      (sections.length ? sections.join('') : '<div class="empty-box">' + esc(t.noMatch) + '</div>')
    );
  }

  function renderFooter() {
    var t = I18N[state.lang];
    var owner = pick(DATA.person.nameCn, DATA.person.nameEn);
    var org = pick(DATA.person.orgCn, DATA.person.orgEn);
    var note = pick(DATA.meta.footerNoteCn, DATA.meta.footerNoteEn);
    return (
      '<footer class="site-footer"><div class="container footer-inner">' +
      '<div>© ' + esc(new Date(DATA.meta.generatedAt).getFullYear()) + ' ' + esc(owner) + (org ? ' · ' + esc(org) : '') + (note ? ' · ' + esc(note) : '') + '</div>' +
      '<div>' + esc(t.updated) + ': ' + esc(DATA.meta.generatedDate) + '</div>' +
      '</div></footer>'
    );
  }

  function renderBibtexModal() {
    if (!state.bibtexModal) return '';
    var t = I18N[state.lang];
    return (
      '<div class="modal-backdrop" data-action="close-modal">' +
      '<div class="modal-card" onclick="event.stopPropagation()">' +
      '<div class="modal-head"><span>BibTeX</span><button type="button" class="ctrl-btn" data-action="close-modal">' + esc(t.close) + '</button></div>' +
      '<div class="modal-body"><pre class="bibtex-pre">' + esc(state.bibtexModal) + '</pre></div>' +
      '<div class="modal-foot"><button type="button" class="link-btn primary" data-copy-bib="1">' + esc(t.copyBib) + '</button></div>' +
      '</div></div>'
    );
  }

  function render() {
    applyTheme();
    var bodyHtml = '';
    if (state.tab === 'overview') bodyHtml = renderOverview();
    else if (state.tab === 'publications') bodyHtml = renderPublications();
    else if (state.tab === 'projects') bodyHtml = renderProjects();
    else if (state.tab === 'patents') bodyHtml = renderPatents();
    else if (state.tab === 'awards') bodyHtml = renderAwards();
    else if (state.tab === 'cv') bodyHtml = renderCv();
    else if (state.tab === 'talks') bodyHtml = renderTalks();
    else if (state.tab === 'people') bodyHtml = renderPeople();
    else if (state.tab === 'teaching-services') bodyHtml = renderTeachingServices();

    var focusId = document.activeElement && document.activeElement.id;
    var selStart = focusId && document.activeElement.selectionStart;

    var root = document.getElementById('app');
    root.innerHTML =
      renderTopbar() +
      '<main class="main-content"><div class="container">' + bodyHtml + '</div></main>' +
      renderFooter() +
      renderBibtexModal();

    if (focusId) {
      var el = document.getElementById(focusId);
      if (el) {
        el.focus();
        if (typeof selStart === 'number' && el.setSelectionRange) {
          try { el.setSelectionRange(selStart, selStart); } catch (e) {}
        }
      }
    }
    bindEvents();
  }

  function bindEvents() {
    var root = document.getElementById('app');

    root.querySelectorAll('[data-nav]').forEach(function (el) {
      el.addEventListener('click', function (ev) {
        ev.preventDefault();
        var target = el.getAttribute('data-nav');
        var isTop = el.getAttribute('data-top') === '1';
        navigate(target, isTop ? { tier: '__top__' } : null);
      });
    });

    root.querySelectorAll('[data-action="toggle-lang"]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.lang = state.lang === 'zh' ? 'en' : 'zh';
        try { localStorage.setItem('academic_homepage_lang', state.lang); } catch (e) {}
        render();
      });
    });

    root.querySelectorAll('[data-action="toggle-theme"]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.colorTheme = state.colorTheme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('academic_homepage_theme', state.colorTheme); } catch (e) {}
        render();
      });
    });

    function setMenuOpen(open) {
      state.menuOpen = open;
      var drawer = document.getElementById('mobile-nav-drawer');
      var backdrop = document.getElementById('mobile-nav-backdrop');
      var btn = document.getElementById('mobile-menu-btn');
      if (drawer) drawer.classList.toggle('open', open);
      if (backdrop) backdrop.classList.toggle('open', open);
      if (btn) {
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.textContent = open ? '✕' : '☰';
      }
    }

    root.querySelectorAll('[data-action="toggle-menu"]').forEach(function (el) {
      el.addEventListener('click', function () {
        setMenuOpen(!state.menuOpen);
      });
    });

    root.querySelectorAll('[data-action="close-menu"]').forEach(function (el) {
      el.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    root.querySelectorAll('[data-action="toggle-news"]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.newsExpanded = !state.newsExpanded;
        render();
      });
    });

    root.querySelectorAll('[data-copy]').forEach(function (el) {
      el.addEventListener('click', function () {
        copyText(el.getAttribute('data-copy') || '');
      });
    });

    root.querySelectorAll('[data-bibtex]').forEach(function (el) {
      el.addEventListener('click', function () {
        var id = el.getAttribute('data-bibtex');
        var paper = DATA.papers.find(function (p) { return p.id === id; });
        if (paper) {
          state.bibtexModal = paper.bibtex;
          render();
        }
      });
    });

    root.querySelectorAll('[data-action="close-modal"]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.bibtexModal = null;
        render();
      });
    });

    root.querySelectorAll('[data-copy-bib]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (state.bibtexModal) copyText(state.bibtexModal);
      });
    });

    var pubSearch = document.getElementById('pub-search');
    if (pubSearch) pubSearch.addEventListener('input', function () { state.pub.q = pubSearch.value; render(); });
    var pubYear = document.getElementById('pub-year');
    if (pubYear) pubYear.addEventListener('change', function () { state.pub.year = pubYear.value; render(); });
    root.querySelectorAll('[data-pub-type]').forEach(function (el) {
      el.addEventListener('click', function () { state.pub.type = el.getAttribute('data-pub-type'); render(); });
    });
    root.querySelectorAll('[data-pub-toggle]').forEach(function (el) {
      el.addEventListener('click', function () {
        var k = el.getAttribute('data-pub-toggle');
        state.pub[k] = !state.pub[k];
        render();
      });
    });
    root.querySelectorAll('[data-pub-tier]').forEach(function (el) {
      el.addEventListener('click', function () {
        var tier = el.getAttribute('data-pub-tier');
        state.pub.tier = state.pub.tier === tier ? 'all' : tier;
        render();
      });
    });
    root.querySelectorAll('[data-action="reset-pub"]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.pub = { q: '', type: 'all', role: false, selected: false, awards: false, tier: 'all', year: 'all' };
        render();
      });
    });

    var patSearch = document.getElementById('pat-search');
    if (patSearch) patSearch.addEventListener('input', function () { state.pat.q = patSearch.value; render(); });
    root.querySelectorAll('[data-pat-filter]').forEach(function (el) {
      el.addEventListener('click', function () { state.pat.filter = el.getAttribute('data-pat-filter'); render(); });
    });
  }

  window.addEventListener('hashchange', function () {
    state.tab = readHashTab();
    render();
  });

  window.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      if (state.bibtexModal) {
        state.bibtexModal = null;
        render();
      } else if (state.menuOpen) {
        state.menuOpen = false;
        var drawer = document.getElementById('mobile-nav-drawer');
        var backdrop = document.getElementById('mobile-nav-backdrop');
        var btn = document.getElementById('mobile-menu-btn');
        if (drawer) drawer.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
        if (btn) { btn.setAttribute('aria-expanded', 'false'); btn.textContent = '☰'; }
      }
    }
  });

  render();
})();
