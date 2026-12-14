var e={},t=`hs_esports_gas_url_v1`,n=`hs_esports_club_passcode_v1`,r=`hs_esports_edit_key_v1`,i=`hs_esports_school_label_v1`,a=(t,n=``)=>{let r=t.trim();if(r&&Object.prototype.hasOwnProperty.call(e,r)){let t=(e[r]||``).trim();if(t)return t}return(n||``).trim()},o=`/**
 * 高校eスポーツ部 活動・運営マニュアル（第6章 マンダラチャート）
 * 複数校分離対応・クラウド同期用 Google Apps Script (コード.gs)
 *
 * 【マルチスクール分離＆セキュリティ方針】
 * - 各校専用の「パスコード」と「スプレッドシートID」を SCHOOL_CONFIG で1対1に紐づけます。
 * - リクエスト内の passcode に一致する学校のスプレッドシートのみを
 *   SpreadsheetApp.openById(spreadsheetId) で開き、他校データの参照・混入を完全に防ぎます。
 * - メールアドレス・本名などの個人情報は一切収集しません（「学年＋活動名」のみ）。
 * - 各部員の「4桁編集キー」が一致した場合のみ上書き更新を許可し、他人のデータ改変を防ぎます。
 */

// ★1. 学校別パスコード ＆ スプレッドシートID 設定（SCHOOL_CONFIG）
// キーに「各校専用のパスコード」、値に「その学校専用スプレッドシートのID」を設定してください。
// ※ スプレッドシートIDはURLの \`https://docs.google.com/spreadsheets/d/【ここがID】/edit\` の部分です。
// ※ 配布校が増えた場合はここに行を追加し、「デプロイを管理 ＞ 新しいバージョン」で反映してください。
const SCHOOL_CONFIG = {
  "aoba-esports-2026": {
    schoolLabel: "A校 eスポーツ部",
    spreadsheetId: "1AbCdEfGhIjKlMnOpQrStUvWxYz_SCHOOL_A_ID"
  },
  "midori-high-2026": {
    schoolLabel: "B校 eスポーツ部",
    spreadsheetId: "1ZyXwVuTsRqPoNmLkJiHgFeDcBa_SCHOOL_B_ID"
  }
};

// 各校スプレッドシート内に自動作成されるタブ名
const SHEET_NAME = "部員目標データ";

const HEADERS = [
  "更新日時",
  "活動名",
  "編集キー",
  "メインタイトル",
  "目標期限",
  "中心目標",
  "8マスJSONデータ",
  "達成数",
  "達成率(%)",
  "シートJSON全体"
];

/**
 * パスコードを照合し、対応する自校設定のみを返却（不一致・未設定時はエラー）
 */
function resolveSchoolConfig_(passcode) {
  const code = passcode ? String(passcode).trim() : "";
  if (!code || !Object.prototype.hasOwnProperty.call(SCHOOL_CONFIG, code)) {
    return {
      ok: false,
      code: "PASSCODE_INVALID",
      error: "入力されたパスコードに一致する学校が見つかりません。自校専用の正しいパスコードを入力してください。"
    };
  }

  const entry = SCHOOL_CONFIG[code];
  const spreadsheetId = entry && entry.spreadsheetId ? String(entry.spreadsheetId).trim() : "";
  if (
    !spreadsheetId ||
    spreadsheetId.indexOf("SCHOOL_") !== -1 ||
    spreadsheetId.indexOf("貼り付け") !== -1
  ) {
    return {
      ok: false,
      code: "SPREADSHEET_NOT_CONFIGURED",
      error: "このパスコードに対応するスプレッドシートIDが未設定です。管理者側でコード.gsの SCHOOL_CONFIG を設定してください。"
    };
  }

  return {
    ok: true,
    schoolLabel: entry && entry.schoolLabel ? String(entry.schoolLabel).trim() : "自校シート",
    spreadsheetId: spreadsheetId
  };
}

/**
 * 指定された学校IDのスプレッドシートと保存先タブを取得
 * （タブがなければ作成し、1行目にヘッダーを自動生成）
 */
function getOrCreateSheet_(spreadsheetId) {
  const ss = SpreadsheetApp.openById(spreadsheetId);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setValues([HEADERS]);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0f172a");
    headerRange.setFontColor("#ffffff");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 155);
    sheet.setColumnWidth(2, 150);
    sheet.setColumnWidth(3, 95);
    sheet.setColumnWidth(4, 180);
    sheet.setColumnWidth(5, 160);
    sheet.setColumnWidth(6, 220);
    sheet.setColumnWidth(7, 260);
    sheet.setColumnWidth(8, 85);
    sheet.setColumnWidth(9, 95);
    sheet.setColumnWidth(10, 260);
  }

  const maxRows = Math.max(sheet.getMaxRows(), 2);
  sheet.getRange(2, 2, maxRows - 1, 2).setNumberFormat("@");

  return sheet;
}

function createJsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function formatNow_() {
  return Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy-MM-dd HH:mm");
}

function doGet(e) {
  try {
    const passcode = (e && e.parameter && e.parameter.passcode)
      ? String(e.parameter.passcode).trim()
      : "";

    const school = resolveSchoolConfig_(passcode);
    if (!school.ok) {
      return createJsonResponse_({
        ok: false,
        code: school.code,
        error: school.error
      });
    }

    const sheet = getOrCreateSheet_(school.spreadsheetId);
    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return createJsonResponse_({
        ok: true,
        schoolLabel: school.schoolLabel,
        sheets: [],
        syncedAt: formatNow_()
      });
    }

    const values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    const sheets = [];

    for (let i = 0; i < values.length; i++) {
      const row = values[i];
      const updatedAt = row[0] ? String(row[0]) : "";
      const authorName = row[1] ? String(row[1]).trim() : "";
      const mainTitle = row[3] ? String(row[3]) : "";
      const deadline = row[4] ? String(row[4]) : "";
      const centerGoal = row[5] ? String(row[5]) : "";
      const cellsJsonStr = row[6] ? String(row[6]) : "{}";
      const fullJsonStr = row[9] ? String(row[9]) : "";

      if (!authorName) continue;

      let parsedCells = {};
      try {
        parsedCells = JSON.parse(cellsJsonStr);
      } catch (err) {
        parsedCells = {};
      }

      let fullObj = {};
      try {
        if (fullJsonStr) fullObj = JSON.parse(fullJsonStr);
      } catch (err) {
        fullObj = {};
      }

      sheets.push({
        id: fullObj.id || ("cloud-" + authorName),
        authorName: authorName,
        mainTitle: mainTitle,
        deadline: deadline,
        centerGoal: centerGoal,
        pillars: Array.isArray(parsedCells.pillars) ? parsedCells.pillars : (fullObj.pillars || []),
        completedPillars: Array.isArray(parsedCells.completedPillars) ? parsedCells.completedPillars : (fullObj.completedPillars || []),
        actions: parsedCells.actions || fullObj.actions || {},
        updatedAt: updatedAt,
        isSample: false,
        isCloud: true
      });
    }

    sheets.reverse();

    return createJsonResponse_({
      ok: true,
      schoolLabel: school.schoolLabel,
      sheets: sheets,
      syncedAt: formatNow_()
    });
  } catch (err) {
    return createJsonResponse_({
      ok: false,
      code: "SERVER_ERROR",
      error: "一覧データの取得中にエラーが発生しました: " + err.message
    });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse_({
        ok: false,
        code: "BAD_REQUEST",
        error: "送信データが空です。"
      });
    }

    const body = JSON.parse(e.postData.contents);
    const passcode = body.passcode ? String(body.passcode).trim() : "";

    const school = resolveSchoolConfig_(passcode);
    if (!school.ok) {
      return createJsonResponse_({
        ok: false,
        code: school.code,
        error: school.error
      });
    }

    const authorName = body.authorName ? String(body.authorName).trim() : "";
    const editKey = body.editKey ? String(body.editKey).trim() : "";

    if (!authorName) {
      return createJsonResponse_({
        ok: false,
        code: "MISSING_AUTHOR",
        error: "「学年＋活動名（例：1年_ハル）」を入力してください。"
      });
    }

    if (!/^\\d{4}$/.test(editKey)) {
      return createJsonResponse_({
        ok: false,
        code: "INVALID_EDIT_KEY",
        error: "「4桁編集キー」は半角数字4桁（例：1234）で入力してください。"
      });
    }

    const mainTitle = body.mainTitle ? String(body.mainTitle).trim() : "";
    const deadline = body.deadline ? String(body.deadline).trim() : "";
    const centerGoal = body.centerGoal ? String(body.centerGoal) : "";
    const pillars = Array.isArray(body.pillars) ? body.pillars.slice(0, 8) : [];
    const completedPillars = Array.isArray(body.completedPillars)
      ? body.completedPillars.slice(0, 8).map(Boolean)
      : [false, false, false, false, false, false, false, false];
    const actions = (body.actions && typeof body.actions === "object") ? body.actions : {};

    let completedCount = 0;
    for (let i = 0; i < 8; i++) {
      if (completedPillars[i]) completedCount++;
    }
    const achievementRate = Number(((completedCount / 8) * 100).toFixed(1));

    const cellsJson = JSON.stringify({
      pillars: pillars,
      completedPillars: completedPillars,
      actions: actions
    });

    const fullSnapshot = JSON.stringify({
      id: body.id || ("cloud-" + authorName),
      authorName: authorName,
      mainTitle: mainTitle,
      deadline: deadline,
      centerGoal: centerGoal,
      pillars: pillars,
      completedPillars: completedPillars,
      actions: actions,
      updatedAt: formatNow_()
    });

    const sheet = getOrCreateSheet_(school.spreadsheetId);
    const lastRow = sheet.getLastRow();
    let targetRowIndex = -1;

    if (lastRow > 1) {
      const existingNamesAndKeys = sheet.getRange(2, 2, lastRow - 1, 2).getDisplayValues();
      for (let i = 0; i < existingNamesAndKeys.length; i++) {
        const rowAuthor = String(existingNamesAndKeys[i][0] || "").trim();
        if (rowAuthor === authorName) {
          const rowKey = String(existingNamesAndKeys[i][1] || "").trim();
          if (rowKey !== editKey) {
            return createJsonResponse_({
              ok: false,
              code: "EDIT_KEY_MISMATCH",
              error: "「" + authorName + "」は既に登録されており、4桁編集キーが一致しません。他人のデータ上書き防止のため保存を中止しました。"
            });
          }
          targetRowIndex = i + 2;
          break;
        }
      }
    }

    const nowStr = formatNow_();
    const rowValues = [
      nowStr,
      authorName,
      editKey,
      mainTitle,
      deadline,
      centerGoal,
      cellsJson,
      completedCount + "/8",
      achievementRate,
      fullSnapshot
    ];

    if (targetRowIndex > 0) {
      const range = sheet.getRange(targetRowIndex, 1, 1, HEADERS.length);
      sheet.getRange(targetRowIndex, 2, 1, 2).setNumberFormat("@");
      range.setValues([rowValues]);
      return createJsonResponse_({
        ok: true,
        action: "updated",
        schoolLabel: school.schoolLabel,
        updatedAt: nowStr,
        message: "「" + authorName + "」の目標データを" + school.schoolLabel + "のシートに上書き保存しました。"
      });
    } else {
      const nextRow = lastRow + 1;
      sheet.getRange(nextRow, 2, 1, 2).setNumberFormat("@");
      sheet.getRange(nextRow, 1, 1, HEADERS.length).setValues([rowValues]);
      return createJsonResponse_({
        ok: true,
        action: "created",
        schoolLabel: school.schoolLabel,
        updatedAt: nowStr,
        message: "「" + authorName + "」の目標データを" + school.schoolLabel + "のシートに新規登録しました。"
      });
    }
  } catch (err) {
    return createJsonResponse_({
      ok: false,
      code: "SERVER_ERROR",
      error: "保存処理中にエラーが発生しました: " + err.message
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (e2) {}
  }
}`,s=[{step:`1`,title:`配布校ごとにGoogleスプレッドシートを作成し、IDを控える`,detail:"学校ごとに空のGoogleスプレッドシートを1つずつ作成します（ヘッダーは自動生成されるため空のままでOK）。各シートのURL `https://docs.google.com/spreadsheets/d/【ここがスプレッドシートID】/edit` の `/d/` と `/edit` の間の文字列を控えます。※GASをデプロイする管理者のGoogleアカウントが各シートの編集権限を持つようにしてください。"},{step:`2`,title:`親となるスプレッドシート（またはGASプロジェクト）から Apps Script を開く`,detail:`管理用のスプレッドシート（またはGoogleドライブの新規＞Google Apps Script）を開き、「拡張機能」＞「Apps Script」をクリックします。`},{step:`3`,title:`コード.gs を貼り付けて SCHOOL_CONFIG に各校を設定`,detail:`初期コードをすべて消して「コード.gs」を貼り付け、上部の SCHOOL_CONFIG に「各校専用のパスコード」と「手順1で控えたスプレッドシートID」を1対1で登録して保存（Ctrl+S）します。`},{step:`4`,title:`ウェブアプリとして初回デプロイ（アクセス：全員）`,detail:`右上の「デプロイ」＞「新しいデプロイ」＞種類の選択「ウェブアプリ」を選び、「次のユーザーとして実行：自分」「アクセスできるユーザー：全員」に設定してデプロイ・承認します。`},{step:`5`,title:`発行された共通ウェブアプリURLを設定する`,detail:`表示されたURL（https://script.google.com/macros/s/.../exec）をコピーし、単一HTML内の定数 GAS_WEB_APP_URL に貼り付けるか、上の入力欄から保存します。（※学校ごとに別GAS URLを使う場合は GAS_URL_BY_PASSCODE に登録します）`},{step:`6`,title:`配布校を追加・パスコード変更したときの更新手順`,detail:`SCHOOL_CONFIG を編集しただけでは反映されません。必ず「デプロイ」＞「デプロイを管理」＞右上の編集（鉛筆）アイコン＞バージョンを「新バージョン」に切り替えて「デプロイ」を押してください（ウェブアプリURLは変わらないためHTMLの再配布は不要です）。`}],c=e=>{let t=e.replace(/[１]/g,`1`).replace(/[２]/g,`2`).replace(/[３]/g,`3`).trim();return/^1年|1年生|1_/.test(t)||t.includes(`1年`)?`1年`:/^2年|2年生|2_/.test(t)||t.includes(`2年`)?`2年`:/^3年|3年生|3_/.test(t)||t.includes(`3年`)?`3年`:`その他`};export{o as a,c,t as i,a as l,n,s as o,i as r,e as s,r as t};