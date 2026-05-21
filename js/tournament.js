/* =============================================
   TOURNAMENT.JS — 賽事切換控制器
   支援世界盃 (wc) 與歐冠 (ucl) 雙賽事
   URL: ?t=ucl 可直接進入歐冠模式
   ============================================= */

(function () {
  'use strict';

  // ── 當前賽事 ─────────────────────────────────────
  const DEFAULT_TOURNAMENT = 'wc';
  let _current = DEFAULT_TOURNAMENT;

  // ── 賽事Settings ─────────────────────────────────────
  const TOURNAMENT_CONFIG = {
    wc: {
      id: 'wc',
      name: '2026 World Cup',
      shortName: 'World Cup',
      emoji: '⚽',
      color: '#f0c040',        // 金色
      colorAccent: '#e6a817',
      lsPrefix: 'wc26_',
      hasGroups: true,
      hasKnockout: true,
      description: 'FIFA 2026 世界盃 — 美國、加拿大、墨西哥'
    },
    ucl: {
      id: 'ucl',
      name: '2025/26 UCL',
      shortName: 'UCL',
      emoji: '🏆',
      color: '#1a56db',        // 歐冠藍
      colorAccent: '#0e3fa8',
      lsPrefix: 'ucl26_',
      hasGroups: false,         // 歐冠新制沒有Group Stage
      hasKnockout: true,
      hasLeaguePhase: true,     // League Phase
      description: 'UEFA Champions League 2025/26'
    },
    epl: {
      id: 'epl',
      name: '2025/26 EPL',
      shortName: 'EPL',
      emoji: '🦁',
      color: '#3d195b',        // 英超紫
      colorAccent: '#00ff87',   // 英超綠
      lsPrefix: 'epl26_',
      hasGroups: false,
      hasKnockout: false,
      hasLeaguePhase: true,
      hasMatchweeks: true,      // 38 輪聯賽
      apiCompetition: 'PL',
      description: 'English Premier League 2025/26'
    }
  };

  // ── 取得當前賽事 ─────────────────────────────────
  function getCurrentTournament() { return _current; }
  function getTournamentConfig(t) { return TOURNAMENT_CONFIG[t || _current]; }
  function isUCL() { return _current === 'ucl'; }
  function isWC() { return _current === 'wc'; }
  function isEPL() { return _current === 'epl'; }
  function is(id) { return _current === id; }

  // ── localStorage 鍵值產生器 ──────────────────────
  function gk(key) {
    const prefix = TOURNAMENT_CONFIG[_current].lsPrefix;
    return prefix + key;
  }

  // ── 切換賽事 ─────────────────────────────────────
  let _switching = false;
  function switchTournament(target) {
    if (!TOURNAMENT_CONFIG[target] || target === _current || _switching) return;
    _switching = true;

    const cfg = TOURNAMENT_CONFIG[target];

    // 播放轉場動畫
    _playTransition(cfg, () => {
      _current = target;

      // Update URL 不刷頁
      const url = new URL(window.location);
      if (target === DEFAULT_TOURNAMENT) {
        url.searchParams.delete('t');
      } else {
        url.searchParams.set('t', target);
      }
      history.replaceState(null, '', url);

      // 切換全域Data
      _swapGlobalData(target);

      // Update UI
      _updateSwitcherUI(target);

      // 內容淡入效果
      const main = document.getElementById('main-content');
      if (main) {
        main.classList.add('tt-content-enter');
        main.addEventListener('animationend', () => main.classList.remove('tt-content-enter'), { once: true });
      }

      // 觸發事件讓各模組知道
      window.dispatchEvent(new CustomEvent('tournamentChanged', { detail: { tournament: target } }));
      _switching = false;
    });
  }

  // ── 轉場動畫 ─────────────────────────────────────
  function _playTransition(cfg, onMid) {
    const overlay = document.createElement('div');
    overlay.className = 'tournament-transition';
    overlay.style.setProperty('--tt-color', cfg.color);

    // 色帶刷過
    overlay.innerHTML += '<div class="tt-wipe"></div>';
    // 中央光環爆發
    overlay.innerHTML += '<div class="tt-flash"></div>';
    // 邊框閃光
    overlay.innerHTML += '<div class="tt-border-flash"></div>';
    // 中央 Emblem（Musharib角色 + 賽事名稱）
    overlay.innerHTML += `<div class="tt-emblem">
      <div class="tt-emblem-icon"><img src="img/logo-musharib.png" class="tt-maddy" alt="" /></div>
      <div class="tt-emblem-text">${cfg.shortName}</div>
    </div>`;

    // 粒子爆發（16顆）
    const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    for (let i = 0; i < 16; i++) {
      const angle = (Math.PI * 2 / 16) * i + (Math.random() - 0.5) * 0.4;
      const dist = 120 + Math.random() * 200;
      const size = 4 + Math.random() * 8;
      const p = document.createElement('div');
      p.className = 'tt-particle';
      p.style.cssText = `width:${size}px;height:${size}px;left:${cx}px;top:${cy}px;` +
        `--tx:${Math.cos(angle) * dist}px;--ty:${Math.sin(angle) * dist}px;` +
        `animation:ttParticleFly 0.7s ${i * 15}ms cubic-bezier(0.25,0,0,1) forwards`;
      overlay.appendChild(p);
    }

    document.body.appendChild(overlay);

    // 動畫進行到一半時切換Data
    setTimeout(onMid, 350);

    // 動畫End後移除
    setTimeout(() => {
      overlay.remove();
    }, 1000);
  }

  // ── 切換全域Data指標 ─────────────────────────────
  function _swapGlobalData(t) {
    if (t === 'ucl') {
      if (window.UCL_TEAMS)    window._activeTeams = window.UCL_TEAMS;
      if (window.UCL_MATCHES)  window._activeMatches = window.UCL_MATCHES;
      if (window.UCL_DAILY_QUESTIONS) window._activeDailyQ = window.UCL_DAILY_QUESTIONS;
      if (window.UCL_ARTICLES) window._activeArticles = window.UCL_ARTICLES;
    } else if (t === 'epl') {
      if (window.EPL_TEAMS)    window._activeTeams = window.EPL_TEAMS;
      if (window.EPL_MATCHES)  window._activeMatches = window.EPL_MATCHES;
      if (window.EPL_DAILY_QUESTIONS) window._activeDailyQ = window.EPL_DAILY_QUESTIONS;
      if (window.EPL_ARTICLES) window._activeArticles = window.EPL_ARTICLES;
    } else {
      if (typeof TEAMS !== 'undefined')           window._activeTeams = TEAMS;
      if (typeof SCHEDULE !== 'undefined')        window._activeMatches = SCHEDULE;
      if (typeof DAILY_QUESTIONS !== 'undefined') window._activeDailyQ = DAILY_QUESTIONS;
      if (typeof ARTICLES !== 'undefined')        window._activeArticles = ARTICLES;
    }

    // Update game.js 的 GK（localStorage key）
    if (window.GK) {
      const prefix = TOURNAMENT_CONFIG[t].lsPrefix;
      window.GK.team     = prefix + 'team';
      window.GK.champion = prefix + 'champion';
      window.GK.groups   = prefix + 'groups';
      window.GK.daily    = prefix + 'daily';
    }
  }

  // ── Update切換器 UI ────────────────────────────────
  function _updateSwitcherUI(t) {
    const cfg = TOURNAMENT_CONFIG[t];
    // 切換按鈕狀態
    document.querySelectorAll('.tournament-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tournament === t);
    });
    // Update主題色（CSS 變數）
    document.documentElement.style.setProperty('--tournament-color', cfg.color);
    document.documentElement.style.setProperty('--tournament-accent', cfg.colorAccent);
    // body class 切換（供 CSS 主題用）
    document.body.classList.remove('ucl-mode', 'epl-mode');
    if (t === 'ucl') document.body.classList.add('ucl-mode');
    if (t === 'epl') document.body.classList.add('epl-mode');
    document.documentElement.setAttribute('data-tournament-active', t);
    // Update數據頁 tabs
    _updateStatsTabs(t);
    // Update標題
    const titleEl = document.querySelector('.tournament-title');
    if (titleEl) titleEl.textContent = cfg.emoji + ' ' + cfg.name;
  }

  // ── Update數據頁 tabs ──────────────────────────────
  function _updateStatsTabs(t) {
    const tabsEl = document.querySelector('.stats-tabs');
    if (!tabsEl) return;
    if (t === 'epl') {
      tabsEl.innerHTML = `
        <button class="stats-tab active" data-stats="standings">聯賽Points榜</button>
        <button class="stats-tab" data-stats="epl-scorers">Top Scorers</button>
        <button class="stats-tab" data-stats="epl-assists">Assists榜</button>
        <button class="stats-tab" data-stats="rankings">Teams實力Rank</button>`;
    } else if (t === 'ucl') {
      tabsEl.innerHTML = `
        <button class="stats-tab active" data-stats="standings">聯賽Points榜</button>
        <button class="stats-tab" data-stats="bracket">淘汰賽對陣</button>
        <button class="stats-tab" data-stats="ucl-scorers">Top Scorers</button>
        <button class="stats-tab" data-stats="ucl-assists">Assists榜</button>
        <button class="stats-tab" data-stats="rankings">UEFA係數Rank</button>`;
    } else {
      tabsEl.innerHTML = `
        <button class="stats-tab active" data-stats="standings">小組Points榜</button>
        <button class="stats-tab" data-stats="scorers">Top Scorers</button>
        <button class="stats-tab" data-stats="assists">Assists榜</button>
        <button class="stats-tab" data-stats="keepers">GK數據</button>
        <button class="stats-tab" data-stats="rankings">FIFARank</button>`;
    }
    // 重新綁定 click 事件
    tabsEl.querySelectorAll('.stats-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        tabsEl.querySelectorAll('.stats-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (btn.dataset.stats === 'bracket' && typeof renderUCLBracket === 'function') {
          renderUCLBracket();
        } else if (typeof renderStats === 'function') {
          renderStats(btn.dataset.stats);
        }
      });
    });
  }

  // ── 初始化：讀取 URL 參數 ────────────────────────
  function initTournament() {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('t');
    if (t && TOURNAMENT_CONFIG[t]) {
      _current = t;
    }
    // Settings初始全域Data
    _swapGlobalData(_current);
    _updateSwitcherUI(_current);
  }

  // ── 綁定切換按鈕事件 ─────────────────────────────
  function bindSwitcher() {
    document.querySelectorAll('.tournament-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        switchTournament(btn.dataset.tournament);
      });
    });
  }

  // ── 導出 ─────────────────────────────────────────
  window.Tournament = {
    init: initTournament,
    bind: bindSwitcher,
    switch: switchTournament,
    current: getCurrentTournament,
    config: getTournamentConfig,
    isUCL, isWC, isEPL, is, gk,
    CONFIG: TOURNAMENT_CONFIG
  };

})();
