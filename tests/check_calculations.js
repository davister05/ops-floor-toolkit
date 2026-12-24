#!/usr/bin/env node
// Checks the browser demo's calculations against values computed by LibreOffice from the Excel workbooks.
// Run: node tests/check_calculations.js   (needs only Node; uses a tiny DOM stub)
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function stubEl() {
  const el = {
    children: [], style: {}, dataset: {}, value: "", textContent: "", innerHTML: "", className: "",
    classList: { add() {}, toggle() {} },
    appendChild(c) { this.children.push(c); return c; },
    addEventListener() {}, setAttribute() {}, getAttribute() { return null; },
    querySelectorAll() { return []; },
  };
  return el;
}
const document = {
  getElementById: () => stubEl(),
  createElement: () => stubEl(),
  querySelectorAll: () => [],
};
const window = {};
vm.runInNewContext(js, { document, window, Node: function Node() {}, console });
const O = window.OpsFloor;

let failures = 0;
function near(name, got, want, tol = 1e-6) {
  const ok = typeof want === "string" ? got === want : Math.abs(got - want) <= tol;
  if (!ok) failures++;
  console.log((ok ? "PASS " : "FAIL ") + name + ": got " + got + ", expected " + want);
}

const D = O.DEFAULTS;
const r = O.calcRate(D.rate);
near("rate planned hours", r.plannedH, 850);
near("rate actual hours", r.actualH, 866);
near("rate hours variance", r.hoursVar, 16);
near("rate units", r.units, 177710);
near("rate blended target UPH", r.blendedTarget, 232.894736842105, 1e-6);
near("rate blended actual UPH", r.blendedActual, 231.393229166667, 1e-6);
near("rate indirect labor %", r.indirectPct, 0.113163972286374, 1e-9);

const p = O.calcPareto(D.pareto);
near("pareto total defects", p.total, 500);
near("pareto DPMO", p.dpmo, 4000);
near("pareto yield", p.yieldPct, 0.996);
near("pareto top 3 share", p.top3, 0.71);
near("pareto vs target", p.vsTarget, 500);
near("pareto status", p.onTarget ? "On Target" : "Above Target - Action Needed", "Above Target - Action Needed");
near("pareto vital few count", p.vitalCount, 3);
near("pareto cumulative after 3rd", p.lines[2].cum, 0.71);

const b = O.calcBridge(D.bridge);
near("bridge variance", b.variance, -6.5);
near("bridge % to target", b.pctToTarget, 0.927777777777778, 1e-9);
near("bridge explained", b.explained, -6.5);
near("bridge unexplained", b.unexplained, 0);
near("bridge status", b.status, "Balanced");
near("bridge callout", O.bridgeCallout(D.bridge, b),
  "[Week 12 - Example] Pack Singles UPH: Actual 83.5 vs. Target 90.0 (-6.5 variance, 92.8% to target). Top driver: SLAM Line 2 Conveyor Jam (22 min) (-3.2). Bridge status: Balanced.");

const w = O.calcWhatIf(D.whatif);
near("what-if planned HC", w.planned, 106);
near("what-if actual HC", w.actual, 97);
near("what-if HC gap", w.hcGap, -9);
near("what-if call-out rate", w.callRate, 0.0849056603773585, 1e-9);
near("what-if volume", w.volume, 225435);
near("what-if capacity", w.capacity, 216700);
near("what-if backlog", w.backlog, -8735);
near("what-if hours gap", w.hoursGap, 30.5628465003465, 1e-6);
near("what-if action", w.action, "Call VET / Request Labor Share");
near("what-if tier", w.tier, "Tier 2 (6-12%): Pull Backups + OM");
near("what-if net", w.net, "NET SHORTFALL");

console.log(failures ? "\n" + failures + " check(s) failed" : "\nAll checks passed");
process.exit(failures ? 1 : 0);
