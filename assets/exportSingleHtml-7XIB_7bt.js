import{_ as e,a as t,c as n,d as r,f as i,g as a,h as o,i as s,l as c,m as l,n as u,o as d,p as f,r as p,s as m,u as h}from"./index-xflbJlYv.js";import{a as g,i as _,n as v,o as y,r as b,s as x,t as S}from"./gasConfig-CjpnZ8Dm.js";var C=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),w=e=>`
        <h3>${C(e.title)}</h3>
        <p>${C(e.intro)}</p>
        <div class="grid-2">
          ${e.items.map(e=>`<div class="subcard"><h4>${C(e.heading)}</h4><p>${C(e.body)}</p></div>`).join(``)}
        </div>`;function T(){let e=E(),t=new Blob([e],{type:`text/html;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`esports-club-manual.html`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(n)}function E(){let T=m;try{let e=localStorage.getItem(`hs_esports_handover_items_v1`);if(e){let t=JSON.parse(e);Array.isArray(t)&&t.length>0&&(T=t)}}catch{}let E=s.map(e=>`
      <a href="#${e.id}" class="toc-link" data-audiences="${e.audiences.join(`,`)}">
        <span class="toc-num">${C(e.number)}</span>
        <span class="toc-title">${C(e.shortTitle)}</span>
      </a>`).join(`
`),D=e.map(e=>`
      <tr>
        <td class="mono"><strong>${C(e.keys)}</strong></td>
        <td>${C(e.action)}</td>
        <td>${C(e.usage)}</td>
      </tr>`).join(`
`),O=o.map(e=>`
      <div class="subcard">
        <div class="meta-line"><strong class="mono">${C(e.day)}</strong> · ${C(e.focus)}</div>
        <p>${C(e.operation)}</p>
      </div>`).join(`
`),k=t.map(e=>`
      <div class="subcard">
        <h4>${C(e.category)}</h4>
        <div class="rule-grid">
          <div>
            <div class="label-ng">禁止事項（NG例）</div>
            <p>${C(e.ngExamples)}</p>
          </div>
          <div>
            <div class="label-ok">部としての基準（OK例）</div>
            <p>${C(e.okStandards)}</p>
          </div>
        </div>
        <p class="rule-impact"><strong>違反時の影響：</strong>${C(e.consequence)}</p>
      </div>`).join(`
`),A=u.map(e=>`
      <tr>
        <td class="mono"><strong>${C(e.period)}</strong></td>
        <td><strong>${C(e.phase)}</strong></td>
        <td>${C(e.studentTask)}</td>
        <td>${C(e.advisorTask)}</td>
      </tr>`).join(`
`),j=d.map(e=>`
      <div class="subcard">
        <h4>${C(e.category)}</h4>
        <table>
          <thead><tr><th>チャンネル名</th><th>種別</th><th>運用ルール</th></tr></thead>
          <tbody>
            ${e.channels.map(e=>`<tr><td class="mono"><strong>${C(e.name)}</strong></td><td class="mono">${C(e.type)}</td><td>${C(e.rule)}</td></tr>`).join(``)}
          </tbody>
        </table>
      </div>`).join(`
`),M=i.map(e=>`
      <div class="subcard">
        <div class="meta-line"><span class="mono">STEP ${C(e.step)}</span> · ${C(e.subtitle)}</div>
        <h4>${C(e.title)}</h4>
        <p>${C(e.detail)}</p>
        <p class="tip"><strong>実践のポイント：</strong>${C(e.actionTip)}</p>
      </div>`).join(`
`),N=a.map(e=>`
      <div class="subcard" style="padding:0;overflow:hidden;">
        <div style="background:#0f172a;color:#fff;padding:12px 16px;">
          <div class="mono" style="font-size:12px;color:#67e8f9;font-weight:700;">${C(e.dayLabel)} · ${C(e.theme)}</div>
          <div style="font-size:12px;color:#cbd5e1;margin-top:2px;">${C(e.goal)}</div>
        </div>
        <div class="table-wrap">
          <table style="margin:0;">
            <thead><tr><th>時間</th><th>対応ステップ</th><th>内容・進め方</th></tr></thead>
            <tbody>
              ${e.blocks.map(e=>`<tr>
                    <td class="mono" style="white-space:nowrap;"><strong>${C(e.time)}</strong><br><span class="muted">${C(e.duration)}</span></td>
                    <td class="mono" style="white-space:nowrap;color:#0891b2;font-weight:700;">${C(e.steps)}</td>
                    <td><strong>${C(e.activity)}</strong><br>${C(e.detail)}</td>
                  </tr>`).join(``)}
            </tbody>
          </table>
        </div>
      </div>`).join(`
`),P=JSON.stringify(T).replace(/</g,`\\u003c`),F=JSON.stringify(c).replace(/</g,`\\u003c`),I=JSON.stringify(h).replace(/</g,`\\u003c`),L=JSON.stringify(g).replace(/</g,`\\u003c`),R=JSON.stringify(y).replace(/</g,`\\u003c`),z=JSON.stringify(x).replace(/</g,`\\u003c`);return`<!doctype html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>高校eスポーツ部 活動・運営マニュアル（保存版）</title>
  <style>
    :root {
      --navy: #0f172a;
      --slate-800: #1e293b;
      --slate-600: #475569;
      --slate-500: #64748b;
      --border: #e2e8f0;
      --bg: #f8fafc;
      --white: #ffffff;
      --cyan: #0891b2;
      --emerald: #059669;
      --red: #dc2626;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", -apple-system, sans-serif;
      background: var(--bg);
      color: var(--navy);
      line-height: 1.7;
    }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-variant-numeric: tabular-nums; }
    header.topbar {
      position: sticky; top: 0; z-index: 30;
      background: var(--navy); color: var(--white);
      border-bottom: 1px solid var(--slate-800);
      padding: 12px 24px;
      display: flex; align-items: center; justify-content: space-between; gap: 24px;
    }
    .brand { font-weight: 700; font-size: 16px; white-space: nowrap; }
    .topnav { display: flex; gap: 20px; font-size: 13px; }
    .topnav a { color: #cbd5e1; text-decoration: none; white-space: nowrap; }
    .topnav a:hover { color: #ffffff; text-decoration: underline; }
    .btn-primary {
      background: var(--cyan); color: #ffffff; border: none; border-radius: 8px;
      padding: 8px 14px; font-size: 13px; font-weight: 600; cursor: pointer; white-space: nowrap; min-height: 40px;
    }
    .btn-dark {
      background: var(--navy); color: #ffffff; border: none; border-radius: 8px;
      padding: 8px 14px; font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap; min-height: 40px;
    }
    .btn-emerald {
      background: #ecfdf5; color: #065f46; border: 1px solid #6ee7b7; border-radius: 8px;
      padding: 8px 14px; font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap; min-height: 40px;
    }
    .btn-secondary {
      background: var(--white); color: var(--navy); border: 1px solid #cbd5e1; border-radius: 8px;
      padding: 7px 12px; font-size: 12px; font-weight: 600; cursor: pointer; min-height: 36px;
    }
    .hero {
      background: var(--navy); color: var(--white); padding: 36px 24px 32px;
    }
    .hero-inner { max-width: 1180px; margin: 0 auto; }
    .hero-meta { font-size: 12px; color: #67e8f9; margin-bottom: 10px; }
    .hero h1 { margin: 0 0 12px; font-size: clamp(24px, 3.6vw, 38px); line-height: 1.25; }
    .hero p { margin: 0; color: #cbd5e1; max-width: 760px; font-size: 15px; }
    .discord-banner {
      background: var(--white); border: 1px solid #a5f3fc; border-radius: 14px; padding: 20px 24px;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;
    }
    .discord-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 11px 18px; border-radius: 8px; border: 1px solid var(--border);
      background: #f8fafc; color: var(--navy); text-decoration: none; font-size: 13px; font-weight: 600;
      min-height: 44px; text-align: center; white-space: nowrap;
    }
    .discord-btn.primary { background: var(--cyan); color: #ffffff; border-color: var(--cyan); }
    .table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
    .filter-bar {
      max-width: 1180px; margin: 20px auto 0; padding: 0 24px;
      display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
    }
    .filter-btn {
      padding: 8px 14px; border-radius: 8px; border: 1px solid var(--border);
      background: var(--white); color: var(--slate-600); font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .filter-btn.active {
      background: var(--navy); color: var(--white); border-color: var(--navy);
    }
    .layout {
      max-width: 1180px; margin: 24px auto 64px; padding: 0 24px;
      display: grid; grid-template-columns: 260px 1fr; gap: 28px; align-items: start;
    }
    aside.sidebar {
      position: sticky; top: 72px; background: var(--white);
      border: 1px solid var(--border); border-radius: 12px; padding: 16px;
    }
    .sidebar-title { font-size: 12px; font-weight: 700; color: var(--slate-500); margin: 0 0 10px; }
    .toc-link {
      display: flex; gap: 8px; padding: 7px 10px; border-radius: 6px;
      text-decoration: none; color: var(--slate-800); font-size: 13px;
    }
    .toc-link:hover { background: var(--bg); color: var(--cyan); }
    .toc-num { font-weight: 700; color: var(--cyan); min-width: 44px; }
    main { display: flex; flex-direction: column; gap: 28px; min-width: 0; }
    section.chapter {
      background: var(--white); border: 1px solid var(--border);
      border-radius: 14px; padding: 28px 32px;
    }
    section.chapter.hidden { display: none; }
    .chapter-kicker { font-size: 12px; color: var(--cyan); font-weight: 600; margin-bottom: 6px; }
    section.chapter h2 { margin: 0 0 16px; font-size: 22px; border-bottom: 1px solid var(--border); padding-bottom: 12px; }
    section.chapter h3 { margin: 24px 0 10px; font-size: 17px; color: var(--navy); }
    section.chapter h4 { margin: 0 0 8px; font-size: 15px; color: var(--navy); }
    p { margin: 0 0 12px; font-size: 15px; color: #334155; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin: 16px 0; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin: 16px 0; }
    .subcard {
      border: 1px solid var(--border); border-radius: 10px; padding: 16px; background: #fbfdff; margin-bottom: 12px;
    }
    .meta-line { font-size: 12px; color: var(--cyan); font-weight: 600; margin-bottom: 6px; }
    table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 13.5px; }
    th, td { border: 1px solid var(--border); padding: 10px 12px; text-align: left; vertical-align: top; }
    th { background: #f1f5f9; font-weight: 700; color: var(--navy); }
    .rule-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 8px; }
    .label-ng { font-size: 12px; font-weight: 700; color: var(--red); margin-bottom: 4px; }
    .label-ok { font-size: 12px; font-weight: 700; color: var(--emerald); margin-bottom: 4px; }
    .rule-impact { font-size: 13px; background: #fef2f2; border: 1px solid #fecaca; padding: 8px 12px; border-radius: 6px; color: #991b1b; }
    .tip { font-size: 13.5px; background: #ecfeff; border: 1px solid #a5f3fc; padding: 8px 12px; border-radius: 6px; color: #155e75; }
    .advisor-box { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 10px; padding: 16px 20px; margin-top: 16px; }

    /* Enhanced Mandala Workspace */
    .m-shell { border: 1px solid var(--border); border-radius: 12px; background: #f8fafc; padding: 16px; margin-top: 16px; }
    .m-tabs { display: inline-flex; background: #e2e8f0; border-radius: 8px; padding: 4px; gap: 4px; flex-wrap: wrap; }
    .m-tab { border: none; background: transparent; padding: 8px 14px; border-radius: 6px; font-size: 13px; font-weight: 600; color: var(--slate-600); cursor: pointer; min-height: 40px; }
    .m-tab.active { background: var(--white); color: var(--navy); box-shadow: 0 1px 2px rgba(0,0,0,0.06); }
    .m-toast { margin-top: 12px; padding: 10px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; display: none; }
    .m-toast.ok { display: block; background: #ecfdf5; border: 1px solid #6ee7b7; color: #065f46; }
    .m-toast.err { display: block; background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; }
    .m-meta-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; background: var(--white); border: 1px solid var(--border); border-radius: 10px; padding: 14px; margin-top: 14px; }
    .m-label { display: block; font-size: 12px; font-weight: 700; color: var(--slate-800); margin-bottom: 4px; }
    .m-input { width: 100%; border: 1px solid #cbd5e1; border-radius: 8px; padding: 9px 11px; font-family: inherit; font-size: 14px; min-height: 42px; }
    .m-progress-box { background: var(--white); border: 1px solid var(--border); border-radius: 10px; padding: 14px; margin-top: 12px; }
    .m-bar-bg { width: 100%; height: 10px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin-top: 8px; }
    .m-bar-fill { height: 100%; background: var(--emerald); transition: width 0.25s; }
    .m-toolbar { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; padding-top: 12px; border-top: 1px solid #f1f5f9; align-items: center; }
    .m-workspace { display: grid; grid-template-columns: 7fr 5fr; gap: 16px; margin-top: 14px; align-items: start; }
    .mandala-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .mandala-cell { border: 1px solid var(--border); border-radius: 8px; padding: 10px; background: var(--white); min-height: 118px; display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; }
    .mandala-cell.selected { border-color: var(--cyan); background: #ecfeff; box-shadow: 0 0 0 1px var(--cyan); }
    .mandala-cell.done { border-color: #10b981; background: #ecfdf5; }
    .mandala-cell.done.selected { border-color: #059669; background: #d1fae5; box-shadow: 0 0 0 1px #059669; }
    .mandala-center { background: var(--navy); color: var(--white); border-color: var(--navy); cursor: default; }
    .mandala-cell textarea {
      width: 100%; border: none; background: transparent; resize: none;
      font-family: inherit; font-size: 13px; font-weight: 600; color: inherit; outline: none; margin-top: 4px;
    }
    .cell-top { display: flex; align-items: center; justify-content: space-between; gap: 4px; font-size: 11px; }
    .cell-check-btn { border: 1px solid #cbd5e1; background: #f1f5f9; color: #334155; border-radius: 5px; padding: 2px 7px; font-size: 11px; font-weight: 700; cursor: pointer; }
    .cell-check-btn.done { background: var(--emerald); color: #fff; border-color: var(--emerald); }
    .m-detail-panel { background: var(--white); border: 1px solid var(--border); border-radius: 10px; padding: 16px; }

    /* Team Progress Board */
    .cloud-box { border: 1px solid #a5f3fc; border-radius: 12px; background: var(--white); padding: 14px 16px; margin-top: 14px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
    .filter-strip { border: 1px solid var(--border); border-radius: 12px; background: var(--white); padding: 12px 14px; margin-top: 12px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
    .grade-chip { padding: 6px 10px; border-radius: 6px; border: 1px solid var(--border); background: #f8fafc; color: #334155; font-size: 12px; font-weight: 600; cursor: pointer; }
    .grade-chip.active { background: var(--navy); color: #fff; border-color: var(--navy); }
    .dropzone { border: 2px dashed #cbd5e1; border-radius: 12px; background: var(--white); padding: 18px; margin-top: 12px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
    .dropzone.drag { border-color: var(--cyan); background: #ecfeff; }
    .board-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 14px; }
    .board-card { border: 1px solid var(--border); border-radius: 12px; background: var(--white); padding: 16px; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
    .board-card:hover { border-color: var(--cyan); }
    .minimap { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; width: 60px; height: 60px; padding: 4px; border: 1px solid var(--border); border-radius: 6px; background: var(--white); flex-shrink: 0; }
    .mini-sq { border-radius: 2px; background: #e2e8f0; }
    .mini-sq.done { background: #10b981; }
    .mini-sq.center { background: var(--navy); }
    .privacy-note { background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; padding: 8px 12px; font-size: 12px; color: #334155; margin-top: 14px; }
    .panel-card { background: var(--white); border: 1px solid var(--border); border-radius: 10px; padding: 14px; margin-top: 12px; }
    .mode-switch { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; background: #f1f5f9; border: 1px solid var(--border); border-radius: 10px; padding: 4px; margin-top: 8px; }
    .mode-btn { border: none; background: transparent; border-radius: 8px; padding: 10px 12px; text-align: left; cursor: pointer; min-height: 44px; color: var(--slate-600); transition: background 0.15s, color 0.15s; }
    .mode-btn strong { display: block; font-size: 13px; color: inherit; }
    .mode-btn span { display: block; font-size: 11px; opacity: 0.85; margin-top: 2px; }
    .mode-btn.active-local { background: var(--navy); color: var(--white); box-shadow: 0 1px 2px rgba(15,23,42,0.12); }
    .mode-btn.active-cloud { background: var(--emerald); color: var(--white); box-shadow: 0 1px 2px rgba(5,150,105,0.16); }
    .mode-subpanel { border-radius: 10px; padding: 14px; margin-top: 12px; }
    .mode-subpanel.local { background: #f8fafc; border: 1px solid var(--border); }
    .mode-subpanel.cloud { background: #ecfdf5; border: 1px solid #a7f3d0; }
    .m-auth-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 10px; align-items: end; }
    .m-auth-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 10px; }
    .btn-sync { background: var(--emerald); color: #fff; border: none; border-radius: 8px; padding: 9px 16px; font-size: 13px; font-weight: 700; cursor: pointer; min-height: 42px; }
    .btn-sync:disabled { opacity: 0.6; cursor: not-allowed; }
    pre.gas-pre { background: #0f172a; color: #f1f5f9; border-radius: 10px; padding: 14px; overflow: auto; max-height: 260px; font-size: 11px; line-height: 1.5; }

    /* Modal */
    .modal-backdrop { position: fixed; inset: 0; z-index: 60; background: rgba(15,23,42,0.6); display: none; align-items: center; justify-content: center; padding: 16px; }
    .modal-backdrop.open { display: flex; }
    .modal-box { background: var(--white); border-radius: 14px; max-width: 900px; width: 100%; max-height: 90vh; overflow-y: auto; padding: 22px; }

    /* Poster Print Container */
    #mandala-poster-print { display: none; }

    .check-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; margin-bottom: 14px; }
    .check-item {
      display: flex; gap: 12px; align-items: flex-start; justify-content: space-between; padding: 12px;
      border: 1px solid var(--border); border-radius: 8px; background: var(--white); margin-bottom: 8px;
    }
    .check-main { display: flex; gap: 10px; align-items: flex-start; flex: 1; cursor: pointer; }
    .check-title { font-weight: 600; font-size: 14px; }
    .check-detail { font-size: 13px; color: var(--slate-600); margin-top: 2px; }
    .check-actions { display: flex; gap: 6px; flex-shrink: 0; }
    .add-form { border: 1px solid #67e8f9; background: #ecfeff; border-radius: 10px; padding: 14px; margin-bottom: 14px; display: none; }
    .add-form.open { display: block; }
    .field { width: 100%; border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px 10px; font-family: inherit; font-size: 13px; margin-bottom: 8px; }
    .muted { font-weight: 400; color: var(--slate-500); font-size: 12px; }
    textarea.memo { width: 100%; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; font-family: inherit; font-size: 14px; }
    @media (max-width: 900px) {
      .layout { grid-template-columns: 1fr; padding: 0 14px; margin: 16px auto 48px; }
      aside.sidebar { position: static; }
      .grid-3, .grid-2, .rule-grid, .m-meta-grid, .m-auth-grid, .m-auth-grid-2, .mode-switch, .m-workspace, .board-grid { grid-template-columns: 1fr; }
      .topnav { display: none; }
      header.topbar { padding: 10px 14px; gap: 10px; }
      .brand { font-size: 14px; overflow: hidden; text-overflow: ellipsis; }
      .hero { padding: 24px 14px; }
      .filter-bar { padding: 0 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
      .filter-btn { padding: 10px 8px; font-size: 12px; text-align: center; }
      section.chapter { padding: 18px 16px; border-radius: 12px; }
      .discord-banner { padding: 16px; }
      .m-shell { padding: 12px; }
      .mandala-cell { min-height: 98px; padding: 8px; }
    }
    @media print {
      @page { size: A4; margin: 14mm; }
      body { background: #fff; font-size: 10.5pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      header.topbar, aside.sidebar, .filter-bar, .no-print, .check-actions { display: none !important; }
      .layout { display: block; max-width: 100%; margin: 0; padding: 0; }
      section.chapter { display: block !important; border: 1px solid #cbd5e1; margin-bottom: 16px; padding: 18px; }
      .subcard, .check-item { break-inside: avoid; }
      #mandala-poster-print { display: none !important; }
      body.print-mandala-poster .app-shell { display: none !important; }
      body.print-mandala-poster #mandala-poster-print { display: block !important; }
    }
  </style>
</head>
<body>
  <div class="app-shell">
  <header class="topbar">
    <div class="brand">高校eスポーツ部 運営・活動マニュアル</div>
    <nav class="topnav">
      <a href="#chapter-1">理念と規律</a>
      <a href="#chapter-4">入部・Discord</a>
      <a href="#chapter-5">大会・目標</a>
      <a href="#chapter-8">練習・引継ぎ</a>
    </nav>
    <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
      <a href="#chapter-6" class="btn-emerald" style="display:inline-flex;align-items:center;text-decoration:none;background:#059669;color:#fff;border-color:#059669;">マンダラ作成</a>
      <button class="btn-primary" onclick="window.print()">印刷 / PDF保存</button>
    </div>
  </header>

  <div class="hero">
    <div class="hero-inner">
      <div class="hero-meta">部員・新入生・顧問教員 共通ハンドブック · 自主運営＆引き継ぎ対応</div>
      <h1>高校eスポーツ部<br />活動・運営マニュアル</h1>
      <p>入部準備からコンプライアンス規範、全国大会に向けた目標設計、顧問の先生や部長が交代しても各校でスムーズに運用・引き継ぎできる標準ガイドです。</p>
    </div>
  </div>

  <div class="filter-bar no-print">
    <button class="filter-btn active" data-filter="all">すべて表示（全9章）</button>
    <button class="filter-btn" data-filter="member">部員向けガイド</button>
    <button class="filter-btn" data-filter="onboarding">入部準備・Discordマニュアル</button>
    <button class="filter-btn" data-filter="advisor">顧問・運営引き継ぎガイド</button>
  </div>

  <div class="layout">
    <aside class="sidebar">
      <p class="sidebar-title">目次（全9章）</p>
      ${E}
    </aside>

    <main>
      <div class="discord-banner">
        <div style="max-width:620px;">
          <div class="chapter-kicker">まずはここから · 連絡・活動ツールの準備</div>
          <h2 style="margin:0 0 8px;font-size:18px;border:none;padding:0;">Discord（ディスコード）公式ダウンロード</h2>
          <p style="margin:0;">部内の連絡、出欠報告、作戦会議には「Discord」を使用します。お使いの端末に合わせて公式ページ・各ストアから入手してください。</p>
        </div>
        <div class="no-print" style="flex-shrink:0;">
          <a id="discord-auto-dl" class="discord-btn primary" href="https://discord.com/download" target="_blank" rel="noopener noreferrer">この端末用にダウンロード</a>
          <div id="discord-auto-label" class="muted" style="margin-top:6px;text-align:center;">自動判定：PC版（公式ダウンロードページ）</div>
        </div>
      </div>

      <section id="chapter-1" class="chapter" data-audiences="member,advisor">
        <div class="chapter-kicker">第1章 · 理念と価値</div>
        <h2>eスポーツとは？（部の理念と価値）</h2>
        <p>eスポーツ（エレクトロニック・スポーツ）は、単なる「暇つぶしの遊び」ではありません。明確なルールと礼儀（スポーツマンシップ）のもとで勝敗を競い、仲間とリアルで顔を合わせて作戦を練り、高め合う立派な部活動です。私たちが最も大切にしているのは、画面の向こうのスコアだけでなく<strong>「部室に集まり、声を掛け合い、礼儀と協調性を持って活動する姿」</strong>そのものです。</p>
        <h3>eスポーツ部で得られる3つの力</h3>
        <div class="grid-3">
          <div class="subcard">
            <h4>1. ITリテラシーと関心</h4>
            <p>PCのハードウェア構成、ネットワーク通信、アカウントセキュリティなど、現代社会で不可欠なIT知識へ自然に関心を持ち、トラブルを自分で調べる力が身につきます。</p>
          </div>
          <div class="subcard">
            <h4>2. 実践的なPCスキル</h4>
            <p>Windowsの基本操作、ブラインドタッチ、ショートカットキーの活用など、大学進学や就職後のデスクワークに直結する実践スキルが毎日の活動で身につきます。</p>
          </div>
          <div class="subcard">
            <h4>3. 高度なコミュニケーション能力</h4>
            <p>一瞬の状況を簡潔に伝える「報連相（コール）」、感情をコントロールする力、意見が異なる仲間と擦り合わせる協調性が実践を通じて磨かれます。</p>
          </div>
        </div>
        <h3>部室で覚える必須Windowsショートカット</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>キー操作</th><th>機能</th><th>部活での活用例</th></tr></thead>
            <tbody>${D}</tbody>
          </table>
        </div>
        ${w(r)}
      </section>

      <section id="chapter-2" class="chapter" data-audiences="member,onboarding">
        <div class="chapter-kicker">第2章 · 入部準備と機材</div>
        <h2>入部準備と環境構築</h2>
        <h3>入部時に予め用意すべき必須アイテム（3点）</h3>
        <div class="grid-3">
          <div class="subcard"><h4>スマートフォン</h4><p>Discord連絡、大会エントリー時の2段階認証（SMS/認証アプリ）に必須です。</p></div>
          <div class="subcard"><h4>個人用メールアドレス</h4><p>フリーメール（Gmail等）を推奨。学校の共有アドレスや保護者のアドレスではなく、卒業後も使える個人アドレスを用意します。</p></div>
          <div class="subcard"><h4>Discordアカウント</h4><p>部の連絡網・VC・画面共有の基盤です。第7章の手順でサーバーニックネームを設定します。</p></div>
        </div>
        <h3>マイデバイス（ステップアップ用）の選び方</h3>
        <p>部室のPCに事務用マウス・キーボードが備え付けられている場合、入部直後は購入不要です。競技性を高めたくなったら、持ち運びやすい有線ゲーミングマウス、大型マウスパッド、定位感の良い有線ヘッドセット（またはイヤホン）、コンパクトなキーボードを順に検討しましょう。</p>
        <h3>共有PCを複数部員で使う交代制運用モデル</h3>
        <div class="grid-2">${O}</div>
        ${w(p)}
      </section>

      <section id="chapter-3" class="chapter" data-audiences="member,onboarding,advisor">
        <div class="chapter-kicker">第3章 · コンプライアンス</div>
        <h2>【最重要】コンプライアンスとネットリテラシー</h2>
        <p>不適切なゲームIDやSNSでの軽率な発言は、個人の失敗では終わりません。<strong>「チーム全体の大会出場停止・失格」「学校全体の信用失墜」</strong>に直結するため、技術練習よりも優先して全員が徹底遵守します。</p>
        ${k}
        ${w(l)}
      </section>

      <section id="chapter-4" class="chapter" data-audiences="member,onboarding">
        <div class="chapter-kicker">第4章 · 新入部員ステップ</div>
        <h2>入部後最初に行うべきステップ</h2>
        <div class="grid-3">
          <div class="subcard"><h4>Step 1：オリエンテーション</h4><p>自己紹介や簡単なアイスブレイクを通じて、学年を超えたつながりを作ります。部室PCの起動・片付け手順もここで確認します。</p></div>
          <div class="subcard"><h4>Step 2：活動名の決定</h4><p>本名を使わず、ネット上で安全かつ公式配信の実況に読み上げられても恥ずかしくない健全なプレイヤーネームを決めます。</p></div>
          <div class="subcard"><h4>Step 3：メインタイトル選択</h4><p>最初の体験期間で部内にある複数タイトルに触れ、自分が本気で取り組みたいメインタイトルとPC交代ルールを共有します。</p></div>
        </div>
      </section>

      <section id="chapter-5" class="chapter" data-audiences="member,advisor">
        <div class="chapter-kicker">第5章 · 年間予定と大会</div>
        <h2>年間スケジュールと目標大会</h2>
        <p>高校eスポーツの2大全国大会である<strong>夏の「STAGE:0（6〜8月）」</strong>および<strong>秋の「NASEF JAPAN 全日本高校eスポーツ選手権（10〜12月）」</strong>での初戦突破・上位進出を目標にします。また、eスポーツ専門学校や他校との合同練習試合（練成会）へ積極的に参加し、実戦経験と礼儀を学びます。</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>時期</th><th>フェーズ</th><th>部員の主な動き</th><th>顧問確認事項</th></tr></thead>
            <tbody>${A}</tbody>
          </table>
        </div>
        <p class="muted">大会の開催時期・参加条件は年度により変わります（情報確認日：${f}）。エントリー前に公式サイトで最新の要項をご確認ください。</p>
        <div class="advisor-box">
          <h4>顧問の先生向け リマインダー</h4>
          <p>大会エントリー時は「保護者同意書」「在学証明書」「学校長承諾書」等の提出が求められる場合があります。締切の2〜3週間前から部長と日程を確認し、定期考査や学校行事との重複がないか調整してください。</p>
        </div>
      </section>

      <section id="chapter-6" class="chapter" data-audiences="member">
        <div class="chapter-kicker">第6章 · 目標設定とマンダラ</div>
        <h2>目標設定のフレームワーク</h2>
        <p>「なんとなく毎日ゲームをする」状態を卒業するため、<strong>大目標（全国大会予選 初戦突破等） ＞ 小目標（チーム連携・基礎習得） ＞ 個人目標（ランク・日次課題）</strong>の3段階で目標を言語化します。</p>

        <div class="m-shell" id="mandala-app">
          <div class="no-print" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid #e2e8f0;padding-bottom:12px;">
            <div class="m-tabs">
              <button type="button" class="m-tab active" id="tab-btn-editor">自分のシートを作成・編集</button>
              <button type="button" class="m-tab" id="tab-btn-board">部内みんなの目標・進捗一覧（<span id="board-count">3</span>）</button>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="muted" id="cloud-status-badge">ローカル・JSONモード（クラウド未設定）</span>
              <button type="button" class="btn-secondary" id="btn-open-gas-guide">GAS連携設定・コード.gs</button>
            </div>
          </div>

          <div id="m-toast" class="m-toast no-print"></div>

          <!-- TAB 1: EDITOR -->
          <div id="panel-editor">
            <div class="privacy-note">
              <strong>個人情報保護ルール：</strong>メールアドレス・本名・個人アカウント登録は不要です。「学年＋活動名（ニックネーム）」のみを使用してください。
            </div>

            <!-- 1. Common Basic Info -->
            <div class="panel-card">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                <h4 style="margin:0;font-size:14px;">1. 基本情報の入力（共通）</h4>
                <span class="muted">ローカル保存・クラウド保存どちらでも共通で使われます</span>
              </div>
              <div class="m-meta-grid" style="border:none;padding:10px 0 0;margin-top:0;">
                <div>
                  <label class="m-label" for="m-author">学年＋活動名（ニックネーム）</label>
                  <input class="m-input" id="m-author" placeholder="例：1年_ハル" />
                </div>
                <div>
                  <label class="m-label" for="m-title">メインタイトル</label>
                  <input class="m-input" id="m-title" placeholder="例：VALORANT / チーム全体" />
                </div>
                <div>
                  <label class="m-label" for="m-deadline">目標期限</label>
                  <input class="m-input" id="m-deadline" placeholder="例：2027年 夏のSTAGE:0まで" />
                </div>
              </div>
            </div>

            <!-- 2. Save Method Switch (Local vs Cloud) -->
            <div class="panel-card no-print">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                <h4 style="margin:0;font-size:14px;">2. 保存・書き出し方法を選択</h4>
                <span class="muted">用途に合わせて「ローカル」か「クラウド」を切り替えます</span>
              </div>
              <div class="mode-switch" role="tablist" aria-label="保存方法の切り替え">
                <button type="button" class="mode-btn active-local" id="btn-save-mode-local">
                  <strong>ローカル保存</strong>
                  <span>端末内の一覧に保存・JSONファイル書き出し</span>
                </button>
                <button type="button" class="mode-btn" id="btn-save-mode-cloud">
                  <strong>クラウド保存</strong>
                  <span>編集キー・パスコードを入力して部内共有シートへ送信</span>
                </button>
              </div>

              <!-- Local Save Subpanel -->
              <div class="mode-subpanel local" id="save-panel-local">
                <p class="muted" style="margin:0 0 10px;">この端末の「ローカル一覧」に保存したり、提出・バックアップ用のJSONファイルを書き出します。</p>
                <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                  <button type="button" class="btn-emerald" id="btn-push-board">ローカル一覧へ保存</button>
                  <button type="button" class="btn-dark" id="btn-export-json">JSON形式で書き出す</button>
                  <button type="button" class="btn-secondary" id="btn-import-json">JSONを読み込んで編集</button>
                  <input type="file" id="input-import-json" accept=".json,application/json" style="display:none;" />
                </div>
              </div>

              <!-- Cloud Save Subpanel -->
              <div class="mode-subpanel cloud" id="save-panel-cloud" style="display:none;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                  <span style="font-size:12px;font-weight:700;color:#065f46;">自校スプレッドシートへ直接保存（他校データ分離・GAS連携）</span>
                  <span class="muted" id="cloud-save-url-note"></span>
                </div>
                <div id="save-school-banner" style="display:none;margin-top:8px;padding:7px 10px;border-radius:8px;background:#ffffff;border:1px solid #a7f3d0;font-size:12px;color:#065f46;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <span>接続中の学校：<strong id="save-school-label"></strong>（パスコード記憶済み）</span>
                  <button type="button" id="btn-save-forget-passcode" style="background:none;border:none;color:#047857;font-size:12px;font-weight:700;text-decoration:underline;cursor:pointer;padding:0;">パスコード変更・解除</button>
                </div>
                <div class="m-auth-grid-2">
                  <div>
                    <label class="m-label" for="m-edit-key">4桁編集キー（他人の上書き防止）</label>
                    <input class="m-input mono" id="m-edit-key" type="password" inputmode="numeric" maxlength="4" placeholder="半角数字4桁（例：1234）" />
                  </div>
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <label class="m-label" for="m-passcode">自校専用のパスコード</label>
                      <button type="button" id="btn-forget-passcode" style="display:none;background:none;border:none;color:#64748b;font-size:11px;text-decoration:underline;cursor:pointer;padding:0 0 4px;">記憶を解除</button>
                    </div>
                    <input class="m-input" id="m-passcode" type="password" placeholder="各校専用のパスコード" />
                  </div>
                </div>
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-top:12px;">
                  <span class="muted">同じ活動名で更新する場合は、初回登録時と同じ4桁編集キーが必要です。</span>
                  <button type="button" class="btn-sync" id="btn-cloud-save">クラウドに保存する</button>
                </div>
              </div>
            </div>

            <!-- 3. Progress & Print / Presets -->
            <div class="m-progress-box">
              <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;">
                <div><span class="muted" style="font-weight:700;">現在の達成率：</span><strong class="mono" style="color:#059669;font-size:16px;" id="m-progress-text">0/8 達成 - 0%</strong></div>
                <span class="muted">周囲8マスの「達成」ボタンを押すと進捗バーが更新されます</span>
              </div>
              <div class="m-bar-bg"><div class="m-bar-fill" id="m-progress-bar" style="width:0%;"></div></div>

              <div class="m-toolbar no-print">
                <button type="button" class="btn-primary" id="btn-print-poster">このシートを掲示用に印刷（PDF保存）</button>
                <button type="button" class="btn-secondary" id="btn-preset-0">見本：大会初戦突破</button>
                <button type="button" class="btn-secondary" id="btn-preset-1">見本：個人成長</button>
                <button type="button" class="btn-secondary" id="btn-clear-mandala">白紙にする</button>
              </div>
            </div>

            <div class="m-workspace">
              <div class="mandala-grid" id="m-editor-grid"></div>
              <div class="m-detail-panel">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px solid #f1f5f9;padding-bottom:10px;">
                  <div>
                    <div class="mono" style="font-size:12px;color:#0891b2;font-weight:700;" id="m-detail-kicker">要素 1 の具体アクション</div>
                    <h4 style="margin:2px 0 0;" id="m-detail-title">要素 1</h4>
                  </div>
                  <button type="button" class="btn-secondary no-print" id="m-detail-toggle-btn">達成にする</button>
                </div>
                <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">
                  <div><label class="m-label" for="m-act-0">行動アクション 1</label><input class="m-input" id="m-act-0" placeholder="具体的な行動を入力" /></div>
                  <div><label class="m-label" for="m-act-1">行動アクション 2</label><input class="m-input" id="m-act-1" placeholder="具体的な行動を入力" /></div>
                  <div><label class="m-label" for="m-act-2">行動アクション 3</label><input class="m-input" id="m-act-2" placeholder="具体的な行動を入力" /></div>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 2: TEAM PROGRESS BOARD -->
          <div id="panel-board" style="display:none;">
            <!-- Board Mode Switcher -->
            <div class="panel-card no-print">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                <h4 style="margin:0;font-size:14px;">一覧の表示元を選択</h4>
                <span class="muted">「ローカル一覧」と「クラウド一覧」を切り替えて確認できます</span>
              </div>
              <div class="mode-switch" role="tablist" aria-label="一覧の表示元切り替え">
                <button type="button" class="mode-btn active-local" id="btn-board-mode-local">
                  <strong>ローカル一覧（<span id="board-local-count">3</span>）</strong>
                  <span>JSONファイルのインポート・この端末に保存したシート</span>
                </button>
                <button type="button" class="mode-btn" id="btn-board-mode-cloud">
                  <strong>クラウド一覧（<span id="board-cloud-count">0</span>）</strong>
                  <span>パスコードを入力して部内スプレッドシートと同期</span>
                </button>
              </div>

              <!-- Local Board Panel -->
              <div class="mode-subpanel local" id="board-panel-local">
                <div class="dropzone" id="board-dropzone" style="margin-top:0;border-color:#cbd5e1;">
                  <div style="max-width:540px;">
                    <h4 style="margin:0 0 4px;">JSONファイルのインポート（複数一括・ドラッグ＆ドロップ対応）</h4>
                    <p class="muted" style="margin:0;">部員から集めたJSONファイルを読み込むと、ローカル一覧に追加されます。</p>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="btn-primary" id="btn-batch-import">JSONファイルをインポート</button>
                    <input type="file" id="input-batch-import" multiple accept=".json,application/json" style="display:none;" />
                    <button type="button" class="btn-secondary" id="btn-sample-toggle">サンプルをクリア</button>
                  </div>
                </div>
              </div>

              <!-- Cloud Board Panel -->
              <div class="mode-subpanel cloud" id="board-panel-cloud" style="display:none;">
                <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px;">
                  <div style="max-width:460px;">
                    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:4px;">
                      <h4 style="margin:0;color:#065f46;">クラウド同期（自校スプレッドシート限定）</h4>
                      <span id="board-school-badge" style="display:none;font-size:11px;font-weight:700;color:#065f46;background:#d1fae5;border:1px solid #a7f3d0;border-radius:4px;padding:2px 6px;"></span>
                    </div>
                    <p class="muted" id="cloud-board-desc" style="margin:0;">自校専用のパスコードを入力して「同期を更新」を押すと、自校のシートのみを取得できます。</p>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                    <input class="m-input" id="m-board-passcode" type="password" placeholder="自校専用のパスコード" style="width:190px;background:#fff;" />
                    <button type="button" class="btn-sync" id="btn-cloud-reload">同期を更新</button>
                    <button type="button" class="btn-secondary" id="btn-board-forget-passcode" style="display:none;">パスコード変更・解除</button>
                  </div>
                </div>
                <div id="board-passcode-changed-note" style="display:none;margin-top:10px;padding:8px 10px;border-radius:8px;background:#fffbeb;border:1px solid #fde68a;font-size:12px;color:#92400e;font-weight:600;">
                  パスコードが変更されています。「同期を更新」を押すと新しい学校のシート一覧へ切り替わります。
                </div>
              </div>
            </div>

            <div class="filter-strip no-print">
              <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                <span style="font-size:12px;font-weight:700;color:#475569;">学年：</span>
                <button type="button" class="grade-chip active" data-grade="all">すべて</button>
                <button type="button" class="grade-chip" data-grade="1年">1年</button>
                <button type="button" class="grade-chip" data-grade="2年">2年</button>
                <button type="button" class="grade-chip" data-grade="3年">3年</button>
                <button type="button" class="grade-chip" data-grade="その他">その他</button>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                <label for="board-title-select" style="font-size:12px;font-weight:700;color:#475569;">タイトル：</label>
                <select id="board-title-select" class="m-input" style="width:auto;min-height:36px;padding:6px 10px;font-size:12px;">
                  <option value="all">すべてのタイトル</option>
                </select>
                <span class="muted mono" id="board-filter-count">表示 3 / 3件</span>
              </div>
            </div>

            <div class="board-grid" id="board-cards"></div>
          </div>
        </div>
      </section>

      <section id="chapter-7" class="chapter" data-audiences="onboarding,advisor">
        <div class="chapter-kicker">第7章 · Discordガイド</div>
        <h2>Discord（ディスコード）完全操作ガイド</h2>
        <p>Discordは部活動の<strong>「職員室兼・部室連絡ノート」</strong>です。出欠連絡、大会情報共有、作戦会議（VC）、画面共有でのリプレイ反省会をすべてここで行います。</p>
        <div class="subcard">
          <h4>最重要：「ユーザー名」と「サーバーニックネーム」の違い</h4>
          <p><strong>ユーザー名（アカウント名）：</strong>Discord全体で使う固有ID。外部コミュニティと共通のため、部のサーバーだけでは誰かわかりません。<br/>
          <strong>サーバーニックネーム：</strong>部のサーバー内だけに表示される名前。必ず<strong>「学年_活動名（例：1年_タロウ）」</strong>に変更してください（サーバー名をクリック ＞「サーバープロフィールを編集」から設定）。</p>
        </div>
        ${j}
      </section>

      <section id="chapter-8" class="chapter" data-audiences="member">
        <div class="chapter-kicker">第8章 · 自主練習の4ステップ</div>
        <h2>自主練習とレベルアップの4ステップ</h2>
        <p>部員同士の試行錯誤と教え合いで強くなり続けるための普遍的な4段階サイクルです。</p>
        <div class="grid-2">${M}</div>
        <h3>4ステップを組み合わせた週間練習メニュー例（週3回・1日2時間）</h3>
        <p>1週間の中でステップ1〜4をバランスよく組み込む標準120分スケジュール例です。</p>
        ${N}
        ${w(n)}
      </section>

      <section id="chapter-9" class="chapter" data-audiences="advisor">
        <div class="chapter-kicker">第9章 · 引き継ぎ確認表</div>
        <h2>顧問・部長向け 引き継ぎチェックリスト</h2>
        <p>顧問の先生の異動や部員の世代交代があっても部の資産とルールを確実に引き継ぐための管理表です。各校の実情に合わせて項目の追加・編集・削除ができます。</p>
        <div class="check-toolbar">
          <div>完了率：<strong id="check-progress" class="mono">0%</strong></div>
          <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-primary" id="btn-toggle-add">＋ 項目を追加</button>
            <button type="button" class="btn-secondary" id="btn-reset-checks">チェック解除</button>
            <button type="button" class="btn-secondary" id="btn-reset-template">標準項目に戻す</button>
          </div>
        </div>
        <div id="add-check-form" class="add-form no-print">
          <input class="field" id="new-cat" placeholder="カテゴリ（例：PC・機材メンテナンス）" value="学校独自の確認項目" />
          <input class="field" id="new-label" placeholder="確認項目名（必須）" />
          <input class="field" id="new-owner" placeholder="担当（例：部長・顧問）" />
          <textarea class="field" id="new-detail" rows="2" placeholder="補足説明・確認手順"></textarea>
          <button type="button" class="btn-primary" id="btn-save-new">リストに追加</button>
        </div>
        <div id="checklist-container"></div>
        <div class="subcard">
          <h4>引き継ぎメモ（保管場所・連絡窓口の記録）</h4>
          <textarea class="memo" id="standalone-memo" rows="4" placeholder="PCパスワード保管場所や大会窓口メールアドレスのメモを記入"></textarea>
        </div>
      </section>
    </main>
  </div>
  </div>

  <!-- Detail Modal for Team Board -->
  <div class="modal-backdrop no-print" id="m-modal">
    <div class="modal-box" id="m-modal-box"></div>
  </div>

  <!-- GAS Setup Modal -->
  <div class="modal-backdrop no-print" id="gas-guide-modal">
    <div class="modal-box" id="gas-guide-box"></div>
  </div>

  <!-- Dedicated A4 Landscape Wall-Poster Print Root -->
  <div id="mandala-poster-print"></div>

  <script>
    (function() {
      // ★【パターンA：基本】全校共通のGoogle Apps ScriptウェブアプリURLを下の "" の中に貼り付けてください
      // （パスコードに応じた学校別スプレッドシートへの振り分けはGAS側の SCHOOL_CONFIG で行います）
      const GAS_WEB_APP_URL = "";

      // ★【パターンB：任意】学校ごとに別々のGASウェブアプリURLを使う場合はここに設定してください
      // 例: var GAS_URL_BY_PASSCODE = { "aoba-esports-2026": "https://script.google.com/macros/s/.../exec" };
      var GAS_URL_BY_PASSCODE = ${z};

      var GAS_CODE_GS = ${L};
      var GAS_SETUP_STEPS = ${R};

      var ua = navigator.userAgent || '';
      var discordAutoEl = document.getElementById('discord-auto-dl');
      var discordAutoLabel = document.getElementById('discord-auto-label');
      if (discordAutoEl) {
        if (/iPhone|iPad|iPod/i.test(ua)) {
          discordAutoEl.href = 'https://apps.apple.com/jp/app/discord-talk-chat-hang-out/id985746746';
          if (discordAutoLabel) discordAutoLabel.textContent = '自動判定：iPhone / iPad（App Store）';
        } else if (/Android/i.test(ua)) {
          discordAutoEl.href = 'https://play.google.com/store/apps/details?id=com.discord';
          if (discordAutoLabel) discordAutoLabel.textContent = '自動判定：Android（Google Play）';
        } else {
          discordAutoEl.href = 'https://discord.com/download';
          if (discordAutoLabel) discordAutoLabel.textContent = '自動判定：PC版（公式ダウンロードページ）';
        }
      }

      var DEFAULT_ITEMS = ${P};
      var MANDALA_PRESETS = ${F};
      var MANDALA_SAMPLES = ${I};

      var filterBtns = document.querySelectorAll('.filter-btn');
      var chapters = document.querySelectorAll('section.chapter');
      var tocLinks = document.querySelectorAll('.toc-link');
      filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          filterBtns.forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          var f = btn.getAttribute('data-filter');
          chapters.forEach(function(sec) {
            var aud = (sec.getAttribute('data-audiences') || '').split(',');
            sec.classList.toggle('hidden', f !== 'all' && aud.indexOf(f) === -1);
          });
          tocLinks.forEach(function(link) {
            var aud = (link.getAttribute('data-audiences') || '').split(',');
            link.style.display = (f === 'all' || aud.indexOf(f) !== -1) ? 'flex' : 'none';
          });
        });
      });

      /* ==================== MANDALA CHART & TEAM BOARD ==================== */
      var GRID_MAP = { 0:0, 1:1, 2:2, 3:3, 5:4, 6:5, 7:6, 8:7 };
      function cloneObj(o) { return JSON.parse(JSON.stringify(o)); }
      function normSheet(raw, fallbackId) {
        var r = raw || {};
        var pillars = [];
        var comp = [];
        var acts = {};
        for (var i = 0; i < 8; i++) {
          pillars.push(typeof (r.pillars && r.pillars[i]) === 'string' ? r.pillars[i] : '要素 ' + (i + 1));
          comp.push(Boolean(r.completedPillars && r.completedPillars[i]));
          var a = r.actions && r.actions[i];
          acts[i] = Array.isArray(a) ? [String(a[0] || ''), String(a[1] || ''), String(a[2] || '')] : ['', '', ''];
        }
        return {
          id: (typeof r.id === 'string' && r.id) ? r.id : (fallbackId || ('sheet-' + Date.now())),
          authorName: typeof r.authorName === 'string' ? r.authorName : '',
          mainTitle: typeof r.mainTitle === 'string' ? r.mainTitle : '',
          deadline: typeof r.deadline === 'string' ? r.deadline : '',
          centerGoal: typeof r.centerGoal === 'string' ? r.centerGoal : '自分の大目標',
          pillars: pillars,
          completedPillars: comp,
          actions: acts,
          isSample: Boolean(r.isSample),
          isCloud: Boolean(r.isCloud),
          updatedAt: typeof r.updatedAt === 'string' ? r.updatedAt : new Date().toISOString().slice(0, 10)
        };
      }
      function extractGrade(name) {
        var s = String(name || '').replace(/[１]/g,'1').replace(/[２]/g,'2').replace(/[３]/g,'3').trim();
        if (/^1年|1年生|1_/.test(s) || s.indexOf('1年') !== -1) return '1年';
        if (/^2年|2年生|2_/.test(s) || s.indexOf('2年') !== -1) return '2年';
        if (/^3年|3年生|3_/.test(s) || s.indexOf('3年') !== -1) return '3年';
        return 'その他';
      }
      function getActiveGasUrl() {
        var u = (GAS_WEB_APP_URL || '').trim();
        if (u) return u;
        try { return (localStorage.getItem('${_}') || '').trim(); } catch(e) { return ''; }
      }
      function hasPerSchoolUrlMapping() {
        return Object.keys(GAS_URL_BY_PASSCODE || {}).length > 0;
      }
      function resolveGasUrlForPasscode(passcode) {
        var code = String(passcode || '').trim();
        if (code && Object.prototype.hasOwnProperty.call(GAS_URL_BY_PASSCODE || {}, code)) {
          var mapped = String(GAS_URL_BY_PASSCODE[code] || '').trim();
          if (mapped) return mapped;
        }
        return getActiveGasUrl();
      }
      function isValidGasUrl(u) {
        return /^https:\\/\\//.test(String(u || '').trim());
      }
      function getStats(comp) {
        var c = 0;
        for (var i = 0; i < 8; i++) { if (comp[i]) c++; }
        return { completed: c, total: 8, percent: Number(((c / 8) * 100).toFixed(1)) };
      }
      function esc(s) {
        return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
      }

      var mySheet;
      try {
        var savedMy = localStorage.getItem('standalone_mandala_v2');
        if (savedMy) {
          mySheet = normSheet(JSON.parse(savedMy));
        }
      } catch(e) {}
      if (!mySheet) {
        var p0 = MANDALA_PRESETS[0];
        mySheet = normSheet({
          id: 'my-sheet-' + Date.now(),
          authorName: '',
          mainTitle: '',
          deadline: '',
          centerGoal: p0.centerGoal,
          pillars: p0.pillars,
          completedPillars: [false,false,false,false,false,false,false,false],
          actions: p0.actions
        });
      }

      var localRoster;
      try {
        var savedR = localStorage.getItem('standalone_roster_v1');
        if (savedR) {
          var parsedR = JSON.parse(savedR);
          if (Array.isArray(parsedR)) {
            localRoster = parsedR.filter(function(x) { return !x || !x.isCloud; }).map(function(x) { return normSheet(x); });
          }
        }
      } catch(e) {}
      if (!localRoster) {
        localRoster = MANDALA_SAMPLES.map(function(s) { return normSheet(s, s.id); });
      }

      var cloudRoster = [];
      try {
        var savedC = localStorage.getItem('standalone_cloud_roster_v1');
        if (savedC) {
          var parsedC = JSON.parse(savedC);
          if (Array.isArray(parsedC)) {
            cloudRoster = parsedC.map(function(x) { var n = normSheet(x); n.isCloud = true; n.isSample = false; return n; });
          }
        }
      } catch(e) {}

      var saveMode = 'local';
      var boardMode = 'local';
      var selectedPillar = 0;
      var modalSheetId = null;
      var modalMode = 'local';
      var modalPillar = 0;
      var gradeFilter = 'all';
      var titleFilter = 'all';
      var clubPasscode = '';
      var verifiedPasscode = '';
      var connectedSchoolLabel = '';
      var editKey = '';
      try {
        clubPasscode = localStorage.getItem('${v}') || '';
        verifiedPasscode = clubPasscode;
        connectedSchoolLabel = localStorage.getItem('${b}') || '';
        editKey = localStorage.getItem('${S}') || '';
      } catch(e) {}

      function saveMySheet() {
        try { localStorage.setItem('standalone_mandala_v2', JSON.stringify(mySheet)); } catch(e) {}
      }
      function saveLocalRoster() {
        try { localStorage.setItem('standalone_roster_v1', JSON.stringify(localRoster)); } catch(e) {}
      }
      function saveCloudRoster() {
        try { localStorage.setItem('standalone_cloud_roster_v1', JSON.stringify(cloudRoster)); } catch(e) {}
      }
      function persistPasscode(code, schoolLabel) {
        var trimmed = String(code || '').trim();
        var label = String(schoolLabel || '').trim();
        verifiedPasscode = trimmed;
        connectedSchoolLabel = trimmed ? label : '';
        try {
          if (trimmed) {
            localStorage.setItem('${v}', trimmed);
            if (label) localStorage.setItem('${b}', label);
            else localStorage.removeItem('${b}');
          } else {
            localStorage.removeItem('${v}');
            localStorage.removeItem('${b}');
          }
        } catch(e) {}
        syncPasscodeUi();
      }
      function clearCloudSession(alsoClearInput) {
        if (alsoClearInput) clubPasscode = '';
        cloudRoster = [];
        saveCloudRoster();
        persistPasscode('', '');
        if (cloudBoardDesc) {
          cloudBoardDesc.textContent = (getActiveGasUrl() || hasPerSchoolUrlMapping())
            ? '自校専用のパスコードを入力して「同期を更新」を押すと、自校のシートのみを取得できます。'
            : 'GASのウェブアプリURLが未設定です。上部の「GAS連携設定・コード.gs」からURLを設定してください。';
        }
        renderBoard();
      }

      var toastEl = document.getElementById('m-toast');
      function showToast(type, msg) {
        if (!toastEl) return;
        toastEl.className = 'm-toast no-print ' + (type === 'ok' ? 'ok' : 'err');
        toastEl.textContent = msg;
        setTimeout(function() {
          if (toastEl.textContent === msg) toastEl.className = 'm-toast no-print';
        }, 5000);
      }

      function printPoster(sheet) {
        var posterRoot = document.getElementById('mandala-poster-print');
        if (!posterRoot) return;
        var st = getStats(sheet.completedPillars);
        var cellsHtml = '';
        for (var idx = 0; idx < 9; idx++) {
          if (idx === 4) {
            cellsHtml += '<div style="border:2px solid #0f172a;background:#0f172a;color:#fff;border-radius:8px;padding:12px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;min-height:122px;">'
              + '<div style="font-size:8.5pt;color:#67e8f9;font-weight:700;">大目標（コアゴール）</div>'
              + '<div style="font-size:14pt;font-weight:700;margin-top:6px;white-space:pre-line;line-height:1.3;">' + esc(sheet.centerGoal) + '</div>'
              + '</div>';
          } else {
            var pIdx = GRID_MAP[idx];
            var done = Boolean(sheet.completedPillars[pIdx]);
            var acts = sheet.actions[pIdx] || ['', '', ''];
            var listHtml = '';
            for (var a = 0; a < 3; a++) {
              var txt = (acts[a] || '').trim();
              listHtml += '<li style="display:flex;gap:4px;align-items:flex-start;margin-bottom:3px;">'
                + '<span style="font-family:monospace;">□</span>'
                + (txt ? '<span>' + esc(txt) + '</span>' : '<span style="flex:1;border-bottom:1px dotted #94a3b8;height:13px;display:inline-block;"></span>')
                + '</li>';
            }
            cellsHtml += '<div style="border:1px solid ' + (done ? '#059669' : '#94a3b8') + ';background:' + (done ? '#ecfdf5' : '#fff') + ';border-radius:8px;padding:9px;min-height:122px;">'
              + '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:4px;margin-bottom:5px;font-size:10pt;font-weight:700;">'
              + '<span>' + (pIdx + 1) + '. ' + esc(sheet.pillars[pIdx]) + '</span>'
              + '<span style="font-family:monospace;">' + (done ? '☑ 達成' : '□ 達成') + '</span>'
              + '</div>'
              + '<ul style="list-style:none;margin:0;padding:0;font-size:8.5pt;line-height:1.35;">' + listHtml + '</ul>'
              + '</div>';
          }
        }
        posterRoot.innerHTML = ''
          + '<div style="border-bottom:2px solid #0f172a;padding-bottom:6px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px;">'
          + '  <div>'
          + '    <div style="font-size:9pt;font-weight:700;color:#0891b2;">高校eスポーツ部 目標設定シート（部室掲示用）</div>'
          + '    <div style="display:flex;flex-wrap:wrap;gap:18px;align-items:baseline;margin-top:2px;">'
          + '      <span style="font-size:15pt;font-weight:700;">作成者：' + esc(sheet.authorName || '________________') + '</span>'
          + '      <span style="font-size:11pt;font-weight:600;">タイトル：' + esc(sheet.mainTitle || '____________') + '</span>'
          + '      <span style="font-size:11pt;font-weight:600;">目標期限：' + esc(sheet.deadline || '____________') + '</span>'
          + '    </div>'
          + '  </div>'
          + '  <div style="text-align:right;flex-shrink:0;">'
          + '    <div style="font-size:8.5pt;color:#64748b;">更新日：' + esc(sheet.updatedAt || '') + '</div>'
          + '    <div style="font-size:11pt;font-weight:700;color:#065f46;font-family:monospace;">達成状況：' + st.completed + '/' + st.total + ' 達成（' + st.percent + '%）</div>'
          + '  </div>'
          + '</div>'
          + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">' + cellsHtml + '</div>'
          + '<div style="margin-top:10px;border:1px solid #64748b;border-radius:8px;padding:9px 12px;background:#fff;">'
          + '  <div style="display:flex;justify-content:space-between;font-size:9.5pt;font-weight:700;margin-bottom:6px;">'
          + '    <span>手書きメモ・振り返り・コーチや仲間からのコメント欄</span>'
          + '    <span style="font-size:8pt;font-weight:400;color:#64748b;">壁に貼った後もペンで直接記入・更新できます</span>'
          + '  </div>'
          + '  <div style="border-bottom:1px dashed #94a3b8;height:18px;"></div>'
          + '  <div style="border-bottom:1px dashed #94a3b8;height:18px;"></div>'
          + '  <div style="border-bottom:1px dashed #94a3b8;height:18px;"></div>'
          + '</div>';

        document.body.classList.add('print-mandala-poster');
        var styleEl = document.getElementById('dynamic-poster-style');
        if (!styleEl) {
          styleEl = document.createElement('style');
          styleEl.id = 'dynamic-poster-style';
          document.head.appendChild(styleEl);
        }
        styleEl.textContent = '@media print { @page { size: A4 landscape; margin: 8mm 10mm; } }';
        function cleanup() {
          document.body.classList.remove('print-mandala-poster');
          var el = document.getElementById('dynamic-poster-style');
          if (el) el.remove();
          window.removeEventListener('afterprint', cleanup);
        }
        window.addEventListener('afterprint', cleanup);
        setTimeout(function() {
          window.print();
          setTimeout(cleanup, 1200);
        }, 80);
      }

      function downloadJson(sheet) {
        var copy = normSheet(sheet);
        copy.isSample = false;
        copy.isCloud = false;
        copy.updatedAt = new Date().toISOString().slice(0, 10);
        var blob = new Blob([JSON.stringify(copy, null, 2)], { type: 'application/json;charset=utf-8' });
        var u = URL.createObjectURL(blob);
        var a = document.createElement('a');
        var fname = (copy.authorName || '未設定').replace(/[\\\\/:*?"<>|\\s]+/g, '_');
        a.href = u;
        a.download = '目標シート_' + fname + '.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(u);
      }

      var elAuthor = document.getElementById('m-author');
      var elTitle = document.getElementById('m-title');
      var elDeadline = document.getElementById('m-deadline');
      var elEditKey = document.getElementById('m-edit-key');
      var elPasscode = document.getElementById('m-passcode');
      var elBoardPasscode = document.getElementById('m-board-passcode');
      var btnForgetPass = document.getElementById('btn-forget-passcode');
      var btnSaveForgetPass = document.getElementById('btn-save-forget-passcode');
      var btnBoardForgetPass = document.getElementById('btn-board-forget-passcode');
      var saveSchoolBanner = document.getElementById('save-school-banner');
      var saveSchoolLabelEl = document.getElementById('save-school-label');
      var boardSchoolBadgeEl = document.getElementById('board-school-badge');
      var boardPassChangedNote = document.getElementById('board-passcode-changed-note');
      var btnCloudSave = document.getElementById('btn-cloud-save');
      var btnCloudReload = document.getElementById('btn-cloud-reload');
      var cloudStatusBadge = document.getElementById('cloud-status-badge');
      var cloudBoardDesc = document.getElementById('cloud-board-desc');
      var cloudSaveUrlNote = document.getElementById('cloud-save-url-note');
      var btnSaveModeLocal = document.getElementById('btn-save-mode-local');
      var btnSaveModeCloud = document.getElementById('btn-save-mode-cloud');
      var savePanelLocal = document.getElementById('save-panel-local');
      var savePanelCloud = document.getElementById('save-panel-cloud');
      var btnBoardModeLocal = document.getElementById('btn-board-mode-local');
      var btnBoardModeCloud = document.getElementById('btn-board-mode-cloud');
      var boardPanelLocal = document.getElementById('board-panel-local');
      var boardPanelCloud = document.getElementById('board-panel-cloud');
      var boardLocalCountEl = document.getElementById('board-local-count');
      var boardCloudCountEl = document.getElementById('board-cloud-count');
      var elGrid = document.getElementById('m-editor-grid');
      var elProgTxt = document.getElementById('m-progress-text');
      var elProgBar = document.getElementById('m-progress-bar');
      var elDetKicker = document.getElementById('m-detail-kicker');
      var elDetTitle = document.getElementById('m-detail-title');
      var elDetToggle = document.getElementById('m-detail-toggle-btn');
      var elActs = [document.getElementById('m-act-0'), document.getElementById('m-act-1'), document.getElementById('m-act-2')];

      function syncCloudStatusUi() {
        var url = getActiveGasUrl();
        var configured = Boolean(url) || hasPerSchoolUrlMapping();
        if (cloudStatusBadge) {
          cloudStatusBadge.textContent = configured ? 'クラウド同期：接続設定済み' : 'ローカル・JSONモード（クラウド未設定）';
        }
        if (cloudSaveUrlNote) {
          cloudSaveUrlNote.textContent = configured ? '' : '※「GAS連携設定・コード.gs」からURLを設定すると保存できます';
          cloudSaveUrlNote.style.color = '#b45309';
        }
        if (cloudBoardDesc && !configured) {
          cloudBoardDesc.textContent = 'GASのウェブアプリURLが未設定です。上部の「GAS連携設定・コード.gs」からURLを設定してください。';
        }
      }

      function updateCountsUi() {
        if (boardLocalCountEl) boardLocalCountEl.textContent = String(localRoster.length);
        if (boardCloudCountEl) boardCloudCountEl.textContent = String(cloudRoster.length);
        if (boardCountEl) boardCountEl.textContent = String(boardMode === 'cloud' ? cloudRoster.length : localRoster.length);
      }

      function switchSaveMode(mode) {
        saveMode = mode === 'cloud' ? 'cloud' : 'local';
        if (btnSaveModeLocal) {
          btnSaveModeLocal.className = 'mode-btn' + (saveMode === 'local' ? ' active-local' : '');
        }
        if (btnSaveModeCloud) {
          btnSaveModeCloud.className = 'mode-btn' + (saveMode === 'cloud' ? ' active-cloud' : '');
        }
        if (savePanelLocal) savePanelLocal.style.display = saveMode === 'local' ? 'block' : 'none';
        if (savePanelCloud) savePanelCloud.style.display = saveMode === 'cloud' ? 'block' : 'none';
      }

      function switchBoardMode(mode) {
        boardMode = mode === 'cloud' ? 'cloud' : 'local';
        if (btnBoardModeLocal) {
          btnBoardModeLocal.className = 'mode-btn' + (boardMode === 'local' ? ' active-local' : '');
        }
        if (btnBoardModeCloud) {
          btnBoardModeCloud.className = 'mode-btn' + (boardMode === 'cloud' ? ' active-cloud' : '');
        }
        if (boardPanelLocal) boardPanelLocal.style.display = boardMode === 'local' ? 'block' : 'none';
        if (boardPanelCloud) boardPanelCloud.style.display = boardMode === 'cloud' ? 'block' : 'none';
        gradeFilter = 'all';
        titleFilter = 'all';
        document.querySelectorAll('.grade-chip').forEach(function(b) {
          b.classList.toggle('active', b.getAttribute('data-grade') === 'all');
        });
        renderBoard();
        if (boardMode === 'cloud' && String(clubPasscode || '').trim() && (getActiveGasUrl() || hasPerSchoolUrlMapping()) && cloudRoster.length === 0) {
          fetchCloudRoster(true);
        }
      }

      if (btnSaveModeLocal) btnSaveModeLocal.addEventListener('click', function() { switchSaveMode('local'); });
      if (btnSaveModeCloud) btnSaveModeCloud.addEventListener('click', function() { switchSaveMode('cloud'); });
      if (btnBoardModeLocal) btnBoardModeLocal.addEventListener('click', function() { switchBoardMode('local'); });
      if (btnBoardModeCloud) btnBoardModeCloud.addEventListener('click', function() { switchBoardMode('cloud'); });

      function syncPasscodeUi() {
        var hasStored = false;
        try { hasStored = Boolean(localStorage.getItem('${v}')); } catch(e) {}
        if (elPasscode && elPasscode.value !== clubPasscode) elPasscode.value = clubPasscode;
        if (elBoardPasscode && elBoardPasscode.value !== clubPasscode) elBoardPasscode.value = clubPasscode;
        if (btnForgetPass) btnForgetPass.style.display = hasStored ? 'inline' : 'none';
        if (btnBoardForgetPass) btnBoardForgetPass.style.display = hasStored ? 'inline-flex' : 'none';
        if (saveSchoolBanner) saveSchoolBanner.style.display = (hasStored && connectedSchoolLabel) ? 'flex' : 'none';
        if (saveSchoolLabelEl) saveSchoolLabelEl.textContent = connectedSchoolLabel || '';
        if (boardSchoolBadgeEl) {
          boardSchoolBadgeEl.style.display = (hasStored && connectedSchoolLabel) ? 'inline-block' : 'none';
          boardSchoolBadgeEl.textContent = connectedSchoolLabel ? ('接続先：' + connectedSchoolLabel) : '';
        }
        if (boardPassChangedNote) {
          var changed = Boolean(verifiedPasscode) && String(clubPasscode || '').trim() !== verifiedPasscode;
          boardPassChangedNote.style.display = changed ? 'block' : 'none';
        }
      }

      if (elEditKey) {
        elEditKey.value = editKey;
        elEditKey.addEventListener('input', function(e) {
          editKey = e.target.value.replace(/[^0-9]/g, '').slice(0, 4);
          e.target.value = editKey;
          try { localStorage.setItem('${S}', editKey); } catch(err) {}
        });
      }
      if (elPasscode) {
        elPasscode.addEventListener('input', function(e) {
          clubPasscode = e.target.value;
          if (elBoardPasscode) elBoardPasscode.value = clubPasscode;
          syncPasscodeUi();
        });
      }
      if (elBoardPasscode) {
        elBoardPasscode.addEventListener('input', function(e) {
          clubPasscode = e.target.value;
          if (elPasscode) elPasscode.value = clubPasscode;
          syncPasscodeUi();
        });
      }
      function handleForgetPassClick() {
        clearCloudSession(true);
        showToast('ok', 'パスコードと接続先キャッシュを解除しました。別校のパスコードを入力できます。');
      }
      if (btnForgetPass) btnForgetPass.addEventListener('click', handleForgetPassClick);
      if (btnSaveForgetPass) btnSaveForgetPass.addEventListener('click', handleForgetPassClick);
      if (btnBoardForgetPass) btnBoardForgetPass.addEventListener('click', handleForgetPassClick);

      if (btnCloudSave) {
        btnCloudSave.addEventListener('click', function() {
          var pass = String(clubPasscode || '').trim();
          if (!pass) {
            showToast('err', '「自校専用のパスコード」を入力してください。');
            return;
          }
          var url = resolveGasUrlForPasscode(pass);
          if (!url || !isValidGasUrl(url)) {
            if (hasPerSchoolUrlMapping()) {
              clearCloudSession(false);
              showToast('err', '入力されたパスコードに対応する接続先が見つかりません。自校専用のパスコードを確認してください。');
            } else {
              showToast('err', 'GASのウェブアプリURLが未設定です。「GAS連携設定・コード.gs」からURLを設定してください。');
            }
            return;
          }
          var author = String(mySheet.authorName || '').trim();
          if (!author) {
            showToast('err', '「学年＋活動名（例：1年_ハル）」を入力してください。本名は使わないでください。');
            return;
          }
          var key = String(editKey || '').trim();
          if (!/^\\d{4}$/.test(key)) {
            showToast('err', '上書き防止用の「4桁編集キー」を半角数字4桁（例：1234）で入力してください。');
            return;
          }
          btnCloudSave.disabled = true;
          btnCloudSave.textContent = 'クラウド送信中...';
          var st = getStats(mySheet.completedPillars);
          var payload = {
            id: mySheet.id,
            passcode: pass,
            authorName: author,
            editKey: key,
            mainTitle: String(mySheet.mainTitle || '').trim(),
            deadline: String(mySheet.deadline || '').trim(),
            centerGoal: mySheet.centerGoal,
            pillars: mySheet.pillars,
            completedPillars: mySheet.completedPillars,
            actions: mySheet.actions,
            completedCount: st.completed + '/' + st.total,
            achievementRate: st.percent,
            updatedAt: new Date().toISOString().slice(0, 10)
          };
          fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
          })
          .then(function(res) { return res.json(); })
          .then(function(json) {
            if (!json || !json.ok) {
              if (json && (json.code === 'PASSCODE_INVALID' || json.code === 'SPREADSHEET_NOT_CONFIGURED')) {
                clearCloudSession(false);
              }
              showToast('err', (json && json.error) || 'クラウド保存に失敗しました。');
              return;
            }
            if (verifiedPasscode && verifiedPasscode !== pass) {
              cloudRoster = [];
              saveCloudRoster();
            }
            persistPasscode(pass, json.schoolLabel || '');
            if (json.updatedAt) {
              mySheet.updatedAt = String(json.updatedAt);
              saveMySheet();
            }
            showToast('ok', json.message || ('「' + author + '」の目標をクラウドに保存しました。'));
          })
          .catch(function() {
            showToast('err', '通信エラーまたはオフラインのため送信できませんでした。JSON保存や印刷はそのまま利用できます。');
          })
          .finally(function() {
            btnCloudSave.disabled = false;
            btnCloudSave.textContent = 'クラウドに保存する';
          });
        });
      }

      function fetchCloudRoster(silent) {
        var pass = String(clubPasscode || '').trim();
        if (!pass) {
          if (!silent) showToast('err', 'クラウドと同期するには「自校専用のパスコード」を入力してください。');
          return;
        }
        var url = resolveGasUrlForPasscode(pass);
        if (!url || !isValidGasUrl(url)) {
          if (hasPerSchoolUrlMapping()) {
            clearCloudSession(false);
            if (!silent) showToast('err', '入力されたパスコードに対応する接続先が見つかりません。自校専用のパスコードを確認してください。');
          } else if (!silent) {
            showToast('err', 'GASのウェブアプリURLが未設定のため、クラウドと同期できません。');
          }
          return;
        }
        if (btnCloudReload) {
          btnCloudReload.disabled = true;
          btnCloudReload.textContent = '同期中...';
        }
        var sep = url.indexOf('?') !== -1 ? '&' : '?';
        var reqUrl = url + sep + 'action=list&passcode=' + encodeURIComponent(pass) + '&_ts=' + Date.now();
        fetch(reqUrl, { method: 'GET' })
          .then(function(res) { return res.json(); })
          .then(function(json) {
            if (!json || !json.ok) {
              if (json && (json.code === 'PASSCODE_INVALID' || json.code === 'SPREADSHEET_NOT_CONFIGURED')) {
                clearCloudSession(false);
              }
              showToast('err', (json && json.error) || 'クラウドデータの取得に失敗しました。');
              return;
            }
            var label = json.schoolLabel ? String(json.schoolLabel) : '';
            persistPasscode(pass, label);
            cloudRoster = Array.isArray(json.sheets)
              ? json.sheets.map(function(item) {
                  var n = normSheet(item);
                  n.isCloud = true;
                  n.isSample = false;
                  return n;
                })
              : [];
            saveCloudRoster();
            renderBoard();
            if (cloudBoardDesc && json.syncedAt) {
              cloudBoardDesc.textContent = (label ? '【' + label + '】と' : 'クラウド') + '同期済み（最終取得：' + json.syncedAt + '）';
            }
            if (!silent) showToast('ok', (label ? '【' + label + '】から' : 'クラウドから') + cloudRoster.length + '名分の最新データを取得しました。');
          })
          .catch(function() {
            if (!silent) showToast('err', '通信エラーまたはオフラインのためクラウドデータを取得できませんでした。');
          })
          .finally(function() {
            if (btnCloudReload) {
              btnCloudReload.disabled = false;
              btnCloudReload.textContent = '同期を更新';
            }
          });
      }

      if (btnCloudReload) {
        btnCloudReload.addEventListener('click', function() { fetchCloudRoster(false); });
      }

      function renderEditorMeta() {
        if (elAuthor) elAuthor.value = mySheet.authorName;
        if (elTitle) elTitle.value = mySheet.mainTitle;
        if (elDeadline) elDeadline.value = mySheet.deadline;
      }

      function renderEditorProgress() {
        var st = getStats(mySheet.completedPillars);
        if (elProgTxt) elProgTxt.textContent = st.completed + '/' + st.total + ' 達成 - ' + st.percent + '%';
        if (elProgBar) elProgBar.style.width = st.percent + '%';
      }

      function renderEditorDetail() {
        if (elDetKicker) elDetKicker.textContent = '要素 ' + (selectedPillar + 1) + ' の具体アクション';
        if (elDetTitle) elDetTitle.textContent = mySheet.pillars[selectedPillar] || ('要素 ' + (selectedPillar + 1));
        var done = Boolean(mySheet.completedPillars[selectedPillar]);
        if (elDetToggle) {
          elDetToggle.textContent = done ? '☑ 達成済み' : '☐ 達成にする';
          elDetToggle.style.background = done ? '#059669' : '#f8fafc';
          elDetToggle.style.color = done ? '#fff' : '#0f172a';
        }
        var arr = mySheet.actions[selectedPillar] || ['', '', ''];
        for (var i = 0; i < 3; i++) {
          if (elActs[i]) elActs[i].value = arr[i] || '';
        }
      }

      function renderEditorGrid() {
        if (!elGrid) return;
        elGrid.innerHTML = '';
        for (var cellIdx = 0; cellIdx < 9; cellIdx++) {
          if (cellIdx === 4) {
            var centerDiv = document.createElement('div');
            centerDiv.className = 'mandala-cell mandala-center';
            var cLabel = document.createElement('span');
            cLabel.style.cssText = 'font-size:11px;color:#67e8f9;font-weight:700;';
            cLabel.textContent = '大目標（核）';
            var cTa = document.createElement('textarea');
            cTa.rows = 3;
            cTa.style.textAlign = 'center';
            cTa.value = mySheet.centerGoal;
            cTa.addEventListener('input', function(e) {
              mySheet.centerGoal = e.target.value;
              saveMySheet();
            });
            centerDiv.appendChild(cLabel);
            centerDiv.appendChild(cTa);
            elGrid.appendChild(centerDiv);
            continue;
          }
          (function(pIdx) {
            var isSel = selectedPillar === pIdx;
            var isDone = Boolean(mySheet.completedPillars[pIdx]);
            var cell = document.createElement('div');
            cell.className = 'mandala-cell' + (isDone ? ' done' : '') + (isSel ? ' selected' : '');
            cell.addEventListener('click', function() {
              selectedPillar = pIdx;
              renderEditorGrid();
              renderEditorDetail();
            });
            var top = document.createElement('div');
            top.className = 'cell-top';
            var numSpan = document.createElement('span');
            numSpan.className = 'mono';
            numSpan.textContent = '要素' + (pIdx + 1);
            var chkBtn = document.createElement('button');
            chkBtn.type = 'button';
            chkBtn.className = 'cell-check-btn no-print' + (isDone ? ' done' : '');
            chkBtn.textContent = isDone ? '☑ 達成' : '☐ 未達';
            chkBtn.addEventListener('click', function(ev) {
              ev.stopPropagation();
              mySheet.completedPillars[pIdx] = !mySheet.completedPillars[pIdx];
              saveMySheet();
              renderEditorProgress();
              renderEditorGrid();
              renderEditorDetail();
            });
            top.appendChild(numSpan);
            top.appendChild(chkBtn);

            var ta = document.createElement('textarea');
            ta.rows = 2;
            ta.value = mySheet.pillars[pIdx] || '';
            ta.addEventListener('focus', function() {
              if (selectedPillar !== pIdx) {
                selectedPillar = pIdx;
                renderEditorDetail();
              }
            });
            ta.addEventListener('input', function(ev) {
              mySheet.pillars[pIdx] = ev.target.value;
              saveMySheet();
              if (selectedPillar === pIdx) renderEditorDetail();
            });

            var foot = document.createElement('span');
            foot.style.cssText = 'font-size:11px;color:' + (isDone ? '#065f46' : '#0891b2') + ';font-weight:600;';
            foot.textContent = isSel ? '編集中' : '詳細を見る';

            cell.appendChild(top);
            cell.appendChild(ta);
            cell.appendChild(foot);
            elGrid.appendChild(cell);
          })(GRID_MAP[cellIdx]);
        }
      }

      if (elAuthor) elAuthor.addEventListener('input', function(e) { mySheet.authorName = e.target.value; saveMySheet(); });
      if (elTitle) elTitle.addEventListener('input', function(e) { mySheet.mainTitle = e.target.value; saveMySheet(); });
      if (elDeadline) elDeadline.addEventListener('input', function(e) { mySheet.deadline = e.target.value; saveMySheet(); });
      if (elDetToggle) elDetToggle.addEventListener('click', function() {
        mySheet.completedPillars[selectedPillar] = !mySheet.completedPillars[selectedPillar];
        saveMySheet();
        renderEditorProgress();
        renderEditorGrid();
        renderEditorDetail();
      });
      elActs.forEach(function(inp, aIdx) {
        if (!inp) return;
        inp.addEventListener('input', function(e) {
          if (!mySheet.actions[selectedPillar]) mySheet.actions[selectedPillar] = ['', '', ''];
          mySheet.actions[selectedPillar][aIdx] = e.target.value;
          saveMySheet();
        });
      });

      document.getElementById('btn-export-json').addEventListener('click', function() { downloadJson(mySheet); });
      document.getElementById('btn-import-json').addEventListener('click', function() { document.getElementById('input-import-json').click(); });
      document.getElementById('input-import-json').addEventListener('change', function(e) {
        var f = e.target.files && e.target.files[0];
        e.target.value = '';
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function() {
          try {
            var parsed = JSON.parse(String(reader.result || ''));
            if (!parsed || !Array.isArray(parsed.pillars)) throw new Error('bad');
            mySheet = normSheet(parsed);
            mySheet.isSample = false;
            saveMySheet();
            renderEditorMeta();
            renderEditorProgress();
            renderEditorGrid();
            renderEditorDetail();
            showToast('ok', '「' + (mySheet.authorName || f.name) + '」を読み込みました。');
          } catch(err) {
            showToast('err', 'JSONファイルの形式が正しくありません。');
          }
        };
        reader.readAsText(f);
      });
      document.getElementById('btn-print-poster').addEventListener('click', function() { printPoster(mySheet); });
      document.getElementById('btn-preset-0').addEventListener('click', function() {
        var p = MANDALA_PRESETS[0];
        mySheet.centerGoal = p.centerGoal; mySheet.pillars = p.pillars.slice(); mySheet.completedPillars = [false,false,false,false,false,false,false,false]; mySheet.actions = cloneObj(p.actions);
        saveMySheet(); renderEditorProgress(); renderEditorGrid(); renderEditorDetail();
      });
      document.getElementById('btn-preset-1').addEventListener('click', function() {
        var p = MANDALA_PRESETS[1];
        mySheet.centerGoal = p.centerGoal; mySheet.pillars = p.pillars.slice(); mySheet.completedPillars = [false,false,false,false,false,false,false,false]; mySheet.actions = cloneObj(p.actions);
        saveMySheet(); renderEditorProgress(); renderEditorGrid(); renderEditorDetail();
      });
      document.getElementById('btn-clear-mandala').addEventListener('click', function() {
        mySheet = normSheet({ id: 'my-sheet-' + Date.now(), centerGoal: '自分の大目標を入力', pillars: ['要素 1','要素 2','要素 3','要素 4','要素 5','要素 6','要素 7','要素 8'], completedPillars: [false,false,false,false,false,false,false,false], actions: {} });
        saveMySheet(); renderEditorMeta(); renderEditorProgress(); renderEditorGrid(); renderEditorDetail();
      });

      /* Tab Switching & Board Logic */
      var tabEditorBtn = document.getElementById('tab-btn-editor');
      var tabBoardBtn = document.getElementById('tab-btn-board');
      var panelEditor = document.getElementById('panel-editor');
      var panelBoard = document.getElementById('panel-board');
      var boardCountEl = document.getElementById('board-count');
      var boardCardsEl = document.getElementById('board-cards');
      var sampleToggleBtn = document.getElementById('btn-sample-toggle');

      function switchTab(mode) {
        if (mode === 'editor') {
          tabEditorBtn.classList.add('active');
          tabBoardBtn.classList.remove('active');
          panelEditor.style.display = 'block';
          panelBoard.style.display = 'none';
        } else {
          tabBoardBtn.classList.add('active');
          tabEditorBtn.classList.remove('active');
          panelBoard.style.display = 'block';
          panelEditor.style.display = 'none';
          renderBoard();
          if (boardMode === 'cloud' && String(clubPasscode || '').trim() && (getActiveGasUrl() || hasPerSchoolUrlMapping())) {
            fetchCloudRoster(true);
          }
        }
      }
      tabEditorBtn.addEventListener('click', function() { switchTab('editor'); });
      tabBoardBtn.addEventListener('click', function() { switchTab('board'); });

      var titleSelectEl = document.getElementById('board-title-select');
      var filterCountEl = document.getElementById('board-filter-count');
      document.querySelectorAll('.grade-chip').forEach(function(btn) {
        btn.addEventListener('click', function() {
          document.querySelectorAll('.grade-chip').forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          gradeFilter = btn.getAttribute('data-grade') || 'all';
          renderBoard();
        });
      });
      if (titleSelectEl) {
        titleSelectEl.addEventListener('change', function(e) {
          titleFilter = e.target.value || 'all';
          renderBoard();
        });
      }

      document.getElementById('btn-push-board').addEventListener('click', function() {
        var snap = normSheet(mySheet);
        if (!snap.authorName.trim()) snap.authorName = '自分の目標シート';
        if (!snap.mainTitle.trim()) snap.mainTitle = 'タイトル未設定';
        if (!snap.deadline.trim()) snap.deadline = '期限未設定';
        snap.isSample = false;
        snap.isCloud = false;
        localRoster = localRoster.filter(function(s) { return s.id !== snap.id; });
        localRoster.unshift(snap);
        saveLocalRoster();
        boardMode = 'local';
        switchBoardMode('local');
        switchTab('board');
        showToast('ok', '「' + snap.authorName + '」をローカル一覧へ保存しました。');
      });

      function renderBoard() {
        var currentRoster = boardMode === 'cloud' ? cloudRoster : localRoster;
        updateCountsUi();
        var hasSample = localRoster.some(function(s) { return s.isSample; });
        if (sampleToggleBtn) sampleToggleBtn.textContent = hasSample ? 'サンプルをクリア' : 'サンプルを再表示';

        if (titleSelectEl) {
          var seenTitles = {};
          var opts = '<option value="all">すべてのタイトル</option>';
          currentRoster.forEach(function(s) {
            var t = String(s.mainTitle || '').trim();
            if (t && !seenTitles[t]) {
              seenTitles[t] = true;
              opts += '<option value="' + esc(t) + '">' + esc(t) + '</option>';
            }
          });
          titleSelectEl.innerHTML = opts;
          titleSelectEl.value = seenTitles[titleFilter] ? titleFilter : 'all';
          titleFilter = titleSelectEl.value;
        }

        var filtered = currentRoster.filter(function(sheet) {
          if (gradeFilter !== 'all' && extractGrade(sheet.authorName) !== gradeFilter) return false;
          if (titleFilter !== 'all' && String(sheet.mainTitle || '').trim() !== titleFilter) return false;
          return true;
        });

        if (filterCountEl) filterCountEl.textContent = '表示 ' + filtered.length + ' / ' + currentRoster.length + '件';
        if (!boardCardsEl) return;
        boardCardsEl.innerHTML = '';
        if (filtered.length === 0) {
          var emptyMsg = boardMode === 'cloud'
            ? (currentRoster.length === 0
                ? 'クラウド一覧にデータがありません。上の枠に「部内共通パスコード」を入力し、「同期を更新」を押してください。'
                : '絞り込み条件に一致するクラウドシートがありません。')
            : (currentRoster.length === 0
                ? 'ローカル一覧にシートがありません。「JSONファイルをインポート」または作成画面の「ローカル一覧へ保存」から追加してください。'
                : '絞り込み条件に一致するローカルシートがありません。');
          boardCardsEl.innerHTML = '<div class="subcard" style="grid-column:1/-1;text-align:center;">' + emptyMsg + '</div>';
          return;
        }
        filtered.forEach(function(sheet) {
          var st = getStats(sheet.completedPillars);
          var card = document.createElement('div');
          card.className = 'board-card';
          card.addEventListener('click', function() { openModal(boardMode, sheet.id); });

          var miniHtml = '';
          for (var i = 0; i < 9; i++) {
            if (i === 4) miniHtml += '<div class="mini-sq center"></div>';
            else {
              var pIdx = GRID_MAP[i];
              miniHtml += '<div class="mini-sq' + (sheet.completedPillars[pIdx] ? ' done' : '') + '"></div>';
            }
          }

          var badgeSuffix = boardMode === 'cloud' ? ' · <span style="color:#059669;">クラウド</span>' : (sheet.isSample ? ' · サンプル' : ' · ローカル');
          card.innerHTML = ''
            + '<div>'
            + '  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">'
            + '    <div style="min-width:0;">'
            + '      <div style="font-size:12px;color:#0891b2;font-weight:600;">' + esc(sheet.mainTitle || 'タイトル未設定') + badgeSuffix + '</div>'
            + '      <div style="font-size:16px;font-weight:700;margin-top:2px;">' + esc(sheet.authorName || '名前未設定') + '</div>'
            + '      <div style="font-size:12px;color:#64748b;">目標期限：' + esc(sheet.deadline || '未設定') + '</div>'
            + '    </div>'
            + '    <button type="button" class="btn-secondary no-print card-del-btn" style="padding:4px 8px;min-height:28px;">削除</button>'
            + '  </div>'
            + '  <div style="display:flex;align-items:center;gap:12px;background:#f8fafc;border:1px solid #f1f5f9;border-radius:8px;padding:10px;margin-top:12px;">'
            + '    <div class="minimap">' + miniHtml + '</div>'
            + '    <div style="min-width:0;flex:1;">'
            + '      <div style="font-size:11px;color:#64748b;">中心の大目標</div>'
            + '      <div style="font-size:13px;font-weight:700;white-space:pre-line;line-height:1.3;">' + esc(sheet.centerGoal) + '</div>'
            + '    </div>'
            + '  </div>'
            + '</div>'
            + '<div>'
            + '  <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;">'
            + '    <span class="mono" style="color:#059669;">' + st.completed + '/' + st.total + ' 達成 - ' + st.percent + '%</span>'
            + '    <span style="color:#0891b2;">詳細・印刷</span>'
            + '  </div>'
            + '  <div class="m-bar-bg"><div class="m-bar-fill" style="width:' + st.percent + '%;"></div></div>'
            + '</div>';

          card.querySelector('.card-del-btn').addEventListener('click', function(ev) {
            ev.stopPropagation();
            if (boardMode === 'cloud') {
              cloudRoster = cloudRoster.filter(function(x) { return x.id !== sheet.id; });
              saveCloudRoster();
            } else {
              localRoster = localRoster.filter(function(x) { return x.id !== sheet.id; });
              saveLocalRoster();
            }
            renderBoard();
          });
          boardCardsEl.appendChild(card);
        });
      }

      function processBatchFiles(files) {
        if (!files || files.length === 0) return;
        var arr = Array.prototype.slice.call(files);
        var doneCount = 0, loaded = 0;
        arr.forEach(function(file) {
          var r = new FileReader();
          r.onload = function() {
            try {
              var parsed = JSON.parse(String(r.result || ''));
              if (parsed && Array.isArray(parsed.pillars)) {
                var norm = normSheet(parsed, 'imp-' + Date.now() + '-' + Math.random().toString(36).slice(2,6));
                if (!norm.authorName) norm.authorName = file.name.replace(/\\.json$/i, '');
                norm.isSample = false;
                norm.isCloud = false;
                localRoster = localRoster.filter(function(x) { return x.id !== norm.id; });
                localRoster.push(norm);
                loaded++;
              }
            } catch(e) {}
            doneCount++;
            if (doneCount === arr.length) {
              saveLocalRoster();
              renderBoard();
              if (loaded > 0) showToast('ok', loaded + '名分のJSONファイルをローカル一覧に読み込みました。');
              else showToast('err', '読み込める目標データ（JSON）が見つかりませんでした。');
            }
          };
          r.readAsText(file);
        });
      }

      document.getElementById('btn-batch-import').addEventListener('click', function() { document.getElementById('input-batch-import').click(); });
      document.getElementById('input-batch-import').addEventListener('change', function(e) {
        processBatchFiles(e.target.files);
        e.target.value = '';
      });
      var dropzone = document.getElementById('board-dropzone');
      if (dropzone) {
        dropzone.addEventListener('dragover', function(e) { e.preventDefault(); dropzone.classList.add('drag'); });
        dropzone.addEventListener('dragleave', function() { dropzone.classList.remove('drag'); });
        dropzone.addEventListener('drop', function(e) {
          e.preventDefault();
          dropzone.classList.remove('drag');
          processBatchFiles(e.dataTransfer.files);
        });
      }
      if (sampleToggleBtn) {
        sampleToggleBtn.addEventListener('click', function() {
          var hasSample = localRoster.some(function(s) { return s.isSample; });
          if (hasSample) {
            localRoster = localRoster.filter(function(s) { return !s.isSample; });
            showToast('ok', 'サンプルデータをクリアしました。');
          } else {
            var nonSamples = localRoster.filter(function(s) { return !s.isSample; });
            localRoster = MANDALA_SAMPLES.map(function(s) { return normSheet(s, s.id); }).concat(nonSamples);
            showToast('ok', 'サンプルデータを再表示しました。');
          }
          saveLocalRoster();
          renderBoard();
        });
      }

      var modalEl = document.getElementById('m-modal');
      var modalBoxEl = document.getElementById('m-modal-box');
      if (modalEl) {
        modalEl.addEventListener('click', function(e) {
          if (e.target === modalEl) { modalSheetId = null; modalEl.classList.remove('open'); }
        });
      }
      function openModal(mode, id) {
        modalMode = mode === 'cloud' ? 'cloud' : 'local';
        modalSheetId = id;
        modalPillar = 0;
        renderModal();
        if (modalEl) modalEl.classList.add('open');
      }
      function renderModal() {
        if (!modalBoxEl || !modalSheetId) return;
        var listRef = modalMode === 'cloud' ? cloudRoster : localRoster;
        var sheet = listRef.filter(function(s) { return s.id === modalSheetId; })[0];
        if (!sheet) return;
        var st = getStats(sheet.completedPillars);
        var gridHtml = '';
        for (var i = 0; i < 9; i++) {
          if (i === 4) {
            gridHtml += '<div class="mandala-cell mandala-center" style="justify-content:center;text-align:center;">'
              + '<div style="font-size:10px;color:#67e8f9;">大目標</div>'
              + '<div style="font-size:13px;font-weight:700;margin-top:4px;white-space:pre-line;">' + esc(sheet.centerGoal) + '</div>'
              + '</div>';
          } else {
            var pIdx = GRID_MAP[i];
            var done = Boolean(sheet.completedPillars[pIdx]);
            var sel = modalPillar === pIdx;
            gridHtml += '<div class="mandala-cell' + (done ? ' done' : '') + (sel ? ' selected' : '') + '" data-mpidx="' + pIdx + '">'
              + '<div class="cell-top"><span class="mono">要素' + (pIdx + 1) + '</span>'
              + '<button type="button" class="cell-check-btn' + (done ? ' done' : '') + '" data-mtoggle="' + pIdx + '">' + (done ? '☑ 達成' : '☐ 未達') + '</button></div>'
              + '<div style="font-size:13px;font-weight:700;margin-top:4px;">' + esc(sheet.pillars[pIdx]) + '</div>'
              + '<div style="font-size:11px;color:#0891b2;">' + (sel ? '表示中' : '詳細') + '</div>'
              + '</div>';
          }
        }
        var acts = sheet.actions[modalPillar] || ['', '', ''];
        modalBoxEl.innerHTML = ''
          + '<div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid #e2e8f0;padding-bottom:12px;">'
          + '  <div>'
          + '    <div style="font-size:12px;color:#0891b2;font-weight:600;">' + esc(sheet.mainTitle || 'タイトル未設定') + ' · 期限：' + esc(sheet.deadline || '未設定') + '</div>'
          + '    <h3 style="margin:4px 0 0;font-size:19px;">' + esc(sheet.authorName || '名前未設定') + ' の目標マンダラチャート</h3>'
          + '  </div>'
          + '  <button type="button" class="btn-secondary" id="modal-close-btn">閉じる</button>'
          + '</div>'
          + '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-top:14px;">'
          + '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">'
          + '    <strong class="mono" style="color:#059669;">現在の達成率：' + st.completed + '/' + st.total + ' 達成 - ' + st.percent + '%</strong>'
          + '    <div style="display:flex;gap:8px;flex-wrap:wrap;">'
          + '      <button type="button" class="btn-primary" id="modal-print-btn">このシートを掲示用に印刷（PDF保存）</button>'
          + '      <button type="button" class="btn-secondary" id="modal-json-btn">JSON保存</button>'
          + '      <button type="button" class="btn-secondary" id="modal-load-btn">編集画面に読み込む</button>'
          + '    </div>'
          + '  </div>'
          + '  <div class="m-bar-bg"><div class="m-bar-fill" style="width:' + st.percent + '%;"></div></div>'
          + '</div>'
          + '<div class="m-workspace">'
          + '  <div class="mandala-grid">' + gridHtml + '</div>'
          + '  <div class="m-detail-panel">'
          + '    <div class="mono" style="font-size:12px;color:#0891b2;font-weight:700;">要素 ' + (modalPillar + 1) + ' の行動アクション</div>'
          + '    <h4 style="margin:4px 0 10px;">' + esc(sheet.pillars[modalPillar]) + '</h4>'
          + '    <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;">'
          + '      <div class="subcard" style="margin:0;padding:10px;">1. ' + esc(acts[0] || '（未記入）') + '</div>'
          + '      <div class="subcard" style="margin:0;padding:10px;">2. ' + esc(acts[1] || '（未記入）') + '</div>'
          + '      <div class="subcard" style="margin:0;padding:10px;">3. ' + esc(acts[2] || '（未記入）') + '</div>'
          + '    </div>'
          + '  </div>'
          + '</div>';

        document.getElementById('modal-close-btn').addEventListener('click', function() { modalSheetId = null; modalEl.classList.remove('open'); });
        document.getElementById('modal-print-btn').addEventListener('click', function() { printPoster(sheet); });
        document.getElementById('modal-json-btn').addEventListener('click', function() { downloadJson(sheet); });
        document.getElementById('modal-load-btn').addEventListener('click', function() {
          mySheet = normSheet(sheet);
          saveMySheet();
          switchSaveMode(modalMode === 'cloud' ? 'cloud' : 'local');
          renderEditorMeta(); renderEditorProgress(); renderEditorGrid(); renderEditorDetail();
          modalSheetId = null; modalEl.classList.remove('open');
          switchTab('editor');
          showToast('ok', '「' + sheet.authorName + '」を編集画面へ読み込みました。');
        });
        modalBoxEl.querySelectorAll('[data-mpidx]').forEach(function(el) {
          el.addEventListener('click', function() {
            modalPillar = Number(el.getAttribute('data-mpidx'));
            renderModal();
          });
        });
        modalBoxEl.querySelectorAll('[data-mtoggle]').forEach(function(btn) {
          btn.addEventListener('click', function(ev) {
            ev.stopPropagation();
            var idx = Number(btn.getAttribute('data-mtoggle'));
            sheet.completedPillars[idx] = !sheet.completedPillars[idx];
            if (modalMode === 'cloud') saveCloudRoster();
            else saveLocalRoster();
            renderModal();
            renderBoard();
          });
        });
      }

      /* GAS Setup Modal */
      var gasModalEl = document.getElementById('gas-guide-modal');
      var gasBoxEl = document.getElementById('gas-guide-box');
      var btnOpenGasGuide = document.getElementById('btn-open-gas-guide');
      if (gasModalEl) {
        gasModalEl.addEventListener('click', function(e) {
          if (e.target === gasModalEl) gasModalEl.classList.remove('open');
        });
      }
      function renderGasGuideModal() {
        if (!gasBoxEl) return;
        var savedCustomUrl = '';
        try { savedCustomUrl = localStorage.getItem('${_}') || ''; } catch(e) {}
        var stepsHtml = GAS_SETUP_STEPS.map(function(st) {
          return '<div class="subcard" style="margin-bottom:8px;padding:10px 12px;">'
            + '<div style="font-weight:700;font-size:13px;"><span class="mono" style="color:#0891b2;">STEP ' + esc(st.step) + '.</span> ' + esc(st.title) + '</div>'
            + '<div style="font-size:12.5px;color:#475569;margin-top:4px;">' + esc(st.detail) + '</div>'
            + '</div>';
        }).join('');
        var urlSection = (GAS_WEB_APP_URL || '').trim()
          ? '<div class="tip">HTML内の定数 <code>GAS_WEB_APP_URL</code> にURLが設定されています。</div>'
          : '<div style="background:#ecfeff;border:1px solid #a5f3fc;border-radius:10px;padding:12px;margin-bottom:14px;">'
            + '<label class="m-label" for="gas-url-override">ウェブアプリURL設定（HTML内の GAS_WEB_APP_URL に貼るか、ここから保存）</label>'
            + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">'
            + '<input class="m-input" id="gas-url-override" style="flex:1;min-width:220px;" value="' + esc(savedCustomUrl) + '" placeholder="https://script.google.com/macros/s/.../exec" />'
            + '<button type="button" class="btn-primary" id="btn-save-gas-url">URLを保存</button>'
            + '</div></div>';
        gasBoxEl.innerHTML = ''
          + '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:10px;margin-bottom:14px;">'
          + '  <h3 style="margin:0;">Googleスプレッドシート連携（GAS設定手順 ＆ コード.gs）</h3>'
          + '  <button type="button" class="btn-secondary" id="gas-close-btn">閉じる</button>'
          + '</div>'
          + urlSection
          + '<h4 style="margin:0 0 8px;">複数校分離の導入手順（' + GAS_SETUP_STEPS.length + 'ステップ）</h4>' + stepsHtml
          + '<div style="display:flex;justify-content:space-between;align-items:center;margin:14px 0 6px;flex-wrap:wrap;gap:8px;">'
          + '  <h4 style="margin:0;">GAS用ソースコード（コード.gs）</h4>'
          + '  <div style="display:flex;gap:8px;">'
          + '    <button type="button" class="btn-dark" id="btn-copy-gas-gs">コードをコピー</button>'
          + '    <button type="button" class="btn-secondary" id="btn-dl-gas-gs">コード.gs 保存</button>'
          + '  </div>'
          + '</div>'
          + '<pre class="gas-pre">' + esc(GAS_CODE_GS) + '</pre>';
        document.getElementById('gas-close-btn').addEventListener('click', function() { gasModalEl.classList.remove('open'); });
        var saveUrlBtn = document.getElementById('btn-save-gas-url');
        if (saveUrlBtn) {
          saveUrlBtn.addEventListener('click', function() {
            var val = (document.getElementById('gas-url-override').value || '').trim();
            if (val && !isValidGasUrl(val)) {
              showToast('err', 'https:// から始まるGASウェブアプリURLを入力してください。');
              return;
            }
            try {
              if (val) localStorage.setItem('${_}', val);
              else localStorage.removeItem('${_}');
            } catch(e) {}
            syncCloudStatusUi();
            gasModalEl.classList.remove('open');
            showToast('ok', val ? 'GASウェブアプリURLを保存しました。' : 'GAS URL設定をクリアしました。');
          });
        }
        document.getElementById('btn-copy-gas-gs').addEventListener('click', function() {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(GAS_CODE_GS).then(function() {
              showToast('ok', 'コード.gs をクリップボードにコピーしました。');
            });
          }
        });
        document.getElementById('btn-dl-gas-gs').addEventListener('click', function() {
          var b = new Blob([GAS_CODE_GS], { type: 'text/plain;charset=utf-8' });
          var u = URL.createObjectURL(b);
          var a = document.createElement('a');
          a.href = u; a.download = 'コード.gs';
          document.body.appendChild(a); a.click(); document.body.removeChild(a);
          URL.revokeObjectURL(u);
        });
      }
      if (btnOpenGasGuide) {
        btnOpenGasGuide.addEventListener('click', function() {
          renderGasGuideModal();
          if (gasModalEl) gasModalEl.classList.add('open');
        });
      }

      syncCloudStatusUi();
      syncPasscodeUi();
      switchSaveMode('local');
      switchBoardMode('local');
      renderEditorMeta();
      renderEditorProgress();
      renderEditorGrid();
      renderEditorDetail();
      updateCountsUi();

      /* ==================== CHECKLIST ==================== */
      var items = DEFAULT_ITEMS.slice();
      var checks = {};
      try {
        var si = JSON.parse(localStorage.getItem('standalone_items_v1') || 'null');
        if (Array.isArray(si) && si.length > 0) items = si;
        checks = JSON.parse(localStorage.getItem('standalone_checks_v1') || '{}');
      } catch(e) {}

      var container = document.getElementById('checklist-container');
      var prog = document.getElementById('check-progress');
      function saveItems() {
        try { localStorage.setItem('standalone_items_v1', JSON.stringify(items)); } catch(e) {}
      }
      function saveChecks() {
        try { localStorage.setItem('standalone_checks_v1', JSON.stringify(checks)); } catch(e) {}
      }
      function updateProg() {
        var total = items.length, done = 0;
        items.forEach(function(it) { if (checks[it.id]) done++; });
        if (prog) prog.textContent = (total ? Math.round((done / total) * 100) : 0) + '% (' + done + '/' + total + ')';
      }
      function renderChecklist() {
        if (!container) return;
        container.innerHTML = '';
        items.forEach(function(it, idx) {
          var wrap = document.createElement('div');
          wrap.className = 'check-item';
          var label = document.createElement('label');
          label.className = 'check-main';
          var cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = !!checks[it.id];
          cb.addEventListener('change', function() {
            checks[it.id] = cb.checked;
            saveChecks();
            updateProg();
          });
          var textWrap = document.createElement('div');
          var title = document.createElement('div');
          title.className = 'check-title';
          title.textContent = '[' + it.category + '] ' + it.label + '（担当：' + it.owner + '）';
          var detail = document.createElement('div');
          detail.className = 'check-detail';
          detail.textContent = it.detail;
          textWrap.appendChild(title);
          textWrap.appendChild(detail);
          label.appendChild(cb);
          label.appendChild(textWrap);

          var actions = document.createElement('div');
          actions.className = 'check-actions';
          var editBtn = document.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'btn-secondary';
          editBtn.textContent = '編集';
          editBtn.addEventListener('click', function() {
            var nextLabel = prompt('確認項目名を入力', it.label);
            if (nextLabel !== null && nextLabel.trim()) {
              it.label = nextLabel.trim();
              var nextOwner = prompt('担当を入力', it.owner);
              if (nextOwner !== null) it.owner = nextOwner.trim() || '未設定';
              var nextDetail = prompt('補足説明を入力', it.detail);
              if (nextDetail !== null) it.detail = nextDetail.trim();
              saveItems();
              renderChecklist();
            }
          });
          var delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'btn-secondary';
          delBtn.textContent = '削除';
          delBtn.addEventListener('click', function() {
            items.splice(idx, 1);
            delete checks[it.id];
            saveItems();
            saveChecks();
            renderChecklist();
          });
          actions.appendChild(editBtn);
          actions.appendChild(delBtn);

          wrap.appendChild(label);
          wrap.appendChild(actions);
          container.appendChild(wrap);
        });
        updateProg();
      }
      renderChecklist();

      var addForm = document.getElementById('add-check-form');
      document.getElementById('btn-toggle-add').addEventListener('click', function() {
        addForm.classList.toggle('open');
      });
      document.getElementById('btn-save-new').addEventListener('click', function() {
        var lbl = document.getElementById('new-label').value.trim();
        if (!lbl) return;
        items.push({
          id: 'custom-' + Date.now(),
          category: document.getElementById('new-cat').value.trim() || '学校独自の確認項目',
          label: lbl,
          owner: document.getElementById('new-owner').value.trim() || '部長・顧問',
          detail: document.getElementById('new-detail').value.trim() || ''
        });
        document.getElementById('new-label').value = '';
        document.getElementById('new-owner').value = '';
        document.getElementById('new-detail').value = '';
        addForm.classList.remove('open');
        saveItems();
        renderChecklist();
      });
      document.getElementById('btn-reset-checks').addEventListener('click', function() {
        checks = {};
        saveChecks();
        renderChecklist();
      });
      document.getElementById('btn-reset-template').addEventListener('click', function() {
        items = DEFAULT_ITEMS.slice();
        checks = {};
        saveItems();
        saveChecks();
        renderChecklist();
      });

      var memo = document.getElementById('standalone-memo');
      try {
        if (memo) {
          var savedMemo = localStorage.getItem('standalone_memo_v1');
          if (savedMemo !== null) memo.value = savedMemo;
          memo.addEventListener('input', function() {
            localStorage.setItem('standalone_memo_v1', memo.value);
          });
        }
      } catch(e) {}
    })();
  <\/script>
</body>
</html>`}export{E as buildStandaloneHtml,T as downloadStandaloneHtml};