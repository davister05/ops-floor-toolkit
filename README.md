# 📊 Ops Floor Toolkit

**Shift operations templates and a zero-dependency browser demo for frontline operations leaders**, built by [Terry Davis](https://github.com/davister05).

**▶ Live demo:** [https://davister05.github.io/ops-floor-toolkit/](https://davister05.github.io/ops-floor-toolkit/)

> EXAMPLE DATA — every number in the workbooks and the demo is an illustrative placeholder, not real site data.

---

## What's inside

### Excel workbooks (`workbooks/`)

| Workbook | Tabs | Use |
|---|---|---|
| [Shift_Operations_Analytics_Toolkit.xlsx](workbooks/Shift_Operations_Analytics_Toolkit.xlsx) | Start Here · Shift Rate & Labor · Pareto & DPMO · Metric Bridge · CI Impact & Wins Log | Per-shift and weekly rate, labor, quality, variance, and continuous-improvement tracking |
| [Shift_WhatIf_Model.xlsx](workbooks/Shift_WhatIf_Model.xlsx) | What-If Simulator · Cross-Training Matrix · Call-Out Playbook | Model call-outs, volume shock, and labor share before the shift starts |

- **Blue cells are inputs**; black cells are formulas. No macros, no VBA, no external links.
- Edit blue cells and the KPI cards, totals, reconciliation checks, and charts update automatically.
- The **Metric Bridge** tab builds a copy-ready stand-up / email callout.

### Browser demo ([`index.html`](index.html))

The same logic as the workbooks, running in any browser with no install:

| Tab | Shows |
|---|---|
| **Top-3 Shift Checklist** | Three editable, checkable shift priorities with Safety / Quality / Delivery / Flow tags, Pre-Shift / Mid-Shift / Handoff presets, phone auto-save, Copy Handoff, and Reset Shift |
| **Shift Rate & Labor** | Planned vs. actual hours, labor variance, blended UPH vs. target, indirect labor % |
| **Pareto & DPMO** | Defect totals, DPMO vs. target, yield, cumulative %, 80/20 vital-few flags, bar chart |
| **Metric Bridge** | Variance decomposition by driver, reconciliation check, auto-generated stand-up callout |
| **What-If Simulator** | Call-out rate, effective headcount, capacity vs. adjusted volume, hours gap, recommended action, playbook tier |

Edit any blue input and everything recalculates. **Reset example data** restores the sample values.

## Formulas (as in the workbooks)

- **Actual UPH** = Units ÷ Actual Hours (direct paths only)
- **Blended Target UPH** = Σ(Planned Hours × Target UPH) ÷ Direct Planned Hours
- **Blended Actual UPH** = Total Units ÷ Direct Actual Hours
- **DPMO** = Defects ÷ Units × 1,000,000
- **Vital Few** = categories whose cumulative share is ≤ 80%
- **Effective HC** = Planned HC − Call-Outs + Labor Share
- **Shift Capacity** = Effective HC × Shift Hours × Target UPH
- **Recommended Action:** Hours Gap > 10 → Call VET / Request Labor Share · < −15 → Offer VTO · otherwise Hold / Rebalance Internal

## Verify

The demo's calculations are checked against values computed by LibreOffice from the Excel workbooks:

```bash
node tests/check_calculations.js
```

## Publish on GitHub Pages

Repo **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.

## Related

- [lean-multi-agent-os](https://github.com/davister05/lean-multi-agent-os) — Lean operating system for AI agent teams
- [voice-handoff-ux-demo](https://github.com/davister05/voice-handoff-ux-demo) — direct voice-to-bot handoff prototype

## License

MIT © 2026 Terry Davis.

Independent personal project. Not affiliated with or endorsed by any employer.
---

### Need a Custom Tool or Automation Like This?

Need a custom floor tracker, CSV cleanup script, or 1-page shop SOP tailored to your operation? I build scoped Python data-cleanup scripts, Google Sheets/Zapier/Make automations, KPI dashboards, and lightweight custom web tools with fast 24–48 hr turnaround.

**[View services & book directly on Contra (0% commission) →](https://contra.com/terry_davis_as42l2tr)**
