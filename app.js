// ═══════════════════════════════════════════
//  DCF Valuation Tool — Multi-Company v2
//  + Comparables + Recommendation Engine
// ═══════════════════════════════════════════

const STORAGE_KEY = 'dcf_companies_v2';
let companies = [];
let currentId = null;

const PRELOADED = [
  {id:"dcfadyen",data:{companyName:"ADYEN N.V.",ticker:"ADYEN",currency:"€",revFY0:1996.1,revFY1:2364.2,ebitdaMarginFY0:0.5,ebitdaMarginFY1:0.53,daPercent:0.02,taxRate:0.257,capexPercent:0.05,nwcPercent:0.03,g1:0.21,g2:0.19,g3:0.17,g4:0.15,g5:0.12,ebitdaMarginTarget:0.55,wacc:0.095,terminalG:0.03,sharesOut:31.16,currentPrice:873,netCash:3280,peerEVEBITDA:25,peerPE:30,peerEVRev:12,peerEVFCF:35,peerPEG:1.5,netIncomeFY0:925.2,netIncomeFY1:1062.5,financeIncome:160,fcfReported:null,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfmicrosoft",data:{companyName:"MICROSOFT CORP.",ticker:"MSFT",currency:"$",revFY0:245100,revFY1:281700,ebitdaMarginFY0:0.536,ebitdaMarginFY1:0.568,daPercent:0.11,taxRate:0.18,capexPercent:0.23,nwcPercent:0.03,g1:0.14,g2:0.13,g3:0.12,g4:0.11,g5:0.1,ebitdaMarginTarget:0.58,wacc:0.095,terminalG:0.03,sharesOut:7433,currentPrice:415,netCash:-10000,peerEVEBITDA:25,peerPE:30,peerEVRev:12,peerEVFCF:30,peerPEG:2.0,netIncomeFY0:88100,netIncomeFY1:101000,financeIncome:2500,fcfReported:74000,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfnvidia",data:{companyName:"NVIDIA CORP.",ticker:"NVDA",currency:"$",revFY0:60900,revFY1:130500,ebitdaMarginFY0:0.557,ebitdaMarginFY1:0.674,daPercent:0.025,taxRate:0.12,capexPercent:0.025,nwcPercent:0.03,g1:0.4,g2:0.3,g3:0.22,g4:0.18,g5:0.15,ebitdaMarginTarget:0.65,wacc:0.11,terminalG:0.035,sharesOut:24500,currentPrice:125,netCash:31000,peerEVEBITDA:35,peerPE:30,peerEVRev:20,peerEVFCF:40,peerPEG:1.0,netIncomeFY0:29760,netIncomeFY1:72880,financeIncome:500,fcfReported:60000,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfalphabet",data:{companyName:"ALPHABET INC.",ticker:"GOOGL",currency:"$",revFY0:307400,revFY1:350000,ebitdaMarginFY0:0.315,ebitdaMarginFY1:0.329,daPercent:0.04,taxRate:0.12,capexPercent:0.15,nwcPercent:0.02,g1:0.13,g2:0.12,g3:0.11,g4:0.1,g5:0.09,ebitdaMarginTarget:0.36,wacc:0.1,terminalG:0.03,sharesOut:12200,currentPrice:165,netCash:90000,peerEVEBITDA:20,peerPE:22,peerEVRev:6,peerEVFCF:25,peerPEG:1.5,netIncomeFY0:73800,netIncomeFY1:86000,financeIncome:3000,fcfReported:69000,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfapple",data:{companyName:"APPLE INC.",ticker:"AAPL",currency:"$",revFY0:383300,revFY1:391000,ebitdaMarginFY0:0.343,ebitdaMarginFY1:0.35,daPercent:0.03,taxRate:0.162,capexPercent:0.025,nwcPercent:0.02,g1:0.07,g2:0.07,g3:0.06,g4:0.05,g5:0.05,ebitdaMarginTarget:0.37,wacc:0.09,terminalG:0.025,sharesOut:15120,currentPrice:225,netCash:47000,peerEVEBITDA:22,peerPE:28,peerEVRev:8,peerEVFCF:28,peerPEG:2.5,netIncomeFY0:93700,netIncomeFY1:97000,financeIncome:1500,fcfReported:110000,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfamazon",data:{companyName:"AMAZON.COM INC.",ticker:"AMZN",currency:"$",revFY0:575000,revFY1:638000,ebitdaMarginFY0:0.145,ebitdaMarginFY1:0.18,daPercent:0.047,taxRate:0.14,capexPercent:0.13,nwcPercent:0.025,g1:0.11,g2:0.11,g3:0.1,g4:0.09,g5:0.08,ebitdaMarginTarget:0.22,wacc:0.1,terminalG:0.03,sharesOut:10500,currentPrice:195,netCash:-20000,peerEVEBITDA:18,peerPE:35,peerEVRev:3.5,peerEVFCF:30,peerPEG:1.5,netIncomeFY0:30400,netIncomeFY1:48000,financeIncome:1000,fcfReported:35000,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfmetaplatforms",data:{companyName:"META PLATFORMS INC.",ticker:"META",currency:"$",revFY0:134900,revFY1:164500,ebitdaMarginFY0:0.467,ebitdaMarginFY1:0.517,daPercent:0.095,taxRate:0.12,capexPercent:0.234,nwcPercent:0.02,g1:0.18,g2:0.15,g3:0.13,g4:0.11,g5:0.1,ebitdaMarginTarget:0.52,wacc:0.1,terminalG:0.03,sharesOut:2530,currentPrice:560,netCash:42000,peerEVEBITDA:18,peerPE:22,peerEVRev:8,peerEVFCF:25,peerPEG:1.2,netIncomeFY0:39100,netIncomeFY1:55000,financeIncome:1500,fcfReported:52000,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfalibaba",data:{companyName:"ALIBABA GROUP",ticker:"BABA",currency:"$",revFY0:130400,revFY1:137300,ebitdaMarginFY0:0.165,ebitdaMarginFY1:0.182,daPercent:0.04,taxRate:0.15,capexPercent:0.062,nwcPercent:0.03,g1:0.08,g2:0.08,g3:0.07,g4:0.06,g5:0.06,ebitdaMarginTarget:0.2,wacc:0.11,terminalG:0.03,sharesOut:19500,currentPrice:140,netCash:30000,peerEVEBITDA:12,peerPE:12,peerEVRev:2,peerEVFCF:15,peerPEG:1.0,netIncomeFY0:11000,netIncomeFY1:14000,financeIncome:500,fcfReported:18000,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfbookingholdings",data:{companyName:"BOOKING HOLDINGS INC.",ticker:"BKNG",currency:"$",revFY0:21365,revFY1:23739,ebitdaMarginFY0:0.373,ebitdaMarginFY1:0.388,daPercent:0.05,taxRate:0.18,capexPercent:0.023,nwcPercent:0.02,g1:0.1,g2:0.09,g3:0.08,g4:0.07,g5:0.06,ebitdaMarginTarget:0.42,wacc:0.095,terminalG:0.025,sharesOut:33,currentPrice:4500,netCash:-8000,peerEVEBITDA:18,peerPE:25,peerEVRev:7,peerEVFCF:22,peerPEG:2.0,netIncomeFY0:4300,netIncomeFY1:5100,financeIncome:200,fcfReported:7200,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfservicenow",data:{companyName:"SERVICENOW INC.",ticker:"NOW",currency:"$",revFY0:8971,revFY1:10984,ebitdaMarginFY0:0.286,ebitdaMarginFY1:0.309,daPercent:0.046,taxRate:0.16,capexPercent:0.055,nwcPercent:0.03,g1:0.22,g2:0.2,g3:0.18,g4:0.16,g5:0.14,ebitdaMarginTarget:0.35,wacc:0.1,terminalG:0.035,sharesOut:207,currentPrice:870,netCash:6000,peerEVEBITDA:35,peerPE:50,peerEVRev:16,peerEVFCF:45,peerPEG:2.0,netIncomeFY0:1580,netIncomeFY1:2200,financeIncome:200,fcfReported:3200,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfadobe",data:{companyName:"ADOBE INC.",ticker:"ADBE",currency:"$",revFY0:19409,revFY1:21505,ebitdaMarginFY0:0.456,ebitdaMarginFY1:0.474,daPercent:0.074,taxRate:0.18,capexPercent:0.028,nwcPercent:0.025,g1:0.11,g2:0.11,g3:0.1,g4:0.09,g5:0.08,ebitdaMarginTarget:0.5,wacc:0.095,terminalG:0.03,sharesOut:435,currentPrice:410,netCash:2000,peerEVEBITDA:25,peerPE:28,peerEVRev:10,peerEVFCF:28,peerPEG:2.0,netIncomeFY0:5700,netIncomeFY1:6800,financeIncome:300,fcfReported:7800,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfasml",data:{companyName:"ASML HOLDING N.V.",ticker:"ASML",currency:"$",revFY0:29800,revFY1:30580,ebitdaMarginFY0:0.379,ebitdaMarginFY1:0.376,daPercent:0.046,taxRate:0.14,capexPercent:0.036,nwcPercent:0.03,g1:0.15,g2:0.14,g3:0.12,g4:0.1,g5:0.08,ebitdaMarginTarget:0.41,wacc:0.1,terminalG:0.025,sharesOut:393,currentPrice:700,netCash:5000,peerEVEBITDA:28,peerPE:30,peerEVRev:10,peerEVFCF:35,peerPEG:2.0,netIncomeFY0:7570,netIncomeFY1:7700,financeIncome:300,fcfReported:4500,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfbroadcom",data:{companyName:"BROADCOM INC.",ticker:"AVGO",currency:"$",revFY0:35819,revFY1:51574,ebitdaMarginFY0:0.649,ebitdaMarginFY1:0.619,daPercent:0.165,taxRate:0.12,capexPercent:0.01,nwcPercent:0.02,g1:0.18,g2:0.14,g3:0.12,g4:0.1,g5:0.08,ebitdaMarginTarget:0.65,wacc:0.095,terminalG:0.03,sharesOut:4700,currentPrice:195,netCash:-30000,peerEVEBITDA:22,peerPE:25,peerEVRev:14,peerEVFCF:28,peerPEG:1.5,netIncomeFY0:5900,netIncomeFY1:11800,financeIncome:200,fcfReported:19500,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}},
  {id:"dcfsap",data:{companyName:"SAP SE",ticker:"SAP",currency:"$",revFY0:33800,revFY1:37000,ebitdaMarginFY0:0.318,ebitdaMarginFY1:0.338,daPercent:0.081,taxRate:0.28,capexPercent:0.041,nwcPercent:0.025,g1:0.1,g2:0.1,g3:0.09,g4:0.08,g5:0.07,ebitdaMarginTarget:0.38,wacc:0.09,terminalG:0.025,sharesOut:1180,currentPrice:280,netCash:-5000,peerEVEBITDA:22,peerPE:28,peerEVRev:7,peerEVFCF:30,peerPEG:2.0,netIncomeFY0:4500,netIncomeFY1:5500,financeIncome:200,fcfReported:6000,bullProb:0.25,bullWacc:-0.01,bullGrowth:0.005,bearProb:0.25,bearWacc:0.015,bearGrowth:-0.005}}
];

// ── Helpers ──
const $ = id => document.getElementById(id);
const fmt = (v, dec=2) => v == null || isNaN(v) || !isFinite(v) ? '—' : Number(v).toLocaleString('en-US', {minimumFractionDigits:dec, maximumFractionDigits:dec});
const fmtPct = v => v == null || isNaN(v) || !isFinite(v) ? '—' : (v*100).toFixed(1) + '%';
const fmtM = (v, cur='$') => v == null || isNaN(v) || !isFinite(v) ? '—' : cur + fmt(v, 1);
const clsPosNeg = v => v > 0.001 ? 'positive' : v < -0.001 ? 'negative' : '';
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2,7); }

// ── Data I/O ──
function saveAll() { localStorage.setItem(STORAGE_KEY, JSON.stringify(companies)); }
function loadAll() {
  try { companies = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch(e) { companies = []; }
}

// ── Tabs ──
document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
  document.querySelectorAll('.view').forEach(x => x.classList.remove('active'));
  t.classList.add('active');
  $(t.dataset.tab).classList.add('active');
  if (t.dataset.tab === 'dashboard') renderDashboard();
  if (t.dataset.tab === 'comparables') renderComparables();
  if (t.dataset.tab === 'recommendations') renderRecommendations();
}));

// ── Form fields mapping ──
const FIELDS = [
  'companyName','ticker','currency','revFY0','revFY1','ebitdaMarginFY0','ebitdaMarginFY1',
  'daPercent','taxRate','capexPercent','nwcPercent','financeIncome',
  'g1','g2','g3','g4','g5','ebitdaMarginTarget','wacc','terminalG',
  'sharesOut','currentPrice','netCash','peerEVEBITDA','peerPE','peerEVRev','peerEVFCF','peerPEG',
  'netIncomeFY0','netIncomeFY1','fcfReported',
  'bullProb','bullWacc','bullGrowth','bearProb','bearWacc','bearGrowth'
];

function getFormData() {
  const d = {};
  FIELDS.forEach(f => {
    const el = $(f);
    if (!el) return;
    if (el.type === 'number') d[f] = el.value === '' ? null : parseFloat(el.value);
    else d[f] = el.value;
  });
  return d;
}

function setFormData(d) {
  if (!d) return;
  FIELDS.forEach(f => {
    const el = $(f);
    if (!el || d[f] == null) return;
    el.value = d[f];
  });
}

function clearForm() {
  FIELDS.forEach(f => { const el = $(f); if (el) el.value = ''; });
  ['fcfTable','sensitivityTable','multiplesTable','scenarioTable'].forEach(id => { const el=$(id); if(el) el.innerHTML=''; });
  const tv=$('tvResults'); if(tv) tv.innerHTML='';
  const vs=$('valuationSummary'); if(vs) vs.innerHTML='';
  const em=$('extendedMetrics'); if(em) em.innerHTML='';
  $('bullProb').value='0.25'; $('bullWacc').value='-0.01'; $('bullGrowth').value='0.005';
  $('bearProb').value='0.25'; $('bearWacc').value='0.015'; $('bearGrowth').value='-0.005';
}

// ══════════════════════════════════════
//  DCF + MULTIPLES CALCULATION ENGINE
// ══════════════════════════════════════
function calcDCF(d) {
  if (!d.revFY0 || !d.revFY1 || !d.wacc || !d.terminalG || !d.sharesOut) return null;

  const growthRates = [d.g1||0, d.g2||0, d.g3||0, d.g4||0, d.g5||0];
  const marginFY1 = d.ebitdaMarginFY1 || 0;
  const marginTarget = d.ebitdaMarginTarget || marginFY1;
  const daP = d.daPercent || 0;
  const taxR = d.taxRate || 0;
  const capexP = d.capexPercent || 0;
  const nwcP = d.nwcPercent || 0;
  const wacc = d.wacc;
  const g = d.terminalG;
  const shares = d.sharesOut;
  const price = d.currentPrice || 0;
  const netCash = d.netCash || 0;
  const cur = d.currency || '$';
  const finIncome = d.financeIncome || 0;

  // Revenue projections
  const rev = [d.revFY0, d.revFY1];
  for (let i = 0; i < 5; i++) rev.push(rev[rev.length-1] * (1 + growthRates[i]));

  // EBITDA with linear margin expansion
  const ebitdaMarginFY0 = d.ebitdaMarginFY0 || 0;
  const ebitda = [rev[0] * ebitdaMarginFY0, rev[1] * marginFY1];
  for (let i = 1; i <= 5; i++) {
    const margin = marginFY1 + (marginTarget - marginFY1) * i / 5;
    ebitda.push(rev[i+1] * margin);
  }

  // FCF projections
  const fcf = [], details = [];
  for (let i = 0; i < 5; i++) {
    const yr = i + 2;
    const margin = marginFY1 + (marginTarget - marginFY1) * (i+1) / 5;
    const r = rev[yr]; const ebt = ebitda[yr];
    const da = -r * daP; const ebit = ebt + da;
    const taxes = -ebit * taxR; const nopat = ebit + taxes;
    const addBackDA = -da; const capex = -r * capexP;
    const dnwc = -(r - rev[yr-1]) * nwcP;
    const ufcf = nopat + addBackDA + capex + dnwc;
    fcf.push(ufcf);
    details.push({ rev:r, revGrowth:r/rev[yr-1]-1, ebitda:ebt, ebitdaMargin:margin, da, ebit, taxes, nopat, addBackDA, capex, dnwc, ufcf });
  }

  // Discount & PV
  const df = [], pvFCF = [];
  for (let i = 0; i < 5; i++) { df.push(1/Math.pow(1+wacc,i+1)); pvFCF.push(fcf[i]*df[i]); }

  // Terminal Value
  const fcfTerminal = fcf[4];
  const tv = fcfTerminal * (1+g) / (wacc-g);
  const pvTV = tv / Math.pow(1+wacc,5);
  const sumPV = pvFCF.reduce((a,b)=>a+b,0);
  const ev = sumPV + pvTV;
  const equityValue = ev + netCash;
  const priceImplied = equityValue / shares;
  const upside = priceImplied / price - 1;

  // ── Market data ──
  const mktCap = price * shares;
  const evCurrent = mktCap - netCash;
  const revGrowthFY = d.revFY1 / d.revFY0 - 1;
  const revenueCAGR5 = Math.pow(rev[6]/rev[1], 1/5) - 1;

  // ── 1. EV/EBITDA Multiples ──
  const peerEVEBITDA = d.peerEVEBITDA || 0;
  const ebitdaFY1E = ebitda[3]; // FY+1
  const evImplEBITDA = ebitdaFY1E * peerEVEBITDA;
  const priceEVEBITDA = (evImplEBITDA + netCash) / shares;

  // ── 2. P/E Multiples ──
  const peerPE = d.peerPE || 0;
  const niFY1E = details[0].nopat + finIncome * (1-taxR);
  const pricePE = (niFY1E * peerPE) / shares;

  // ── 3. EV/Revenue Multiples ──
  const peerEVRev = d.peerEVRev || 0;
  const revFY1E = rev[2]; // FY+1 revenue
  const evImplRev = revFY1E * peerEVRev;
  const priceEVRev = (evImplRev + netCash) / shares;

  // ── 4. EV/FCF Multiples ──
  const peerEVFCF = d.peerEVFCF || 0;
  const fcfFY1E = fcf[0];
  const evImplFCF = fcfFY1E * peerEVFCF;
  const priceEVFCF = (evImplFCF + netCash) / shares;

  // ── 5. PEG Ratio ──
  const peerPEG = d.peerPEG || 1.5;
  const epsGrowth = ((d.netIncomeFY1||0)/(d.netIncomeFY0||1) - 1) * 100; // in %
  const impliedPE_PEG = peerPEG * Math.max(epsGrowth, 5); // floor at 5%
  const pricePEG = (niFY1E * impliedPE_PEG) / shares;

  // ── Average of 5 methods ──
  const allPrices = [priceImplied, priceEVEBITDA, pricePE, priceEVRev, priceEVFCF];
  const validPrices = allPrices.filter(p => p && isFinite(p) && p > 0);
  const avgPrice = validPrices.length ? validPrices.reduce((a,b)=>a+b,0)/validPrices.length : 0;
  const avgUpside = avgPrice / price - 1;

  // ── Implied multiples (current) ──
  const implEVEBITDA = evCurrent / ebitda[1];
  const implPE = mktCap / (d.netIncomeFY1||1);
  const implEVRev = evCurrent / d.revFY1;
  const implEVFCF = evCurrent / (d.fcfReported || fcf[0] || 1);
  const implPEG = implPE / Math.max(epsGrowth, 1);

  // ── Rule of 40 ──
  const rule40 = (revGrowthFY * 100) + (marginFY1 * 100);

  // ── FCF Yield ──
  const fcfYield = (d.fcfReported || fcfFY1E) / mktCap;

  // ── FCF Conversion (FCF/EBITDA) ──
  const fcfConversion = fcfFY1E / ebitda[2];

  // ── Margin of Safety (Graham) ──
  const marginOfSafety = 1 - price / avgPrice;

  // ── Scenario analysis ──
  const bullP = d.bullProb||0.25, bearP = d.bearProb||0.25, baseP = 1-bullP-bearP;
  const bullWA = d.bullWacc||-0.01, bullGA = d.bullGrowth||0.005;
  const bearWA = d.bearWacc||0.015, bearGA = d.bearGrowth||-0.005;
  const bullPrice = avgPrice * (1 + bullWA*(-12) + bullGA*15);
  const basePrice = avgPrice;
  const bearPrice = avgPrice * (1 + bearWA*(-12) + bearGA*15);
  const weightedPrice = bullPrice*bullP + basePrice*baseP + bearPrice*bearP;

  // ── Sensitivity ──
  const waccSteps = [-0.02,-0.015,-0.01,-0.005,0,0.005,0.01];
  const gSteps = [-0.015,-0.01,-0.005,0,0.005,0.01,0.015];
  const sensitivity = [];
  for (const wAdj of waccSteps) {
    const row = [], w = wacc+wAdj;
    for (const gAdj of gSteps) {
      const gV = g+gAdj;
      if (w <= gV) { row.push(null); continue; }
      let s=0;
      for (let i=0;i<5;i++) s+=fcf[i]/Math.pow(1+w,i+1);
      row.push((s + fcf[4]*(1+gV)/(w-gV)/Math.pow(1+w,5) + netCash)/shares);
    }
    sensitivity.push({wacc:w, values:row});
  }

  return {
    cur, price, shares, netCash, wacc, g, rev, ebitda, details, fcf, df, pvFCF,
    fcfTerminal, tv, pvTV, sumPV, ev, equityValue, priceImplied, upside,
    priceEVEBITDA, pricePE, priceEVRev, priceEVFCF, pricePEG,
    avgPrice, avgUpside, allPrices,
    bullPrice, basePrice, bearPrice, weightedPrice, bullP, baseP, bearP,
    sensitivity, waccSteps, gSteps,
    // Implied multiples
    implEVEBITDA, implPE, implEVRev, implEVFCF, implPEG,
    evCurrent, mktCap, revGrowthFY, revenueCAGR5,
    // Extended metrics
    rule40, fcfYield, fcfConversion, marginOfSafety,
    epsGrowth, niFY1E, fcfFY1E, ebitdaFY1E, revFY1E,
    peerEVEBITDA, peerPE, peerEVRev: d.peerEVRev||0, peerEVFCF: d.peerEVFCF||0, peerPEG,
    marginFY1, ebitdaMarginFY0: d.ebitdaMarginFY0||0, marginTarget
  };
}

// ══════════════════════════════════════
//  RECOMMENDATION / SCORING ENGINE
// ══════════════════════════════════════
function scoreCompany(comp) {
  const r = comp.results;
  const d = comp.data;
  if (!r) return null;

  // 1. UPSIDE SCORE (0-100): based on avg upside from 5 methods
  const upsideScore = clamp((r.avgUpside + 0.3) / 0.8 * 100, 0, 100);

  // 2. QUALITY SCORE (0-100): margins + FCF conversion + margin trend
  const marginQ = clamp(r.marginFY1 / 0.5 * 30, 0, 30); // up to 30pts for 50%+ margin
  const fcfConvQ = clamp((r.fcfConversion || 0) / 0.7 * 25, 0, 25); // up to 25pts
  const marginExpansion = r.marginTarget - r.marginFY1;
  const marginTrendQ = clamp(marginExpansion / 0.1 * 15 + 10, 0, 25); // expansion bonus
  const niGrowth = (d.netIncomeFY1||0) / (d.netIncomeFY0||1) - 1;
  const profitGrowthQ = clamp(niGrowth / 0.3 * 20, 0, 20);
  const qualityScore = clamp(marginQ + fcfConvQ + marginTrendQ + profitGrowthQ, 0, 100);

  // 3. VALUE SCORE (0-100): how cheap vs fair value
  const valueScore = clamp(r.avgUpside / 0.5 * 50 + 50, 0, 100);

  // 4. GROWTH SCORE (0-100): revenue CAGR + margin expansion
  const cagrQ = clamp(r.revenueCAGR5 / 0.2 * 60, 0, 60);
  const expQ = clamp(marginExpansion / 0.05 * 20, 0, 20);
  const rule40Q = clamp((r.rule40 - 20) / 40 * 20, 0, 20);
  const growthScore = clamp(cagrQ + expQ + rule40Q, 0, 100);

  // 5. SAFETY SCORE (0-100): low WACC, net cash, low dispersion
  const waccQ = clamp((0.12 - r.wacc) / 0.05 * 30, 0, 30);
  const cashQ = r.netCash > 0 ? clamp(r.netCash / r.mktCap * 100, 0, 25) : 0;
  const dispersion = Math.abs(r.bullPrice - r.bearPrice) / r.price;
  const dispQ = clamp((1 - dispersion / 1.5) * 25, 0, 25);
  const fcfYieldQ = clamp(r.fcfYield / 0.05 * 20, 0, 20);
  const safetyScore = clamp(waccQ + cashQ + dispQ + fcfYieldQ, 0, 100);

  // 6. MARGIN OF SAFETY SCORE (0-100)
  const mosScore = clamp((r.marginOfSafety + 0.1) / 0.5 * 100, 0, 100);

  // COMPOSITE SCORE (weighted)
  const composite = (
    upsideScore * 0.25 +
    qualityScore * 0.20 +
    valueScore * 0.15 +
    growthScore * 0.15 +
    safetyScore * 0.15 +
    mosScore * 0.10
  );

  // RATING
  let rating, ratingClass;
  if (composite >= 62) { rating = 'STRONG BUY'; ratingClass = 'buy'; }
  else if (composite >= 52) { rating = 'BUY'; ratingClass = 'buy'; }
  else if (composite >= 42) { rating = 'HOLD'; ratingClass = 'hold'; }
  else if (composite >= 30) { rating = 'UNDERPERFORM'; ratingClass = 'sell'; }
  else { rating = 'SELL'; ratingClass = 'sell'; }

  // Generate reasoning
  const pros = [], cons = [];
  if (r.avgUpside > 0.15) pros.push(`Upside significativo: ${fmtPct(r.avgUpside)} (media 5 metodi)`);
  else if (r.avgUpside < -0.05) cons.push(`Sopravvalutato: ${fmtPct(r.avgUpside)} downside medio`);

  if (r.marginFY1 > 0.4) pros.push(`Margini elevati: EBITDA ${fmtPct(r.marginFY1)}`);
  if (r.marginFY1 < 0.2) cons.push(`Margini compressi: EBITDA ${fmtPct(r.marginFY1)}`);

  if (r.revenueCAGR5 > 0.12) pros.push(`Forte crescita: CAGR 5Y ${fmtPct(r.revenueCAGR5)}`);
  if (r.revenueCAGR5 < 0.07) cons.push(`Crescita modesta: CAGR 5Y ${fmtPct(r.revenueCAGR5)}`);

  if (r.netCash > 0) pros.push(`Bilancio solido: Net Cash ${r.cur}${fmt(r.netCash/1000,1)}B`);
  if (r.netCash < -10000) cons.push(`Debito elevato: Net Debt ${r.cur}${fmt(Math.abs(r.netCash)/1000,1)}B`);

  if (r.rule40 > 40) pros.push(`Rule of 40 superata: ${r.rule40.toFixed(0)}%`);
  if (r.rule40 < 25) cons.push(`Rule of 40 debole: ${r.rule40.toFixed(0)}%`);

  if (r.fcfYield > 0.03) pros.push(`FCF Yield attraente: ${fmtPct(r.fcfYield)}`);
  if (r.fcfConversion > 0.5) pros.push(`Ottima conversione FCF/EBITDA: ${fmtPct(r.fcfConversion)}`);

  if (marginExpansion > 0.02) pros.push(`Espansione margini attesa: +${(marginExpansion*100).toFixed(0)}pp`);

  if (r.wacc > 0.1) cons.push(`WACC elevato: ${fmtPct(r.wacc)} (rischio percepito alto)`);

  if (r.marginOfSafety > 0.15) pros.push(`Margine di sicurezza: ${fmtPct(r.marginOfSafety)}`);
  if (r.marginOfSafety < -0.1) cons.push(`Nessun margine di sicurezza`);

  return {
    upsideScore, qualityScore, valueScore, growthScore, safetyScore, mosScore,
    composite, rating, ratingClass, pros, cons
  };
}

// ══════════════════════════════════════
//  RENDER FUNCTIONS — MODEL TAB
// ══════════════════════════════════════
function renderFCF(r) {
  if (!r) { $('fcfTable').innerHTML = '<tr><td>Compila le assunzioni</td></tr>'; return; }
  const c = r.cur;
  const years = ['FY-1 (A)','FY0 (A)','FY+1 (E)','FY+2 (E)','FY+3 (E)','FY+4 (E)','FY+5 (E)'];
  let h = '<thead><tr><th></th>'; years.forEach(y => h += `<th>${y}</th>`); h += '</tr></thead><tbody>';
  h += '<tr class="row-header"><td>Net Revenue</td>'; r.rev.forEach(v => h += `<td>${fmtM(v,c)}</td>`); h += '</tr>';
  h += '<tr class="row-sub"><td>Crescita YoY %</td><td></td>'; for(let i=1;i<r.rev.length;i++) h+=`<td>${fmtPct(r.rev[i]/r.rev[i-1]-1)}</td>`; h+='</tr>';
  h += '<tr class="row-header"><td>EBITDA</td>'; r.ebitda.forEach(v => h+=`<td>${fmtM(v,c)}</td>`); h+='</tr>';
  h += '<tr class="row-sub"><td>EBITDA Margin %</td>'; for(let i=0;i<r.ebitda.length;i++) h+=`<td>${fmtPct(r.ebitda[i]/r.rev[i])}</td>`; h+='</tr>';
  const labels=[['(-) D&A','da'],['EBIT','ebit'],['(-) Imposte','taxes'],['NOPAT','nopat'],['(+) D&A','addBackDA'],['(-) CapEx','capex'],['(-) Δ NWC','dnwc']];
  labels.forEach(([lbl,key])=>{
    h+=`<tr class="${key==='nopat'?'row-total':''}"><td>${lbl}</td><td></td><td></td>`;
    r.details.forEach(d=>h+=`<td>${fmtM(d[key],c)}</td>`); h+='</tr>';
  });
  h+='<tr class="row-total"><td>Free Cash Flow (UFCF)</td><td></td><td></td>';
  r.details.forEach(d=>h+=`<td>${fmtM(d.ufcf,c)}</td>`); h+='</tr>';
  h+='<tr class="row-sub"><td>Discount Factor</td><td></td><td></td>'; r.df.forEach(v=>h+=`<td>${fmt(v,4)}</td>`); h+='</tr>';
  h+='<tr class="row-header"><td>PV of FCF</td><td></td><td></td>'; r.pvFCF.forEach(v=>h+=`<td>${fmtM(v,c)}</td>`); h+='</tr>';
  h+='</tbody>';
  $('fcfTable').innerHTML = h;
}

function renderTV(r) {
  if (!r) { $('tvResults').innerHTML=''; return; }
  const c=r.cur;
  const items = [
    ['FCF Anno Terminale',fmtM(r.fcfTerminal,c)],['Terminal Value (Gordon)',fmtM(r.tv,c)],
    ['PV Terminal Value',fmtM(r.pvTV,c)],['Somma PV FCF (1-5)',fmtM(r.sumPV,c)],
    ['Enterprise Value',fmtM(r.ev,c)],['(+) Net Cash',fmtM(r.netCash,c)],
    ['Equity Value',fmtM(r.equityValue,c)],
    ['Valore per Azione',`${c}${fmt(r.priceImplied)}`,`vs ${c}${fmt(r.price)} corrente`],
    ['Upside / Downside',fmtPct(r.upside),clsPosNeg(r.upside)]
  ];
  $('tvResults').innerHTML = items.map(([lbl,val,sub])=>{
    const cls=sub&&(sub==='positive'||sub==='negative')?sub:'';
    const st=sub&&sub!=='positive'&&sub!=='negative'?sub:'';
    return `<div class="result-item"><div class="label">${lbl}</div><div class="value ${cls}">${val}</div>${st?`<div class="sub">${st}</div>`:''}</div>`;
  }).join('');
}

function renderSensitivity(r) {
  if (!r) { $('sensitivityTable').innerHTML=''; return; }
  const c=r.cur;
  let h='<thead><tr><th>WACC \\ g</th>'; r.gSteps.forEach(gs=>h+=`<th>${fmtPct(r.g+gs)}</th>`); h+='</tr></thead><tbody>';
  r.sensitivity.forEach((row,ri)=>{
    h+=`<tr><th>${fmtPct(row.wacc)}</th>`;
    row.values.forEach((v,ci)=>{
      const isBase=ri===4&&ci===3;
      h+=`<td class="${isBase?'sensitivity-base':''} ${v!==null&&v>r.price?'positive':v!==null&&v<r.price?'negative':''}">${v!==null?c+fmt(v,0):'—'}</td>`;
    }); h+='</tr>';
  }); h+='</tbody>';
  $('sensitivityTable').innerHTML=h;
}

function renderMultiples(r) {
  if (!r) { $('multiplesTable').innerHTML=''; return; }
  const c=r.cur;
  let h='<thead><tr><th>Metodo</th><th>Multiplo Peer</th><th>Base (FY+1E)</th><th>EV/Equity Impl.</th><th>Prezzo Impl.</th><th>vs Corrente</th><th>Multiplo Corrente</th></tr></thead><tbody>';

  const methods = [
    ['EV/EBITDA', r.peerEVEBITDA+'x', fmtM(r.ebitdaFY1E,c), fmtM(r.ebitdaFY1E*r.peerEVEBITDA,c), r.priceEVEBITDA, r.implEVEBITDA],
    ['P/E', r.peerPE+'x', fmtM(r.niFY1E,c), fmtM(r.niFY1E*r.peerPE,c), r.pricePE, r.implPE],
    ['EV/Revenue', r.peerEVRev+'x', fmtM(r.revFY1E,c), fmtM(r.revFY1E*r.peerEVRev,c), r.priceEVRev, r.implEVRev],
    ['EV/FCF', r.peerEVFCF+'x', fmtM(r.fcfFY1E,c), fmtM(r.fcfFY1E*r.peerEVFCF,c), r.priceEVFCF, r.implEVFCF],
    ['PEG Ratio', r.peerPEG.toFixed(1)+'x', `EPS Grow: ${r.epsGrowth.toFixed(0)}%`, `Impl. P/E: ${(r.peerPEG*Math.max(r.epsGrowth,5)).toFixed(0)}x`, r.pricePEG, r.implPEG],
  ];
  methods.forEach(([name,peer,base,impl,pr,currMult])=>{
    const ud=pr/r.price-1;
    h+=`<tr><td class="row-header">${name}</td><td>${peer}</td><td>${base}</td><td>${impl}</td><td>${c}${fmt(pr)}</td><td class="${clsPosNeg(ud)}">${fmtPct(ud)}</td><td>${fmt(currMult,1)}x</td></tr>`;
  });
  h+='</tbody>';
  $('multiplesTable').innerHTML=h;
}

function renderExtendedMetrics(r) {
  if (!r) { $('extendedMetrics').innerHTML=''; return; }
  const items = [
    ['Rule of 40', r.rule40.toFixed(1)+'%', r.rule40>=40?'positive':'negative', 'Rev Growth + EBITDA Margin'],
    ['FCF Yield', fmtPct(r.fcfYield), r.fcfYield>0.03?'positive':r.fcfYield>0.015?'neutral':'negative', 'FCF / Market Cap'],
    ['FCF Conversion', fmtPct(r.fcfConversion), r.fcfConversion>0.5?'positive':'negative', 'UFCF / EBITDA'],
    ['Margin of Safety', fmtPct(r.marginOfSafety), r.marginOfSafety>0.1?'positive':r.marginOfSafety<0?'negative':'neutral', 'vs Media 5 Metodi'],
    ['Revenue CAGR 5Y', fmtPct(r.revenueCAGR5), r.revenueCAGR5>0.1?'positive':'neutral', 'Crescita composta'],
    ['EV/EBITDA Corrente', fmt(r.implEVEBITDA,1)+'x', '', 'Multiplo implicito'],
    ['P/E Corrente', fmt(r.implPE,1)+'x', '', 'Multiplo implicito'],
    ['EV/Revenue Corrente', fmt(r.implEVRev,1)+'x', '', 'Multiplo implicito'],
  ];
  $('extendedMetrics').innerHTML = items.map(([lbl,val,cls,sub])=>
    `<div class="result-item"><div class="label">${lbl}</div><div class="value ${cls}">${val}</div><div class="sub">${sub}</div></div>`
  ).join('');
}

function renderValuationSummary(r) {
  if (!r) { $('valuationSummary').innerHTML=''; return; }
  const c=r.cur;
  const methods = [
    ['DCF', r.priceImplied], ['EV/EBITDA', r.priceEVEBITDA], ['P/E', r.pricePE],
    ['EV/Revenue', r.priceEVRev], ['EV/FCF', r.priceEVFCF],
  ];
  let h = methods.map(([lbl,pr])=>{
    const ud=pr/r.price-1;
    return `<div class="result-item"><div class="label">${lbl}</div><div class="value">${c}${fmt(pr)}</div><div class="sub ${clsPosNeg(ud)}">${fmtPct(ud)}</div></div>`;
  }).join('');
  h += `<div class="result-item" style="border-color:var(--accent)"><div class="label">Media 5 Metodi</div><div class="value">${c}${fmt(r.avgPrice)}</div><div class="sub ${clsPosNeg(r.avgUpside)}">${fmtPct(r.avgUpside)} vs corrente</div></div>`;
  h += `<div class="result-item"><div class="label">Prezzo Corrente</div><div class="value">${c}${fmt(r.price)}</div></div>`;
  $('valuationSummary').innerHTML=h;
}

function renderScenario(r) {
  if (!r) { $('scenarioTable').innerHTML=''; return; }
  const c=r.cur;
  let h='<thead><tr><th>Scenario</th><th>Prob.</th><th>Prezzo Impl.</th><th>Prezzo Pond.</th><th>vs Corrente</th></tr></thead><tbody>';
  [[' Bull',r.bullP,r.bullPrice],[' Base',r.baseP,r.basePrice],[' Bear',r.bearP,r.bearPrice]].forEach(([lbl,prob,pr])=>{
    const ud=pr/r.price-1;
    h+=`<tr><td class="row-header">${lbl}</td><td>${fmtPct(prob)}</td><td>${c}${fmt(pr)}</td><td>${c}${fmt(pr*prob)}</td><td class="${clsPosNeg(ud)}">${fmtPct(ud)}</td></tr>`;
  });
  h+=`<tr class="row-total"><td>Ponderato</td><td></td><td></td><td>${c}${fmt(r.weightedPrice)}</td><td class="${clsPosNeg(r.weightedPrice/r.price-1)}">${fmtPct(r.weightedPrice/r.price-1)}</td></tr></tbody>`;
  $('scenarioTable').innerHTML=h;
}

function recalculate() {
  const d=getFormData(), r=calcDCF(d);
  renderFCF(r); renderTV(r); renderSensitivity(r); renderMultiples(r);
  renderExtendedMetrics(r); renderValuationSummary(r); renderScenario(r);
  renderReverseDCF();
  return r;
}

// ══════════════════════════════════════
//  COMPANY CRUD
// ══════════════════════════════════════
function updateCompanySelect() {
  const sel=$('companySelect');
  sel.innerHTML='<option value="">-- Seleziona azienda --</option>';
  companies.forEach(c=>{
    const opt=document.createElement('option'); opt.value=c.id;
    opt.textContent=`${c.data.ticker||'???'} — ${c.data.companyName||'Senza nome'}`;
    sel.appendChild(opt);
  });
  if (currentId) sel.value=currentId;
}

function saveCurrentCompany() {
  const d=getFormData();
  if (!d.companyName) { alert('Inserisci il nome dell\'azienda'); return; }
  const r=calcDCF(d);
  if (currentId) {
    const idx=companies.findIndex(c=>c.id===currentId);
    if (idx>=0) { companies[idx].data=d; companies[idx].results=r; }
  } else {
    currentId=genId();
    companies.push({id:currentId,data:d,results:r});
  }
  saveAll(); updateCompanySelect(); recalculate();
}

function loadCompany(id) {
  const comp=companies.find(c=>c.id===id);
  if (!comp) return;
  currentId=id; clearForm(); setFormData(comp.data); recalculate(); updateCompanySelect();
}

function deleteCompany() {
  if (!currentId) return;
  if (!confirm('Eliminare questa azienda?')) return;
  companies=companies.filter(c=>c.id!==currentId); currentId=null;
  saveAll(); clearForm(); updateCompanySelect();
}

// ══════════════════════════════════════
//  DASHBOARD
// ══════════════════════════════════════
function recalcAll() { companies.forEach(c=>{ c.results=calcDCF(c.data); c.scores=scoreCompany(c); }); }

function renderDashboard() {
  recalcAll();
  const sorted=[...companies].filter(c=>c.results);
  sorted.sort((a,b)=>(b.results.avgUpside||0)-(a.results.avgUpside||0));

  let h='';
  sorted.forEach((comp,i)=>{
    const r=comp.results, d=comp.data, s=comp.scores, c=r.cur;
    const badgeCls = s ? (s.ratingClass==='buy'?'badge-buy':s.ratingClass==='hold'?'badge-hold':'badge-sell') : '';
    h+=`<tr>
      <td>${i+1}</td><td class="row-header">${d.companyName||''}</td><td>${d.ticker||''}</td>
      <td>${c}${fmt(r.price)}</td><td>${c}${fmt(r.priceImplied)}</td>
      <td>${c}${fmt(r.priceEVEBITDA)}</td><td>${c}${fmt(r.pricePE)}</td>
      <td>${c}${fmt(r.priceEVRev)}</td><td>${c}${fmt(r.priceEVFCF)}</td>
      <td>${c}${fmt(r.avgPrice)}</td>
      <td class="${clsPosNeg(r.avgUpside)}">${fmtPct(r.avgUpside)}</td>
      <td>${fmtM(r.rev[1],c)}</td><td>${fmtPct(r.ebitda[1]/r.rev[1])}</td>
      <td>${fmtPct(r.wacc)}</td><td>${fmtPct(r.g)}</td>
      <td><span class="badge ${badgeCls}">${s?s.rating:'—'}</span></td>
      <td>${i+1}</td>
      <td><button class="action-btn" data-id="${comp.id}">Apri</button></td>
    </tr>`;
  });
  $('summaryBody').innerHTML=h||'<tr><td colspan="18" style="text-align:center;color:var(--text-dim)">Nessuna azienda salvata.</td></tr>';
  document.querySelectorAll('.action-btn[data-id]').forEach(btn=>{
    btn.addEventListener('click',()=>{ loadCompany(btn.dataset.id); document.querySelector('.tab[data-tab="model"]').click(); });
  });
  renderFootballField(sorted);
  renderFootballFieldPct(sorted);
}

function renderFootballField(sorted) {
  if (!sorted.length) { $('footballField').innerHTML='<p style="color:var(--text-dim)">Nessun dato</p>'; return; }
  let allVals=[];
  sorted.forEach(c=>{const r=c.results; allVals.push(r.price,r.bearPrice,r.priceImplied,r.bullPrice,r.priceEVEBITDA,r.pricePE,r.priceEVRev,r.priceEVFCF);});
  allVals=allVals.filter(v=>v&&isFinite(v));
  const minV=Math.min(...allVals)*0.8, maxV=Math.max(...allVals)*1.1, range=maxV-minV;
  const pct=v=>((v-minV)/range*100);
  let h='';
  sorted.forEach(c=>{
    const r=c.results, d=c.data;
    const left=Math.min(pct(r.bearPrice),pct(r.bullPrice)), right=Math.max(pct(r.bearPrice),pct(r.bullPrice));
    h+=`<div class="ff-row"><div class="ff-label">${d.ticker||d.companyName}</div><div class="ff-bar-area">
      <div class="ff-bar" style="left:${left}%;width:${right-left}%;background:linear-gradient(90deg,#ef4444,#22c55e)"></div>
      <div class="ff-marker" style="left:${pct(r.price)}%" data-val="${r.cur}${fmt(r.price,0)}"></div>
      <div class="ff-bar" style="left:${pct(r.priceEVEBITDA)-0.3}%;width:6px;background:var(--accent);border-radius:50%;height:8px;top:10px"></div>
      <div class="ff-bar" style="left:${pct(r.pricePE)-0.3}%;width:6px;background:var(--orange);border-radius:50%;height:8px;top:10px"></div>
      <div class="ff-bar" style="left:${pct(r.priceEVRev)-0.3}%;width:6px;background:var(--purple);border-radius:50%;height:8px;top:10px"></div>
    </div></div>`;
  });
  h+=`<div class="ff-legend">
    <div class="ff-legend-item"><div class="ff-legend-color" style="background:linear-gradient(90deg,#ef4444,#22c55e)"></div>DCF Bear-Bull</div>
    <div class="ff-legend-item"><div class="ff-legend-color" style="background:var(--text)"></div>Prezzo</div>
    <div class="ff-legend-item"><div class="ff-legend-color" style="background:var(--accent)"></div>EV/EBITDA</div>
    <div class="ff-legend-item"><div class="ff-legend-color" style="background:var(--orange)"></div>P/E</div>
    <div class="ff-legend-item"><div class="ff-legend-color" style="background:var(--purple)"></div>EV/Rev</div>
  </div>`;
  $('footballField').innerHTML=h;
}

function renderFootballFieldPct(sorted) {
  if (!sorted.length) { $('footballFieldPct').innerHTML=''; return; }
  let h='<div class="table-wrap"><table><thead><tr><th>Azienda</th><th>DCF Bear</th><th>DCF Base</th><th>DCF Bull</th><th>EV/EBITDA</th><th>P/E</th><th>EV/Rev</th><th>EV/FCF</th></tr></thead><tbody>';
  sorted.forEach(c=>{
    const r=c.results, d=c.data;
    const vals = [[r.bearPrice],[r.priceImplied],[r.bullPrice],[r.priceEVEBITDA],[r.pricePE],[r.priceEVRev],[r.priceEVFCF]];
    h+=`<tr><td class="row-header">${d.ticker||d.companyName}</td>`;
    vals.forEach(([v])=>{ const ud=v/r.price-1; h+=`<td class="${clsPosNeg(ud)}">${fmtPct(ud)}</td>`; });
    h+='</tr>';
  });
  h+='</tbody></table></div>';
  $('footballFieldPct').innerHTML=h;
}

// ══════════════════════════════════════
//  COMPARABLES TAB
// ══════════════════════════════════════
function renderComparables() {
  recalcAll();
  const sorted=[...companies].filter(c=>c.results);

  // Comparables table
  let h='<thead><tr><th>Ticker</th><th>EV/EBITDA</th><th>Peer</th><th>P/E</th><th>Peer</th><th>EV/Rev</th><th>Peer</th><th>EV/FCF</th><th>Peer</th><th>PEG</th><th>Peer</th><th>Rule of 40</th><th>FCF Yield</th></tr></thead><tbody>';
  sorted.forEach(c=>{
    const r=c.results, d=c.data;
    const hi=(v,peer)=>v<peer?'positive':v>peer*1.2?'negative':'';
    h+=`<tr>
      <td class="row-header">${d.ticker}</td>
      <td class="${hi(r.implEVEBITDA,r.peerEVEBITDA)}">${fmt(r.implEVEBITDA,1)}x</td><td>${r.peerEVEBITDA}x</td>
      <td class="${hi(r.implPE,r.peerPE)}">${fmt(r.implPE,1)}x</td><td>${r.peerPE}x</td>
      <td class="${hi(r.implEVRev,r.peerEVRev)}">${fmt(r.implEVRev,1)}x</td><td>${r.peerEVRev}x</td>
      <td class="${hi(r.implEVFCF,r.peerEVFCF)}">${fmt(r.implEVFCF,1)}x</td><td>${r.peerEVFCF}x</td>
      <td class="${hi(r.implPEG,r.peerPEG)}">${fmt(r.implPEG,1)}x</td><td>${r.peerPEG}x</td>
      <td class="${r.rule40>=40?'positive':r.rule40>=30?'neutral':'negative'}">${r.rule40.toFixed(0)}%</td>
      <td class="${r.fcfYield>0.03?'positive':''}">${fmtPct(r.fcfYield)}</td>
    </tr>`;
  });
  h+='</tbody>';
  $('compTable').innerHTML=h;

  // Scatter chart (Growth vs EV/EBITDA)
  if (sorted.length) {
    const growths=sorted.map(c=>c.results.revenueCAGR5);
    const mults=sorted.map(c=>c.results.implEVEBITDA);
    const minG=Math.min(...growths)*0.9, maxG=Math.max(...growths)*1.1;
    const minM=Math.min(...mults)*0.8, maxM=Math.max(...mults)*1.1;
    const colors=['#3b82f6','#22c55e','#ef4444','#eab308','#a855f7','#06b6d4','#f97316','#ec4899','#10b981','#6366f1','#f43f5e','#84cc16','#14b8a6','#8b5cf6'];

    let sc=`<div style="position:relative;height:300px;border-left:1px solid var(--border);border-bottom:1px solid var(--border);margin:10px 0">`;
    sc+=`<div style="position:absolute;bottom:-20px;left:50%;transform:translateX(-50%);font-size:10px;color:var(--text-dim)">Revenue CAGR 5Y →</div>`;
    sc+=`<div style="position:absolute;left:-20px;top:50%;transform:rotate(-90deg) translateX(-50%);font-size:10px;color:var(--text-dim)">EV/EBITDA →</div>`;
    sorted.forEach((c,i)=>{
      const x=((growths[i]-minG)/(maxG-minG))*90+5;
      const y=((mults[i]-minM)/(maxM-minM))*90+5;
      sc+=`<div class="scatter-dot" style="left:${x}%;bottom:${y}%;background:${colors[i%colors.length]}" data-label="${c.data.ticker}"></div>`;
    });
    sc+='</div>';
    sc+='<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:24px">';
    sorted.forEach((c,i)=>sc+=`<span style="font-size:11px;color:${colors[i%colors.length]}">● ${c.data.ticker}</span>`);
    sc+='</div>';
    $('scatterChart').innerHTML=sc;
  }

  // Rule of 40 table
  let r40='<thead><tr><th>Ticker</th><th>Rev Growth %</th><th>EBITDA Margin %</th><th>Rule of 40</th><th>Status</th></tr></thead><tbody>';
  sorted.sort((a,b)=>b.results.rule40-a.results.rule40);
  sorted.forEach(c=>{
    const r=c.results, d=c.data;
    const status = r.rule40>=40?'<span class="badge badge-buy">PASS</span>':r.rule40>=30?'<span class="badge badge-hold">NEAR</span>':'<span class="badge badge-sell">FAIL</span>';
    r40+=`<tr><td class="row-header">${d.ticker}</td><td>${fmtPct(r.revGrowthFY)}</td><td>${fmtPct(r.marginFY1)}</td><td class="${r.rule40>=40?'positive':r.rule40>=30?'neutral':'negative'}">${r.rule40.toFixed(1)}%</td><td>${status}</td></tr>`;
  });
  r40+='</tbody>';
  $('rule40Table').innerHTML=r40;
}

// ══════════════════════════════════════
//  RECOMMENDATIONS TAB
// ══════════════════════════════════════
function renderRecommendations() {
  recalcAll();
  const scored=[...companies].filter(c=>c.scores&&c.results);
  scored.sort((a,b)=>b.scores.composite-a.scores.composite);

  // Ranking cards
  let cards='';
  scored.forEach((comp,i)=>{
    const s=comp.scores, r=comp.results, d=comp.data, c=r.cur;
    const badgeCls = s.ratingClass==='buy'?'badge-buy':s.ratingClass==='hold'?'badge-hold':'badge-sell';

    cards+=`<div class="ranking-card ${s.ratingClass}">
      <div class="rank-badge">
        <div class="rank-num">#${i+1}</div>
        <div class="rank-ticker">${d.ticker}</div>
        <div class="rank-name">${c}${fmt(r.price)}</div>
      </div>
      <div class="rank-body">
        <h3>${d.companyName} <span class="badge ${badgeCls}">${s.rating}</span></h3>
        <p>Fair Value medio: <strong>${c}${fmt(r.avgPrice)}</strong> — Upside: <strong class="${clsPosNeg(r.avgUpside)}">${fmtPct(r.avgUpside)}</strong> — Score: <strong>${s.composite.toFixed(0)}/100</strong></p>
        <div style="margin-top:6px">
          ${s.pros.slice(0,3).map(p=>`<span class="reason-tag" style="border-color:var(--green)">+ ${p}</span>`).join('')}
          ${s.cons.slice(0,2).map(p=>`<span class="reason-tag" style="border-color:var(--red)">- ${p}</span>`).join('')}
        </div>
      </div>
      <div class="rank-scores">
        ${[['Upside',s.upsideScore,'--accent'],['Quality',s.qualityScore,'--green'],['Value',s.valueScore,'--purple'],['Growth',s.growthScore,'--cyan'],['Safety',s.safetyScore,'--yellow'],['MoS',s.mosScore,'--orange']].map(([lbl,val,col])=>`
          <div class="score-item">
            <div class="score-label">${lbl}</div>
            <div class="score-val" style="color:var(${col})">${val.toFixed(0)}</div>
            <div class="score-bar"><div class="score-bar-fill" style="width:${val}%;background:var(${col})"></div></div>
          </div>`).join('')}
      </div>
    </div>`;
  });
  $('rankingCards').innerHTML=cards;

  // Scoring table
  let st='<thead><tr><th>Ticker</th><th>Composite</th><th>Rating</th><th>Upside</th><th>Quality</th><th>Value</th><th>Growth</th><th>Safety</th><th>MoS</th><th>Fair Value</th><th>Upside %</th></tr></thead><tbody>';
  scored.forEach(comp=>{
    const s=comp.scores, r=comp.results, d=comp.data, c=r.cur;
    const bc=s.ratingClass==='buy'?'badge-buy':s.ratingClass==='hold'?'badge-hold':'badge-sell';
    st+=`<tr>
      <td class="row-header">${d.ticker}</td>
      <td><strong>${s.composite.toFixed(0)}</strong></td>
      <td><span class="badge ${bc}">${s.rating}</span></td>
      <td>${s.upsideScore.toFixed(0)}</td><td>${s.qualityScore.toFixed(0)}</td>
      <td>${s.valueScore.toFixed(0)}</td><td>${s.growthScore.toFixed(0)}</td>
      <td>${s.safetyScore.toFixed(0)}</td><td>${s.mosScore.toFixed(0)}</td>
      <td>${c}${fmt(r.avgPrice)}</td>
      <td class="${clsPosNeg(r.avgUpside)}">${fmtPct(r.avgUpside)}</td>
    </tr>`;
  });
  st+='</tbody>';
  $('scoringTable').innerHTML=st;

  // Portfolio allocation
  const buys=scored.filter(c=>c.scores.ratingClass==='buy');
  const totalScore=buys.reduce((a,c)=>a+c.scores.composite,0);
  const colors=['#3b82f6','#22c55e','#a855f7','#06b6d4','#eab308','#f97316','#ec4899','#10b981','#6366f1','#f43f5e','#84cc16','#14b8a6','#8b5cf6','#f59e0b'];
  let alloc='';
  if (buys.length) {
    alloc+='<p style="font-size:12px;color:var(--text-dim);margin-bottom:12px">Allocazione proporzionale al Composite Score (solo titoli BUY/STRONG BUY)</p>';
    buys.forEach((comp,i)=>{
      const pct=(comp.scores.composite/totalScore*100);
      alloc+=`<div class="alloc-row">
        <div class="alloc-label">${comp.data.ticker}</div>
        <div class="alloc-bar-wrap"><div class="alloc-bar" style="width:${pct*1.5}%;background:${colors[i%colors.length]}">${comp.data.ticker}</div></div>
        <div class="alloc-pct">${pct.toFixed(1)}%</div>
      </div>`;
    });
  } else {
    alloc='<p style="color:var(--text-dim)">Nessun titolo con rating BUY al momento.</p>';
  }
  $('portfolioAlloc').innerHTML=alloc;

  // Detailed analysis per company
  let det='';
  scored.forEach(comp=>{
    const s=comp.scores, r=comp.results, d=comp.data, c=r.cur;
    const bc=s.ratingClass==='buy'?'badge-buy':s.ratingClass==='hold'?'badge-hold':'badge-sell';
    det+=`<div class="analysis-card">
      <h3>${d.companyName} <span class="badge ${bc}">${s.rating}</span></h3>
      <div class="analysis-ticker">${d.ticker} — ${c}${fmt(r.price)} — Fair Value: ${c}${fmt(r.avgPrice)} (${fmtPct(r.avgUpside)})</div>
      <div class="analysis-grid">
        <div class="analysis-section pro"><h4>Punti di Forza</h4><ul>${s.pros.map(p=>`<li>${p}</li>`).join('')||'<li>Nessun punto di forza significativo</li>'}</ul></div>
        <div class="analysis-section con"><h4>Rischi e Debolezze</h4><ul>${s.cons.map(p=>`<li>${p}</li>`).join('')||'<li>Nessun rischio significativo identificato</li>'}</ul></div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:12px">
        ${[
          ['DCF',r.priceImplied],['EV/EBITDA',r.priceEVEBITDA],['P/E',r.pricePE],['EV/Rev',r.priceEVRev],['EV/FCF',r.priceEVFCF]
        ].map(([m,p])=>`<div style="text-align:center;background:var(--bg);border-radius:6px;padding:8px"><div style="font-size:10px;color:var(--text-dim)">${m}</div><div style="font-size:14px;font-weight:700;font-family:var(--mono)">${c}${fmt(p,0)}</div><div style="font-size:10px" class="${clsPosNeg(p/r.price-1)}">${fmtPct(p/r.price-1)}</div></div>`).join('')}
      </div>
    </div>`;
  });
  $('detailedAnalysis').innerHTML=det;

  // Render radar charts
  renderRadarCharts();
}

// ══════════════════════════════════════
//  WACC CALCULATOR (CAPM)
// ══════════════════════════════════════
function calcWACCFromCAPM() {
  const rf = parseFloat($('riskFreeRate').value) || 0.04;
  const beta = parseFloat($('betaInput').value) || 1.1;
  const erp = parseFloat($('erpInput').value) || 0.055;
  const kd = parseFloat($('costDebt').value) || 0.04;
  const dw = parseFloat($('debtWeight').value) || 0.15;
  const taxR = parseFloat($('taxRate').value) || 0.25;
  const ew = 1 - dw;
  const ke = rf + beta * erp;
  const waccCalc = ke * ew + kd * (1 - taxR) * dw;

  $('waccResults').innerHTML = [
    ['Cost of Equity (Ke)', fmtPct(ke), `${fmtPct(rf)} + ${beta.toFixed(2)} × ${fmtPct(erp)}`],
    ['Cost of Debt (after-tax)', fmtPct(kd*(1-taxR)), `${fmtPct(kd)} × (1 - ${fmtPct(taxR)})`],
    ['WACC Calcolato', fmtPct(waccCalc), `${fmtPct(ke)} × ${(ew*100).toFixed(0)}% + ${fmtPct(kd*(1-taxR))} × ${(dw*100).toFixed(0)}%`],
  ].map(([lbl,val,sub])=>`<div class="result-item"><div class="label">${lbl}</div><div class="value">${val}</div><div class="sub">${sub}</div></div>`).join('');

  return waccCalc;
}

function applyWACC() {
  const w = calcWACCFromCAPM();
  $('wacc').value = w.toFixed(4);
  recalculate();
}

// ══════════════════════════════════════
//  REVERSE DCF
// ══════════════════════════════════════
function calcReverseDCF(d) {
  if (!d || !d.revFY1 || !d.wacc || !d.terminalG || !d.sharesOut || !d.currentPrice) return null;
  const target = d.currentPrice * d.sharesOut - (d.netCash || 0); // target EV
  const wacc = d.wacc, g = d.terminalG, shares = d.sharesOut;
  const marginFY1 = d.ebitdaMarginFY1 || 0;
  const marginTarget = d.ebitdaMarginTarget || marginFY1;
  const daP = d.daPercent || 0, taxR = d.taxRate || 0, capexP = d.capexPercent || 0, nwcP = d.nwcPercent || 0;

  // Binary search for uniform growth rate that gives EV = target
  let lo = -0.1, hi = 0.8, mid, bestG = 0;
  for (let iter = 0; iter < 80; iter++) {
    mid = (lo + hi) / 2;
    const rev = [d.revFY0, d.revFY1];
    for (let i = 0; i < 5; i++) rev.push(rev[rev.length-1] * (1 + mid));
    let sumPV = 0;
    let lastFCF = 0;
    for (let i = 0; i < 5; i++) {
      const yr = i + 2;
      const margin = marginFY1 + (marginTarget - marginFY1) * (i+1) / 5;
      const r = rev[yr]; const ebt = r * margin;
      const da = -r * daP; const ebit = ebt + da;
      const nopat = ebit * (1 - taxR);
      const ufcf = nopat + (-da) + (-r * capexP) + (-(r - rev[yr-1]) * nwcP);
      sumPV += ufcf / Math.pow(1 + wacc, i + 1);
      lastFCF = ufcf;
    }
    const tvPV = lastFCF * (1 + g) / (wacc - g) / Math.pow(1 + wacc, 5);
    const evCalc = sumPV + tvPV;
    if (evCalc < target) lo = mid; else hi = mid;
    bestG = mid;
  }
  return bestG;
}

function renderReverseDCF() {
  const d = getFormData();
  const impliedG = calcReverseDCF(d);
  const r = calcDCF(d);
  if (!impliedG || !r) { $('reverseDCFResults').innerHTML = ''; return; }

  const actualCAGR = r.revenueCAGR5;
  const diff = impliedG - actualCAGR;

  $('reverseDCFResults').innerHTML = [
    ['Crescita Implicita nel Prezzo', fmtPct(impliedG), 'CAGR Revenue uniforme che giustifica il prezzo corrente'],
    ['Il Tuo CAGR 5Y Proiettato', fmtPct(actualCAGR), 'Basato sulle tue assunzioni di crescita'],
    ['Differenza', fmtPct(diff), diff > 0.01 ? '⚠️ Il mercato prezza crescita SUPERIORE alle tue stime' : diff < -0.01 ? '✅ Le tue stime superano ciò che il mercato prezza' : '≈ Allineato con le aspettative del mercato'],
    ['Interpretazione', diff > 0.02 ? 'SOPRAVVALUTATO' : diff < -0.02 ? 'SOTTOVALUTATO' : 'FAIR VALUE',
     diff > 0.02 ? 'Il mercato implica crescita irrealistica' : diff < -0.02 ? 'Opportunità: il mercato sottostima la crescita' : 'Le aspettative sono ragionevolmente allineate'],
  ].map(([lbl,val,sub])=>{
    const cls = val === 'SOTTOVALUTATO' ? 'positive' : val === 'SOPRAVVALUTATO' ? 'negative' : '';
    return `<div class="result-item"><div class="label">${lbl}</div><div class="value ${cls}">${val}</div><div class="sub">${sub}</div></div>`;
  }).join('');
}

// ══════════════════════════════════════
//  MONTE CARLO SIMULATION
// ══════════════════════════════════════
function boxMullerRandom() {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function runMonteCarlo() {
  const d = getFormData();
  if (!d.revFY1 || !d.wacc || !d.sharesOut) return;

  const iterations = parseInt($('mcIterations').value) || 5000;
  const wVol = parseFloat($('mcWaccVol').value) || 0.015;
  const gVol = parseFloat($('mcGrowthVol').value) || 0.03;
  const mVol = parseFloat($('mcMarginVol').value) || 0.03;

  const results = [];
  const baseGrowths = [d.g1||0, d.g2||0, d.g3||0, d.g4||0, d.g5||0];

  for (let iter = 0; iter < iterations; iter++) {
    const simD = {...d};
    simD.wacc = d.wacc + boxMullerRandom() * wVol;
    if (simD.wacc <= simD.terminalG + 0.01) simD.wacc = simD.terminalG + 0.015;

    const gShock = boxMullerRandom() * gVol;
    simD.g1 = Math.max(baseGrowths[0] + gShock, -0.2);
    simD.g2 = Math.max(baseGrowths[1] + gShock * 0.8, -0.2);
    simD.g3 = Math.max(baseGrowths[2] + gShock * 0.6, -0.2);
    simD.g4 = Math.max(baseGrowths[3] + gShock * 0.5, -0.2);
    simD.g5 = Math.max(baseGrowths[4] + gShock * 0.4, -0.2);

    const mShock = boxMullerRandom() * mVol;
    simD.ebitdaMarginTarget = Math.max(0.05, (d.ebitdaMarginTarget||0.3) + mShock);

    const r = calcDCF(simD);
    if (r && isFinite(r.avgPrice) && r.avgPrice > 0) results.push(r.avgPrice);
  }

  if (!results.length) { $('monteCarloResults').innerHTML = '<p style="color:var(--text-dim)">Nessun risultato valido</p>'; return; }

  results.sort((a, b) => a - b);
  const n = results.length;
  const mean = results.reduce((a, b) => a + b, 0) / n;
  const median = results[Math.floor(n / 2)];
  const p5 = results[Math.floor(n * 0.05)];
  const p10 = results[Math.floor(n * 0.10)];
  const p25 = results[Math.floor(n * 0.25)];
  const p75 = results[Math.floor(n * 0.75)];
  const p90 = results[Math.floor(n * 0.90)];
  const p95 = results[Math.floor(n * 0.95)];
  const std = Math.sqrt(results.reduce((a, v) => a + (v - mean) ** 2, 0) / n);
  const price = d.currentPrice || 0;
  const probAbove = results.filter(v => v > price).length / n;
  const cur = d.currency || '$';

  // Build histogram
  const bins = 40;
  const minV = results[0], maxV = results[n - 1];
  const binWidth = (maxV - minV) / bins;
  const histogram = new Array(bins).fill(0);
  results.forEach(v => { const b = Math.min(Math.floor((v - minV) / binWidth), bins - 1); histogram[b]++; });
  const maxCount = Math.max(...histogram);

  const priceBin = Math.min(Math.floor((price - minV) / binWidth), bins - 1);
  const fairBin = Math.min(Math.floor((mean - minV) / binWidth), bins - 1);

  let h = '<div class="mc-histogram">';
  histogram.forEach((count, i) => {
    const pct = (count / maxCount * 100);
    let cls = '';
    if (i === priceBin) cls = 'mc-current';
    else if (i === fairBin) cls = 'mc-fair';
    const binVal = minV + i * binWidth;
    h += `<div class="mc-bar ${cls}" style="height:${pct}%" title="${cur}${fmt(binVal,0)} - ${cur}${fmt(binVal+binWidth,0)}: ${count} sim."></div>`;
  });
  h += '</div>';
  h += `<div class="mc-legend"><span class="leg-dist">Distribuzione</span><span class="leg-price">Prezzo Corrente (${cur}${fmt(price,0)})</span><span class="leg-fair">Media (${cur}${fmt(mean,0)})</span></div>`;

  h += '<div class="mc-stats">';
  h += [
    ['Media', `${cur}${fmt(mean)}`, ''],
    ['Mediana', `${cur}${fmt(median)}`, ''],
    ['Std Dev', `${cur}${fmt(std)}`, `${fmtPct(std/mean)} del fair value`],
    ['5° Percentile', `${cur}${fmt(p5)}`, 'Worst case'],
    ['25° Percentile', `${cur}${fmt(p25)}`, ''],
    ['75° Percentile', `${cur}${fmt(p75)}`, ''],
    ['95° Percentile', `${cur}${fmt(p95)}`, 'Best case'],
    ['P(prezzo > corrente)', fmtPct(probAbove), probAbove > 0.6 ? '✅ Probabile upside' : probAbove < 0.4 ? '⚠️ Probabile downside' : '≈ Fair'],
    ['Range Interquartile', `${cur}${fmt(p25)} - ${cur}${fmt(p75)}`, '50% delle simulazioni'],
    ['Iterazioni Valide', `${n.toLocaleString()} / ${iterations.toLocaleString()}`, ''],
  ].map(([lbl,val,sub])=>`<div class="mc-stat"><div class="label">${lbl}</div><div class="value">${val}</div>${sub?`<div style="font-size:10px;color:var(--text-dim);margin-top:2px">${sub}</div>`:''}</div>`).join('');
  h += '</div>';

  $('monteCarloResults').innerHTML = h;
}

// ══════════════════════════════════════
//  RADAR CHART (SVG)
// ══════════════════════════════════════
function renderRadarCharts() {
  const scored = [...companies].filter(c => c.scores && c.results);
  scored.sort((a, b) => b.scores.composite - a.scores.composite);
  if (!scored.length) { $('radarChartContainer').innerHTML = '<p style="color:var(--text-dim)">Nessun dato</p>'; return; }

  const dims = ['Upside','Quality','Value','Growth','Safety','MoS'];
  const keys = ['upsideScore','qualityScore','valueScore','growthScore','safetyScore','mosScore'];
  const colors = ['#3b82f6','#22c55e','#ef4444','#eab308','#a855f7','#06b6d4','#f97316','#ec4899','#10b981','#6366f1','#f43f5e','#84cc16','#14b8a6','#8b5cf6'];

  let html = '<div class="radar-grid">';
  scored.forEach((comp, ci) => {
    const s = comp.scores;
    const vals = keys.map(k => s[k] / 100);
    const size = 120, cx = 140, cy = 140;
    const n = 6, angleStep = Math.PI * 2 / n;

    let svg = `<svg class="radar-svg" width="280" height="280" viewBox="0 0 280 280">`;
    // Grid
    for (let ring = 1; ring <= 5; ring++) {
      const r = size * ring / 5;
      let pts = '';
      for (let i = 0; i < n; i++) {
        const angle = -Math.PI/2 + i * angleStep;
        pts += `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)} `;
      }
      svg += `<polygon points="${pts}" fill="none" stroke="#2a2d3a" stroke-width="1"/>`;
    }
    // Axes
    for (let i = 0; i < n; i++) {
      const angle = -Math.PI/2 + i * angleStep;
      svg += `<line x1="${cx}" y1="${cy}" x2="${cx + size * Math.cos(angle)}" y2="${cy + size * Math.sin(angle)}" stroke="#2a2d3a" stroke-width="1"/>`;
      const lx = cx + (size + 18) * Math.cos(angle);
      const ly = cy + (size + 18) * Math.sin(angle);
      svg += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" fill="#9ca3af" font-size="10">${dims[i]}</text>`;
    }
    // Data polygon
    let pts = '';
    vals.forEach((v, i) => {
      const angle = -Math.PI/2 + i * angleStep;
      const r = size * v;
      pts += `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)} `;
    });
    const col = colors[ci % colors.length];
    svg += `<polygon points="${pts}" fill="${col}" fill-opacity="0.2" stroke="${col}" stroke-width="2"/>`;
    // Dots
    vals.forEach((v, i) => {
      const angle = -Math.PI/2 + i * angleStep;
      const r = size * v;
      svg += `<circle cx="${cx + r * Math.cos(angle)}" cy="${cy + r * Math.sin(angle)}" r="4" fill="${col}" stroke="#fff" stroke-width="1"/>`;
    });
    svg += '</svg>';

    const bc = s.ratingClass === 'buy' ? 'badge-buy' : s.ratingClass === 'hold' ? 'badge-hold' : 'badge-sell';
    html += `<div class="radar-item">
      <h4>${comp.data.companyName} <span class="badge ${bc}">${s.rating}</span></h4>
      <div class="radar-ticker">${comp.data.ticker} — Score: ${s.composite.toFixed(0)}/100</div>
      ${svg}
    </div>`;
  });
  html += '</div>';
  $('radarChartContainer').innerHTML = html;
}

// ══════════════════════════════════════
//  PDF EXPORT
// ══════════════════════════════════════
function exportPDF() {
  window.print();
}

// ══════════════════════════════════════
//  AI CHAT — DUAL MODE (LOCAL + API)
// ══════════════════════════════════════
const CHAT_API_KEY_STORAGE = 'dcf_anthropic_api_key';
const CHAT_MODEL_STORAGE = 'dcf_ai_model';
let chatHistory = [];

function getChatApiKey() { return localStorage.getItem(CHAT_API_KEY_STORAGE) || ''; }
function setChatApiKey(k) { localStorage.setItem(CHAT_API_KEY_STORAGE, k); }
function getChatModel() { return localStorage.getItem(CHAT_MODEL_STORAGE) || 'claude-sonnet-4-20250514'; }
function setChatModel(m) { localStorage.setItem(CHAT_MODEL_STORAGE, m); }

function getScored() {
  recalcAll();
  const scored = [...companies].filter(c => c.scores && c.results);
  scored.sort((a, b) => b.scores.composite - a.scores.composite);
  return scored;
}

function findCompany(query) {
  const q = query.toLowerCase().trim();
  return companies.find(c => {
    const d = c.data;
    return (d.ticker && d.ticker.toLowerCase() === q) ||
           (d.companyName && d.companyName.toLowerCase().includes(q)) ||
           (d.ticker && q.includes(d.ticker.toLowerCase()));
  });
}

function findTickers(msg) {
  const tickers = companies.map(c => c.data.ticker).filter(Boolean);
  const found = [];
  const lower = msg.toLowerCase();
  tickers.forEach(t => { if (lower.includes(t.toLowerCase())) found.push(t); });
  // also check company names
  companies.forEach(c => {
    const name = (c.data.companyName || '').toLowerCase();
    const words = name.split(/\s+/);
    words.forEach(w => { if (w.length > 3 && lower.includes(w) && !found.includes(c.data.ticker)) found.push(c.data.ticker); });
  });
  return found;
}

function companyReport(comp) {
  const s = comp.scores, r = comp.results, d = comp.data, c = r.cur;
  let reply = `**${d.companyName}** (${d.ticker}) — ${s.rating} — Score: **${s.composite.toFixed(0)}/100**\n\n`;
  reply += `**Prezzo:** ${c}${fmt(r.price)} | **Fair Value:** ${c}${fmt(r.avgPrice)} | **Upside:** ${fmtPct(r.avgUpside)}\n\n`;
  reply += `**Valutazioni per metodo:**\n`;
  reply += `• DCF: ${c}${fmt(r.priceImplied)} (${fmtPct(r.priceImplied/r.price-1)})\n`;
  reply += `• EV/EBITDA: ${c}${fmt(r.priceEVEBITDA)} (${fmtPct(r.priceEVEBITDA/r.price-1)})\n`;
  reply += `• P/E: ${c}${fmt(r.pricePE)} (${fmtPct(r.pricePE/r.price-1)})\n`;
  reply += `• EV/Rev: ${c}${fmt(r.priceEVRev)} (${fmtPct(r.priceEVRev/r.price-1)})\n`;
  reply += `• EV/FCF: ${c}${fmt(r.priceEVFCF)} (${fmtPct(r.priceEVFCF/r.price-1)})\n\n`;
  reply += `**Metriche chiave:**\n`;
  reply += `• Revenue: ${c}${fmt(d.revFY1/1000,1)}B | EBITDA Margin: ${fmtPct(r.marginFY1)} → Target: ${fmtPct(r.marginTarget)}\n`;
  reply += `• WACC: ${fmtPct(r.wacc)} | Terminal g: ${fmtPct(r.g)} | CAGR 5Y: ${fmtPct(r.revenueCAGR5)}\n`;
  reply += `• Rule of 40: ${r.rule40.toFixed(0)}% | FCF Yield: ${fmtPct(r.fcfYield)} | FCF Conv: ${fmtPct(r.fcfConversion)}\n`;
  reply += `• Scenario Bull: ${c}${fmt(r.bullPrice)} | Bear: ${c}${fmt(r.bearPrice)}\n\n`;
  reply += `**Scores:** Upside ${s.upsideScore.toFixed(0)} | Quality ${s.qualityScore.toFixed(0)} | Value ${s.valueScore.toFixed(0)} | Growth ${s.growthScore.toFixed(0)} | Safety ${s.safetyScore.toFixed(0)} | MoS ${s.mosScore.toFixed(0)}\n\n`;
  if (s.pros.length) reply += `**Punti di forza:**\n${s.pros.map(p => '✅ ' + p).join('\n')}\n\n`;
  if (s.cons.length) reply += `**Rischi:**\n${s.cons.map(p => '⚠️ ' + p).join('\n')}\n`;
  return reply;
}

function localChatEngine(msg) {
  const lower = msg.toLowerCase();
  const scored = getScored();
  if (!scored.length) return 'Nessuna azienda nel portfolio. Aggiungi delle aziende dalla Dashboard.';
  const tickers = findTickers(msg);

  // ── CLASSIFICA / RANKING ──
  if (/classifica|ranking|migliori|top|best|investire|comprare|quale.*compro|dove.*investi|consig/i.test(lower)) {
    let reply = '**📊 Classifica Investimenti — Top 14:**\n\n';
    scored.forEach((comp, i) => {
      const s = comp.scores, r = comp.results, d = comp.data, c = r.cur;
      const icon = s.ratingClass === 'buy' ? '🟢' : s.ratingClass === 'hold' ? '🟡' : '🔴';
      reply += `**#${i+1}** ${icon} **${d.ticker}** — ${s.rating} (${s.composite.toFixed(0)}/100) — Fair: ${c}${fmt(r.avgPrice)} — Upside: ${fmtPct(r.avgUpside)}\n`;
    });
    reply += `\n**Consiglio:** I titoli con rating STRONG BUY/BUY sono quelli con il miglior profilo rischio/rendimento. In particolare **${scored[0].data.ticker}** (score ${scored[0].scores.composite.toFixed(0)}) e **${scored[1].data.ticker}** (score ${scored[1].scores.composite.toFixed(0)}) sono i più attraenti.`;
    return reply;
  }

  // ── CONFRONTO TRA 2+ AZIENDE ──
  if (tickers.length >= 2 && /vs|confront|compar|differ|megli/i.test(lower)) {
    let reply = `**⚔️ Confronto: ${tickers.join(' vs ')}**\n\n`;
    reply += `| Metrica | ${tickers.join(' | ')} |\n`;
    reply += `|---------|${tickers.map(()=>'------').join('|')}|\n`;
    const comps = tickers.map(t => companies.find(c => c.data.ticker === t)).filter(Boolean);
    const metrics = [
      ['Rating', c => c.scores.rating],
      ['Score', c => c.scores.composite.toFixed(0) + '/100'],
      ['Fair Value', c => c.results.cur + fmt(c.results.avgPrice)],
      ['Upside', c => fmtPct(c.results.avgUpside)],
      ['EBITDA Margin', c => fmtPct(c.results.marginFY1)],
      ['CAGR 5Y', c => fmtPct(c.results.revenueCAGR5)],
      ['Rule of 40', c => c.results.rule40.toFixed(0) + '%'],
      ['FCF Yield', c => fmtPct(c.results.fcfYield)],
      ['WACC', c => fmtPct(c.results.wacc)],
      ['EV/EBITDA', c => c.results.implEVEBITDA.toFixed(1) + 'x'],
      ['P/E', c => c.results.implPE.toFixed(1) + 'x'],
    ];
    metrics.forEach(([name, fn]) => {
      reply += `| **${name}** | ${comps.map(c => fn(c)).join(' | ')} |\n`;
    });
    // Winner
    const winner = comps.reduce((a, b) => a.scores.composite > b.scores.composite ? a : b);
    reply += `\n**Vincitore:** ${winner.data.ticker} con score ${winner.scores.composite.toFixed(0)}/100`;
    return reply;
  }

  // ── AZIENDA SINGOLA ──
  if (tickers.length === 1) {
    const comp = companies.find(c => c.data.ticker === tickers[0]);
    if (comp && comp.scores) return companyReport(comp);
  }

  // ── PERCHÉ / MOTIVAZIONE RATING ──
  if (/perch|why|motiv|spieg|ragion/i.test(lower) && tickers.length === 1) {
    const comp = companies.find(c => c.data.ticker === tickers[0]);
    if (comp && comp.scores) {
      const s = comp.scores, r = comp.results;
      let reply = `**Perché ${comp.data.ticker} ha rating ${s.rating}?**\n\n`;
      reply += `Il composite score è **${s.composite.toFixed(0)}/100**, composto da:\n`;
      reply += `• Upside: ${s.upsideScore.toFixed(0)}/100 (${fmtPct(r.avgUpside)} upside medio)\n`;
      reply += `• Quality: ${s.qualityScore.toFixed(0)}/100 (margini ${fmtPct(r.marginFY1)}, FCF conv ${fmtPct(r.fcfConversion)})\n`;
      reply += `• Value: ${s.valueScore.toFixed(0)}/100 (prezzo vs fair value)\n`;
      reply += `• Growth: ${s.growthScore.toFixed(0)}/100 (CAGR ${fmtPct(r.revenueCAGR5)})\n`;
      reply += `• Safety: ${s.safetyScore.toFixed(0)}/100 (WACC ${fmtPct(r.wacc)}, Net Cash ${r.cur}${fmt(r.netCash/1000,1)}B)\n`;
      reply += `• MoS: ${s.mosScore.toFixed(0)}/100 (margin of safety ${fmtPct(r.marginOfSafety)})\n`;
      return reply;
    }
  }

  // ── RISCHI ──
  if (/rischi|risk|pericol|problem|debol|weak/i.test(lower)) {
    if (tickers.length === 1) {
      const comp = companies.find(c => c.data.ticker === tickers[0]);
      if (comp && comp.scores) {
        let reply = `**⚠️ Rischi per ${comp.data.ticker}:**\n\n`;
        if (comp.scores.cons.length) reply += comp.scores.cons.map(c => '🔴 ' + c).join('\n');
        else reply += 'Nessun rischio significativo identificato dal modello.';
        reply += `\n\n**Bear case:** ${comp.results.cur}${fmt(comp.results.bearPrice)} (${fmtPct(comp.results.bearPrice/comp.results.price-1)} dal corrente)`;
        return reply;
      }
    }
    // Rischi portfolio
    let reply = '**⚠️ Principali rischi nel portfolio:**\n\n';
    scored.forEach(comp => {
      if (comp.scores.cons.length) {
        reply += `**${comp.data.ticker}:** ${comp.scores.cons[0]}\n`;
      }
    });
    return reply;
  }

  // ── SOTTOVALUTATI / OVERVALUED ──
  if (/sottovalut|underval|cheap|econom|scont/i.test(lower)) {
    const undervalued = scored.filter(c => c.results.avgUpside > 0.05).sort((a,b) => b.results.avgUpside - a.results.avgUpside);
    let reply = `**💰 Titoli sottovalutati** (upside > 5%):\n\n`;
    if (undervalued.length) {
      undervalued.forEach(c => {
        reply += `• **${c.data.ticker}**: Fair ${c.results.cur}${fmt(c.results.avgPrice)} vs ${c.results.cur}${fmt(c.results.price)} → **${fmtPct(c.results.avgUpside)}** upside\n`;
      });
    } else reply += 'Nessun titolo significativamente sottovalutato al momento.';
    return reply;
  }

  if (/sopravvalut|overval|caro|costoso|expens/i.test(lower)) {
    const overvalued = scored.filter(c => c.results.avgUpside < -0.05).sort((a,b) => a.results.avgUpside - b.results.avgUpside);
    let reply = `**📉 Titoli sopravvalutati** (downside > 5%):\n\n`;
    if (overvalued.length) {
      overvalued.forEach(c => {
        reply += `• **${c.data.ticker}**: Fair ${c.results.cur}${fmt(c.results.avgPrice)} vs ${c.results.cur}${fmt(c.results.price)} → **${fmtPct(c.results.avgUpside)}**\n`;
      });
    } else reply += 'Nessun titolo significativamente sopravvalutato.';
    return reply;
  }

  // ── PORTFOLIO / ALLOCAZIONE ──
  if (/portfolio|alloc|divers|peso|weight/i.test(lower)) {
    const buys = scored.filter(c => c.scores.ratingClass === 'buy');
    const total = buys.reduce((a, c) => a + c.scores.composite, 0);
    let reply = '**📊 Portfolio Allocation Suggerita:**\n\n';
    if (buys.length) {
      buys.forEach(c => {
        const pct = (c.scores.composite / total * 100).toFixed(1);
        reply += `• **${c.data.ticker}**: ${pct}% (score ${c.scores.composite.toFixed(0)})\n`;
      });
      reply += `\nSolo titoli BUY/STRONG BUY. Peso proporzionale al composite score.`;
    } else reply += 'Nessun titolo con rating BUY.';
    return reply;
  }

  // ── CRESCITA / GROWTH ──
  if (/crescita|growth|cagr|revenue.*cresc/i.test(lower)) {
    const sorted = [...scored].sort((a, b) => b.results.revenueCAGR5 - a.results.revenueCAGR5);
    let reply = '**📈 Classifica per crescita (CAGR Revenue 5Y):**\n\n';
    sorted.forEach((c, i) => {
      reply += `**#${i+1}** ${c.data.ticker}: CAGR ${fmtPct(c.results.revenueCAGR5)} | Rev FY0: ${c.results.cur}${fmt(c.data.revFY1/1000,1)}B | Growth Score: ${c.scores.growthScore.toFixed(0)}\n`;
    });
    return reply;
  }

  // ── QUALITÀ / MARGINI ──
  if (/qualit|margin|ebitda.*margin|quality/i.test(lower)) {
    const sorted = [...scored].sort((a, b) => b.results.marginFY1 - a.results.marginFY1);
    let reply = '**🏆 Classifica per qualità (EBITDA Margin):**\n\n';
    sorted.forEach((c, i) => {
      reply += `**#${i+1}** ${c.data.ticker}: EBITDA ${fmtPct(c.results.marginFY1)} → Target ${fmtPct(c.results.marginTarget)} | Quality: ${c.scores.qualityScore.toFixed(0)}/100\n`;
    });
    return reply;
  }

  // ── SICUREZZA / SAFETY ──
  if (/sicur|safe|rischio.*basso|conserv|difens/i.test(lower)) {
    const sorted = [...scored].sort((a, b) => b.scores.safetyScore - a.scores.safetyScore);
    let reply = '**🛡️ Classifica per sicurezza:**\n\n';
    sorted.slice(0, 7).forEach((c, i) => {
      reply += `**#${i+1}** ${c.data.ticker}: Safety ${c.scores.safetyScore.toFixed(0)}/100 | WACC ${fmtPct(c.results.wacc)} | Net Cash: ${c.results.cur}${fmt(c.results.netCash/1000,1)}B | FCF Yield: ${fmtPct(c.results.fcfYield)}\n`;
    });
    return reply;
  }

  // ── RULE OF 40 ──
  if (/rule.*40|regola.*40/i.test(lower)) {
    const sorted = [...scored].sort((a, b) => b.results.rule40 - a.results.rule40);
    let reply = '**📏 Rule of 40 (Rev Growth + EBITDA Margin):**\n\n';
    sorted.forEach((c, i) => {
      const pass = c.results.rule40 >= 40 ? '✅' : c.results.rule40 >= 30 ? '🟡' : '🔴';
      reply += `**#${i+1}** ${pass} ${c.data.ticker}: ${c.results.rule40.toFixed(0)}% (Growth ${fmtPct(c.results.revGrowthFY)} + Margin ${fmtPct(c.results.marginFY1)})\n`;
    });
    return reply;
  }

  // ── MULTIPLI ──
  if (/multipli|valuation|ev\/ebitda|p\/e|price.*earn/i.test(lower)) {
    let reply = '**📊 Multipli correnti vs Peer Mediana:**\n\n';
    scored.forEach(c => {
      const r = c.results;
      const cheap = r.implEVEBITDA < r.peerEVEBITDA ? '💚' : '🔴';
      reply += `**${c.data.ticker}** ${cheap}: EV/EBITDA ${r.implEVEBITDA.toFixed(1)}x (peer ${r.peerEVEBITDA}x) | P/E ${r.implPE.toFixed(1)}x (peer ${r.peerPE}x) | EV/Rev ${r.implEVRev.toFixed(1)}x (peer ${r.peerEVRev}x)\n`;
    });
    return reply;
  }

  // ── SUMMARY GENERALE ──
  if (/summary|riepilog|panoram|overvi|general|situaz/i.test(lower)) {
    const buys = scored.filter(c => c.scores.ratingClass === 'buy').length;
    const holds = scored.filter(c => c.scores.ratingClass === 'hold').length;
    const sells = scored.filter(c => c.scores.ratingClass === 'sell').length;
    const avgUpside = scored.reduce((a, c) => a + c.results.avgUpside, 0) / scored.length;
    let reply = `**📋 Riepilogo Portfolio (${scored.length} aziende):**\n\n`;
    reply += `🟢 **BUY/STRONG BUY:** ${buys} titoli\n🟡 **HOLD:** ${holds} titoli\n🔴 **UNDERPERFORM/SELL:** ${sells} titoli\n\n`;
    reply += `**Upside medio portfolio:** ${fmtPct(avgUpside)}\n`;
    reply += `**Top 3:** ${scored.slice(0,3).map(c => c.data.ticker + ' (' + c.scores.composite.toFixed(0) + ')').join(', ')}\n`;
    reply += `**Bottom 3:** ${scored.slice(-3).map(c => c.data.ticker + ' (' + c.scores.composite.toFixed(0) + ')').join(', ')}`;
    return reply;
  }

  // ── HELP ──
  if (/help|aiut|cosa.*puoi|come.*funzion|comand/i.test(lower)) {
    return `**Ecco cosa posso fare:**\n\n• **"classifica"** — ranking completo per score\n• **"MSFT"** o **"Microsoft"** — dettaglio su un'azienda\n• **"NVDA vs MSFT"** — confronto tra aziende\n• **"sottovalutati"** — titoli a sconto\n• **"sopravvalutati"** — titoli cari\n• **"rischi AAPL"** — analisi rischi\n• **"perché ADYEN strong buy?"** — motivazione rating\n• **"crescita"** — classifica per CAGR\n• **"qualità"** — classifica per margini\n• **"sicurezza"** — titoli più difensivi\n• **"portfolio"** — allocazione suggerita\n• **"rule of 40"** — analisi Rule of 40\n• **"multipli"** — confronto multipli vs peer\n• **"summary"** — panoramica generale\n\n⚙️ Per risposte AI avanzate, configura la API key Anthropic nelle impostazioni.`;
  }

  // ── FALLBACK: if a single company name/ticker detected ──
  if (tickers.length === 1) {
    const comp = companies.find(c => c.data.ticker === tickers[0]);
    if (comp && comp.scores) return companyReport(comp);
  }

  // ── DEFAULT ──
  return `Non ho capito la richiesta. Prova con:\n\n• Un **ticker** (es. "MSFT", "NVDA")\n• **"classifica"** per il ranking\n• **"confronta NVDA vs MSFT"**\n• **"rischi"**, **"crescita"**, **"sottovalutati"**\n• **"help"** per la lista completa\n\n⚙️ Per domande complesse, configura la API key Anthropic nelle impostazioni e otterrai risposte AI avanzate.`;
}

function buildCompanyContext() {
  const scored = getScored();
  let ctx = `PORTFOLIO DI ${scored.length} AZIENDE TECH QUOTATE:\n\n`;
  ctx += `CLASSIFICA PER COMPOSITE SCORE:\n`;
  scored.forEach((comp, i) => {
    const s = comp.scores, r = comp.results, d = comp.data, c = r.cur;
    ctx += `\n#${i+1} ${d.ticker} (${d.companyName}) — ${s.rating} — Score: ${s.composite.toFixed(1)}/100\n`;
    ctx += `  Prezzo: ${c}${r.price.toFixed(2)} | Fair Value (media 5 metodi): ${c}${r.avgPrice.toFixed(2)} | Upside: ${(r.avgUpside*100).toFixed(1)}%\n`;
    ctx += `  DCF: ${c}${r.priceImplied.toFixed(2)} | EV/EBITDA: ${c}${r.priceEVEBITDA.toFixed(2)} | P/E: ${c}${r.pricePE.toFixed(2)} | EV/Rev: ${c}${r.priceEVRev.toFixed(2)} | EV/FCF: ${c}${r.priceEVFCF.toFixed(2)}\n`;
    ctx += `  Revenue: ${c}${(d.revFY1/1000).toFixed(1)}B | EBITDA Margin: ${(r.marginFY1*100).toFixed(1)}% → ${(r.marginTarget*100).toFixed(1)}% | CAGR 5Y: ${(r.revenueCAGR5*100).toFixed(1)}%\n`;
    ctx += `  WACC: ${(r.wacc*100).toFixed(1)}% | g: ${(r.g*100).toFixed(1)}% | Rule40: ${r.rule40.toFixed(0)}% | FCF Yield: ${(r.fcfYield*100).toFixed(1)}% | MoS: ${(r.marginOfSafety*100).toFixed(1)}%\n`;
    ctx += `  Scores → Up:${s.upsideScore.toFixed(0)} Qual:${s.qualityScore.toFixed(0)} Val:${s.valueScore.toFixed(0)} Grow:${s.growthScore.toFixed(0)} Safe:${s.safetyScore.toFixed(0)} MoS:${s.mosScore.toFixed(0)}\n`;
    if (s.pros.length) ctx += `  PRO: ${s.pros.join('; ')}\n`;
    if (s.cons.length) ctx += `  CON: ${s.cons.join('; ')}\n`;
  });
  return ctx;
}

function addChatMessage(role, content) {
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble';
  // Simple markdown
  let html = content
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>');
  bubble.innerHTML = html;
  div.appendChild(bubble);
  $('chatMessages').appendChild(div);
  $('chatMessages').scrollTop = $('chatMessages').scrollHeight;
}

function addTypingIndicator() {
  const div = document.createElement('div');
  div.className = 'chat-msg assistant';
  div.id = 'typingIndicator';
  div.innerHTML = '<div class="chat-bubble"><div class="chat-typing"><span></span><span></span><span></span></div></div>';
  $('chatMessages').appendChild(div);
  $('chatMessages').scrollTop = $('chatMessages').scrollHeight;
}

function removeTypingIndicator() {
  const el = $('typingIndicator');
  if (el) el.remove();
}

async function sendChatMessage() {
  const input = $('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';
  addChatMessage('user', msg);

  const apiKey = getChatApiKey();

  // ── MODE 1: LOCAL ENGINE (no API key needed) ──
  if (!apiKey) {
    addTypingIndicator();
    // Small delay for UX
    setTimeout(() => {
      removeTypingIndicator();
      const reply = localChatEngine(msg);
      addChatMessage('assistant', reply);
    }, 300 + Math.random() * 400);
    return;
  }

  // ── MODE 2: ANTHROPIC API (advanced) ──
  chatHistory.push({ role: 'user', content: msg });
  addTypingIndicator();
  $('btnChatSend').disabled = true;

  try {
    const context = buildCompanyContext();
    const systemPrompt = `Sei un analista finanziario esperto e consulente per investimenti. L'utente usa un tool di valutazione DCF con ${companies.length} aziende tech quotate. Hai accesso a TUTTI i dati, calcoli, score e raccomandazioni.

RISPONDI SEMPRE IN ITALIANO. Sii preciso con i numeri. Usa i dati reali forniti.
Quando confronti aziende, usa dati specifici. Sii diretto e conciso. Usa **bold** e *italic*.

DATI PORTFOLIO:
${context}`;

    const messages = chatHistory.map(m => ({ role: m.role, content: m.content }));

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: getChatModel(),
        max_tokens: 2048,
        system: systemPrompt,
        messages: messages
      })
    });

    removeTypingIndicator();

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      const errMsg = err.error?.message || `Errore API: ${response.status}`;
      addChatMessage('assistant', `⚠️ ${errMsg}\n\nRispondo in modalità locale:`);
      addChatMessage('assistant', localChatEngine(msg));
      return;
    }

    const data = await response.json();
    const reply = data.content?.[0]?.text || 'Nessuna risposta ricevuta.';
    chatHistory.push({ role: 'assistant', content: reply });
    addChatMessage('assistant', reply);

  } catch (err) {
    removeTypingIndicator();
    addChatMessage('assistant', `⚠️ Errore connessione. Rispondo in locale:`);
    addChatMessage('assistant', localChatEngine(msg));
  } finally {
    $('btnChatSend').disabled = false;
    $('chatInput').focus();
  }
}

// ══════════════════════════════════════
//  IMPORT / EXPORT
// ══════════════════════════════════════
function exportJSON() {
  const blob=new Blob([JSON.stringify(companies,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download='dcf_valuation_'+new Date().toISOString().slice(0,10)+'.json'; a.click();
}
function importJSON(file) {
  const reader=new FileReader();
  reader.onload=e=>{
    try {
      const data=JSON.parse(e.target.result);
      if (Array.isArray(data)) { companies=data; companies.forEach(c=>{if(!c.id)c.id=genId();}); saveAll(); updateCompanySelect(); renderDashboard(); alert(`Importate ${data.length} aziende`); }
    } catch(err) { alert('Errore: '+err.message); }
  };
  reader.readAsText(file);
}

// ══════════════════════════════════════
//  EVENT LISTENERS
// ══════════════════════════════════════
$('btnSaveModel').addEventListener('click',saveCurrentCompany);
$('btnRecalc').addEventListener('click',recalculate);
$('btnDeleteCompany').addEventListener('click',deleteCompany);
$('btnAddCompany').addEventListener('click',()=>{ currentId=null; clearForm(); document.querySelector('.tab[data-tab="model"]').click(); });
$('companySelect').addEventListener('change',e=>{ if(e.target.value) loadCompany(e.target.value); else{currentId=null;clearForm();} });
$('btnExportJSON').addEventListener('click',exportJSON);
$('btnImportJSON').addEventListener('click',()=>$('fileImport').click());
$('fileImport').addEventListener('change',e=>{ if(e.target.files[0]) importJSON(e.target.files[0]); });

document.querySelectorAll('#model input, #model select').forEach(el=>{
  el.addEventListener('change',recalculate);
});

// ── WACC Calculator listeners ──
$('btnCalcWACC').addEventListener('click', calcWACCFromCAPM);
$('btnApplyWACC').addEventListener('click', applyWACC);

// ── Monte Carlo listener ──
$('btnMonteCarlo').addEventListener('click', runMonteCarlo);

// ── PDF Export ──
$('btnExportPDF').addEventListener('click', exportPDF);

// ── Chat mode indicator ──
function updateChatMode() {
  const hasKey = !!getChatApiKey();
  const badge = $('chatModeLabel');
  const bar = $('chatApiBar');
  if (hasKey) {
    badge.textContent = 'CLAUDE AI';
    badge.className = 'chat-mode-badge ai';
    bar.innerHTML = '<span>🧠 Claude AI collegato — Risposte avanzate attive</span><button id="btnDisconnectAI" class="chat-header-btn" style="font-size:11px" title="Disconnetti">✕ Disconnetti</button>';
    bar.className = 'chat-api-bar connected';
    // Re-bind disconnect
    $('btnDisconnectAI').addEventListener('click', () => {
      setChatApiKey('');
      chatHistory = [];
      updateChatMode();
      addChatMessage('assistant', '🔌 Claude AI disconnesso. Ora sono in modalità locale.\nPuoi ricollegarti cliccando ⚙️ o il bottone "Collega Claude AI".');
    });
  } else {
    badge.textContent = 'LOCALE';
    badge.className = 'chat-mode-badge local';
    bar.innerHTML = '<span>📡 Modalità locale — Per risposte AI avanzate:</span><button id="btnConnectAI" class="btn btn-primary" style="padding:4px 12px;font-size:12px">Collega Claude AI</button>';
    bar.className = 'chat-api-bar';
    $('btnConnectAI').addEventListener('click', () => {
      $('apiKeyInput').value = getChatApiKey();
      $('aiModelSelect').value = getChatModel();
      $('apiKeyModal').classList.remove('hidden');
    });
  }
}

// ── Chat listeners ──
$('chatToggle').addEventListener('click', () => {
  $('chatPanel').classList.remove('hidden');
  $('chatToggle').style.display = 'none';
  updateChatMode();
  $('chatInput').focus();
});
$('btnChatClose').addEventListener('click', () => {
  $('chatPanel').classList.add('hidden');
  $('chatToggle').style.display = '';
});
$('btnChatSend').addEventListener('click', sendChatMessage);
$('chatInput').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChatMessage(); } });

// ── API Key Modal ──
$('btnChatSettings').addEventListener('click', () => {
  $('apiKeyInput').value = getChatApiKey();
  $('aiModelSelect').value = getChatModel();
  $('apiKeyModal').classList.remove('hidden');
});
$('btnModalCancel').addEventListener('click', () => $('apiKeyModal').classList.add('hidden'));
$('btnModalSave').addEventListener('click', () => {
  const key = $('apiKeyInput').value.trim();
  if (!key) { alert('Inserisci una API Key valida'); return; }
  setChatApiKey(key);
  setChatModel($('aiModelSelect').value);
  $('apiKeyModal').classList.add('hidden');
  updateChatMode();
  chatHistory = [];
  addChatMessage('assistant', '✅ **Claude AI collegato!** Ora puoi fare qualsiasi domanda sulle valutazioni e riceverai risposte avanzate.\n\nProva: *"Quale titolo ha il miglior rapporto rischio/rendimento e perché?"*');
});

// ── Connect AI button in bar (initial bind) ──
if ($('btnConnectAI')) {
  $('btnConnectAI').addEventListener('click', () => {
    $('apiKeyInput').value = getChatApiKey();
    $('aiModelSelect').value = getChatModel();
    $('apiKeyModal').classList.remove('hidden');
  });
}

// ══════════════════════════════════════
//  INIT
// ══════════════════════════════════════
loadAll();
if (companies.length === 0 && PRELOADED.length > 0) {
  companies = PRELOADED.map(c=>({...c}));
  saveAll();
}
updateCompanySelect();
renderDashboard();
