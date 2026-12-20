#!/usr/bin/env node
'use strict';

const catalogModule = require('../js/catalog.js');
const catalog = catalogModule.createCatalog();
const errors = [];
const checks = {};
const check = (name, ok, details = '') => {
  checks[name] = Boolean(ok);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${details ? ` — ${details}` : ''}`);
  if (!ok) errors.push(name);
};
const categories = new Set(catalogModule.categories);
const unique = key => new Set(catalog.map(effect => effect[key])).size;
const newEffects = catalog.filter(effect => effect.isNew === true);
const baseEffects = catalog.filter(effect => !effect.isNew);

check('exactly 10,400 effect records', catalog.length === 10400, `${catalog.length} records`);
check('10,000 original records preserved', baseEffects.length === 10000, `${baseEffects.length} original records`);
check('exactly 400 NEW records', newEffects.length === 400, `${newEffects.length} new records`);
check('40 separate new families', new Set(newEffects.map(effect => effect.familySlug)).size === 40, `${new Set(newEffects.map(effect => effect.familySlug)).size} new families`);
check('each new family has ten named treatments', (() => { const grouped = new Map(); for (const effect of newEffects) { if (!grouped.has(effect.familySlug)) grouped.set(effect.familySlug, new Set()); grouped.get(effect.familySlug).add(effect.variant.key); } return grouped.size === 40 && [...grouped.values()].every(set => set.size === 10); })(), '40 families × 10 treatments');
check('NEW IDs occupy the reserved range', newEffects.every(effect => effect.idNumber >= 10001 && effect.idNumber <= 10400) && new Set(newEffects.map(effect => effect.idNumber)).size === 400, 'XCSS-10001 to XCSS-10400');
check('all NEW records have the NEW tag and date', newEffects.every(effect => effect.isNew && effect.tags.includes('new') && effect.createdAt.startsWith('2026-12-20')), 'all additions are tagged and dated');
check('NEW CSS definitions are distinct', new Set(newEffects.map(effect => effect.css)).size === newEffects.length, `${new Set(newEffects.map(effect => effect.css)).size} unique CSS definitions`);
check('NEW HTML previews are distinct', new Set(newEffects.map(effect => effect.html)).size === newEffects.length, `${new Set(newEffects.map(effect => effect.html)).size} unique HTML previews`);
const baseCSS = new Set(baseEffects.map(effect => effect.css));
const baseHTML = new Set(baseEffects.map(effect => effect.html));
check('NEW CSS does not duplicate a legacy definition', newEffects.every(effect => !baseCSS.has(effect.css)), 'no exact CSS definition reused from the original catalogue');
check('NEW HTML does not duplicate a legacy preview', newEffects.every(effect => !baseHTML.has(effect.html)), 'no exact HTML preview reused from the original catalogue');
check('unique IDs', unique('id') === catalog.length, `${unique('id')} distinct IDs`);
check('unique slugs', unique('slug') === catalog.length, `${unique('slug')} distinct slugs`);
check('unique names', unique('name') === catalog.length, `${unique('name')} distinct names`);
check('all categories are registered', catalog.every(effect => categories.has(effect.category) && effect.categories.length > 0 && effect.categories.every(category => categories.has(category))), `${catalogModule.categories.length} registered categories`);
check('required fields exist', catalog.every(effect => effect.id && effect.slug && effect.name && effect.description && effect.kind && effect.difficulty && effect.type && Array.isArray(effect.tags) && Array.isArray(effect.features)), 'schema basics');
check('each record has HTML preview', catalog.every(effect => typeof effect.html === 'string' && effect.html.includes('xcss-effect-root')), 'non-empty markup');
check('each record has CSS source and motion behavior', catalog.every(effect => typeof effect.css === 'string' && effect.css.length > 150 && /(animation|transition)/i.test(effect.css)), 'non-empty CSS with animation or transition');
check('optional JavaScript is a string', catalog.every(effect => typeof effect.javascript === 'string'), 'empty string means CSS-only');
check('no obvious duplicate selector punctuation', catalog.every(effect => !effect.css.includes('..xcss-')), 'no malformed double-dot selectors');
check('CSS brace counts balance', catalog.every(effect => {
  const css = effect.css;
  let depth = 0;
  for (const char of css) { if (char === '{') depth++; if (char === '}') depth--; if (depth < 0) return false; }
  return depth === 0;
}), 'simple lexical balance check');
check('original combinatorial dimensions remain intact', baseEffects.length === catalogModule.families.length * catalogModule.styles.length * catalogModule.motions.length * catalogModule.directions.length, `${catalogModule.families.length} original families × ${catalogModule.styles.length} palettes × ${catalogModule.motions.length} motions × ${catalogModule.directions.length} directions`);
check('CSS braces balance in every record', catalog.every(effect => { let depth = 0; for (const char of effect.css) { if (char === '{') depth++; if (char === '}') depth--; if (depth < 0) return false; } return depth === 0; }), 'basic lexical brace-balance check');

const cssOnly = catalog.filter(effect => effect.cssOnly).length;
const jsEffects = catalog.length - cssOnly;
console.log('\nCatalog summary');
console.log(`  Records: ${catalog.length.toLocaleString('en-US')}`);
console.log(`  Original families: ${catalogModule.families.length}`);
console.log(`  NEW families: ${new Set(newEffects.map(effect => effect.familySlug)).size}`);
console.log(`  NEW records: ${newEffects.length}`);
console.log(`  Categories: ${catalogModule.categories.length}`);
console.log(`  CSS-only: ${cssOnly.toLocaleString('en-US')}`);
console.log(`  CSS + JS: ${jsEffects.toLocaleString('en-US')}`);
console.log(`  Validation: ${errors.length === 0 ? 'PASSED' : 'FAILED'}`);
if (errors.length) {
  console.error(`\nFailed checks: ${errors.join(', ')}`);
  process.exitCode = 1;
}
