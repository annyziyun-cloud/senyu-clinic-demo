/* =========================================
   Clinic - 多語系字典與翻譯工具 (i18n)
   ========================================= */

(() => {
  const SETTINGS_STORAGE_KEY = 'senyu_clinic_settings_v1';
  const LANG_LIST = ['en', 'zh'];

  // 集中管理所有頁面的中英文文案
  const DICTIONARY = {
    en: {
      // 共用
      back_btn: '← Back',
      close_btn: 'Close',

      // 開場畫面 (opening.html)
      title_opening: 'Clinic - Start Screen',
      bgm_on: 'BGM: ON',
      bgm_off: 'BGM: OFF',
      bgm_tap: 'BGM: TAP',
      modal_start_msg: 'Ready to start a new game?',
      modal_start_confirm: 'Yes, Start',
      modal_start_cancel: 'Not Yet',
      modal_quit_msg: 'Sure you want to quit?',
      modal_quit_confirm: 'Yes, Quit',
      modal_quit_cancel: 'Stay',
      quit_farewell: 'See you next time at the clinic.',
      quit_back_title: 'Back to Title',
      menu_sub_start: '',
      menu_sub_settings: '',
      menu_sub_saves: '',
      menu_sub_quit: '',

      // 設定頁面 (setting.html)
      title_setting: 'Clinic - Settings',
      setting_audio: 'Audio',
      setting_bgm_vol: 'Music / BGM Volume',
      setting_voice_vol: 'Voiceover / Narration Volume',
      setting_language: 'Language',
      setting_voice_lang: 'Voiceover / Narration',
      setting_text_lang: 'Text / Subtitle',
      setting_reset: 'Reset to Default',
      setting_save: 'Save Settings',
      status_saved: 'Settings saved.',
      status_reset: 'Default restored.',
      opt_lang_en: 'English',
      opt_lang_zh: '中文',
      opt_lang_off: 'Off',

      // 存檔頁面 (save.html)
      title_save: 'Clinic - Saves',
      save_slot_badge: 'Save {n}',
      save_director_title: '{name} Director',
      save_hover_label: 'Save {n} - Director {name}',
      save_last_saved: 'Last Saved',
      save_level: 'Level',
      save_progress: 'Progress',
      save_progress_one: '1 month in · Run {runs}',
      save_progress_other: '{months} months in · Run {runs}',
      save_load_btn: 'Load Game',
      save_delete_btn: 'Delete',
      save_delete_confirm_msg: "Sure you want to toss this save? You can't undo it!",
      save_delete_yes: 'Yep, Delete',
      save_delete_no: 'Never Mind'
    },

    zh: {
      // 共用
      back_btn: '← 返回',
      close_btn: '關閉',

      // 開場畫面 (opening.html)
      title_opening: 'Clinic - 開始畫面',
      bgm_on: '音樂：開',
      bgm_off: '音樂：關',
      bgm_tap: '音樂：點擊播放',
      modal_start_msg: '準備好開始新遊戲了嗎？',
      modal_start_confirm: '開始吧',
      modal_start_cancel: '先等等',
      modal_quit_msg: '確定要退出遊戲嗎？',
      modal_quit_confirm: '確定退出',
      modal_quit_cancel: '留下來',
      quit_farewell: '下次見，診所隨時歡迎你。',
      quit_back_title: '回到標題',
      menu_sub_start: '開始遊戲',
      menu_sub_settings: '系統設定',
      menu_sub_saves: '讀取存檔',
      menu_sub_quit: '離開遊戲',

      // 設定頁面 (setting.html)
      title_setting: '診所 - 設定',
      setting_audio: '音效設定',
      setting_bgm_vol: '背景音樂音量',
      setting_voice_vol: '語音／旁白音量',
      setting_language: '語言設定',
      setting_voice_lang: '語音／旁白',
      setting_text_lang: '文字／字幕',
      setting_reset: '恢復預設',
      setting_save: '儲存設定',
      status_saved: '設定已儲存。',
      status_reset: '已恢復預設值。',
      opt_lang_en: 'English',
      opt_lang_zh: '中文',
      opt_lang_off: '關閉',

      // 存檔頁面 (save.html)
      title_save: '診所 - 存檔紀錄',
      save_slot_badge: '存檔 {n}',
      save_director_title: '{name} 院長',
      save_hover_label: '存檔 {n} - {name}院長',
      save_last_saved: '儲存時間',
      save_level: '等級',
      save_progress: '經營進度',
      save_progress_one: '經營 1 個月 · 第 {runs} 輪',
      save_progress_other: '經營 {months} 個月 · 第 {runs} 輪',
      save_load_btn: '讀取進度',
      save_delete_btn: '刪除資料',
      save_delete_confirm_msg: '確定要刪掉這筆存檔嗎？刪掉的資料無法恢復！',
      save_delete_yes: '確定刪除',
      save_delete_no: '算了'
    }
  };

  // 從 localStorage 讀取目前選定的語言代碼 ('en' 或 'zh')
  function getLang() {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const idx = Number(parsed.textLangIndex);
        if (Number.isInteger(idx) && LANG_LIST[idx]) {
          return LANG_LIST[idx];
        }
      }
    } catch (err) {}
    return 'en';
  }

  // 取得翻譯文字，並自動代入 {變數}
  function t(key, params = {}, langOverride = null) {
    const lang = langOverride && DICTIONARY[langOverride] ? langOverride : getLang();
    let text;

    if (DICTIONARY[lang] && Object.prototype.hasOwnProperty.call(DICTIONARY[lang], key)) {
      text = DICTIONARY[lang][key];
    } else if (Object.prototype.hasOwnProperty.call(DICTIONARY.en, key)) {
      text = DICTIONARY.en[key];
    } else {
      text = key;
    }

    Object.keys(params).forEach((paramKey) => {
      text = text.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(params[paramKey]));
    });
    return text;
  }

  // 自動將頁面上所有標記 data-i18n 的元素換成對應語言
  function applyTranslations(langOverride = null) {
    const lang = langOverride && DICTIONARY[langOverride] ? langOverride : getLang();
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      el.textContent = t(key, {}, lang);
    });
  }

  // 掛載到全域，方便各頁面的 script 呼叫
  window.ClinicI18n = {
    LANG_LIST,
    DICTIONARY,
    getLang,
    t,
    applyTranslations
  };
})();
