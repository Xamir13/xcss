(function () {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const STORAGE = {
    theme: 'xcss-theme', language: 'xcss-language', saved: 'xcss-saved-effects',
    recent: 'xcss-recent-searches', ratings: 'xcss-user-ratings'
  };
  const translations = {
    en: {
      navEffects:'Effects', navCategories:'Categories', navSaved:'Saved', navRecent:'Recent', navOpenSource:'Open source',
      heroEyebrow:'THE INTERACTIVE CSS PLAYGROUND', heroLine1:'CSS, without', heroLine2:'the boring part.',
      heroDescription:'A universe of micro-interactions, beautiful motion, and ready-to-use components. Explore it, remix it, make it yours.',
      searchLabel:'Search effects', searchPlaceholder:'Search 10,400 effects... (try “glow” or “loader”)', trySearch:'Try:', exploreLibrary:'Explore the library', browseCategories:'Browse categories', livePreview:'LIVE PREVIEW SYSTEM', builtForDevs:'BUILT FOR PEOPLE WHO BUILD', scrollToExplore:'SCROLL TO EXPLORE',
      statEffects:'EFFECTS & COMPONENTS', statCategories:'CURATED CATEGORIES', statInteractive:'INTERACTIVE PREVIEWS', statNote:'Made to be explored. Built to be shipped.',
      categoryKicker:'FIND YOUR FLOW', categoryTitle:'A category for every idea.', viewAllCategories:'View all categories', libraryKicker:'THE COLLECTION', libraryTitle:'The effects library', libraryDescription:'Small details. Big difference. Find the perfect finishing touch.', libraryLive:'LIBRARY LIVE', updatedContinuously:'10,400 effects · 400 new additions',
      searchLibrary:'Search the library', librarySearchPlaceholder:'Search by name, tag, technique...', filters:'Filters', sortBy:'Sort by', sortPopular:'Popular', sortHighestRated:'Highest rated', sortMostSaved:'Most saved', sortNewest:'Newest', sortOldest:'Oldest', sortAZ:'A–Z', sortZA:'Z–A', sortRandom:'Random',
      filterCategory:'Category', allCategories:'All categories', filterStyle:'Style', allStyles:'All styles', filterDifficulty:'Difficulty', allLevels:'All levels', difficultyBeginner:'Beginner', difficultyIntermediate:'Intermediate', difficultyAdvanced:'Advanced', filterMotion:'Animation type', allMotion:'All motion', motionContinuous:'Continuous', motionHover:'Hover', motionState:'State change', motionReveal:'Reveal', cssOnly:'CSS only', interactiveOnly:'Interactive', threeDOnly:'3D', resetFilters:'Reset all', perPage:'Per page',
      emptyTitle:'Nothing in this orbit.', emptyDescription:'Try a different search or loosen your filters.', clearFilters:'Clear filters', savedKicker:'YOUR PERSONAL COLLECTION', savedTitle:'Saved effects', savedDescription:'Keep the details you want to come back to.', savedSearchPlaceholder:'Search your saved effects...', sortRecentlySaved:'Recently saved', clearSaved:'Clear saved', savedEmptyTitle:'Your collection starts here.', savedEmptyDescription:'Save any effect with the bookmark icon and it will live here.', browseEffects:'Browse effects', recentKicker:'PICK UP WHERE YOU LEFT OFF', recentTitle:'Recent searches', recentDescription:'Your latest explorations, right where you need them.', clearHistory:'Clear history', recentEmptyTitle:'A blank canvas.', recentEmptyDescription:'Search the library and your recent searches will show up here.', searchEffects:'Search effects',
      manifestoKicker:'DESIGNED FOR THE DETAILS', manifestoTitle:'Good interfaces are felt<br>before they’re understood.', manifestoDescription:'A little movement. A thoughtful response. A moment of delight. XCSS is here for the details that make digital products feel alive.', manifestoLink:'Find your next detail', footerDescription:'An interactive library for the little things that make the web feel special.', footerRights:'Crafted for the curious.', builtWithCare:'MADE WITH INTENTION', modalBreadcrumb:'XCSS / EFFECT', replay:'↻ Replay', makeItYours:'MAKE IT YOURS', sourceCode:'Source code', copyComplete:'Copy complete code', copyCode:'Copy', download:'Download', downloadCSS:'Download CSS', downloadHTMLCSS:'HTML + CSS', downloadPackage:'Complete package', effectDetails:'EFFECT DETAILS', detailDifficulty:'Difficulty', detailType:'Type', detailVersion:'Effect ID', detailUpdated:'Created', techniques:'TECHNIQUES', yourRating:'YOUR RATING', ratingPrompt:'How would you rate this effect?', ratingThanks:'Your rating is saved on this device.', relatedEffects:'RELATED EFFECTS', noJS:'No JavaScript is required for this effect.', localSample:'Sample rating · local votes are saved on this device', effectSaved:'Saved to your collection', effectRemoved:'Removed from saved effects', copied:'Copied to clipboard', downloadStarted:'Your download is ready', ratedToast:'Your rating has been saved on this device.', clearSavedConfirm:'Remove all saved effects from this device?', clearRecentConfirm:'Clear your recent search history?', resultsOf:'Showing {shown} of {total} effects', pageText:'Page {page} of {total}', savedCount:'{count} saved', recentCount:'{count} recent searches', searchResults:'Search results', difficulty:'Difficulty', cssOnlyType:'CSS only', interactiveType:'CSS + JS', openDetails:'Open effect details', saveEffect:'Save effect', removeSaved:'Remove from saved', rateEffect:'Rate this effect', viewEffect:'View details', recentSearch:'Search again', removeSearch:'Remove search', emptySearch:'No matching recent searches.', allCollectionCategories:'All effects', stars:'stars',
      catButtons:'Buttons', catHover:'Hover', catLoaders:'Loaders', catCards:'Cards', catText:'Text', catBackgrounds:'Backgrounds', catInputs:'Inputs', cat3d:'3D & Perspective', catBorders:'Borders', catGlass:'Glass', toastFallback:'Something went wrong. Please try again.'
    },
    fa: {
      navEffects:'افکت‌ها', navCategories:'دسته‌بندی‌ها', navSaved:'ذخیره‌شده‌ها', navRecent:'جست‌وجوهای اخیر', navOpenSource:'متن‌باز',
      heroEyebrow:'زمین بازی تعاملی CSS', heroLine1:'CSS، بدون', heroLine2:'بخش خسته‌کننده‌اش.',
      heroDescription:'دنیایی از ریزتعامل‌ها، حرکت‌های زیبا و کامپوننت‌های آماده. کشف کن، تغییر بده و برای خودت بساز.',
      searchLabel:'جست‌وجوی افکت‌ها', searchPlaceholder:'جست‌وجو میان ۱۰٬۴۰۰ افکت... مثل glow یا loader', trySearch:'مثلاً:', exploreLibrary:'ورود به کتابخانه', browseCategories:'دیدن دسته‌بندی‌ها', livePreview:'پیش‌نمایش زنده', builtForDevs:'ساخته‌شده برای سازندگان', scrollToExplore:'برای کشف بیشتر اسکرول کن',
      statEffects:'افکت و کامپوننت', statCategories:'دسته‌بندی کاربردی', statInteractive:'پیش‌نمایش تعاملی', statNote:'برای کشف‌کردن ساخته شده؛ برای استفاده آماده است.',
      categoryKicker:'مسیر خودت را پیدا کن', categoryTitle:'برای هر ایده، یک دسته.', viewAllCategories:'همهٔ دسته‌ها', libraryKicker:'مجموعهٔ افکت‌ها', libraryTitle:'کتابخانهٔ افکت‌ها', libraryDescription:'جزئیات کوچک، تفاوت بزرگ؛ پرداخت نهایی رابطت را پیدا کن.', libraryLive:'کتابخانه فعال است', updatedContinuously:'۱۰٬۴۰۰ افکت · ۴۰۰ مورد تازه',
      searchLibrary:'جست‌وجو در کتابخانه', librarySearchPlaceholder:'نام، برچسب یا تکنیک را جست‌وجو کن...', filters:'فیلترها', sortBy:'مرتب‌سازی', sortPopular:'محبوب‌ترین', sortHighestRated:'بالاترین امتیاز', sortMostSaved:'بیشترین ذخیره', sortNewest:'جدیدترین', sortOldest:'قدیمی‌ترین', sortAZ:'الف تا ی', sortZA:'ی تا الف', sortRandom:'تصادفی',
      filterCategory:'دسته‌بندی', allCategories:'همهٔ دسته‌ها', filterStyle:'سبک', allStyles:'همهٔ سبک‌ها', filterDifficulty:'سختی', allLevels:'همهٔ سطح‌ها', difficultyBeginner:'مبتدی', difficultyIntermediate:'متوسط', difficultyAdvanced:'پیشرفته', filterMotion:'نوع حرکت', allMotion:'همهٔ حرکت‌ها', motionContinuous:'پیوسته', motionHover:'هاور', motionState:'تغییر وضعیت', motionReveal:'نمایش تدریجی', cssOnly:'فقط CSS', interactiveOnly:'تعاملی', threeDOnly:'سه‌بعدی', resetFilters:'پاک‌کردن فیلترها', perPage:'تعداد در صفحه',
      emptyTitle:'چیزی در این مدار پیدا نشد.', emptyDescription:'عبارت دیگری را جست‌وجو کن یا فیلترها را محدودتر نکن.', clearFilters:'پاک‌کردن فیلترها', savedKicker:'مجموعهٔ شخصی تو', savedTitle:'افکت‌های ذخیره‌شده', savedDescription:'جزئیاتی را که می‌خواهی دوباره ببینی نگه دار.', savedSearchPlaceholder:'در ذخیره‌شده‌ها جست‌وجو کن...', sortRecentlySaved:'تازه‌ذخیره‌شده‌ها', clearSaved:'پاک‌کردن ذخیره‌ها', savedEmptyTitle:'مجموعه‌ات از اینجا شروع می‌شود.', savedEmptyDescription:'با آیکون نشانک هر افکتی را ذخیره کن تا اینجا بماند.', browseEffects:'دیدن افکت‌ها', recentKicker:'از همان‌جایی که بودی ادامه بده', recentTitle:'جست‌وجوهای اخیر', recentDescription:'آخرین جست‌وجوهایت همیشه در دسترس هستند.', clearHistory:'پاک‌کردن تاریخچه', recentEmptyTitle:'یک صفحهٔ خالی.', recentEmptyDescription:'در کتابخانه جست‌وجو کن تا جست‌وجوهایت اینجا نمایش داده شوند.', searchEffects:'جست‌وجوی افکت‌ها',
      manifestoKicker:'طراحی‌شده برای جزئیات', manifestoTitle:'رابط خوب را قبل از فهمیدن،<br>حس می‌کنی.', manifestoDescription:'کمی حرکت، واکنشی حساب‌شده و لحظه‌ای لذت‌بخش. XCSS برای همان جزئیاتی است که محصولات دیجیتال را زنده می‌کنند.', manifestoLink:'جزئیات بعدی را پیدا کن', footerDescription:'کتابخانه‌ای تعاملی برای چیزهای کوچکی که وب را خاص می‌کنند.', footerRights:'ساخته‌شده برای کنجکاوها.', builtWithCare:'ساخته‌شده با فکر', modalBreadcrumb:'XCSS / افکت', replay:'↻ اجرای دوباره', makeItYours:'برای خودت بساز', sourceCode:'کد منبع', copyComplete:'کپی کد کامل', copyCode:'کپی', download:'دانلود', downloadCSS:'دانلود CSS', downloadHTMLCSS:'HTML + CSS', downloadPackage:'بستهٔ کامل', effectDetails:'جزئیات افکت', detailDifficulty:'سطح سختی', detailType:'نوع', detailVersion:'شناسهٔ افکت', detailUpdated:'تاریخ ساخت', techniques:'تکنیک‌ها', yourRating:'امتیاز تو', ratingPrompt:'به این افکت چه امتیازی می‌دهی؟', ratingThanks:'امتیازت روی همین دستگاه ذخیره شد.', relatedEffects:'افکت‌های مرتبط', noJS:'این افکت به جاوااسکریپت نیاز ندارد.', localSample:'امتیاز نمونه · رأی‌های تو فقط روی این دستگاه ذخیره می‌شوند', effectSaved:'به مجموعه‌ات اضافه شد', effectRemoved:'از ذخیره‌شده‌ها حذف شد', copied:'در کلیپ‌بورد کپی شد', downloadStarted:'دانلود آماده است', ratedToast:'امتیازت روی همین دستگاه ذخیره شد.', clearSavedConfirm:'همهٔ افکت‌های ذخیره‌شده از این دستگاه حذف شوند؟', clearRecentConfirm:'تاریخچهٔ جست‌وجوهای اخیر پاک شود؟', resultsOf:'نمایش {shown} از {total} افکت', pageText:'صفحهٔ {page} از {total}', savedCount:'{count} ذخیره‌شده', recentCount:'{count} جست‌وجوی اخیر', searchResults:'نتایج جست‌وجو', difficulty:'سطح سختی', cssOnlyType:'فقط CSS', interactiveType:'CSS + JS', openDetails:'بازکردن جزئیات افکت', saveEffect:'ذخیرهٔ افکت', removeSaved:'حذف از ذخیره‌شده‌ها', rateEffect:'امتیازدهی', viewEffect:'دیدن جزئیات', recentSearch:'جست‌وجوی دوباره', removeSearch:'حذف جست‌وجو', emptySearch:'جست‌وجوی اخیر منطبقی وجود ندارد.', allCollectionCategories:'همهٔ افکت‌ها', stars:'ستاره',
      catButtons:'دکمه‌ها', catHover:'هاور', catLoaders:'لودرها', catCards:'کارت‌ها', catText:'متن', catBackgrounds:'پس‌زمینه‌ها', catInputs:'ورودی‌ها', cat3d:'سه‌بعدی و پرسپکتیو', catBorders:'حاشیه‌ها', catGlass:'شیشه‌ای', toastFallback:'مشکلی پیش آمد. دوباره تلاش کن.'
    }
  };

  let language = safeGet(STORAGE.language, document.documentElement.lang === 'fa' ? 'fa' : 'en');
  if (!['en','fa'].includes(language)) language = 'en';
  let theme = safeGet(STORAGE.theme, document.documentElement.dataset.theme || 'dark');
  if (!['light','dark'].includes(theme)) theme = 'dark';
  let catalog = [];
  let filteredEffects = [];
  let currentPage = 1;
  let pageSize = 24;
  let selectedEffect = null;
  let codeTab = 'html';
  let showAllCategories = false;
  let compactView = false;
  let randomSeed = 0;
  let suggestionFocus = -1;
  let searchDebounce = null;
  let lastFocusedElement = null;

  const savedMap = new Map(readJSON(STORAGE.saved, []).map(item => typeof item === 'string' ? [item, Date.now()] : [item.id, item.savedAt || Date.now()]));
  const recentSearches = readJSON(STORAGE.recent, []);
  const userRatings = readJSON(STORAGE.ratings, {});

  function safeGet(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch (_) { return fallback; } }
  function readJSON(key, fallback) { try { const value = JSON.parse(localStorage.getItem(key)); return value == null ? fallback : value; } catch (_) { return fallback; } }
  function writeJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { showToast('Storage is full or unavailable.'); } }
  function tr(key) { return (translations[language] && translations[language][key]) || translations.en[key] || key; }
  function formatCount(n) { return Number(n).toLocaleString(language === 'fa' ? 'fa-IR' : 'en-US'); }
  function substitute(str, data) { return String(str).replace(/\{(\w+)\}/g, (_, k) => data[k] == null ? '' : formatCount(data[k])); }
  function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function safeKey(key) { return String(key).replace(/[^a-zA-Z0-9_-]/g, ''); }
  function getSavedArray() { return Array.from(savedMap.entries()).map(([id, savedAt]) => ({ id, savedAt })); }
  function isSaved(id) { return savedMap.has(id); }
  function persistSaved() { writeJSON(STORAGE.saved, getSavedArray()); updateSavedCount(); }
  function persistRecent() { writeJSON(STORAGE.recent, recentSearches.slice(0, 12)); }
  function effectById(id) { return catalog.find(effect => effect.id === id); }
  function getUserRating(id) { return Number(userRatings[id] || 0); }
  function getDisplayRating(effect) { return getUserRating(effect.id) || effect.rating; }

  function validateCatalog(items) {
    const newItems = items.filter(effect => effect.isNew === true);
    const newCssHashes = new Set(newItems.map(effect => effect.css));
    const checks = {
      count: items.length === 10400,
      baseCatalogPreserved: items.filter(effect => !effect.isNew).length === 10000,
      exactly400NewEffects: newItems.length === 400,
      uniqueIds: new Set(items.map(x => x.id)).size === items.length,
      uniqueSlugs: new Set(items.map(x => x.slug)).size === items.length,
      uniqueNames: new Set(items.map(x => x.name)).size === items.length,
      newCSSIsDistinct: newCssHashes.size === newItems.length,
      newFamilies: new Set(newItems.map(effect => effect.familySlug)).size === 40,
      fields: items.every(x => x.id && x.slug && x.name && x.description && x.categories.length && x.html.includes('xcss-effect-root') && x.css.length > 150 && /(animation|transition)/i.test(x.css))
    };
    const validCategories = new Set(XCSSCatalog.categories);
    checks.categories = items.every(effect => effect.categories.every(category => validCategories.has(category)) && validCategories.has(effect.category));
    checks.code = items.every(effect => effect.css.length > 150 && effect.html.length > 30 && typeof effect.javascript === 'string');
    checks.newRecordsTagged = newItems.every(effect => effect.isNew && effect.tags.includes('new') && effect.createdAt.startsWith('2026-12-20'));
    const passed = Object.values(checks).every(Boolean);
    window.XCSSValidation = { passed, checks, recordCount: items.length, newEffectCount:newItems.length, newFamilyCount:new Set(newItems.map(effect=>effect.familySlug)).size, familyCount: XCSSCatalog.families.length, styleCount: XCSSCatalog.styles.length, motionCount: XCSSCatalog.motions.length, directionCount: XCSSCatalog.directions.length };
    console.info('[XCSS] Catalog validation', window.XCSSValidation);
    if (!passed) console.error('[XCSS] One or more catalog validation checks failed.');
    return passed;
  }

  function makePreview(effect, options = {}) {
    const root = document.createElement('div');
    root.className = `xcss-live-root ${options.card ? 'in-card' : 'in-modal'} ${options.mini ? 'mini-preview' : ''}`;
    root.dataset.effectId = effect.id;
    root.dataset.kind = effect.kind;
    root.dataset.familySlug = effect.familySlug;
    root.dataset.motion = effect.motion.key;
    root.dataset.direction = effect.direction.key;
    root.dataset.style = effect.palette.key;
    root.style.setProperty('--xcss-c1', effect.palette.c1);
    root.style.setProperty('--xcss-c2', effect.palette.c2);
    root.style.setProperty('--xcss-c3', effect.palette.c3);
    root.style.setProperty('--xcss-duration', `${effect.motion.duration.toFixed(2)}s`);
    root.style.setProperty('--xcss-direction', effect.direction.deg);
    root.style.setProperty('--xcss-angle', effect.direction.key === 'north' ? '0deg' : effect.direction.key === 'east' ? '90deg' : effect.direction.key === 'south' ? '180deg' : '270deg');
    root.style.setProperty('--xcss-shift-x', effect.direction.key === 'east' ? '6px' : effect.direction.key === 'west' ? '-6px' : '0px');
    root.style.setProperty('--xcss-shift-y', effect.direction.key === 'north' ? '-6px' : effect.direction.key === 'south' ? '6px' : '0px');
    if (effect.isNew) {
      root.classList.add(`xcss-${effect.slug}`);
      root.innerHTML = effect.previewHTML;
      const style = document.createElement('style');
      style.dataset.xcssGenerated = effect.id;
      style.textContent = effect.css;
      root.appendChild(style);
      window.XCSSNewEffects?.mountNewEffect(effect, root);
      return root;
    }
    root.innerHTML = XCSSCatalog.innerMarkup(effect);
    if (effect.kind === 'cursor') {
      root.addEventListener('pointermove', e => {
        const el = $('.demo-cursor-scene', root);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--pointer-x', `${e.clientX - rect.left}px`);
        el.style.setProperty('--pointer-y', `${e.clientY - rect.top}px`);
      });
    }
    if (effect.kind === 'button') {
      const btn = $('.demo-button', root);
      btn?.addEventListener('click', event => {
        if (effect.familySlug === 'ripple-action') {
          const rect = btn.getBoundingClientRect();
          const ripple = document.createElement('span');
          ripple.className = 'xcss-ripple';
          ripple.style.left = `${event.clientX - rect.left}px`;
          ripple.style.top = `${event.clientY - rect.top}px`;
          btn.appendChild(ripple);
          ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
        } else {
          btn.classList.remove('is-pressed');
          requestAnimationFrame(() => btn.classList.add('is-pressed'));
          setTimeout(() => btn.classList.remove('is-pressed'), 180);
        }
      });
      if (effect.familySlug === 'magnetic-cta') {
        btn?.addEventListener('pointermove', event => {
          const rect = btn.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - .5;
          const y = (event.clientY - rect.top) / rect.height - .5;
          btn.style.transform = `translate(${x * 7}px, ${y * 5}px)`;
        });
        btn?.addEventListener('pointerleave', () => { btn.style.transform = ''; });
      }
    }
    if (effect.familySlug === 'parallax-orb') {
      const scene = $('.demo-shape-scene', root);
      const shape = $('.demo-shape', root);
      scene?.addEventListener('pointermove', event => {
        const rect = scene.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        if (shape) shape.style.transform = `rotateX(${58-y*20}deg) rotateZ(${-35+x*24}deg) translateY(${-y*4}px)`;
      });
      scene?.addEventListener('pointerleave', () => { if (shape) shape.style.transform = ''; });
    }
    if (effect.familySlug === 'particle-halo') {
      const scene = $('.demo-particle-scene', root);
      scene?.addEventListener('pointermove', event => {
        const rect = scene.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        $$('i', scene).forEach((dot, index) => {
          const a = (index * 37 + 13) % 90;
          const b = (index * 23 + 12) % 78;
          dot.style.left = `${a * .7 + x * 30}%`;
          dot.style.top = `${b * .7 + y * 25}%`;
        });
      });
    }
    if (effect.kind === 'tooltip') {
      const anchor = $('.demo-tooltip-anchor', root);
      anchor?.addEventListener('click', () => anchor.classList.toggle('is-open'));
      anchor?.addEventListener('keydown', e => { if (e.key === 'Escape') anchor.classList.remove('is-open'); });
    }
    if (effect.kind === 'alert') $('.alert-dismiss', root)?.addEventListener('click', () => { const alert = $('.demo-alert', root); if (alert) { alert.style.opacity = '0'; alert.style.transform = 'translateY(6px)'; setTimeout(() => alert.remove(), 180); } });
    if (effect.kind === 'nav') $$('a', root).forEach(a => a.addEventListener('click', e => { e.preventDefault(); $$('.demo-mini-nav a', root).forEach(link => link.classList.remove('selected')); a.classList.add('selected'); }));
    if (effect.kind === 'accordion') $('summary', root)?.addEventListener('click', () => { const plus = $('.accordion-plus', root); if (plus) plus.textContent = $('.demo-accordion', root)?.open ? '−' : '+'; });
    if (effect.kind === 'progress' && effect.motion.key === 'snap') {
      const fill = $('.demo-progress span', root);
      if (fill) { fill.style.width = '8%'; requestAnimationFrame(() => fill.style.width = `${50 + ((effect.idNumber * 7) % 46)}%`); }
    }
    return root;
  }

  function starsHTML(effect, compact = false) {
    const rating = getDisplayRating(effect);
    const own = getUserRating(effect.id);
    return `<div class="rating-row ${compact ? 'compact-rating' : ''}" aria-label="${escapeHTML(rating.toFixed(1))} ${tr('stars')}"><div class="mini-rating-stars" role="group" aria-label="${escapeHTML(tr('rateEffect'))}">${[1,2,3,4,5].map(n => `<button type="button" data-rate-effect="${effect.id}" data-rating="${n}" aria-label="${n} ${escapeHTML(tr('stars'))}" title="${n} ${escapeHTML(tr('stars'))}" class="${n <= Math.round(rating) ? 'filled' : ''} ${own === n ? 'own-rating' : ''}">★</button>`).join('')}</div><span class="rating-value">${rating.toFixed(1)}</span><span class="rating-count">(${formatCount(effect.ratingCount + (own ? 1 : 0))})</span></div>`;
  }

  function renderEffectCard(effect, index, compact = false) {
    const article = document.createElement('article');
    article.className = `effect-card ${compact ? 'dense-card' : ''} ${effect.isNew ? 'new-effect-card' : ''}`;
    article.dataset.effectId = effect.id;
    article.style.setProperty('--card-index', index % 12);
    const preview = makePreview(effect, { card: true });
    const previewFrame = document.createElement('div');
    previewFrame.className = `effect-preview-frame kind-${effect.kind}`;
    previewFrame.appendChild(preview);
    previewFrame.insertAdjacentHTML('beforeend', `${effect.isNew ? '<span class="new-badge">NEW</span>' : ''}<span class="preview-number">${effect.id}</span><button class="preview-open" type="button" data-open-effect="${effect.id}" aria-label="${escapeHTML(tr('openDetails'))}" title="${escapeHTML(tr('viewEffect'))}">↗</button>`);
    const info = document.createElement('div');
    info.className = 'effect-card-info';
    const saveText = isSaved(effect.id) ? tr('removeSaved') : tr('saveEffect');
    const variantSummary = effect.isNew ? escapeHTML(effect.variant.label) : `${escapeHTML(effect.palette.label)} <span>·</span> ${escapeHTML(effect.motion.label)} <span>·</span> ${escapeHTML(effect.direction.label)}`;
    info.innerHTML = `<div class="effect-card-meta"><span class="effect-category-label">${escapeHTML(localizeCategory(effect.category))}</span><span class="effect-type-label ${effect.cssOnly ? 'css-only' : 'js-type'}">${effect.cssOnly ? 'CSS' : 'CSS + JS'}</span></div><h3 class="effect-card-title">${escapeHTML(effect.familyName)}</h3><div class="effect-card-variant">${variantSummary}</div><p class="effect-card-description">${escapeHTML(effect.description.split('.')[0] + '.')}</p><div class="effect-card-tags">${effect.tags.slice(0, 3).map(tag => `<button type="button" class="effect-tag" data-search="${escapeHTML(tag)}">#${escapeHTML(tag)}</button>`).join('')}</div><div class="effect-card-footer">${starsHTML(effect, true)}<button class="save-button ${isSaved(effect.id) ? 'saved' : ''}" type="button" data-save-effect="${effect.id}" aria-pressed="${isSaved(effect.id)}" aria-label="${escapeHTML(saveText)}" title="${escapeHTML(saveText)}">${isSaved(effect.id) ? '♥' : '♡'}</button></div><div class="effect-card-bottom"><span class="difficulty-dot difficulty-${effect.difficulty.toLowerCase()}"></span><span>${escapeHTML(localizeDifficulty(effect.difficulty))}</span><span class="bottom-separator">·</span><span>${escapeHTML(effect.isNew ? 'Original pattern' : effect.motion.label)}</span><button type="button" class="details-text" data-open-effect="${effect.id}">${language === 'fa' ? 'جزئیات' : 'Details'} <span>↗</span></button></div>`;
    article.append(previewFrame, info);
    return article;
  }

  function localizeCategory(category) {
    if (language === 'en') return category;
    const map = { Buttons:'دکمه‌ها','Hover Effects':'هاور','Text Effects':'افکت متن',Typography:'تایپوگرافی',Cards:'کارت‌ها',Inputs:'ورودی‌ها',Forms:'فرم‌ها',Checkboxes:'چک‌باکس‌ها','Radio Buttons':'رادیوها',Toggles:'تاگل‌ها',Switches:'سوئیچ‌ها',Tooltips:'تولتیپ‌ها',Badges:'نشان‌ها',Notifications:'اعلان‌ها',Alerts:'هشدارها','Progress Bars':'نوار پیشرفت',Spinners:'اسپینرها',Loaders:'لودرها','Skeleton Loaders':'اسکلت لودرها',Navigation:'ناوبری',Menus:'منوها',Dropdowns:'کشویی‌ها',Modals:'مودال‌ها',Popups:'پاپ‌آپ‌ها',Tabs:'تب‌ها',Accordions:'آکاردئون‌ها',Backgrounds:'پس‌زمینه‌ها',Gradients:'گرادیان‌ها',Glassmorphism:'گلس‌مورفیسم',Neumorphism:'نئومورفیسم',Neon:'نئون',Glow:'درخشش',Glitch:'گلیچ','3D':'سه‌بعدی',Perspective:'پرسپکتیو',Parallax:'پارالاکس','Scroll Animations':'انیمیشن اسکرول','Page Transitions':'انتقال صفحه','Image Effects':'افکت تصویر','Border Effects':'افکت حاشیه','Shadow Effects':'سایه','Cursor Effects':'افکت نشانگر','Micro Interactions':'ریزتعامل‌ها','Particle Effects':'ذرات',Shapes:'اشکال',Blobs:'بلاب‌ها',Morphing:'تغییر شکل',Waves:'موج‌ها','Liquid Effects':'افکت مایع',Aurora:'شفق قطبی','Mesh Gradients':'گرادیان مش','CSS Art':'هنر CSS',Retro:'رترو',Futuristic:'آینده‌گرا',Cyberpunk:'سایبرپانک',Minimal:'مینیمال',Experimental:'آزمایشی','Developer Tools':'ابزارهای توسعه‌دهنده',Workflow:'گردش‌کار','Data Visualization':'نمایش داده‌ها','Media Controls':'کنترل رسانه','AI & Chat':'هوش مصنوعی و چت',Tables:'جدول‌ها',Commerce:'تجارت','Feedback & Status':'بازخورد و وضعیت'};
    return map[category] || category;
  }
  function localizeDifficulty(difficulty) { if(language==='en') return difficulty; return ({Beginner:'مبتدی',Intermediate:'متوسط',Advanced:'پیشرفته'})[difficulty] || difficulty; }

  function renderCategories() {
    const counts = new Map();
    catalog.forEach(e => e.categories.forEach(cat => counts.set(cat, (counts.get(cat) || 0) + 1)));
    const featured = [
      ['Buttons','✳','catButtons'],['Hover Effects','↗','catHover'],['Loaders','◌','catLoaders'],['Cards','▤','catCards'],['Text Effects','Aa','catText'],['Backgrounds','◉','catBackgrounds'],['Inputs','⌁','catInputs'],['3D','◇','cat3d'],['Border Effects','▱','catBorders'],['Glassmorphism','◈','catGlass']
    ];
    const rest = XCSSCatalog.categories.filter(cat => !featured.some(x => x[0] === cat)).map(cat => [cat,categoryIcon(cat),null]);
    const all = showAllCategories ? [...featured, ...rest] : featured;
    const rail = $('#category-rail');
    rail.innerHTML = all.map(([cat, icon, label]) => `<button type="button" class="category-tile" data-category="${escapeHTML(cat)}"><span class="category-icon">${icon}</span><span class="category-tile-copy"><strong>${label ? tr(label) : escapeHTML(localizeCategory(cat))}</strong><small>${formatCount(counts.get(cat) || 0)} ${language === 'fa' ? 'افکت' : 'effects'}</small></span><span class="category-tile-arrow">↗</span></button>`).join('');
    $('#filter-category').innerHTML = `<option value="">${escapeHTML(tr('allCategories'))}</option>` + XCSSCatalog.categories.map(cat => `<option value="${escapeHTML(cat)}">${escapeHTML(localizeCategory(cat))}</option>`).join('');
    $('#filter-style').innerHTML = `<option value="">${escapeHTML(tr('allStyles'))}</option>` + XCSSCatalog.styles.map(s => `<option value="${escapeHTML(s.label)}">${escapeHTML(s.label)}</option>`).join('');
  }
  function categoryIcon(cat) { const map={'Developer Tools':'⌘','Workflow':'⇢','Data Visualization':'▥','Media Controls':'♫','AI & Chat':'✦','Tables':'▦','Commerce':'◈','Feedback & Status':'✓','Text Effects':'Aa','Typography':'Tt','Inputs':'⌁','Forms':'⌘','Checkboxes':'☑','Toggles':'◐','Switches':'⇄','Cards':'▤','Spinners':'◌','Loaders':'◌','Progress Bars':'▰','Tooltips':'ⓘ','Navigation':'↗','Menus':'☰','Accordions':'⊞','Alerts':'!','Notifications':'♢','Badges':'✦','Backgrounds':'◉','Gradients':'◒','Glassmorphism':'◈','Neumorphism':'◍','Neon':'✳','Glow':'☼','Glitch':'⌁','3D':'◇','Perspective':'⟐','Parallax':'◉','Scroll Animations':'↓','Page Transitions':'⇢','Image Effects':'▧','Border Effects':'▱','Shadow Effects':'◒','Cursor Effects':'⌖','Micro Interactions':'✣','Particle Effects':'⁙','Shapes':'△','Blobs':'◒','Morphing':'⟳','Waves':'≈','Liquid Effects':'∿','Aurora':'☄','Mesh Gradients':'▦','CSS Art':'✳','Retro':'▥','Futuristic':'⌬','Cyberpunk':'⌁','Minimal':'—','Experimental':'✣','Popups':'↗','Modals':'▣','Dropdowns':'▾','Radio Buttons':'◉','Skeleton Loaders':'▤'};return map[cat]||'✦'; }

  function currentFilters() {
    return {
      query: ($('#library-search').value || '').trim().toLowerCase(),
      category: $('#filter-category').value,
      style: $('#filter-style').value,
      difficulty: $('#filter-difficulty').value,
      motion: $('#filter-motion').value,
      cssOnly: $('#filter-css-only').checked,
      interactive: $('#filter-interactive').checked,
      threeD: $('#filter-3d').checked
    };
  }

  function searchHaystack(effect) {
    return `${effect.name} ${effect.familyName} ${effect.description} ${effect.category} ${effect.categories.join(' ')} ${effect.tags.join(' ')} ${effect.features.join(' ')} ${effect.difficulty} ${effect.type} ${effect.motion.label} ${effect.palette.label} ${effect.kind}`.toLowerCase();
  }

  function applyFilters() {
    const f = currentFilters();
    let list = catalog.filter(effect => {
      if (f.query && !searchHaystack(effect).includes(f.query)) return false;
      if (f.category && !effect.categories.includes(f.category)) return false;
      if (f.style && effect.style !== f.style) return false;
      if (f.difficulty && effect.difficulty !== f.difficulty) return false;
      if (f.motion && effect.animationType !== f.motion) return false;
      if (f.cssOnly && !effect.cssOnly) return false;
      if (f.interactive && !effect.interactive) return false;
      if (f.threeD && !effect.is3d) return false;
      return true;
    });
    const sort = $('#sort-select').value;
    if (sort === 'popular') list.sort((a,b) => b.saveCount - a.saveCount || b.rating - a.rating);
    else if (sort === 'rated') list.sort((a,b) => b.rating - a.rating || b.ratingCount - a.ratingCount);
    else if (sort === 'saved') list.sort((a,b) => (savedMap.has(b.id) ? 1 : 0) - (savedMap.has(a.id) ? 1 : 0) || b.saveCount-a.saveCount);
    else if (sort === 'newest') list.sort((a,b) => b.createdAt.localeCompare(a.createdAt) || b.idNumber-a.idNumber);
    else if (sort === 'oldest') list.sort((a,b) => a.createdAt.localeCompare(b.createdAt) || a.idNumber-b.idNumber);
    else if (sort === 'az') list.sort((a,b) => a.name.localeCompare(b.name));
    else if (sort === 'za') list.sort((a,b) => b.name.localeCompare(a.name));
    else if (sort === 'random') {
      if (randomSeed === 0) randomSeed = Math.random();
      list.sort((a,b) => hashWithSeed(a.id, randomSeed) - hashWithSeed(b.id, randomSeed));
    }
    filteredEffects = list;
    currentPage = Math.min(currentPage, Math.max(1, Math.ceil(filteredEffects.length / pageSize)));
    renderEffects();
    updateFilterBadges(f);
    updateSearchClearButtons();
  }

  function hashWithSeed(str, seed) { let h = 2166136261 ^ Math.floor(seed * 1e9); for (let i=0;i<str.length;i++) { h ^= str.charCodeAt(i); h = Math.imul(h,16777619); } return (h>>>0) / 4294967295; }

  function renderEffects() {
    const grid = $('#effects-grid');
    grid.innerHTML = '';
    grid.classList.toggle('compact-grid', compactView);
    const start = (currentPage - 1) * pageSize;
    const visible = filteredEffects.slice(start, start + pageSize);
    const frag = document.createDocumentFragment();
    visible.forEach((effect, index) => frag.appendChild(renderEffectCard(effect, index, compactView)));
    grid.appendChild(frag);
    const empty = filteredEffects.length === 0;
    $('#empty-state').hidden = !empty;
    grid.hidden = empty;
    const end = Math.min(start + visible.length, filteredEffects.length);
    $('#results-count').textContent = substitute(tr('resultsOf'), { shown: visible.length, total: filteredEffects.length });
    renderPagination();
    $('#pagination-note').textContent = language === 'fa' ? `${formatCount(filteredEffects.length)} افکت · هر صفحه چیز تازه‌ای دارد` : `${formatCount(filteredEffects.length)} effects · every page has something new`;
    $('#stat-total').textContent = formatCount(catalog.length);
    $('#stat-categories').textContent = `${formatCount(XCSSCatalog.categories.length)}+`;
    $('#page-size').value = String(pageSize);
  }

  function renderPagination() {
    const totalPages = Math.ceil(filteredEffects.length / pageSize);
    const host = $('#pagination');
    if (!totalPages || totalPages === 1) { host.innerHTML = ''; return; }
    const nums = new Set([1, totalPages, currentPage, currentPage - 1, currentPage + 1, currentPage - 2, currentPage + 2]);
    const valid = [...nums].filter(n => n >= 1 && n <= totalPages).sort((a,b)=>a-b);
    const html = [];
    html.push(`<button type="button" class="page-button page-direction" data-page="${Math.max(1,currentPage-1)}" ${currentPage===1?'disabled':''} aria-label="Previous page">${language==='fa'?'←':'←'}</button>`);
    let prev = 0;
    valid.forEach(n => { if (prev && n-prev > 1) html.push('<span class="page-ellipsis">…</span>'); html.push(`<button type="button" class="page-button ${n===currentPage?'current':''}" data-page="${n}" ${n===currentPage?'aria-current="page"':''}>${formatCount(n)}</button>`); prev=n; });
    html.push(`<button type="button" class="page-button page-direction" data-page="${Math.min(totalPages,currentPage+1)}" ${currentPage===totalPages?'disabled':''} aria-label="Next page">→</button>`);
    host.innerHTML = html.join('');
  }

  function updateFilterBadges(f = currentFilters()) {
    const count = Number(Boolean(f.category))+Number(Boolean(f.style))+Number(Boolean(f.difficulty))+Number(Boolean(f.motion))+Number(f.cssOnly)+Number(f.interactive)+Number(f.threeD);
    $('#active-filter-count').hidden = count === 0;
    $('#active-filter-count').textContent = count;
    const chips = [];
    if (f.category) chips.push(['category', localizeCategory(f.category)]);
    if (f.style) chips.push(['style',f.style]);
    if (f.difficulty) chips.push(['difficulty',localizeDifficulty(f.difficulty)]);
    if (f.motion) chips.push(['motion',({continuous:tr('motionContinuous'),hover:tr('motionHover'),state:tr('motionState'),reveal:tr('motionReveal')})[f.motion] || f.motion]);
    if (f.cssOnly) chips.push(['cssOnly',tr('cssOnly')]);
    if (f.interactive) chips.push(['interactive',tr('interactiveOnly')]);
    if (f.threeD) chips.push(['3d',tr('threeDOnly')]);
    $('#active-chips').innerHTML = chips.map(([key,value]) => `<button type="button" class="active-chip" data-remove-filter="${key}">${escapeHTML(value)} <span>×</span></button>`).join('');
  }

  function resetFilters() {
    $('#library-search').value = '';
    $('#filter-category').value = '';
    $('#filter-style').value = '';
    $('#filter-difficulty').value = '';
    $('#filter-motion').value = '';
    $('#filter-css-only').checked = false;
    $('#filter-interactive').checked = false;
    $('#filter-3d').checked = false;
    $('#sort-select').value = 'popular';
    randomSeed = 0;
    currentPage = 1;
    applyFilters();
  }

  function setSearch(query, options = {}) {
    const value = String(query || '').trim();
    $('#library-search').value = value;
    $('#hero-search-input').value = value;
    currentPage = 1;
    if (options.record && value) addRecentSearch(value);
    applyFilters();
    if (options.focus) $('#library-search').focus();
    if (options.scroll !== false) document.querySelector('#effects').scrollIntoView({behavior: prefersReducedMotion() ? 'auto' : 'smooth', block:'start'});
    closeSuggestions();
    if (options.navigate !== false && value) history.replaceState(null, '', '#effects');
  }

  function addRecentSearch(query) {
    const q = String(query).trim();
    if (!q) return;
    const existing = recentSearches.findIndex(item => item.query.toLowerCase() === q.toLowerCase());
    if (existing >= 0) recentSearches.splice(existing, 1);
    recentSearches.unshift({ query:q, searchedAt:Date.now() });
    recentSearches.splice(12);
    persistRecent();
  }

  function buildSuggestions(input) {
    const query = input.value.trim().toLowerCase();
    closeSuggestions();
    if (!query) return;
    const matches = catalog.filter(effect => searchHaystack(effect).includes(query));
    const familiesByName = [];
    const seen = new Set();
    for (const effect of matches) {
      if (!seen.has(effect.familySlug)) { seen.add(effect.familySlug); familiesByName.push(effect); }
      if (familiesByName.length >= 5) break;
    }
    if (!familiesByName.length) return;
    const list = document.createElement('div');
    list.className = 'search-suggestions';
    list.id = 'search-suggestions';
    list.setAttribute('role','listbox');
    list.innerHTML = familiesByName.map((effect, index) => `<button type="button" class="suggestion-item" role="option" data-suggestion-index="${index}" data-effect-id="${effect.id}"><span class="suggestion-swatch" style="--swatch:${effect.palette.c1}">${categoryIcon(effect.category)}</span><span><strong>${escapeHTML(effect.familyName)}</strong><small>${escapeHTML(localizeCategory(effect.category))} · ${escapeHTML(effect.motion.label)}</small></span><span class="suggestion-arrow">↗</span></button>`).join('') + `<button type="button" class="suggestion-footer" data-submit-query="${escapeHTML(input.value.trim())}">${language==='fa'?'نمایش همهٔ نتایج برای':'Show all results for'} <strong>${escapeHTML(input.value.trim())}</strong><span>↵</span></button>`;
    const formOrWrap = input.id === 'hero-search-input' ? $('#hero-search-form') : $('.library-search-wrap');
    formOrWrap?.appendChild(list);
    suggestionFocus = -1;
  }

  function closeSuggestions() { $$('.search-suggestions').forEach(el => el.remove()); suggestionFocus = -1; }

  function renderSaved() {
    const query = ($('#saved-search').value || '').toLowerCase().trim();
    let items = getSavedArray().map(item => ({ effect:effectById(item.id), savedAt:item.savedAt })).filter(x => x.effect);
    if (query) items = items.filter(x => searchHaystack(x.effect).includes(query));
    const sort = $('#saved-sort').value;
    if (sort === 'savedAt') items.sort((a,b)=>b.savedAt-a.savedAt);
    if (sort === 'az') items.sort((a,b)=>a.effect.name.localeCompare(b.effect.name));
    if (sort === 'rated') items.sort((a,b)=>getDisplayRating(b.effect)-getDisplayRating(a.effect));
    $('#saved-count').textContent = substitute(tr('savedCount'), {count:items.length});
    $('#saved-grid').innerHTML = '';
    $('#saved-grid').classList.toggle('compact-grid', compactView);
    items.forEach((item,i) => $('#saved-grid').appendChild(renderEffectCard(item.effect,i,compactView)));
    $('#saved-empty').hidden = items.length > 0;
    $('#saved-grid').hidden = items.length === 0;
    $('#clear-saved').disabled = savedMap.size === 0;
    $('#saved-search-clear').hidden = !$('#saved-search').value;
  }

  function renderRecent() {
    const list = $('#recent-search-list');
    list.innerHTML = '';
    const q = ($('#saved-search').value || '').toLowerCase();
    recentSearches.forEach((item, index) => {
      const el = document.createElement('div');
      el.className = 'recent-search-item';
      el.innerHTML = `<span class="recent-search-icon">⌕</span><button type="button" class="recent-query" data-repeat-search="${index}"><strong>${escapeHTML(item.query)}</strong><small>${escapeHTML(relativeDate(item.searchedAt))}</small></button><span class="recent-query-count">${formatCount(catalog.filter(e => searchHaystack(e).includes(item.query.toLowerCase())).length)} ${language==='fa'?'نتیجه':'results'}</span><button type="button" class="recent-repeat" data-repeat-search="${index}" aria-label="${escapeHTML(tr('recentSearch'))}" title="${escapeHTML(tr('recentSearch'))}">↻</button><button type="button" class="recent-remove" data-remove-recent="${index}" aria-label="${escapeHTML(tr('removeSearch'))}" title="${escapeHTML(tr('removeSearch'))}">×</button>`;
      if (q && !item.query.toLowerCase().includes(q)) el.hidden = true;
      list.appendChild(el);
    });
    $('#recent-empty').hidden = recentSearches.length > 0;
    $('#recent-search-list').hidden = recentSearches.length === 0;
  }
  function relativeDate(time) { const mins=Math.max(0,Math.floor((Date.now()-time)/60000)); if(mins<1) return language==='fa'?'همین الان':'just now'; if(mins<60) return language==='fa'?`${formatCount(mins)} دقیقه پیش`:`${mins}m ago`; const hours=Math.floor(mins/60); if(hours<24) return language==='fa'?`${formatCount(hours)} ساعت پیش`:`${hours}h ago`; const days=Math.floor(hours/24); return language==='fa'?`${formatCount(days)} روز پیش`:`${days}d ago`; }

  function updateSavedCount() {
    $('#saved-nav-count').textContent = formatCount(savedMap.size);
    $('#saved-nav-count').classList.toggle('has-saved', savedMap.size > 0);
    if (!$('#saved').hidden) renderSaved();
    if (selectedEffect) $('#modal-save').textContent = isSaved(selectedEffect.id) ? '♥' : '♡';
  }

  function toggleSaved(id) {
    const effect = effectById(id);
    if (!effect) return;
    if (savedMap.has(id)) { savedMap.delete(id); showToast(tr('effectRemoved')); }
    else { savedMap.set(id, Date.now()); showToast(tr('effectSaved')); }
    persistSaved();
    const card = $(`[data-effect-id="${id}"]`);
    // Update visible cards without reconstructing all active previews.
    $$(`[data-save-effect="${id}"]`).forEach(btn => { const saved = isSaved(id); btn.classList.toggle('saved',saved); btn.setAttribute('aria-pressed',String(saved)); btn.setAttribute('aria-label',saved?tr('removeSaved'):tr('saveEffect')); btn.title=saved?tr('removeSaved'):tr('saveEffect'); btn.textContent=saved?'♥':'♡'; });
    if (!$('#saved').hidden) renderSaved();
    if (selectedEffect && selectedEffect.id === id) $('#modal-save').textContent = isSaved(id) ? '♥' : '♡';
  }

  function setRating(id, rating) {
    if (!effectById(id)) return;
    userRatings[id] = Math.max(1,Math.min(5,Number(rating)||1));
    writeJSON(STORAGE.ratings,userRatings);
    $$('.effect-card').filter(card => card.dataset.effectId === id).forEach(card => {
      const effect = effectById(id);
      const existing = $('.effect-card-footer .rating-row', card);
      if (existing) existing.outerHTML = starsHTML(effect,true);
    });
    if (selectedEffect && selectedEffect.id === id) {
      renderModalRating(selectedEffect);
      $('#rating-thanks').hidden = false;
    }
    showToast(tr('ratedToast'));
  }

  function renderModalRating(effect) {
    const display = getDisplayRating(effect);
    $('#modal-stars').textContent = '★'.repeat(Math.round(display)) + '☆'.repeat(5-Math.round(display));
    $('#modal-stars').setAttribute('aria-label', `${display.toFixed(1)} ${tr('stars')}`);
    $('#modal-rating-meta').textContent = effect.isNew && effect.ratingCount === 0 && !getUserRating(effect.id) ? (language === 'fa' ? 'هنوز امتیازی ثبت نشده · رأی تو روی همین دستگاه می‌ماند' : 'No ratings yet · your vote stays on this device') : `${display.toFixed(1)} · ${formatCount(effect.ratingCount + (getUserRating(effect.id) ? 1 : 0))} · ${tr('localSample')}`;
    const own = getUserRating(effect.id);
    $$('.rating-picker button').forEach(button => { button.classList.toggle('active',Number(button.dataset.rating) <= (own || 0)); button.setAttribute('aria-checked', String(Number(button.dataset.rating) === own)); });
  }

  function openEffect(id) {
    const effect = effectById(id);
    if (!effect) return;
    selectedEffect = effect;
    lastFocusedElement = document.activeElement;
    $('#modal-effect-id').textContent = effect.id;
    $('#modal-effect-title').textContent = effect.isNew ? effect.name : effect.familyName;
    $('#modal-category').textContent = localizeCategory(effect.category).toUpperCase() + (effect.isNew ? ' · NEW' : '');
    $('#modal-description').textContent = effect.description;
    $('#detail-difficulty').textContent = localizeDifficulty(effect.difficulty);
    $('#detail-type').textContent = effect.cssOnly ? tr('cssOnlyType') : tr('interactiveType');
    $('#detail-id').textContent = effect.id;
    $('#detail-created').textContent = new Intl.DateTimeFormat(language==='fa'?'fa-IR':'en-US',{month:'short',year:'numeric'}).format(new Date(effect.createdAt));
    $('#modal-tags').innerHTML = [effect.isNew ? effect.variant.label : effect.palette.label, effect.motion.label, effect.direction.label, ...effect.tags].slice(0,10).map(tag=>`<span class="detail-tag">${escapeHTML(tag)}</span>`).join('');
    $('#modal-save').textContent = isSaved(id) ? '♥' : '♡';
    $('#modal-save').classList.toggle('saved',isSaved(id));
    $('#modal-save').setAttribute('aria-label',isSaved(id)?tr('removeSaved'):tr('saveEffect'));
    $('#modal-preview').innerHTML='';
    $('#modal-preview').appendChild(makePreview(effect));
    $('#related-effects').innerHTML = relatedEffects(effect).map(other=>`<button type="button" class="related-effect" data-open-effect="${other.id}"><span class="related-swatch" style="--swatch:${other.palette.c1}">${categoryIcon(other.category)}</span><span><strong>${escapeHTML(other.familyName)}</strong><small>${escapeHTML(localizeCategory(other.category))} · ${escapeHTML(other.palette.label)}</small></span><span>↗</span></button>`).join('');
    renderModalRating(effect);
    $('#rating-thanks').hidden = !getUserRating(id);
    codeTab='html';
    setCodeTab('html');
    $('#effect-modal-backdrop').hidden=false;
    $('#effect-modal').hidden=false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(()=>$('#modal-close').focus());
    history.replaceState(null,'',`#effect/${effect.slug}`);
  }

  function relatedEffects(effect) {
    return catalog.filter(other => other.id !== effect.id && (effect.isNew ? (other.familySlug === effect.familySlug || (other.isNew && other.category === effect.category)) : (other.category === effect.category || other.kind === effect.kind))).sort((a,b)=>{
      const as = Number(a.familySlug===effect.familySlug)*3 + Number(a.category===effect.category) + Number(a.kind===effect.kind);
      const bs = Number(b.familySlug===effect.familySlug)*3 + Number(b.category===effect.category) + Number(b.kind===effect.kind);
      return bs-as || b.rating-a.rating;
    }).slice(0,3);
  }

  function closeModal() {
    if ($('#effect-modal').hidden) return;
    $('#effect-modal').hidden = true;
    $('#effect-modal-backdrop').hidden = true;
    document.body.classList.remove('modal-open');
    if (location.hash.startsWith('#effect/')) history.replaceState(null,'','#effects');
    if (lastFocusedElement && document.contains(lastFocusedElement)) lastFocusedElement.focus();
  }

  function setCodeTab(tab) {
    codeTab = tab;
    $$('.code-tab').forEach(btn => { const active=btn.dataset.codeTab===tab; btn.classList.toggle('active',active); btn.setAttribute('aria-selected',String(active)); });
    const code = selectedEffect ? (tab==='html' ? selectedEffect.html : tab==='css' ? selectedEffect.css : (selectedEffect.javascript || `// ${tr('noJS')}`)) : '';
    $('#code-content').textContent = code;
    $('#code-file-name').textContent = tab==='html'?'index.html':tab==='css'?`${selectedEffect?.slug || 'effect'}.css`:`${selectedEffect?.slug || 'effect'}.js`;
    $('#code-content').dataset.codeTab = tab;
  }

  function combinedCSS(effect) {
    return `/* XCSS: ${effect.name}\n * Generated effect snippet — ${effect.id}\n * Rating values displayed in the library are sample/demo values.\n */\n${effect.css}`;
  }
  function standaloneHTML(effect) {
    return `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${escapeHTML(effect.isNew ? effect.name : effect.familyName)} — XCSS</title>\n<style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:28px;background:#111019;color:#f7f6fb;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.xcss-effect-root{padding:28px;display:grid;place-items:center;min-width:260px;min-height:200px;background:radial-gradient(ellipse at center,#211c2b,#15131d 76%);border:1px solid #302b3c;border-radius:18px;overflow:hidden}.demo-text-wrap{display:grid;gap:10px}.demo-checkbox,.demo-toggle{display:flex;align-items:center;gap:10px;cursor:pointer}.demo-field{display:grid;gap:8px;width:min(100%,270px);font:500 12px system-ui;color:#ddd}.demo-field input{width:100%;padding:13px;background:#171522;border:1px solid #454052;color:#fff;border-radius:10px;outline:none}.demo-field input:focus{border-color:var(--xcss-c1);box-shadow:var(--xcss-glow)}.demo-accordion{max-width:320px}.demo-accordion summary{cursor:pointer;padding:12px}.demo-accordion p{font:12px/1.6 system-ui}.xcss-effect-root [data-unused]{display:none}\n${combinedCSS(effect)}\n</style>\n</head>\n<body>\n${effect.html}\n<script>\n${effect.javascript || '// CSS-only effect: no JavaScript needed.'}\n</script>\n</body>\n</html>\n`;
  }
  function downloadBlob(filename, content, type='text/plain;charset=utf-8') {
    const blob = content instanceof Blob ? content : new Blob([content],{type});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href=url; a.download=filename; a.style.display='none'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),1500);
    showToast(tr('downloadStarted'));
  }
  function downloadEffectCSS() { if(selectedEffect) downloadBlob(`xcss-${selectedEffect.slug}.css`,combinedCSS(selectedEffect),'text/css;charset=utf-8'); }
  function downloadEffectHTML() { if(selectedEffect) downloadBlob(`xcss-${selectedEffect.slug}.html`,standaloneHTML(selectedEffect),'text/html;charset=utf-8'); }
  function downloadCompletePackage() {
    if (!selectedEffect) return;
    const effect=selectedEffect;
    const files = [
      {name:'index.html', data:standaloneHTML(effect)},
      {name:`${effect.slug}.css`, data:combinedCSS(effect)},
      {name:`${effect.slug}.js`, data:effect.javascript || '// This effect does not require JavaScript.\n'}
    ];
    downloadBlob(`xcss-${effect.slug}.zip`, makeZip(files), 'application/zip');
  }
  function makeZip(files) {
    const encoder = new TextEncoder();
    const parts=[]; const central=[]; let offset=0;
    const crcTable = makeCrcTable();
    const crc32 = bytes => { let crc=0 ^ (-1); for(let i=0;i<bytes.length;i++) crc=(crc>>>8)^crcTable[(crc^bytes[i])&0xff]; return (crc^(-1))>>>0; };
    const u16=n=>[n&255,(n>>>8)&255]; const u32=n=>[n&255,(n>>>8)&255,(n>>>16)&255,(n>>>24)&255];
    files.forEach(file=>{
      const name=encoder.encode(file.name), data=encoder.encode(file.data), crc=crc32(data);
      const local=new Uint8Array([...u32(0x04034b50),...u16(20),...u16(0),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0),...name,...data]);
      parts.push(local);
      const dir=new Uint8Array([...u32(0x02014b50),...u16(20),...u16(20),...u16(0),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(offset),...name]);
      central.push(dir); offset+=local.length;
    });
    const directorySize=central.reduce((n,p)=>n+p.length,0);
    const end=new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(directorySize),...u32(offset),...u16(0)]);
    return new Blob([...parts,...central,end],{type:'application/zip'});
  }
  function makeCrcTable() { const table=new Uint32Array(256); for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);table[n]=c>>>0;}return table; }

  function showToast(message, type='success') {
    const region = $('#toast-region');
    const toast=document.createElement('div'); toast.className=`toast toast-${type}`;
    toast.innerHTML=`<span class="toast-icon">${type==='error'?'!':'✓'}</span><span>${escapeHTML(message)}</span>`;
    region.appendChild(toast);
    requestAnimationFrame(()=>toast.classList.add('visible'));
    setTimeout(()=>{toast.classList.remove('visible');setTimeout(()=>toast.remove(),250);},2600);
  }

  function switchLanguage(next) {
    language=next;
    document.documentElement.lang=language;
    document.documentElement.dir=language==='fa'?'rtl':'ltr';
    writeJSON(STORAGE.language, language);
    try { localStorage.setItem(STORAGE.language,language); } catch (_) {}
    $('#language-toggle').textContent=language==='fa'?'EN':'FA';
    $('#language-toggle').setAttribute('aria-label',language==='fa'?'Switch to English':'تغییر زبان به فارسی');
    Object.entries(translations[language]).forEach(([key,value])=>{
      $$(`[data-i18n="${key}"]`).forEach(el=>{
        if (key==='manifestoTitle') el.innerHTML=value;
        else if (el.tagName==='OPTION' || el.tagName==='INPUT' || el.tagName==='TEXTAREA') el.textContent=value;
        else el.textContent=value;
      });
      $$(`[data-i18n-placeholder="${key}"]`).forEach(el=>el.placeholder=value);
    });
    $('#theme-icon').textContent=theme==='dark'?'☼':'☾';
    renderCategories();
    applyFilters();
    updateSavedCount();
    renderSaved(); renderRecent();
    if (selectedEffect && !$('#effect-modal').hidden) openEffect(selectedEffect.id);
    document.body.classList.toggle('is-rtl',language==='fa');
  }

  function switchTheme(next) {
    theme=next;
    document.documentElement.dataset.theme=theme;
    try { localStorage.setItem(STORAGE.theme,theme); } catch (_) {}
    $('#theme-icon').textContent=theme==='dark'?'☼':'☾';
    $('#theme-toggle').setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');
  }

  function prefersReducedMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  function applyRoute() {
    const hash=location.hash || '#home';
    if(hash.startsWith('#effect/')) { const slug=hash.slice('#effect/'.length); const effect=catalog.find(e=>e.slug===slug); if(effect) openEffect(effect.id); return; }
    closeModal();
    const utility = hash==='#saved' ? 'saved' : hash==='#recent' ? 'recent' : '';
    const isLibrary = !utility;
    $('.hero').hidden = !isLibrary; $('.stats-strip').hidden=!isLibrary; $('.category-section').hidden=!isLibrary; $('.library-section').hidden=!isLibrary; $('.manifesto-section').hidden=!isLibrary;
    $('#saved').hidden = utility!=='saved'; $('#recent').hidden = utility!=='recent';
    $$('.nav-link').forEach(link=>link.classList.toggle('active',link.dataset.nav===(utility || (hash==='#categories'?'categories':'effects'))));
    if (utility==='saved') renderSaved(); if (utility==='recent') renderRecent();
    if (hash==='#categories') $('#categories').scrollIntoView({behavior:prefersReducedMotion()?'auto':'smooth'});
  }

  function updateSearchClearButtons() {
    $('#hero-search-clear').hidden=!$('#hero-search-input').value;
    $('#clear-library-search').hidden=!$('#library-search').value;
  }

  function attachEvents() {
    $('#language-toggle').addEventListener('click',()=>switchLanguage(language==='en'?'fa':'en'));
    $('#theme-toggle').addEventListener('click',()=>switchTheme(theme==='dark'?'light':'dark'));
    $('#mobile-menu-toggle').addEventListener('click',()=>{const open=$('.main-nav').classList.toggle('mobile-open');$('#mobile-menu-toggle').setAttribute('aria-expanded',String(open));$('#mobile-menu-toggle').textContent=open?'×':'☰';});
    $$('.nav-link').forEach(link=>link.addEventListener('click',()=>{$('.main-nav').classList.remove('mobile-open');$('#mobile-menu-toggle').setAttribute('aria-expanded','false');$('#mobile-menu-toggle').textContent='☰';}));

    $('#hero-search-form').addEventListener('submit',e=>{e.preventDefault();setSearch($('#hero-search-input').value,{record:true});});
    $('#hero-search-input').addEventListener('input',()=>{updateSearchClearButtons();clearTimeout(searchDebounce);searchDebounce=setTimeout(()=>buildSuggestions($('#hero-search-input')),70);});
    $('#hero-search-input').addEventListener('keydown',e=>handleSuggestionKeys(e,$('#hero-search-input')));
    $('#hero-search-clear').addEventListener('click',()=>{ $('#hero-search-input').value=''; updateSearchClearButtons(); closeSuggestions(); $('#hero-search-input').focus(); });
    $('#library-search').addEventListener('input',()=>{currentPage=1;clearTimeout(searchDebounce);searchDebounce=setTimeout(()=>applyFilters(),65);clearTimeout(window.xcssSuggestTimer);window.xcssSuggestTimer=setTimeout(()=>buildSuggestions($('#library-search')),160);});
    $('#library-search').addEventListener('keydown',e=>{ if(e.key==='Enter'){e.preventDefault();addRecentSearch($('#library-search').value);closeSuggestions();applyFilters();} else handleSuggestionKeys(e,$('#library-search')); });
    $('#library-search').addEventListener('focus',()=>{if($('#library-search').value)buildSuggestions($('#library-search'));});
    $('#clear-library-search').addEventListener('click',()=>{ $('#library-search').value='';updateSearchClearButtons();applyFilters();$('#library-search').focus();closeSuggestions(); });
    $$('.hint-chip').forEach(button=>button.addEventListener('click',()=>setSearch(button.dataset.search,{record:true})));
    $('#filter-toggle').addEventListener('click',()=>{const panel=$('#filter-panel');panel.hidden=!panel.hidden;$('#filter-toggle').setAttribute('aria-expanded',String(!panel.hidden));$('#filter-toggle').classList.toggle('is-active',!panel.hidden);});
    ['filter-category','filter-style','filter-difficulty','filter-motion','filter-css-only','filter-interactive','filter-3d','sort-select'].forEach(id=>$('#'+id).addEventListener('change',()=>{currentPage=1;randomSeed=id==='sort-select' && $('#sort-select').value==='random'?Math.random():0;applyFilters();}));
    $('#page-size').addEventListener('change',()=>{pageSize=Number($('#page-size').value)||24;currentPage=1;applyFilters();});
    $('#reset-filters').addEventListener('click',resetFilters); $('#empty-reset').addEventListener('click',resetFilters);
    $('#view-toggle').addEventListener('click',()=>{compactView=!compactView;$('#view-toggle').classList.toggle('active',compactView);$('#view-toggle').setAttribute('aria-label',compactView?'Switch to spacious grid':'Switch to compact grid');renderEffects();if(!$('#saved').hidden)renderSaved();});
    $('#view-all-categories').addEventListener('click',()=>{showAllCategories=!showAllCategories;renderCategories();$('#view-all-categories').querySelector('span').textContent=showAllCategories?(language==='fa'?'نمایش کمتر':'Show fewer'):tr('viewAllCategories');});
    $('#category-rail').addEventListener('click',e=>{const btn=e.target.closest('[data-category]');if(!btn)return;$('#filter-category').value=btn.dataset.category;currentPage=1;applyFilters();if(location.hash!=='#effects')history.replaceState(null,'','#effects');applyRoute();document.querySelector('#effects').scrollIntoView({behavior:prefersReducedMotion()?'auto':'smooth'});});
    $('#pagination').addEventListener('click',e=>{const btn=e.target.closest('[data-page]');if(!btn||btn.disabled)return;currentPage=Number(btn.dataset.page);renderEffects();document.querySelector('#effects').scrollIntoView({behavior:prefersReducedMotion()?'auto':'smooth',block:'start'});});
    $('#active-chips').addEventListener('click',e=>{const btn=e.target.closest('[data-remove-filter]');if(!btn)return;const key=btn.dataset.removeFilter;if(key==='category')$('#filter-category').value='';if(key==='style')$('#filter-style').value='';if(key==='difficulty')$('#filter-difficulty').value='';if(key==='motion')$('#filter-motion').value='';if(key==='cssOnly')$('#filter-css-only').checked=false;if(key==='interactive')$('#filter-interactive').checked=false;if(key==='3d')$('#filter-3d').checked=false;applyFilters();});

    document.body.addEventListener('click',e=>{
      const target=e.target.closest('[data-open-effect]'); if(target){e.preventDefault();openEffect(target.dataset.openEffect);return;}
      const save=e.target.closest('[data-save-effect]');if(save){e.preventDefault();toggleSaved(save.dataset.saveEffect);return;}
      const rate=e.target.closest('[data-rate-effect]');if(rate){e.preventDefault();setRating(rate.dataset.rateEffect,rate.dataset.rating);return;}
      const search=e.target.closest('[data-search]');if(search){setSearch(search.dataset.search,{record:true});return;}
      const repeat=e.target.closest('[data-repeat-search]');if(repeat){const item=recentSearches[Number(repeat.dataset.repeatSearch)];if(item)setSearch(item.query,{record:true});return;}
      const removeRecent=e.target.closest('[data-remove-recent]');if(removeRecent){recentSearches.splice(Number(removeRecent.dataset.removeRecent),1);persistRecent();renderRecent();return;}
      const suggestion=e.target.closest('[data-suggestion-index]');if(suggestion){openEffect(suggestion.dataset.effectId);closeSuggestions();return;}
      const submitQuery=e.target.closest('[data-submit-query]');if(submitQuery){setSearch(submitQuery.dataset.submitQuery,{record:true});return;}
    });
    document.addEventListener('click',e=>{if(!e.target.closest('.library-search-wrap')&&!e.target.closest('#hero-search-form'))closeSuggestions();});
    $('#reset-filters').addEventListener('click',()=>{closeSuggestions();});
    $('#sort-select').addEventListener('change',()=>{if($('#sort-select').value==='random')randomSeed=Math.random();});

    $('#saved-search').addEventListener('input',()=>renderSaved());$('#saved-search-clear').addEventListener('click',()=>{$('#saved-search').value='';renderSaved();});$('#saved-sort').addEventListener('change',renderSaved);
    $('#clear-saved').addEventListener('click',()=>{if(!savedMap.size)return;if(!confirm(tr('clearSavedConfirm')))return;savedMap.clear();persistSaved();renderSaved();});
    $('#clear-recent').addEventListener('click',()=>{if(!recentSearches.length)return;if(!confirm(tr('clearRecentConfirm')))return;recentSearches.splice(0,recentSearches.length);persistRecent();renderRecent();});

    $('#modal-close').addEventListener('click',closeModal);$('#effect-modal-backdrop').addEventListener('click',closeModal);
    $('#modal-save').addEventListener('click',()=>{if(selectedEffect)toggleSaved(selectedEffect.id);});
    $('#modal-share').addEventListener('click',async()=>{if(!selectedEffect)return;const url=`${location.href.split('#')[0]}#effect/${selectedEffect.slug}`;try{if(navigator.share)await navigator.share({title:`${selectedEffect.familyName} — XCSS`,text:selectedEffect.description,url});else{await copyText(url);showToast(tr('copied'));}}catch(err){if(err.name!=='AbortError')showToast('Could not share this effect.','error');}});
    $$('.code-tab').forEach(btn=>btn.addEventListener('click',()=>setCodeTab(btn.dataset.codeTab)));
    $('#copy-code').addEventListener('click',()=>copyText($('#code-content').textContent));
    $('#copy-complete').addEventListener('click',()=>{if(!selectedEffect)return;copyText(`${selectedEffect.html}\n\n<style>\n${combinedCSS(selectedEffect)}\n</style>\n\n<script>\n${selectedEffect.javascript || '// CSS-only effect'}\n</script>`);});
    $('#download-code').addEventListener('click',()=>{if(!selectedEffect)return;const ext=codeTab==='html'?'html':codeTab==='css'?'css':'js';downloadBlob(`xcss-${selectedEffect.slug}.${ext}`,$('#code-content').textContent,ext==='html'?'text/html':ext==='css'?'text/css':'text/javascript');});
    $('#download-css').addEventListener('click',downloadEffectCSS);$('#download-html').addEventListener('click',downloadEffectHTML);$('#download-package').addEventListener('click',downloadCompletePackage);
    $('#rerun-preview').addEventListener('click',()=>{if(!selectedEffect)return;$('#modal-preview').innerHTML='';$('#modal-preview').appendChild(makePreview(selectedEffect));const btn=$('#rerun-preview');btn.classList.add('is-spinning');setTimeout(()=>btn.classList.remove('is-spinning'),550);});
    $('#rating-picker').addEventListener('click',e=>{const btn=e.target.closest('[data-rating]');if(btn&&selectedEffect)setRating(selectedEffect.id,btn.dataset.rating);});
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'){closeModal();closeSuggestions();}
      if((e.key==='/' || (e.key.toLowerCase()==='k' && (e.metaKey||e.ctrlKey))) && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName) && $('#effect-modal').hidden){e.preventDefault();$('#library-search').focus();}
      if(e.key==='Tab' && !$('#effect-modal').hidden) keepModalFocus(e);
    });
    window.addEventListener('hashchange',applyRoute);
    window.addEventListener('resize',()=>closeSuggestions(),{passive:true});
  }

  function handleSuggestionKeys(e,input) {
    const list=$('.search-suggestions');if(!list)return;
    const items=$$('[data-suggestion-index]',list);
    if(e.key==='ArrowDown'){e.preventDefault();suggestionFocus=Math.min(items.length-1,suggestionFocus+1);items.forEach((el,i)=>el.classList.toggle('focused',i===suggestionFocus));}
    else if(e.key==='ArrowUp'){e.preventDefault();suggestionFocus=Math.max(0,suggestionFocus-1);items.forEach((el,i)=>el.classList.toggle('focused',i===suggestionFocus));}
    else if(e.key==='Enter' && suggestionFocus>=0){e.preventDefault();items[suggestionFocus]?.click();}
    else if(e.key==='Escape')closeSuggestions();
  }
  function keepModalFocus(e) { const modal=$('#effect-modal');const focusables=$$('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',modal).filter(el=>!el.hidden);if(!focusables.length)return;const first=focusables[0],last=focusables[focusables.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();} }

  async function copyText(text) {
    try { if(navigator.clipboard&&window.isSecureContext) await navigator.clipboard.writeText(text); else { const area=document.createElement('textarea');area.value=text;area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();const ok=document.execCommand('copy');area.remove();if(!ok)throw new Error('copy failed'); } showToast(tr('copied')); }
    catch (_) { showToast(language==='fa'?'کپی خودکار ناموفق بود؛ متن را دستی انتخاب کن.':'Copy failed. Select the code and copy it manually.','error'); }
  }

  function initParticles() {
    const canvas=$('#particle-canvas');if(!canvas)return;
    const ctx=canvas.getContext('2d');if(!ctx)return;
    const hero=$('.hero');let width=0,height=0,dpr=1,points=[],raf=0,mouse={x:-1000,y:-1000};
    const reduced=prefersReducedMotion();
    function resize(){const rect=hero.getBoundingClientRect();width=rect.width;height=rect.height;dpr=Math.min(window.devicePixelRatio||1,1.5);canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);canvas.style.width=`${width}px`;canvas.style.height=`${height}px`;ctx.setTransform(dpr,0,0,dpr,0,0);const count=Math.max(24,Math.min(72,Math.floor(width/18)));points=Array.from({length:count},(_,i)=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.16,vy:(Math.random()-.5)*.16,r:Math.random()*1.5+.4,phase:Math.random()*6.28}));draw(true);}
    function draw(staticOnly=false){ctx.clearRect(0,0,width,height);const light=document.documentElement.dataset.theme==='light';const line=light?'rgba(130,95,176,.14)':'rgba(196,166,255,.15)';const dot=light?'rgba(139,92,246,.42)':'rgba(216,191,255,.72)';for(let i=0;i<points.length;i++){const p=points[i];if(!staticOnly&&!reduced){p.x+=p.vx;p.y+=p.vy;p.phase+=.012;if(p.x<0||p.x>width)p.vx*=-1;if(p.y<0||p.y>height)p.vy*=-1;}const dx=p.x-mouse.x,dy=p.y-mouse.y,dist=Math.sqrt(dx*dx+dy*dy);if(!staticOnly&&dist<100&&!reduced){p.x+=dx/(dist||1)*-.35;p.y+=dy/(dist||1)*-.35;}ctx.beginPath();ctx.arc(p.x,p.y,p.r+(dist<110?.7:0),0,Math.PI*2);ctx.fillStyle=dot;ctx.fill();for(let j=i+1;j<points.length;j++){const q=points[j],dd=Math.hypot(q.x-p.x,q.y-p.y);if(dd<94){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=line;ctx.lineWidth=.6;ctx.stroke();}}}if(!reduced&&!staticOnly)raf=requestAnimationFrame(()=>draw(false));}
    hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top};},{passive:true});hero.addEventListener('pointerleave',()=>{mouse={x:-1000,y:-1000};});window.addEventListener('resize',()=>{cancelAnimationFrame(raf);resize();},{passive:true});const observer=new MutationObserver(()=>{cancelAnimationFrame(raf);draw(true);if(!reduced)raf=requestAnimationFrame(()=>draw(false));});observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});resize();if(!reduced)raf=requestAnimationFrame(()=>draw(false));
  }

  function init() {
    document.documentElement.dataset.theme=theme;
    document.documentElement.lang=language;
    document.documentElement.dir=language==='fa'?'rtl':'ltr';
    document.body.classList.toggle('is-rtl',language==='fa');
    $('#language-toggle').textContent=language==='fa'?'EN':'FA';
    $('#theme-icon').textContent=theme==='dark'?'☼':'☾';
    $('#current-year').textContent=new Date().getFullYear();
    catalog=XCSSCatalog.createCatalog();
    validateCatalog(catalog);
    renderCategories();
    filteredEffects=catalog.slice();
    applyFilters();
    updateSavedCount();
    renderSaved();
    renderRecent();
    attachEvents();
    initParticles();
    if(language==='fa') switchLanguage('fa');
    applyRoute();
    // Make the 10,400-record catalog and its 400 NEW additions auditable from the browser console.
    window.XCSS = { catalog, validate:()=>validateCatalog(catalog), getEffect:effectById, search:(query)=>catalog.filter(e=>searchHaystack(e).includes(String(query).toLowerCase())) };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
