/* my-team-fab.js — 我的Teams 全站懸浮入口
 * 設計依據：docs/my-team-design.md v0.7 §11.5
 *
 * Feature flag：預設Close，只有 localStorage.mt_beta='1' 才會Show。
 * Enable測試：localStorage.setItem('mt_beta','1'); location.reload()
 * Close：localStorage.removeItem('mt_beta'); location.reload()
 */
(function () {
  'use strict';

  const FAB_ID = 'mt-fab';

  // ── Feature flag check ──
  function _isEnabled() {
    try { return localStorage.getItem('mt_beta') === '1'; }
    catch (e) { return false; }
  }
  window.MyTeamBetaEnabled = _isEnabled;

  function injectFab() {
    if (document.getElementById(FAB_ID)) return;
    const fab = document.createElement('button');
    fab.id = FAB_ID;
    fab.className = 'mt-fab';
    fab.type = 'button';
    fab.setAttribute('aria-label', 'Enable我的Teams');
    fab.innerHTML = `
      <span class="mt-fab-crest" id="mt-fab-crest">⚽</span>
      <span class="mt-fab-label">我的隊伍</span>
      <span class="mt-fab-badge" id="mt-fab-badge" hidden>0</span>
    `;
    fab.addEventListener('click', onClick);
    document.body.appendChild(fab);
  }

  function updateFab() {
    const crestEl = document.getElementById('mt-fab-crest');
    const badgeEl = document.getElementById('mt-fab-badge');
    if (!crestEl || !badgeEl) return;

    const team = window.MyTeam && window.MyTeam.getCached();
    if (team && team !== 'not_created') {
      // team_crest 現在是 SVG crest_id（'football'/'shield_stripes' 等）→ 用 TeamCrests render
      const crestId = team.team_crest;
      const knownCrests = window.TeamCrests ? window.TeamCrests.listCrests() : [];
      if (crestId && window.TeamCrests && knownCrests.includes(crestId)) {
        crestEl.innerHTML = window.TeamCrests.getSvg(crestId, team.crest_primary, team.crest_accent);
      } else {
        // 舊Data或未知 → fallback emoji
        crestEl.textContent = '⚽';
      }
      // 紅點：未開抽券 / SSR 自選券 > 0 → Show總數
      const pending = (team.tickets || 0) + (team.ssr_select_tickets || 0);
      if (pending > 0) {
        badgeEl.textContent = pending > 99 ? '99+' : String(pending);
        badgeEl.hidden = false;
      } else {
        badgeEl.hidden = true;
      }
    } else {
      crestEl.textContent = '⚽';
      // 沒建隊 → 用「!」Invite建隊
      badgeEl.textContent = '!';
      badgeEl.hidden = false;
    }
  }

  async function onClick() {
    if (typeof currentUser === 'undefined' || !currentUser) {
      // 沒Sign In → HintSign In
      if (typeof showToast === 'function') {
        showToast('🔐 Please sign in first才能養Teams');
      } else {
        alert('Please sign in first才能用我的Teams功能');
      }
      // 觸發站內Sign In按鈕
      const loginBtn = document.querySelector('[onclick*="loginWithGoogle"], .login-btn');
      if (loginBtn) loginBtn.click();
      return;
    }

    if (typeof window.openMyTeamModal === 'function') {
      window.openMyTeamModal();
    } else {
      console.error('[my-team-fab] openMyTeamModal not loaded');
    }
  }

  // 初始化：等 DOM ready 再注入
  function init() {
    if (!_isEnabled()) {
      console.log('[my-team] disabled (set localStorage.mt_beta="1" to enable)');
      return;
    }
    injectFab();
    // 嘗試 fetch（已Sign In會拿Data、Not signed in fetch 回 null）
    if (window.MyTeam) {
      window.MyTeam.fetch().then(() => updateFab());
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // 監聽 my-team-changed event
  window.addEventListener('my-team-changed', updateFab);

  // 監聽Sign In變化（supabase-client.js 的 currentUser 變化會觸發 my-team-changed via fetch）
  // 我們也定期重撈一次以防錯過 event
  setInterval(() => {
    if (window.MyTeam && typeof currentUser !== 'undefined' && currentUser) {
      window.MyTeam.fetch();
    }
  }, 60000); // 每 min
})();
