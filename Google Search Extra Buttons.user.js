// ==UserScript==
// @name         Google Search Extra Buttons
// @name:zh-TW   Google 搜尋額外按鈕
// @name:ru      GoogleSearchExtraButtons
// @namespace    simonkq1.github.com
// @author       simonkq1
// @version      52.2026.12.21
// @downloadURL  https://raw.githubusercontent.com/simonkq1/Google-Search-Extra-Buttons/master/Google%20Search%20Extra%20Buttons.user.js
// @updateURL    https://raw.githubusercontent.com/simonkq1/Google-Search-Extra-Buttons/master/Google%20Search%20Extra%20Buttons.user.js
// @description  Search by date, file type or site, with extra controls for Google Images.
// @description:zh-TW 在 Google 搜尋框下方加入時間、檔案類型、網站及圖片篩選工具。
// @description:ru Кнопки поиска за период, по сайту и типу файлов в Google.
// @include      /^https:\/\/www\.google\.(?:com|cat|[a-z]{2}|(?:com|co)\.[a-z]{2})\/(?:search|webhp|imghp)?\/?(?:[?#].*)?$/
// @run-at       document-idle
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        window.onurlchange
// ==/UserScript==

// Compatibility update based on spmbt's Google Search Extra Buttons 46.2022.9.9.
(() => {
    'use strict';
    const ID = 'google-search-extra-buttons';
    const KEY = 'googXButtons_sett';
    const units = ['day', 'week', 'month', 'year', 'hour'];
    const codes = 'dwmyh';
    const limits = [13, 14, 20, 15, 23];
    const compactLimits = [13, 10, 11, 10, 23];
    const documents = 'PDF DOC RTF ODF XLS ODS PPT ODP TXT XML KML DWF PS WPM BAS C CC CPP CXX Java PL PY H HPP CS'.split(' ');
    const pictures = 'SVG JPG GIF PNG BMP WEBP ICO RAW'.split(' ');
    const defaults = () => ({
        lang: 'auto', sites: ['reddit.com', 'x.com', 'github.com'],
        lastHoursLess: true, buttonColor: 'mint', showFile: true, dwmyh: [1, 1, 1, 1, 1],
    });
    const languages = { auto: 'Auto', 'zh-TW': '繁體中文', en: 'English', ru: 'Русский',
        fr: 'Français', de: 'Deutsch', es: 'Español', '': 'English (no hints)' };
    // Each theme defines the border, surface, active background and text in light and dark modes.
    const palettes = {
        mint:   ['#c2dcd6 #edf8f5 #09675d #253c42', '#456864 #283e3e #146c62 #e3f4f2'],
        blue:   ['#b7cced #eaf2ff #1c5aaa #1d4576', '#486285 #293854 #245da7 #daeaff'],
        purple: ['#d7c5f4 #f4efff #7040af #52337b', '#745397 #412e5c #7946b6 #efe1ff'],
        pink:   ['#efbad4 #fff0f7 #aa2e68 #782049', '#914c70 #562b42 #ab356f #ffdeef'],
        red:    ['#f5bdb9 #fff0ef #b32b29 #822525', '#914a47 #572d2b #b83230 #ffe2df'],
        orange: ['#f4c49b #fff1e4 #a74106 #803509', '#915538 #562f1c #a9470b #ffe4d1'],
        amber:  ['#eace80 #fff7d5 #875c00 #684700', '#836a32 #493b18 #906000 #fff0bd'],
        green:  ['#b5dab4 #edf9e9 #277034 #28552b', '#4b744b #263f28 #2e713a #dbf6d8'],
        sky:    ['#abdaee #e7f8ff #036993 #174e69', '#407590 #1b4054 #086c9b #d1f3ff'],
        gray:   ['#cdd1d7 #f1f3f5 #515c69 #39414c', '#636c78 #353b43 #596575 #edf0f5'],
    };
    const colorNames = {
        'zh-TW': ['薄荷色','藍色','紫色','粉紅色','紅色','橘色','琥珀色','綠色','天藍色','灰色'],
        en: ['Mint','Blue','Purple','Pink','Red','Orange','Amber','Green','Sky Blue','Gray'],
        ru: ['Мятный','Синий','Фиолетовый','Розовый','Красный','Оранжевый','Янтарный','Зелёный','Голубой','Серый'],
        fr: ['Menthe','Bleu','Violet','Rose','Rouge','Orange','Ambre','Vert','Bleu ciel','Gris'],
        de: ['Mint','Blau','Violett','Rosa','Rot','Orange','Bernstein','Grün','Himmelblau','Grau'],
        es: ['Menta','Azul','Morado','Rosa','Rojo','Naranja','Ámbar','Verde','Azul cielo','Gris'],
    };
    // Each row follows the same key order. Date units are localized separately by Intl.
    const keys = 'settings language sites compact buttonColor file reset save cancel past any type site all bw color clear more warning invalid'.split(' ');
    const messages = {
        'zh-TW': ['設定','介面語言','網站清單（每行一個）','精簡時間選項','按鈕顏色','顯示檔案類型／黑白按鈕','還原預設值','儲存','取消','過去','不限時間','搜尋檔案類型','限定網站','所有網站','只顯示黑白圖片','不限圖片顏色','不限檔案類型','更多格式','無法儲存設定，本頁仍可使用。','請每行輸入一個網站，網址中不可包含空白。'],
        en: ['Settings','Language','Sites (one per line)','Shorter time menus','Button color','Show file type / B&W','Restore defaults','Save','Cancel','Past','Any time','File type','Search site','All sites','Black and white images','Any color','All file types','More formats','Cannot save settings. Changes apply to this page only.','Enter one site per line without spaces.'],
        ru: ['Настройки','Язык','Сайты (по одному в строке)','Короткие списки времени','Цвет кнопок','Тип файла / Ч/Б','Сбросить','Сохранить','Отмена','За последние','За всё время','Тип файла','Поиск по сайту','Все сайты','Чёрно-белые','Любой цвет','Все типы файлов','Ещё форматы','Настройки действуют только на этой странице.','По одному сайту в строке без пробелов.'],
        fr: ['Paramètres','Langue','Sites (un par ligne)','Listes de temps courtes','Couleur des boutons','Type de fichier / N&B','Réinitialiser','Enregistrer','Annuler','Derniers','Toutes les dates','Type de fichier','Rechercher sur','Tous les sites','Noir et blanc','Toutes les couleurs','Tous les formats','Autres formats','Réglages limités à cette page.','Un site par ligne, sans espaces.'],
        de: ['Einstellungen','Sprache','Websites (eine pro Zeile)','Kürzere Zeitlisten','Schaltflächenfarbe','Dateityp / S&W anzeigen','Zurücksetzen','Speichern','Abbrechen','Letzte','Beliebige Zeit','Dateityp','Website durchsuchen','Alle Websites','Schwarz-Weiß','Alle Farben','Alle Dateitypen','Weitere Formate','Einstellungen gelten nur auf dieser Seite.','Eine Website pro Zeile ohne Leerzeichen.'],
        es: ['Ajustes','Idioma','Sitios (uno por línea)','Listas de tiempo cortas','Color de los botones','Mostrar tipo de archivo / B&N','Restablecer','Guardar','Cancelar','Últimos','Cualquier fecha','Tipo de archivo','Buscar en','Todos los sitios','Blanco y negro','Cualquier color','Todos los tipos','Más formatos','Ajustes válidos solo en esta página.','Un sitio por línea, sin espacios.'],
    };
    function readSettings() {
        const s = defaults();
        try {
            const raw = GM_getValue(KEY, null);
            if (!raw || typeof raw !== 'object') return s;
            if (Object.hasOwn(languages, raw.lang)) s.lang = raw.lang;
            if (Array.isArray(raw.sites)) s.sites = raw.sites.filter(v => typeof v === 'string' && v && !/\s/.test(v));
            if (typeof raw.buttonColor === 'string' && Object.hasOwn(palettes, raw.buttonColor)) {
                s.buttonColor = raw.buttonColor;
            } else if (raw.whiteMintOval === false) {
                s.buttonColor = 'blue';
            }
            for (const key of ['lastHoursLess', 'showFile']) {
                if (typeof raw[key] === 'boolean') s[key] = raw[key];
            }
            s.dwmyh = limits.map((max, i) => {
                const n = raw.dwmyh?.[i];
                return Number.isInteger(n) && n >= 1 && n <= max ? n : 1;
            });
        } catch (err) { console.warn(ID, err); }
        return s;
    }
    let settings = readSettings();
    function persist(reset = false) {
        try {
            if (reset) GM_deleteValue(KEY);
            else GM_setValue(KEY, settings);
            return true;
        } catch (err) { console.warn(ID, err); return false; }
    }

    // Keep the raw search text intact except for standalone, unquoted positive operators.
    function operator(query, key, value) {
        const parts = query.match(/(?:[^"\s]|"[^"]*"?)+/gu) || [];
        const match = new RegExp('^' + key + ':.+', 'i');
        const keep = [];
        for (let i = 0; i < parts.length; i++) {
            if (!match.test(parts[i])) keep.push(parts[i]);
            else if (keep.at(-1) === 'OR') keep.pop();
            else if (parts[i + 1] === 'OR') i++;
        }
        if (value) keep.push(key + ':' + value);
        return keep.join(' ');
    }
    const isImages = url => /^\/imghp\/?$/.test(url.pathname) ||
        url.searchParams.get('udm') === '2' || url.searchParams.get('tbm') === 'isch';
    function filters(params) {
        return params.getAll('tbs').flatMap(v => v.split(',')).filter(Boolean);
    }
    function searchURL(href, query, kind, value) {
        const url = new URL(href);
        const p = url.searchParams;
        if (isImages(url)) {
            p.set('udm', '2');
            p.delete('tbm');
        }
        url.pathname = '/search';
        url.hash = '';
        for (const key of ['start','page','ijn','oq','aqs','gs_l','gs_lp','source','sclient','ei',
            'sxsrf','ved','uact','iflsig','sei','zx','tbas','stick','chips','imgurl','imgrefurl']) p.delete(key);
        let list = filters(p);
        if (kind === 'time') {
            list = list.filter(s => !/^(qdr|cdr|cd_min|cd_max):/.test(s));
            for (const key of ['as_qdr','as_mindate','as_maxdate']) p.delete(key);
            if (value) list.push('qdr:' + value);
        } else if (kind === 'gray') {
            const gray = list.includes('ic:gray');
            list = list.filter(s => !/^(ic|isc):/.test(s));
            if (!gray) list.push('ic:gray');
        } else {
            query = operator(query, kind, value);
            if (kind === 'filetype') {
                p.delete('as_filetype');
                p.delete('as_ft');
                list = list.filter(s => !s.startsWith('ift:'));
            } else {
                p.delete('as_sitesearch');
                p.delete('as_dt');
            }
        }
        p.set('q', query);
        if (list.length) p.set('tbs', [...new Set(list)].join(','));
        else p.delete('tbs');
        return url;
    }

    if (window.top !== window || document.getElementById(ID)) return;
    const host = document.createElement('div');
    host.id = ID;
    const root = host.attachShadow({mode:'open'});
    function make(tag, parent, text, cls) {
        const el = document.createElement(tag);
        if (cls) el.className = cls;
        if (text != null) el.textContent = text;
        parent.append(el);
        return el;
    }
    function paletteRules(name, shades) {
        return shades.map((colors, i) => {
            const [line, tone, on, fg] = colors.split(' ');
            const mode = i ? '[data-dark]' : '';
            return `:host(${mode}[data-color="${name}"]) { --line:${line}; --tone:${tone}; --on:${on}; --fg:${fg}; }
                ${i ? ':host([data-dark]) ' : ''}.swatch[data-color="${name}"] { background:${on}; }`;
        }).join('\n');
    }
    make('style', root, `
        :host { all:initial; display:block; box-sizing:border-box; width:100%; min-width:0;
            --muted:#506468; --bg:#fff;
            color-scheme:light; color:var(--fg); font:13px/1.45 system-ui,sans-serif; }
        :host([data-dark]) { color-scheme:dark; --muted:#c3d1d0; --bg:#25282d; }
        ${Object.entries(palettes).map(([name, shades]) => paletteRules(name, shades)).join('\n')}
        .swatch { flex:0 0 16px; height:16px; border-radius:50%; margin-inline-start:auto; }
        .swatch + select { margin-inline-start:0; min-width:0; }
        * { box-sizing:border-box; }
        .bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:center;
            gap:5px; padding:4px 6px 6px; }
        .bar.results { justify-content:flex-start; padding-inline-start:var(--offset,6px); }
        button, textarea, select { font:inherit; color:inherit; border:1px solid var(--line); background:var(--bg); }
        button { cursor:pointer; border-radius:8px; padding:5px 10px; line-height:1.3; }
        .bar button { background:var(--tone); border-radius:16px; padding:3px 9px; min-height:25px;
            min-width:37px; font-size:12px; font-weight:550; font-variant-numeric:tabular-nums; }
        .bar .gear { display:grid; place-items:center; min-width:28px; padding:3px 6px; }
        .gear svg { width:15px; height:15px; }
        @media (max-width:440px) {
            .bar { gap:3px; padding-inline:4px; }
            .bar button { min-width:31px; padding-inline:5px; }
        }
        button:hover, button[aria-expanded=true], button.active, button.primary { background:var(--on); color:white; border-color:var(--on); }
        button:focus-visible, select:focus-visible, textarea:focus-visible { outline:2px solid #568fea; outline-offset:2px; }
        button.primary:hover { filter:brightness(1.16); }
        .menu, dialog { font:inherit; color:var(--fg); background:var(--bg); border:1px solid var(--line);
            box-shadow:0 6px 24px #001b3426; border-radius:14px; overflow:auto; overscroll-behavior:contain; }
        .menu { position:fixed; margin:0; inset:auto; z-index:2147483646; padding:5px;
            width:max-content; max-width:min(320px,95vw); max-height:min(380px,65vh); }
        .menu:not([hidden]) { display:grid; grid-template-columns:repeat(var(--cols,1),minmax(0,1fr)); gap:2px; }
        .menu[hidden] { display:none; }
        .menu button { border-color:transparent; text-align:start; padding:5px 9px; overflow-wrap:anywhere; }
        .menu .wide { grid-column:1/-1; background:var(--tone); color:var(--muted); }
        .menu .wide:hover { color:white; background:var(--on); }
        dialog { position:fixed; margin:auto; width:min(380px,94vw); max-height:90vh; padding:20px; }
        dialog::backdrop { background:#00132155; }
        h2 { font-size:17px; margin:0 0 16px; }
        label { display:flex; gap:8px; align-items:center; margin:10px 0; }
        select { margin-inline-start:auto; padding:4px; border-radius:6px; max-width:58%; }
        input { accent-color:var(--on); margin:0; }
        textarea { width:100%; resize:vertical; border-radius:8px; padding:8px; font-size:14px; }
        .actions { margin-top:14px; display:flex; flex-wrap:wrap; justify-content:flex-end; gap:6px; }
        .actions button:first-child { margin-inline-end:auto; }
        .notice { text-align:center; color:var(--muted); }
    `);
    const bar = make('div', root, null, 'bar');
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Google Search Extra Buttons');
    const notice = make('div', root, '', 'notice');
    notice.setAttribute('role','status');
    const menu = make('div', root, null, 'menu');
    menu.hidden = true;
    if (typeof menu.showPopover === 'function') menu.setAttribute('popover','manual');
    const dialog = make('dialog', root);
    dialog.setAttribute('aria-labelledby','settings-title');
    let input, locale, t, opener, closeTimer, lastRoute;
    function button(parent, caption, title, action, cls) {
        const b = make('button', parent, caption, cls);
        b.type = 'button';
        if (title) {
            b.setAttribute('aria-label', title);
            if (settings.lang !== '') b.title = title;
        }
        b.addEventListener('click', action);
        return b;
    }
    function closeMenu() {
        clearTimeout(closeTimer);
        if (opener) opener.setAttribute('aria-expanded','false');
        opener = null;
        if (menu.hasAttribute('popover') && menu.matches(':popover-open')) menu.hidePopover();
        menu.hidden = true;
    }
    function leave() { clearTimeout(closeTimer); closeTimer = setTimeout(closeMenu, 320); }
    menu.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    menu.addEventListener('mouseleave', leave);
    document.addEventListener('pointerdown', ev => {
        if (opener && !ev.composedPath().includes(host)) closeMenu();
    }, true);
    root.addEventListener('keydown', ev => {
        if (ev.key === 'Escape' && opener) { opener.focus(); closeMenu(); }
        ev.stopPropagation();
    });
    root.addEventListener('focusout', ev => {
        if (opener && !root.contains(ev.relatedTarget)) closeMenu();
    });
    function positionMenu() {
        const r = opener.getBoundingClientRect();
        menu.style.maxHeight = '';
        const below = innerHeight - r.bottom - 10;
        const up = below < menu.offsetHeight && r.top > below;
        menu.style.maxHeight = Math.max(40, Math.min(380, up ? r.top - 10 : below)) + 'px';
        menu.style.left = Math.max(4, Math.min(r.left, innerWidth - menu.offsetWidth - 6)) + 'px';
        menu.style.top = (up ? r.top - menu.offsetHeight - 3 : r.bottom + 3) + 'px';
    }
    function dropdown(b, build, columns = 1) {
        b.setAttribute('aria-expanded','false');
        function open() {
            clearTimeout(closeTimer);
            if (opener === b) return;
            closeMenu();
            opener = b;
            b.setAttribute('aria-expanded','true');
            menu.replaceChildren();
            menu.style.setProperty('--cols', columns);
            build();
            menu.hidden = false;
            if (menu.hasAttribute('popover')) menu.showPopover();
            menu.scrollTop = 0;
            positionMenu();
        }
        b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') open(); });
        b.addEventListener('pointerleave', leave);
        b.addEventListener('keydown', e => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                open();
                menu.querySelector('button')?.focus();
            }
        });
        return open;
    }

    function openSettings() {
        closeMenu();
        dialog.replaceChildren();
        make('h2', dialog, t.settings + ' · Google Search Extra Buttons').id = 'settings-title';
        const lang = make('select', make('label', dialog, t.language));
        for (const [value, name] of Object.entries(languages)) make('option', lang, name).value = value;
        lang.value = settings.lang;
        function checkbox(label, checked) {
            const wrapper = make('label', dialog);
            const box = make('input', wrapper);
            box.type = 'checkbox';
            box.checked = checked;
            wrapper.append(label);
            return box;
        }
        const compact = checkbox(t.compact, settings.lastHoursLess);
        const colorLabel = make('label', dialog, t.buttonColor);
        const swatch = make('span', colorLabel, null, 'swatch');
        const color = make('select', colorLabel);
        Object.keys(palettes).forEach((name, i) => {
            make('option', color, colorNames[locale][i]).value = name;
        });
        color.value = settings.buttonColor;
        swatch.dataset.color = color.value;
        color.addEventListener('change', () => { swatch.dataset.color = color.value; });
        const showFile = checkbox(t.file, settings.showFile);
        const sites = make('textarea', make('label',dialog,t.sites));
        sites.parentElement.style.display = 'block';
        sites.rows = 7;
        sites.spellcheck = false;
        sites.value = settings.sites.join('\n');
        sites.addEventListener('input', () => sites.setCustomValidity(''));
        const actions = make('div',dialog,null,'actions');
        function finish(reset) {
            dialog.close();
            const saved = persist(reset);
            render();
            notice.textContent = saved ? '' : t.warning;
        }
        button(actions, t.reset, null, () => {
            settings = defaults();
            finish(true);
        });
        button(actions, t.cancel, null, () => dialog.close());
        button(actions, t.save, null, () => {
            const values = sites.value.split(/\r?\n/).map(s => s.trim().replace(/^https?:\/\//i,'')).filter(Boolean);
            if (values.some(v => /[\s"<>]/u.test(v))) {
                sites.setCustomValidity(t.invalid);
                sites.reportValidity();
                return;
            }
            settings.sites = [...new Set(values)];
            settings.lang = lang.value;
            settings.lastHoursLess = compact.checked;
            settings.buttonColor = color.value;
            settings.showFile = showFile.checked;
            finish(false);
        }, 'primary');
        dialog.showModal();
    }
    function run(kind, value) {
        closeMenu();
        const field = findInput();
        if (!field) return schedule();
        const query = field.value.trim();
        if (!query) { field.focus(); return; }
        const url = searchURL(location.href, query, kind, value);
        if (!url.searchParams.get('q')) { field.focus(); return; }
        location.assign(url.href);
    }
    function timeLabel(n, i) {
        const text = new Intl.NumberFormat(locale, {style:'unit', unit:units[i], unitDisplay:'long'}).format(n);
        if (locale === 'fr') return text + ' ' + ([1,4].includes(i) ? 'dernière' : 'dernier') + (n > 1 ? 's' : '');
        if (locale === 'es') return ([1,4].includes(i) ? 'Última' : 'Último') + (n > 1 ? 's ' : ' ') + text;
        if (locale === 'ru' && n === 1) return ['За последние сутки','За последнюю неделю','За последний месяц','За последний год','За последний час'][i];
        return t.past + ' ' + text;
    }
    function render() {
        closeMenu();
        bar.replaceChildren();
        const auto = (document.documentElement.lang || navigator.language || 'en').split('-')[0].toLowerCase();
        locale = settings.lang === 'auto' ? (auto === 'zh' ? 'zh-TW' : auto) : settings.lang;
        if (!Object.hasOwn(messages, locale)) locale = 'en';
        t = Object.fromEntries(keys.map((key,i) => [key, messages[locale][i]]));
        host.lang = locale;
        host.dataset.color = settings.buttonColor;
        const url = new URL(location.href);
        const images = isImages(url);
        const list = filters(url.searchParams);
        const gray = list.includes('ic:gray');
        const query = url.searchParams.get('q') || '';
        const row = (caption, kind, value, cls) => button(menu, caption, null, () => run(kind, value), cls);
        if (settings.showFile) {
            const types = images ? pictures : documents;
            const file = button(bar, images ? 'B/W' : 'PDF', images ? (gray ? t.color : t.bw) : t.type + ' PDF',
                () => images ? run('gray') : run('filetype','pdf'));
            file.classList.toggle('active', images ? gray : /(?:^|\s)filetype:/i.test(query));
            dropdown(file, () => {
                row(t.clear, 'filetype', '', 'wide');
                const add = ext => row(ext, 'filetype', ext.toLowerCase());
                types.slice(0,10).forEach(add);
                if (types.length > 10) {
                    const more = button(menu,t.more,null,() => {
                        types.slice(10).forEach(add);
                        // Keep focus inside the menu so removing the button won't trigger dismissal.
                        more.nextElementSibling.focus({preventScroll:true});
                        more.remove();
                        positionMenu();
                    },'wide');
                }
            }, 2);
        }
        if (settings.sites.length) {
            const site = button(bar, 'Site', t.site, e => {
                openSites();
                if (e.detail === 0) menu.querySelector('button')?.focus();
            });
            site.classList.toggle('active', /(?:^|\s)site:/i.test(query));
            const openSites = dropdown(site, () => {
                row(t.all,'site','','wide');
                for (const name of settings.sites) row(name,'site',name);
            });
        }
        for (let i = 0; i < (images ? 4 : 5); i++) {
            const code = codes[i];
            const chosen = images ? 1 : settings.dwmyh[i];
            function select(n) {
                if (!images && input.value.trim() && n !== settings.dwmyh[i]) {
                    settings.dwmyh[i] = n;
                    persist();
                }
                run('time', code + (n === 1 ? '' : n));
            }
            const b = button(bar, chosen + code.toUpperCase(), timeLabel(chosen,i), () => select(chosen));
            b.classList.toggle('active', list.includes('qdr:' + code + (chosen === 1 ? '' : chosen)));
            dropdown(b, () => {
                row(t.any,'time','','wide');
                const max = images ? 1 : (settings.lastHoursLess ? compactLimits : limits)[i];
                for (let n = 1; n <= max; n++) {
                    if (settings.lastHoursLess && i === 4 && n > 8 && n % 2 && n !== chosen) continue;
                    button(menu, timeLabel(n,i), null, () => select(n), n === chosen ? 'active' : '');
                }
            }, images ? 1 : 2);
        }
        const gear = button(bar, '', t.settings, openSettings, 'gear');
        const ns = 'http://www.w3.org/2000/svg';
        const icon = document.createElementNS(ns, 'svg');
        icon.setAttribute('viewBox','0 0 24 24');
        icon.setAttribute('aria-hidden','true');
        const path = document.createElementNS(ns,'path');
        path.setAttribute('d','M3 6h4m4 0h10M3 12h10m4 0h4M3 18h5m4 0h9M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M12 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0');
        path.setAttribute('fill','none');
        path.setAttribute('stroke','currentColor');
        path.setAttribute('stroke-width','1.8');
        path.setAttribute('stroke-linecap','round');
        icon.append(path);
        gear.append(icon);
    }

    const selector = 'textarea[name="q"],input[name="q"]:not([type="hidden"])';
    function findInput() {
        const fields = [...document.querySelectorAll(selector)].filter(n =>
            !n.disabled && n.getBoundingClientRect().width > 0 && getComputedStyle(n).visibility === 'visible');
        return fields.find(n => n.closest('form[role="search"]')) ||
            fields.find(n => n.closest('form[action*="/search"],#searchform,form#tsf')) || fields[0];
    }
    // Use a normal-flow sibling outside Google's fixed-height search header.
    function mount(field, results) {
        const form = field.closest('form') || field;
        const content = results && ['main','cnt'].map(id => document.getElementById(id))
            .find(n => n && !n.contains(field) && (form.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING));
        if (content) {
            if (content.previousElementSibling !== host) content.before(host);
        } else {
            const anchor = field.closest('#searchform') || form;
            if (anchor.nextElementSibling !== host) anchor.after(host);
        }
        bar.classList.toggle('results',results);
        if (results) {
            const outer = host.getBoundingClientRect();
            const left = form.getBoundingClientRect().left - outer.left;
            const offset = Math.max(6, Math.min(left, outer.width - 420, innerWidth - outer.left - 420));
            if (bar.style.getPropertyValue('--offset') !== offset + 'px') bar.style.setProperty('--offset',offset + 'px');
        }
    }
    function darkTheme() {
        for (const el of [document.body, document.documentElement]) {
            const color = getComputedStyle(el).backgroundColor;
            const [r,g,b,a] = color.match(/[\d.]+/g)?.map(Number) || [];
            if (b != null && a !== 0) return r * .299 + g * .587 + b * .114 < 135;
        }
        return matchMedia('(prefers-color-scheme:dark)').matches;
    }
    const resize = new ResizeObserver(schedule);
    function reconcile() {
        pending = false;
        const url = new URL(location.href);
        const valid = /^\/(?:search|webhp|imghp)?\/?$/.test(url.pathname) &&
            !['shop','bks','fin'].includes(url.searchParams.get('tbm')) && url.searchParams.get('udm') !== '50';
        const next = valid && document.body && findInput();
        if (!next) {
            if (host.isConnected) { closeMenu(); dialog.close(); host.remove(); }
            input = null;
            resize.disconnect();
            return;
        }
        const changed = next !== input;
        if (changed) {
            input = next;
            resize.disconnect();
            resize.observe(input.closest('form') || input);
        }
        const results = /^\/search\/?$/.test(url.pathname);
        mount(input, results);
        host.toggleAttribute('data-dark',darkTheme());
        const route = [url.pathname, ...['q','udm','tbm','tbs'].map(k => url.searchParams.get(k))];
        const key = JSON.stringify(route);
        if (changed || key !== lastRoute) {
            lastRoute = key;
            render();
        }
    }
    let pending = false;
    function schedule() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(reconcile);
    }
    const mutations = new MutationObserver(records => {
        if (pending) return;
        if (!input?.isConnected || !host.isConnected || records.some(r =>
            r.target.contains(input) || r.target === host.parentElement ||
            (r.type === 'childList' && [...r.addedNodes].some(n => n.nodeType === 1 &&
                (n.matches(selector) || n.querySelector(selector)))))) schedule();
    });
    mutations.observe(document.documentElement, {subtree:true, childList:true, attributes:true,
        attributeFilter:['class','hidden','aria-hidden','style','name','type']});
    window.addEventListener('resize', () => { closeMenu(); schedule(); });
    window.addEventListener('scroll', closeMenu, {passive:true});
    window.addEventListener('pageshow', e => {
        if (e.persisted) { settings = readSettings(); lastRoute = null; }
        schedule();
    });
    window.addEventListener('popstate', schedule);
    window.addEventListener('urlchange', schedule);
    matchMedia('(prefers-color-scheme:dark)').addEventListener('change', schedule);
    reconcile();
})();
