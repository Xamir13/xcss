# XCSS — Research notes for the 400 NEW effects

Updated: 20 December 2026

## Research approach

The new collection was designed around practical interface patterns that solve different product problems, rather than producing another set of glow, gradient, and button-hover variations. Reference libraries were used to map the breadth of component families and interaction conventions. Implementations in this repository are original XCSS markup/CSS/JavaScript; reference sites are not copied as source code.

### Reference material

- [CSS Portal UI catalogue](https://aestheta.ai/css-portal-ui/docs) — common form, input, loader, toggle, tooltip, and control patterns.
- [UIXplor component library](https://www.uixplor.com/) — developer tools, generators, micro-interactions, and component collection groupings.
- [CSS examples catalogue](https://wpdean.com/css-examples/) — navigation, forms, dashboards, charts, cards, and motion categories.
- [Chrome: Motion guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion?hl=en) — motion preferences, reducing unnecessary spatial movement, and keeping functional transitions intact.
- [MDN: Using media queries for accessibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility) — `prefers-reduced-motion` and user-controlled motion preferences.
- [W3C WSG: Web Sustainability Guidelines](https://www.w3.org/TR/2026/DNOTE-web-sustainability-guidelines-20260819/) — animation should support understanding, remain lightweight, and be controllable.

## New component families

1. Command Palette
2. Keyboard Shortcut Hint
3. One-Time Password Field
4. Password Strength Meter
5. Validation Checklist
6. Autocomplete Chips
7. Dual Range Slider
8. Calendar Picker
9. Upload Dropzone
10. Wizard Stepper
11. Kanban Column
12. Timeline Track
13. Breadcrumb Trail
14. Radial Action Menu
15. Context Menu Surface
16. Mega Navigation Panel
17. Sortable Table Header
18. Table Row Action Reveal
19. Sliding Pagination Rail
20. Code Diff Highlight Panel
21. Terminal Command Prompt
22. Copy Snippet Panel
23. Donut Chart with Center Metric
24. Sparkline Metric Card
25. Stacked Comparison Bars
26. Activity Heatmap Grid
27. Gauge Meter
28. Audio Waveform Control
29. Video Scrubber
30. Before/After Comparison Slider
31. Gallery Filmstrip
32. Chat Typing Indicator
33. Message Delivery Status
34. Reaction Picker
35. Rating Slider
36. Task Checklist
37. Toast Notification Stack
38. Filter Chips
39. AI Streaming Response
40. Invoice Summary

Each family has ten interaction/motion treatments: Soft Rise, Edge Trace, Elastic Response, Scan Reveal, Orbit Accent, Depth Shift, Pulse Feedback, Split Reveal, Gradient Flow, and Focus Bloom. Each treatment receives its own record, ID, slug, preview, CSS, tags, and NEW marker.

## Validation criteria

The included `scripts/validate-catalog.cjs` checks:

- 10,400 total records (10,000 original + 400 NEW)
- 40 NEW families and exactly 400 records marked `isNew`
- `NEW` tag and creation date on every addition
- unique IDs, slugs, and names across the whole catalogue
- distinct HTML preview and CSS definitions across the NEW set
- valid category membership and required record fields
- non-empty HTML, CSS, and correctly typed optional JavaScript
- basic CSS brace balance and original catalogue dimensions

Run:

```bash
node scripts/validate-catalog.cjs
```
