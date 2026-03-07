import { useState, useEffect, useRef } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell
} from "recharts";

// ─── PALETTE ──────────────────────────────────────────────────────────────────
const P = {
  bg:"#F6F4FF", surface:"#FFFFFF", border:"#EAE6F8", borderHover:"#C4B5FD",
  accent:"#7C3AED", accentLight:"#8B5CF6", accentPale:"#EDE9FE", accentMid:"#C4B5FD",
  text:"#18103A", textSub:"#6D5FA6", textMuted:"#A79DC8", pill:"#F0EBFF",
  green:"#059669", red:"#DC2626", amber:"#D97706",
};

const BRANDS = ["Primera","Nexera","Cardivax","OncoCare","NeuroPlex"];
const TOP_TABS = ["Budget Spend","Audience Reach","Accounts Engagement","Prescription Lift","NPI Reporting"];
const PLAT_COLORS = ["#7C3AED","#8B5CF6","#A78BFA","#C4B5FD","#DDD6FE","#C4B5FD"];
const BAR_COLORS = { POC:"#7C3AED", PP:"#A78BFA", ABM:"#5B21B6", Email:"#C4B5FD" };

// ─── BUDGET SPEND DATA ────────────────────────────────────────────────────────
const productData = {
  Daily:     [{ m:"Mon",POC:820,PP:610,ABM:290,Email:140 },{ m:"Tue",POC:760,PP:580,ABM:310,Email:120 },{ m:"Wed",POC:890,PP:640,ABM:280,Email:160 },{ m:"Thu",POC:840,PP:620,ABM:300,Email:150 }],
  Monthly:   [{ m:"Jan",POC:18000,PP:13000,ABM:7000,Email:3200 },{ m:"Feb",POC:16500,PP:12500,ABM:7800,Email:2900 },{ m:"Mar",POC:19200,PP:14000,ABM:7200,Email:3800 },{ m:"Apr",POC:17800,PP:13500,ABM:7500,Email:3400 }],
  Quarterly: [{ m:"Q1",POC:54000,PP:38000,ABM:21000,Email:9600 },{ m:"Q2",POC:51000,PP:36500,ABM:22000,Email:9200 },{ m:"Q3",POC:57000,PP:40000,ABM:20500,Email:10200 },{ m:"Q4",POC:53000,PP:37500,ABM:21500,Email:9800 }],
};

const platformData = {
  all: {
    Budget:[{ name:"Online Learning Portal",value:3110,pct:100 },{ name:"Electronic Health Record",value:1302,pct:84 },{ name:"Medical Health Journal",value:495,pct:58 },{ name:"Tele Medicine Platform",value:260,pct:48 },{ name:"E-Prescribing",value:134,pct:34 },{ name:"PNP",value:43,pct:18 }],
    Reach: [{ name:"Online Learning Portal",value:142000,pct:100 },{ name:"Electronic Health Record",value:98500,pct:69 },{ name:"Medical Health Journal",value:61200,pct:43 },{ name:"Tele Medicine Platform",value:38700,pct:27 },{ name:"E-Prescribing",value:22100,pct:16 },{ name:"PNP",value:9800,pct:7 }],
    CPM:   [{ name:"Online Learning Portal",value:4.82,pct:67 },{ name:"Electronic Health Record",value:6.15,pct:85 },{ name:"Medical Health Journal",value:3.40,pct:47 },{ name:"Tele Medicine Platform",value:5.90,pct:82 },{ name:"E-Prescribing",value:2.75,pct:38 },{ name:"PNP",value:7.20,pct:100 }],
  },
  ABM: {
    Budget:[{ name:"Online Learning Portal",value:820,pct:100 },{ name:"Electronic Health Record",value:640,pct:78 },{ name:"Medical Health Journal",value:210,pct:44 },{ name:"Tele Medicine Platform",value:95,pct:28 },{ name:"E-Prescribing",value:55,pct:18 },{ name:"PNP",value:12,pct:8 }],
    Reach: [{ name:"Online Learning Portal",value:38400,pct:100 },{ name:"Electronic Health Record",value:27100,pct:71 },{ name:"Medical Health Journal",value:14800,pct:39 },{ name:"Tele Medicine Platform",value:8600,pct:22 },{ name:"E-Prescribing",value:4200,pct:11 },{ name:"PNP",value:1900,pct:5 }],
    CPM:   [{ name:"Online Learning Portal",value:3.95,pct:62 },{ name:"Electronic Health Record",value:5.20,pct:81 },{ name:"Medical Health Journal",value:2.80,pct:44 },{ name:"Tele Medicine Platform",value:4.65,pct:73 },{ name:"E-Prescribing",value:2.10,pct:33 },{ name:"PNP",value:6.40,pct:100 }],
  },
};

const budgetSpecialtyData = {
  all: [{ name:"Family Medicine",spend:22966 },{ name:"Internal Medicine",spend:18750 },{ name:"Pediatrics",spend:15340 },{ name:"Cardiology",spend:12890 },{ name:"Oncology",spend:9420 }],
  ABM: [{ name:"Family Medicine",spend:6840 },{ name:"Internal Medicine",spend:5210 },{ name:"Pediatrics",spend:3980 },{ name:"Cardiology",spend:3120 },{ name:"Oncology",spend:2250 }],
};

const stateDataAll = {
  CA:{budget:42000,impressions:142000,cpm:4.82,visits:42,intensity:.95},TX:{budget:35000,impressions:118000,cpm:5.10,visits:35,intensity:.80},
  FL:{budget:28000,impressions:94000,cpm:4.65,visits:28,intensity:.65},NY:{budget:31000,impressions:104000,cpm:5.30,visits:31,intensity:.72},
  KY:{budget:5000,impressions:18000,cpm:3.90,visits:5,intensity:.25},OH:{budget:18000,impressions:61000,cpm:4.40,visits:18,intensity:.45},
  GA:{budget:22000,impressions:74000,cpm:4.55,visits:22,intensity:.55},IL:{budget:26000,impressions:88000,cpm:4.72,visits:26,intensity:.62},
  PA:{budget:20000,impressions:68000,cpm:4.48,visits:20,intensity:.50},AZ:{budget:14000,impressions:47000,cpm:4.20,visits:14,intensity:.38},
  CO:{budget:12000,impressions:40000,cpm:4.15,visits:12,intensity:.33},WA:{budget:16000,impressions:54000,cpm:4.32,visits:16,intensity:.42},
  MN:{budget:13000,impressions:44000,cpm:4.18,visits:13,intensity:.35},TN:{budget:17000,impressions:57000,cpm:4.38,visits:17,intensity:.44},
  NC:{budget:21000,impressions:71000,cpm:4.52,visits:21,intensity:.52},VA:{budget:19000,impressions:64000,cpm:4.45,visits:19,intensity:.48},
  MI:{budget:23000,impressions:78000,cpm:4.60,visits:23,intensity:.57},MO:{budget:15000,impressions:50000,cpm:4.30,visits:15,intensity:.40},
};
const stateDataABM = {
  CA:{budget:12000,impressions:38400,cpm:3.95,visits:12,intensity:.90},TX:{budget:9000,impressions:28800,cpm:4.10,visits:9,intensity:.68},
  FL:{budget:6000,impressions:19200,cpm:3.75,visits:6,intensity:.48},NY:{budget:8000,impressions:25600,cpm:4.20,visits:8,intensity:.60},
  KY:{budget:1000,impressions:3200,cpm:3.20,visits:1,intensity:.15},OH:{budget:4000,impressions:12800,cpm:3.55,visits:4,intensity:.32},
  GA:{budget:5000,impressions:16000,cpm:3.65,visits:5,intensity:.40},IL:{budget:7000,impressions:22400,cpm:3.88,visits:7,intensity:.52},
  PA:{budget:5000,impressions:16000,cpm:3.65,visits:5,intensity:.38},WA:{budget:4000,impressions:12800,cpm:3.55,visits:4,intensity:.30},
  MN:{budget:3000,impressions:9600,cpm:3.40,visits:3,intensity:.25},TN:{budget:4000,impressions:12800,cpm:3.55,visits:4,intensity:.32},
  NC:{budget:5000,impressions:16000,cpm:3.65,visits:5,intensity:.38},VA:{budget:4000,impressions:12800,cpm:3.55,visits:4,intensity:.30},
  MI:{budget:5000,impressions:16000,cpm:3.65,visits:5,intensity:.40},
};

const trendData = [
  { d:"07/24",impressions:320000,clicks:8400,spend:42000,cpm:4.2,views:180000 },
  { d:"08/24",impressions:380000,clicks:9800,spend:48000,cpm:4.5,views:210000 },
  { d:"09/24",impressions:290000,clicks:7200,spend:38000,cpm:4.0,views:160000 },
  { d:"10/24",impressions:450000,clicks:12000,spend:58000,cpm:4.8,views:250000 },
  { d:"11/24",impressions:420000,clicks:11000,spend:54000,cpm:4.6,views:230000 },
  { d:"12/24",impressions:380000,clicks:9500,spend:49000,cpm:4.4,views:210000 },
  { d:"13/24",impressions:410000,clicks:10500,spend:52000,cpm:4.7,views:225000 },
];

const TREND_COMBOS = {
  "Impressions vs CPM":  [{ key:"impressions",color:"#7C3AED" },{ key:"cpm",color:"#F59E0B" }],
  "Impressions vs Spend":[{ key:"impressions",color:"#7C3AED" },{ key:"spend",color:"#059669" }],
  "Clicks vs Spend":     [{ key:"clicks",color:"#8B5CF6" },{ key:"spend",color:"#059669" }],
  "Clicks vs CPM":       [{ key:"clicks",color:"#8B5CF6" },{ key:"cpm",color:"#F59E0B" }],
  "CPM vs Spend":        [{ key:"cpm",color:"#F59E0B" },{ key:"spend",color:"#059669" }],
};

// ─── AUDIENCE REACH DATA ──────────────────────────────────────────────────────
const SPECIALTIES = ["Family Medicine","Internal Medicine","Pediatrics","Cardiology","Oncology"];

const arSpecialtyBase = [
  { name:"Family Medicine",    reach:22966, pct:76 },
  { name:"Internal Medicine",  reach:18400, pct:60 },
  { name:"Pediatrics",         reach:14100, pct:46 },
  { name:"Cardiology",         reach:11000, pct:36 },
  { name:"Oncology",           reach:7650,  pct:25 },
];

// Per-specialty overrides: platform reach + map intensity + device
const specialtyOverrides = {
  "Family Medicine": {
    kpi:{ exposed:33966, freq:"8.2x", newRx:2000, aqsPct:"94%" },
    tapped:33966, untapped:10853, total:44819,
    platform:[{ name:"Online Learning Portal",value:22966,pct:100 },{ name:"Electronic Health Record",value:18200,pct:79 },{ name:"Medical Health Journal",value:11400,pct:50 },{ name:"Tele Medicine Platform",value:7800,pct:34 },{ name:"E-Prescribing",value:4200,pct:18 },{ name:"PNP",value:1800,pct:8 }],
    mapData:{ CA:{visits:18,intensity:.92}, TX:{visits:14,intensity:.75}, FL:{visits:11,intensity:.62}, NY:{visits:12,intensity:.70}, KY:{visits:2,intensity:.22}, OH:{visits:7,intensity:.44}, GA:{visits:9,intensity:.52}, IL:{visits:10,intensity:.60}, PA:{visits:8,intensity:.48}, WA:{visits:6,intensity:.40}, TN:{visits:7,intensity:.43}, NC:{visits:8,intensity:.50}, VA:{visits:7,intensity:.46}, MI:{visits:9,intensity:.55} },
    device:[{ name:"Desktop",value:62,color:"#7C3AED" },{ name:"Mobile",value:28,color:"#C4B5FD" },{ name:"Tablet",value:10,color:"#EDE9FE" }],
  },
  "Internal Medicine": {
    kpi:{ exposed:24800, freq:"6.5x", newRx:1420, aqsPct:"88%" },
    tapped:24800, untapped:8200, total:33000,
    platform:[{ name:"Online Learning Portal",value:18400,pct:100 },{ name:"Electronic Health Record",value:14600,pct:79 },{ name:"Medical Health Journal",value:9100,pct:49 },{ name:"Tele Medicine Platform",value:6200,pct:34 },{ name:"E-Prescribing",value:3300,pct:18 },{ name:"PNP",value:1400,pct:8 }],
    mapData:{ CA:{visits:14,intensity:.82}, TX:{visits:11,intensity:.68}, FL:{visits:8,intensity:.52}, NY:{visits:10,intensity:.62}, KY:{visits:1,intensity:.18}, OH:{visits:5,intensity:.38}, GA:{visits:7,intensity:.44}, IL:{visits:8,intensity:.52}, PA:{visits:6,intensity:.40}, WA:{visits:5,intensity:.34}, TN:{visits:5,intensity:.36}, NC:{visits:6,intensity:.42}, VA:{visits:5,intensity:.38}, MI:{visits:7,intensity:.48} },
    device:[{ name:"Desktop",value:55,color:"#7C3AED" },{ name:"Mobile",value:33,color:"#C4B5FD" },{ name:"Tablet",value:12,color:"#EDE9FE" }],
  },
  "Pediatrics": {
    kpi:{ exposed:19200, freq:"5.1x", newRx:980, aqsPct:"82%" },
    tapped:19200, untapped:7100, total:26300,
    platform:[{ name:"Online Learning Portal",value:14100,pct:100 },{ name:"Electronic Health Record",value:11200,pct:79 },{ name:"Medical Health Journal",value:7000,pct:50 },{ name:"Tele Medicine Platform",value:4800,pct:34 },{ name:"E-Prescribing",value:2600,pct:18 },{ name:"PNP",value:1100,pct:8 }],
    mapData:{ CA:{visits:10,intensity:.70}, TX:{visits:8,intensity:.58}, FL:{visits:6,intensity:.44}, NY:{visits:7,intensity:.52}, KY:{visits:1,intensity:.15}, OH:{visits:4,intensity:.32}, GA:{visits:5,intensity:.38}, IL:{visits:6,intensity:.44}, PA:{visits:5,intensity:.36}, WA:{visits:4,intensity:.30}, TN:{visits:4,intensity:.30}, NC:{visits:5,intensity:.36}, VA:{visits:4,intensity:.32}, MI:{visits:5,intensity:.40} },
    device:[{ name:"Desktop",value:48,color:"#7C3AED" },{ name:"Mobile",value:40,color:"#C4B5FD" },{ name:"Tablet",value:12,color:"#EDE9FE" }],
  },
  "Cardiology": {
    kpi:{ exposed:15600, freq:"4.8x", newRx:720, aqsPct:"79%" },
    tapped:15600, untapped:6400, total:22000,
    platform:[{ name:"Online Learning Portal",value:11000,pct:100 },{ name:"Electronic Health Record",value:8700,pct:79 },{ name:"Medical Health Journal",value:5500,pct:50 },{ name:"Tele Medicine Platform",value:3700,pct:34 },{ name:"E-Prescribing",value:2000,pct:18 },{ name:"PNP",value:860,pct:8 }],
    mapData:{ CA:{visits:8,intensity:.62}, TX:{visits:6,intensity:.50}, FL:{visits:5,intensity:.40}, NY:{visits:6,intensity:.46}, KY:{visits:1,intensity:.12}, OH:{visits:3,intensity:.28}, GA:{visits:4,intensity:.34}, IL:{visits:5,intensity:.38}, PA:{visits:4,intensity:.30}, WA:{visits:3,intensity:.26}, TN:{visits:3,intensity:.26}, NC:{visits:4,intensity:.32}, VA:{visits:3,intensity:.28}, MI:{visits:4,intensity:.34} },
    device:[{ name:"Desktop",value:70,color:"#7C3AED" },{ name:"Mobile",value:22,color:"#C4B5FD" },{ name:"Tablet",value:8,color:"#EDE9FE" }],
  },
  "Oncology": {
    kpi:{ exposed:11200, freq:"3.9x", newRx:510, aqsPct:"71%" },
    tapped:11200, untapped:5800, total:17000,
    platform:[{ name:"Online Learning Portal",value:7650,pct:100 },{ name:"Electronic Health Record",value:6100,pct:80 },{ name:"Medical Health Journal",value:3800,pct:50 },{ name:"Tele Medicine Platform",value:2600,pct:34 },{ name:"E-Prescribing",value:1400,pct:18 },{ name:"PNP",value:600,pct:8 }],
    mapData:{ CA:{visits:6,intensity:.50}, TX:{visits:4,intensity:.40}, FL:{visits:3,intensity:.32}, NY:{visits:4,intensity:.38}, KY:{visits:1,intensity:.10}, OH:{visits:2,intensity:.22}, GA:{visits:3,intensity:.28}, IL:{visits:3,intensity:.30}, PA:{visits:3,intensity:.25}, WA:{visits:2,intensity:.22}, TN:{visits:2,intensity:.22}, NC:{visits:3,intensity:.26}, VA:{visits:2,intensity:.22}, MI:{visits:3,intensity:.28} },
    device:[{ name:"Desktop",value:65,color:"#7C3AED" },{ name:"Mobile",value:26,color:"#C4B5FD" },{ name:"Tablet",value:9,color:"#EDE9FE" }],
  },
};

// ─── AI INSIGHTS ──────────────────────────────────────────────────────────────
const AI_INSIGHTS = [
  { id:1, type:"success", icon:"📈", title:"Strong HCP Engagement", body:"The campaign delivered strong engagement among healthcare professionals, with contextual placements in clinical environments driving the highest interaction.", tag:"Performance" },
  { id:2, type:"warning", icon:"💡", title:"Budget Reallocation", body:"Reallocate budget from LinkedIn ads ($1.08 CPM) to Facebook ads ($0.24 CPM). Facebook delivers 4× better cost per click while maintaining a strong CTR of 1.8%.", tag:"Optimization", action:"Optimize", action2:"Execute Now →" },
  { id:3, type:"info", icon:"🎯", title:"POC Superior Performance", body:"Point-of-care inventory showed superior performance, reflecting high relevance during treatment decisions. Mobile and desktop within EHR workflows generated higher conversion intent.", tag:"Insight" },
  { id:4, type:"danger", icon:"🔥", title:"Budget Burn Alert", body:"Current burn rate will exhaust budget 9 days before campaign end date. Reduce daily spend cap from $480 to $390 to maintain even pacing.", tag:"Alert", action:"Optimize", action2:"Execute Now →" },
  { id:5, type:"warning", icon:"👥", title:"Frequency Cap Advisory", body:"Average user frequency is 8.2 exposures per user, exceeding the recommended 4–6 range. Reduce frequency caps by 25–30% to minimise ad fatigue.", tag:"Advisory", action:"Optimize", action2:"Execute Now →" },
];

const FORECASTING_TEXT = {
  Daily:"The campaign is delivering strong daily engagement. Point-of-care inventory showed superior performance, reflecting high relevance during treatment decisions.",
  Monthly:"Monthly trends show consistent growth across all HCP channels. Budget efficiency improved 12% MoM. EHR placements outperformed projections by 18%.",
  Quarterly:"Quarterly analysis confirms POC channel dominance with 34% above-benchmark CTR. Overall campaign demonstrated effective targeting with $4.82 avg CPM.",
};

const fmtPlatVal = (tab, v) => {
  if (tab==="Budget") return `$${v.toLocaleString()}`;
  if (tab==="Reach")  return v>=1000?`${(v/1000).toFixed(1)}K`:String(v);
  return `$${v.toFixed(2)}`;
};
const fmtStateVal = (tab, sd, id) => {
  const s=sd[id]; if(!s) return null;
  if(tab==="Budget")      return { label:"Budget",      value:`$${(s.budget/1000).toFixed(0)}K` };
  if(tab==="Impressions") return { label:"Impressions", value:`${(s.impressions/1000).toFixed(0)}K` };
  return { label:"CPM", value:`$${s.cpm.toFixed(2)}` };
};

// ─── STATE PATHS ──────────────────────────────────────────────────────────────
const STATE_PATHS = [
  {id:"CA",d:"M 82 195 L 65 270 L 75 340 L 110 355 L 125 310 L 140 260 L 135 215 L 110 200 Z"},
  {id:"OR",d:"M 82 155 L 82 195 L 135 215 L 160 205 L 160 160 L 130 148 Z"},
  {id:"WA",d:"M 82 118 L 82 155 L 130 148 L 160 160 L 165 130 L 145 112 L 100 110 Z"},
  {id:"NV",d:"M 135 215 L 110 200 L 110 230 L 125 310 L 155 290 L 165 240 L 160 205 Z"},
  {id:"AZ",d:"M 125 310 L 110 355 L 145 370 L 180 365 L 185 330 L 165 295 L 155 290 Z"},
  {id:"UT",d:"M 160 205 L 165 240 L 155 290 L 185 295 L 205 290 L 200 200 Z"},
  {id:"CO",d:"M 200 200 L 205 290 L 255 285 L 250 195 Z"},
  {id:"NM",d:"M 185 295 L 185 330 L 180 365 L 220 368 L 240 365 L 240 290 L 205 290 Z"},
  {id:"TX",d:"M 240 290 L 240 365 L 220 368 L 225 400 L 270 415 L 315 405 L 330 380 L 320 330 L 295 295 L 260 285 Z"},
  {id:"OK",d:"M 255 285 L 260 285 L 295 295 L 320 290 L 315 255 L 255 255 Z"},
  {id:"KS",d:"M 255 220 L 320 218 L 320 255 L 255 255 Z"},
  {id:"NE",d:"M 250 195 L 255 220 L 320 218 L 325 190 L 295 182 Z"},
  {id:"SD",d:"M 255 160 L 250 195 L 295 182 L 325 190 L 330 158 L 290 148 Z"},
  {id:"ND",d:"M 260 128 L 255 160 L 290 148 L 330 158 L 330 130 L 295 122 Z"},
  {id:"MN",d:"M 295 122 L 330 130 L 360 128 L 365 158 L 355 175 L 325 190 L 330 158 L 330 130 Z"},
  {id:"IA",d:"M 325 190 L 355 175 L 375 185 L 370 220 L 320 218 Z"},
  {id:"MO",d:"M 320 218 L 370 220 L 375 255 L 355 270 L 320 265 L 315 255 L 320 218 Z"},
  {id:"AR",d:"M 320 265 L 355 270 L 355 305 L 315 305 L 315 290 L 320 290 Z"},
  {id:"LA",d:"M 315 305 L 355 305 L 355 340 L 340 355 L 310 350 L 308 330 Z"},
  {id:"MS",d:"M 355 270 L 385 275 L 385 330 L 355 340 L 355 305 Z"},
  {id:"AL",d:"M 385 275 L 415 275 L 415 335 L 390 345 L 385 330 Z"},
  {id:"TN",d:"M 355 240 L 420 238 L 430 255 L 415 260 L 385 260 L 355 260 Z"},
  {id:"KY",d:"M 355 215 L 420 212 L 430 225 L 430 238 L 420 238 L 355 240 L 355 215 Z"},
  {id:"IL",d:"M 370 175 L 395 175 L 400 215 L 375 215 L 370 185 Z"},
  {id:"IN",d:"M 395 175 L 415 175 L 418 215 L 400 215 Z"},
  {id:"OH",d:"M 415 170 L 445 168 L 448 210 L 418 210 Z"},
  {id:"MI",d:"M 415 135 L 445 130 L 450 165 L 445 168 L 415 170 L 415 150 Z"},
  {id:"WI",d:"M 375 140 L 410 135 L 415 170 L 390 175 L 375 165 Z"},
  {id:"GA",d:"M 415 275 L 450 270 L 455 320 L 435 335 L 415 335 Z"},
  {id:"FL",d:"M 435 335 L 455 320 L 475 345 L 470 390 L 445 400 L 420 375 L 415 350 Z"},
  {id:"SC",d:"M 450 255 L 475 258 L 470 285 L 450 270 Z"},
  {id:"NC",d:"M 430 240 L 475 238 L 480 255 L 475 258 L 450 255 L 430 255 Z"},
  {id:"VA",d:"M 435 215 L 475 212 L 478 232 L 475 238 L 430 240 L 430 225 Z"},
  {id:"WV",d:"M 435 200 L 455 198 L 460 215 L 448 220 L 435 215 Z"},
  {id:"MD",d:"M 455 198 L 478 196 L 480 210 L 460 215 Z"},
  {id:"PA",d:"M 445 178 L 490 175 L 490 196 L 455 198 L 448 185 Z"},
  {id:"NY",d:"M 448 150 L 500 148 L 500 175 L 490 175 L 448 175 L 448 168 Z"},
  {id:"NJ",d:"M 490 175 L 500 175 L 500 192 L 490 196 Z"},
  {id:"MA",d:"M 500 148 L 520 145 L 522 160 L 500 160 Z"},
  {id:"CT",d:"M 500 160 L 512 160 L 512 175 L 500 175 Z"},
  {id:"ME",d:"M 510 95 L 530 95 L 530 130 L 512 135 L 512 118 L 510 110 Z"},
];

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function PillToggle({ options, value, onChange, small }) {
  return (
    <div style={{ display:"flex", gap:2, background:P.pill, borderRadius:50, padding:3, border:`1px solid ${P.border}` }}>
      {options.map(o => (
        <button key={o} onClick={() => onChange(o)} style={{
          padding:small?"3px 9px":"5px 13px", borderRadius:50, border:"none", cursor:"pointer",
          fontSize:small?11:12, fontWeight:600,
          background:value===o?P.accent:"transparent",
          color:value===o?"#fff":P.textSub,
          transition:"all 0.2s",
          boxShadow:value===o?"0 2px 8px rgba(124,58,237,0.25)":"none",
        }}>{o}</button>
      ))}
    </div>
  );
}

function Card({ children, highlighted, style={} }) {
  const [hov,setHov]=useState(false);
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{
      background:P.surface, border:`1.5px solid ${highlighted?P.accent:hov?P.borderHover:P.border}`,
      borderRadius:16, padding:18,
      transition:"transform 0.28s cubic-bezier(.34,1.56,.64,1), box-shadow 0.28s, border-color 0.2s",
      transform:hov?"scale(1.012)":"scale(1)",
      boxShadow:highlighted?"0 0 0 3px rgba(124,58,237,0.1),0 6px 24px rgba(124,58,237,0.1)"
        :hov?"0 12px 36px rgba(124,58,237,0.11)":"0 2px 8px rgba(124,58,237,0.05)",
      position:"relative", overflow:"hidden", ...style,
    }}>
      {highlighted && (
        <div style={{ position:"absolute",top:10,right:10,background:P.accent,color:"#fff",fontSize:9,fontWeight:700,padding:"2px 7px",borderRadius:99 }}>
          FILTERED
        </div>
      )}
      {children}
    </div>
  );
}

function StatTile({ icon, label, value }) {
  return (
    <div style={{ background:P.pill, borderRadius:12, padding:"10px 14px", border:`1px solid ${P.border}`, display:"flex", alignItems:"center", gap:10 }}>
      <div style={{ fontSize:18 }}>{icon}</div>
      <div>
        <div style={{ fontSize:10, color:P.textMuted, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.05em" }}>{label}</div>
        <div style={{ fontSize:15, fontWeight:800, color:P.text, fontFamily:"'DM Mono',monospace", marginTop:1 }}>{value}</div>
      </div>
    </div>
  );
}

function PlatformRow({ name, value, pct, color, index, tab, isFiltered }) {
  const [w,setW]=useState(0);
  const [hov,setHov]=useState(false);
  useEffect(()=>{ setW(0); const t=setTimeout(()=>setW(pct),60+index*55); return ()=>clearTimeout(t); },[pct,index,value]);
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{
      display:"flex", alignItems:"center", gap:10, padding:"7px 10px", borderRadius:10, marginBottom:5,
      background:hov?P.accentPale:isFiltered?"#F7F4FF":"#FAFAFA",
      border:`1px solid ${hov?P.accentMid:isFiltered?"#DDD6FE":P.border}`,
      transition:"all 0.2s",
    }}>
      <div style={{ flex:1 }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
          <span style={{ color:P.text, fontSize:12, fontWeight:600 }}>{name}</span>
          <span style={{ color:P.accent, fontSize:12, fontWeight:800, fontFamily:"'DM Mono',monospace" }}>
            {tab ? fmtPlatVal(tab,value) : value.toLocaleString()}
          </span>
        </div>
        <div style={{ height:5, background:P.border, borderRadius:99, overflow:"hidden" }}>
          <div style={{ height:"100%", width:`${w}%`, borderRadius:99,
            background:`linear-gradient(90deg,${color},${color}99)`,
            transition:"width 0.8s cubic-bezier(0.34,1.56,0.64,1)",
          }} />
        </div>
      </div>
    </div>
  );
}

function USMap({ mapData, locationTab, budgetSd, hoveredState, setHoveredState, mousePos, setMousePos, isBudget }) {
  return (
    <svg viewBox="60 85 480 340" style={{ width:"100%", height:"100%" }}>
      {STATE_PATHS.map(({ id, d }) => {
        const data = isBudget ? budgetSd[id] : mapData?.[id];
        const isHov = hoveredState===id;
        const fill = data
          ? isHov ? P.accent : `rgba(124,58,237,${(data.intensity||0)*0.45})`
          : "#EDE9FE";
        return (
          <path key={id} d={d} fill={fill}
            stroke={isHov?P.accent:P.border} strokeWidth={isHov?1.5:0.7}
            style={{ cursor:"pointer", transition:"fill 0.2s" }}
            onMouseEnter={e=>{ setHoveredState(id); setMousePos({x:e.clientX,y:e.clientY}); }}
            onMouseMove={e=>setMousePos({x:e.clientX,y:e.clientY})}
            onMouseLeave={()=>setHoveredState(null)}
          />
        );
      })}
    </svg>
  );
}

function BarTip({ active, payload, label }) {
  if (!active||!payload?.length) return null;
  return (
    <div style={{ background:"#fff", border:`1px solid ${P.border}`, borderRadius:10, padding:"8px 13px", boxShadow:"0 6px 20px rgba(124,58,237,0.12)" }}>
      <div style={{ color:P.accent, fontWeight:700, fontSize:12, marginBottom:4 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2 }}>
          <div style={{ width:7, height:7, borderRadius:"50%", background:p.fill }} />
          <span style={{ color:P.textSub, fontSize:11 }}>{p.name}: <strong style={{ color:P.text }}>${p.value?.toLocaleString()}</strong></span>
        </div>
      ))}
    </div>
  );
}
function LineTip({ active, payload, label }) {
  if (!active||!payload?.length) return null;
  return (
    <div style={{ background:"#fff", border:`1px solid ${P.border}`, borderRadius:10, padding:"8px 13px", boxShadow:"0 6px 20px rgba(124,58,237,0.12)" }}>
      <div style={{ color:P.accent, fontWeight:700, fontSize:12, marginBottom:4 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2 }}>
          <div style={{ width:7, height:7, borderRadius:"50%", background:p.color }} />
          <span style={{ color:P.textSub, fontSize:11 }}>{p.name}: <strong style={{ color:P.text }}>{p.value?.toLocaleString()}</strong></span>
        </div>
      ))}
    </div>
  );
}

function InsightCard({ insight }) {
  const [hov,setHov]=useState(false);
  const colorMap={success:P.green,warning:P.amber,info:P.accent,danger:P.red};
  const bgMap={success:"#F0FDF4",warning:"#FFFBEB",info:P.accentPale,danger:"#FEF2F2"};
  const c=colorMap[insight.type], bg=bgMap[insight.type];
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{
      background:hov?bg:"#FAFAFA", border:`1px solid ${hov?c+"44":P.border}`,
      borderRadius:10, padding:"9px 11px", marginBottom:6,
      transition:"all 0.22s", transform:hov?"scale(1.01)":"scale(1)",
      boxShadow:hov?`0 4px 16px ${c}22`:"none",
    }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:4 }}>
        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          <span style={{ fontSize:13 }}>{insight.icon}</span>
          <span style={{ fontSize:11, fontWeight:700, color:P.text }}>{insight.title}</span>
        </div>
        <span style={{ fontSize:9, fontWeight:700, color:c, background:bg, padding:"2px 6px", borderRadius:99, border:`1px solid ${c}33`, whiteSpace:"nowrap" }}>{insight.tag}</span>
      </div>
      <p style={{ fontSize:10.5, color:P.textSub, lineHeight:1.5, margin:"0 0 7px" }}>{insight.body}</p>
      {(insight.action||insight.action2) && (
        <div style={{ display:"flex", gap:5 }}>
          {insight.action && <button style={{ padding:"3px 10px", borderRadius:7, border:`1px solid ${c}55`, background:bg, color:c, fontSize:10, fontWeight:700, cursor:"pointer" }}>{insight.action}</button>}
          {insight.action2 && <button style={{ padding:"3px 10px", borderRadius:7, border:"none", background:c, color:"#fff", fontSize:10, fontWeight:700, cursor:"pointer" }}>{insight.action2}</button>}
        </div>
      )}
    </div>
  );
}

function BrandDropdown({ brand, setBrand }) {
  const [open,setOpen]=useState(false);
  const ref=useRef(null);
  useEffect(()=>{
    const h=(e)=>{ if(ref.current&&!ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown",h); return ()=>document.removeEventListener("mousedown",h);
  },[]);
  return (
    <div ref={ref} style={{ position:"relative", display:"inline-block" }}>
      <button onClick={()=>setOpen(o=>!o)} style={{ display:"flex", alignItems:"center", gap:5, background:"transparent", border:"none", cursor:"pointer", padding:0 }}>
        <span style={{ fontSize:13, fontWeight:800, color:P.accent, borderBottom:`2px solid ${P.accent}`, paddingBottom:1 }}>{brand}</span>
        <span style={{ fontSize:10, color:P.accent }}>▼</span>
      </button>
      {open && (
        <div style={{ position:"absolute", top:"calc(100% + 6px)", left:0, zIndex:9999, background:"#fff", border:`1px solid ${P.border}`, borderRadius:12, boxShadow:"0 8px 32px rgba(124,58,237,0.16)", minWidth:160, overflow:"hidden" }}>
          {BRANDS.map(b=>(
            <div key={b} onClick={()=>{ setBrand(b); setOpen(false); }} style={{
              padding:"9px 16px", fontSize:13, fontWeight:600,
              color:b===brand?P.accent:P.text, background:b===brand?P.accentPale:"transparent",
              cursor:"pointer", borderLeft:b===brand?`3px solid ${P.accent}`:"3px solid transparent", transition:"background 0.15s",
            }}
            onMouseEnter={e=>{ if(b!==brand) e.currentTarget.style.background=P.pill; }}
            onMouseLeave={e=>{ if(b!==brand) e.currentTarget.style.background="transparent"; }}
            >{b}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function PulseDonut({ score, delta }) {
  const data=[{value:score},{value:100-score}];
  return (
    <div style={{ position:"relative", width:100, height:100 }}>
      <PieChart width={100} height={100}>
        <Pie data={data} cx={45} cy={45} innerRadius={33} outerRadius={46} startAngle={90} endAngle={-270} dataKey="value" strokeWidth={0}>
          <Cell fill={P.accent}/><Cell fill={P.accentPale}/>
        </Pie>
      </PieChart>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", textAlign:"center" }}>
        <div style={{ fontSize:14, fontWeight:900, color:P.accent }}>+{delta}</div>
        <div style={{ fontSize:9, color:P.textMuted }}>vs Yesterday</div>
      </div>
    </div>
  );
}

// ─── AUDIENCE REACH KPI CARD ──────────────────────────────────────────────────
function ARKpiCard({ label, sublabel, value, isFiltered }) {
  return (
    <div style={{
      background:isFiltered?P.accentPale:P.surface, borderRadius:14, padding:"14px 18px",
      border:`1.5px solid ${isFiltered?P.accent:P.border}`,
      boxShadow:isFiltered?"0 0 0 3px rgba(124,58,237,0.08)":"0 2px 8px rgba(124,58,237,0.05)",
      transition:"all 0.3s",
    }}>
      <div style={{ fontSize:12, fontWeight:700, color:P.text }}>{label}</div>
      <div style={{ fontSize:10, color:P.textSub, marginTop:2, marginBottom:10, lineHeight:1.4 }}>{sublabel}</div>
      <div style={{ fontSize:30, fontWeight:900, color:P.accent, fontFamily:"'DM Mono',monospace", letterSpacing:"-0.02em" }}>{value}</div>
    </div>
  );
}

// ─── AUDIENCE REACH SPECIALTY ROW ────────────────────────────────────────────
function ARSpecialtyRow({ name, reach, pct, isActive, onClick }) {
  const [hov,setHov]=useState(false);
  const [w,setW]=useState(0);
  useEffect(()=>{ setW(0); const t=setTimeout(()=>setW(pct),100); return ()=>clearTimeout(t); },[pct]);
  return (
    <div
      onClick={onClick}
      onMouseEnter={()=>setHov(true)}
      onMouseLeave={()=>setHov(false)}
      style={{
        display:"flex", alignItems:"center", gap:10, padding:"10px 12px",
        borderRadius:12, marginBottom:6, cursor:"pointer",
        background:isActive?P.accentPale:hov?"#F7F4FF":P.surface,
        border:`1.5px solid ${isActive?P.accent:hov?P.borderHover:P.border}`,
        transition:"all 0.22s",
        transform:isActive?"scale(1.01)":"scale(1)",
        boxShadow:isActive?"0 2px 12px rgba(124,58,237,0.18)":"none",
      }}
    >
      {/* bar area */}
      <div style={{ flex:1 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
          <span style={{ fontSize:13, fontWeight:700, color:isActive?P.accent:P.text }}>{name}</span>
          <div style={{ display:"flex", gap:14, alignItems:"center" }}>
            <span style={{ fontSize:13, fontWeight:800, color:P.text, fontFamily:"'DM Mono',monospace" }}>{reach.toLocaleString()}</span>
            <span style={{ fontSize:13, fontWeight:800, color:P.accent, fontFamily:"'DM Mono',monospace", minWidth:40, textAlign:"right" }}>{pct}%</span>
          </div>
        </div>
        <div style={{ height:6, background:P.border, borderRadius:99, overflow:"hidden" }}>
          <div style={{ height:"100%", width:`${w}%`, borderRadius:99,
            background:isActive?`linear-gradient(90deg,${P.accent},${P.accentLight})`:"linear-gradient(90deg,#C4B5FD,#EDE9FE)",
            transition:"width 0.8s cubic-bezier(0.34,1.56,0.64,1), background 0.3s",
          }} />
        </div>
      </div>
      {isActive && <span style={{ fontSize:14, color:P.accent }}>✓</span>}
    </div>
  );
}

// ─── AUDIENCE REACH VIEW ──────────────────────────────────────────────────────
function AudienceReachView({ hoveredState, setHoveredState, mousePos, setMousePos }) {
  const [activeSpecialty, setActiveSpecialty] = useState(null);
  const isFiltered = activeSpecialty !== null;
  const override = isFiltered ? specialtyOverrides[activeSpecialty] : specialtyOverrides["Family Medicine"];
  const kpi = isFiltered ? override.kpi : { exposed:33966, freq:"8.2x", newRx:2000, aqsPct:"94%" };
  const tapped = isFiltered ? override.tapped : 33966;
  const untapped = isFiltered ? override.untapped : 10853;
  const total = isFiltered ? override.total : 44819;
  const platformRows = override.platform;
  const mapData = override.mapData;
  const deviceData = override.device;
  const specialtyRows = arSpecialtyBase;

  // donut for opportunities
  const donutData = [
    { name:"Tapped", value:tapped, color:P.accent },
    { name:"Untapped", value:untapped, color:P.accentMid },
  ];

  // device donut
  const deviceDonut = deviceData;

  return (
    <div>
      {/* Filter banner */}
      {isFiltered && (
        <div style={{
          background:P.accentPale, border:`1px solid ${P.accentMid}`, borderRadius:10,
          padding:"8px 14px", marginBottom:12,
          display:"flex", alignItems:"center", justifyContent:"space-between",
        }}>
          <span style={{ fontSize:12, fontWeight:700, color:P.accent }}>
            ⚡ Filtered by: <strong>{activeSpecialty}</strong> — All charts updated
          </span>
          <button onClick={()=>setActiveSpecialty(null)} style={{ background:P.accent, color:"#fff", border:"none", borderRadius:8, padding:"4px 12px", fontSize:11, fontWeight:700, cursor:"pointer" }}>✕ Clear</button>
        </div>
      )}

      {/* Section header */}
      <div style={{ marginBottom:14 }}>
        <div style={{ fontSize:16, fontWeight:800, color:P.text }}>Audience Reach</div>
        <div style={{ fontSize:11, color:P.textSub, marginTop:2 }}>Drill view of HCPs Reach through your Campaigns Performance</div>
      </div>

      {/* 4 KPI cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:16 }}>
        <ARKpiCard label="Total HCP Exposed" sublabel="Till Date How many HCPs we have Reached" value={kpi.exposed.toLocaleString()} isFiltered={isFiltered} />
        <ARKpiCard label="Average Frequency" sublabel="Rate of Frequency we are reaching to HCPs" value={kpi.freq} isFiltered={isFiltered} />
        <ARKpiCard label="New Prescribers" sublabel="Targeting the Right & New HCPs" value={kpi.newRx.toLocaleString()} isFiltered={isFiltered} />
        <ARKpiCard label="Audience Quality Score" sublabel="What is the Rate of targeting the Right HCPs" value={kpi.aqsPct} isFiltered={isFiltered} />
      </div>

      {/* Row: Total Opportunities + Reach By Speciality */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1.7fr", gap:14, marginBottom:14 }}>

        {/* Total Opportunities */}
        <Card highlighted={isFiltered}>
          <div style={{ fontSize:13, fontWeight:800, color:P.text }}>Total Opportunities</div>
          <div style={{ fontSize:10, color:P.textSub, marginTop:2, marginBottom:14 }}>HCPs tapped on Doceree Provider Network</div>
          <div style={{ display:"flex", justifyContent:"center", alignItems:"center", marginBottom:12 }}>
            <div style={{ position:"relative", width:160, height:160 }}>
              <PieChart width={160} height={160}>
                <Pie data={donutData} cx={75} cy={75} innerRadius={52} outerRadius={72} dataKey="value" strokeWidth={0} startAngle={90} endAngle={-270}>
                  {donutData.map((d,i) => <Cell key={i} fill={d.color} />)}
                </Pie>
              </PieChart>
              <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", textAlign:"center" }}>
                <div style={{ fontSize:20, fontWeight:900, color:P.accent, fontFamily:"'DM Mono',monospace" }}>{total.toLocaleString()}</div>
                <div style={{ fontSize:10, fontStyle:"italic", color:P.textSub, fontWeight:600 }}>Uploaded</div>
              </div>
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {[{ label:"Tapped HCPs", val:tapped, pct:Math.round(tapped/total*100), color:P.accent },
              { label:"Untapped HCPs", val:untapped, pct:Math.round(untapped/total*100), color:P.accentMid }].map(item => (
              <div key={item.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"6px 10px", background:P.pill, borderRadius:10, border:`1px solid ${P.border}` }}>
                <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                  <div style={{ width:12, height:12, borderRadius:3, background:item.color }} />
                  <span style={{ fontSize:12, fontWeight:600, color:P.text }}>{item.label}</span>
                </div>
                <div style={{ textAlign:"right" }}>
                  <span style={{ fontSize:13, fontWeight:800, color:P.text, fontFamily:"'DM Mono',monospace" }}>{item.val.toLocaleString()}</span>
                  <span style={{ fontSize:10, color:P.textMuted, marginLeft:6 }}>{item.pct}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Reach By Speciality — CLICKABLE */}
        <Card highlighted={false}>
          <div style={{ marginBottom:12 }}>
            <div style={{ fontSize:13, fontWeight:800, color:P.text }}>Reach By Speciality</div>
            <div style={{ fontSize:10, color:P.textSub, marginTop:2 }}>Drill View of HCPs reach by Speciality — <span style={{ color:P.accent, fontWeight:700 }}>Click a specialty to filter all charts</span></div>
          </div>
          <div style={{ display:"flex", justifyContent:"flex-end", gap:20, marginBottom:8, paddingRight:4 }}>
            <span style={{ fontSize:10, fontWeight:700, color:P.textMuted, textTransform:"uppercase" }}>Reach</span>
            <span style={{ fontSize:10, fontWeight:700, color:P.textMuted, textTransform:"uppercase" }}>% of Total Share</span>
          </div>
          {specialtyRows.map((s) => (
            <ARSpecialtyRow key={s.name} name={s.name} reach={s.reach} pct={s.pct}
              isActive={activeSpecialty===s.name}
              onClick={()=>setActiveSpecialty(activeSpecialty===s.name?null:s.name)}
            />
          ))}
        </Card>
      </div>

      {/* Row: Reach By Platform + Reach By Targeting (map) */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>

        {/* Reach By Platform */}
        <Card highlighted={isFiltered}>
          <div style={{ fontSize:13, fontWeight:800, color:P.text }}>Reach By Platform</div>
          <div style={{ fontSize:10, color:P.textSub, marginTop:2, marginBottom:12 }}>HCPs tapped on which platforms</div>
          {platformRows.map((p,i) => (
            <PlatformRow key={p.name+i} name={p.name} value={p.value} pct={p.pct}
              color={PLAT_COLORS[i]} index={i} isFiltered={isFiltered} />
          ))}
        </Card>

        {/* Reach By Targeting (map) */}
        <Card highlighted={isFiltered}>
          <div style={{ fontSize:13, fontWeight:800, color:P.text }}>Reach By Targeting</div>
          <div style={{ fontSize:10, color:P.textSub, marginTop:2, marginBottom:8 }}>HCPs tapped on which parts of USA</div>
          <div style={{ position:"relative", height:240 }}>
            <USMap mapData={mapData} isBudget={false}
              hoveredState={hoveredState} setHoveredState={setHoveredState}
              mousePos={mousePos} setMousePos={setMousePos}
            />
            <div style={{ position:"absolute", bottom:2, left:6, display:"flex", alignItems:"center", gap:6 }}>
              <span style={{ fontSize:9, color:P.textMuted }}>Low</span>
              <div style={{ width:56, height:4, borderRadius:99, background:`linear-gradient(90deg,rgba(124,58,237,0.1),${P.accent})` }} />
              <span style={{ fontSize:9, color:P.textMuted }}>High</span>
            </div>
          </div>
          {hoveredState && mapData[hoveredState] && (
            <div style={{ position:"fixed", left:mousePos.x+14, top:mousePos.y-58, background:"#fff", border:`1px solid ${P.border}`, borderRadius:10, padding:"9px 14px", pointerEvents:"none", zIndex:9999, boxShadow:"0 8px 24px rgba(124,58,237,0.16)" }}>
              <div style={{ color:P.accent, fontWeight:800, fontSize:12, marginBottom:3 }}>
                {isFiltered && <span style={{ fontSize:9, background:P.accentPale, padding:"1px 5px", borderRadius:4, marginRight:5 }}>{activeSpecialty}</span>}
                Location: {hoveredState}
              </div>
              <div style={{ color:P.textSub, fontSize:12 }}>Visits: <strong style={{ color:P.text }}>{mapData[hoveredState].visits}</strong></div>
            </div>
          )}
        </Card>
      </div>

      {/* Total Reach by Device */}
      <Card highlighted={isFiltered} style={{ maxWidth:320 }}>
        <div style={{ fontSize:13, fontWeight:800, color:P.text }}>Total reach by Device</div>
        <div style={{ fontSize:10, color:P.textSub, marginTop:2, marginBottom:12 }}>HCPs tapped on all device Formats</div>
        <div style={{ display:"flex", alignItems:"center", gap:20 }}>
          <div style={{ position:"relative", width:150, height:150 }}>
            <PieChart width={150} height={150}>
              <Pie data={deviceDonut} cx={70} cy={70} innerRadius={48} outerRadius={68} dataKey="value" strokeWidth={2} stroke="#fff" startAngle={90} endAngle={-270}>
                {deviceDonut.map((d,i)=><Cell key={i} fill={d.color}/>)}
              </Pie>
            </PieChart>
            {/* Labels */}
            {deviceDonut.map((d,i) => {
              const angles = [270, 160, 40];
              const r = 82;
              const ang = (angles[i]||0) * Math.PI/180;
              const x = 70 + r*Math.cos(ang);
              const y = 70 - r*Math.sin(ang);
              return (
                <div key={d.name} style={{ position:"absolute", left:x, top:y, transform:"translate(-50%,-50%)", fontSize:9, fontWeight:700, color:P.textSub, whiteSpace:"nowrap" }}>
                  {d.name}
                </div>
              );
            })}
          </div>
          <div style={{ flex:1 }}>
            {deviceDonut.map(d => (
              <div key={d.name} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                  <div style={{ width:10, height:10, borderRadius:3, background:d.color }} />
                  <span style={{ fontSize:12, fontWeight:600, color:P.text }}>{d.name}</span>
                </div>
                <span style={{ fontSize:13, fontWeight:800, color:P.accent, fontFamily:"'DM Mono',monospace" }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── BUDGET SPEND VIEW ────────────────────────────────────────────────────────
function BudgetSpendView({ hoveredState, setHoveredState, mousePos, setMousePos }) {
  const [productTab,setProductTab]=useState("Monthly");
  const [platformTab,setPlatformTab]=useState("Budget");
  const [locationTab,setLocationTab]=useState("Budget");
  const [trendTab,setTrendTab]=useState("Monthly");
  const [trendMetric,setTrendMetric]=useState("Impressions vs CPM");
  const [activeProduct,setActiveProduct]=useState(null);

  const isABM = activeProduct==="ABM";
  const sd = isABM?stateDataABM:stateDataAll;
  const currentPlatforms = platformData[isABM?"ABM":"all"][platformTab];
  const currentSpecialties = budgetSpecialtyData[isABM?"ABM":"all"];
  const maxSpecSpend = Math.max(...currentSpecialties.map(s=>s.spend));
  const chartData = productData[productTab];
  const trendLines = TREND_COMBOS[trendMetric]||TREND_COMBOS["Impressions vs CPM"];

  return (
    <div>
      <div style={{ marginBottom:14 }}>
        <div style={{ fontSize:16, fontWeight:800, color:P.text }}>Budget Spend Overview</div>
        <div style={{ fontSize:11, color:P.textSub, marginTop:2 }}>Track allocated budget versus actual campaign spend</div>
      </div>

      {/* KPI tiles */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:8, marginBottom:14 }}>
        {[["📋","Booked Budget","10,345"],["👁","Booked Impressions","10,345"],["📊","Avg CTR %","1.5%"],["🎬","Avg VTR %","65.5%"],["📁","Total Campaigns","25"],
          ["💰","Media Spend","1,345"],["✅","Achieved Impressions","1,345"],["🖱","Avg Clicks","45"],["👀","Avg Views","3,567"],["🗂","Total Tactics","20"]
        ].map(([ic,lb,vl])=><StatTile key={lb} icon={ic} label={lb} value={vl}/>)}
      </div>

      {isABM && (
        <div style={{ background:P.accentPale, border:`1px solid ${P.accentMid}`, borderRadius:10, padding:"8px 14px", marginBottom:12, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontSize:12, fontWeight:700, color:P.accent }}>⚡ ABM Filter Active — All charts show ABM data only</span>
          <button onClick={()=>setActiveProduct(null)} style={{ background:P.accent, color:"#fff", border:"none", borderRadius:8, padding:"4px 12px", fontSize:11, fontWeight:700, cursor:"pointer" }}>✕ Clear</button>
        </div>
      )}

      {/* 4-chart grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>

        {/* Product Wise Spend */}
        <Card highlighted={false}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
            <div>
              <div style={{ fontSize:13, fontWeight:800, color:P.text }}>Product Wise Spend</div>
              <div style={{ fontSize:10, color:P.textSub, marginTop:2 }}>Budget distribution across promoted brand products</div>
            </div>
            <PillToggle options={["Daily","Monthly","Quarterly"]} value={productTab} onChange={setProductTab} small />
          </div>
          <div style={{ display:"flex", gap:6, marginBottom:10, flexWrap:"wrap" }}>
            {Object.entries(BAR_COLORS).map(([k,v])=>{
              const isActive=activeProduct===k;
              return (
                <button key={k} onClick={()=>setActiveProduct(isActive?null:k)} style={{
                  display:"flex", alignItems:"center", gap:5, padding:"3px 10px", borderRadius:99, border:"none", cursor:"pointer",
                  background:isActive?P.accent:P.pill, transition:"all 0.2s",
                  boxShadow:isActive?"0 2px 8px rgba(124,58,237,0.3)":"none", transform:isActive?"scale(1.05)":"scale(1)",
                }}>
                  <div style={{ width:8, height:8, borderRadius:2, background:isActive?"#fff":v }} />
                  <span style={{ fontSize:11, fontWeight:700, color:isActive?"#fff":P.textSub }}>{k}</span>
                </button>
              );
            })}
          </div>
          <ResponsiveContainer width="100%" height={195}>
            <BarChart data={chartData} barGap={2} barCategoryGap="28%">
              <CartesianGrid strokeDasharray="3 3" stroke={P.border} vertical={false}/>
              <XAxis dataKey="m" tick={{ fill:P.textSub, fontSize:11, fontWeight:600 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill:P.textMuted, fontSize:10 }} axisLine={false} tickLine={false} tickFormatter={v=>v>=1000?`$${v/1000}K`:`$${v}`}/>
              <Tooltip content={<BarTip/>} cursor={{ fill:"rgba(124,58,237,0.04)" }}/>
              {Object.entries(BAR_COLORS).map(([key,color])=>(
                <Bar key={key} dataKey={key} radius={[3,3,0,0]} maxBarSize={14}
                  fill={isABM?(key==="ABM"?P.accent:"#E5E0F8"):color}
                  opacity={isABM&&key!=="ABM"?0.28:1}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Platform Wise Spend */}
        <Card highlighted={isABM}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
            <div>
              <div style={{ fontSize:13, fontWeight:800, color:P.text }}>Platform wise Spend</div>
              <div style={{ fontSize:10, color:P.textSub, marginTop:2 }}>Spend distribution across programmatic advertising platforms</div>
            </div>
            <PillToggle options={["Reach","Budget","CPM"]} value={platformTab} onChange={setPlatformTab} small/>
          </div>
          {currentPlatforms.map((p,i)=>(
            <PlatformRow key={p.name+platformTab} name={p.name} value={p.value} pct={p.pct} color={PLAT_COLORS[i]} index={i} tab={platformTab} isFiltered={isABM}/>
          ))}
        </Card>

        {/* Location Wise Spend */}
        <Card highlighted={isABM}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
            <div>
              <div style={{ fontSize:13, fontWeight:800, color:P.text }}>Location Wise Spend</div>
              <div style={{ fontSize:10, color:P.textSub, marginTop:2 }}>Geographic Spend Distribution</div>
            </div>
            <PillToggle options={["Budget","Impressions","CPM"]} value={locationTab} onChange={setLocationTab} small/>
          </div>
          <div style={{ position:"relative", height:218 }}>
            <USMap mapData={null} budgetSd={sd} isBudget={true} locationTab={locationTab}
              hoveredState={hoveredState} setHoveredState={setHoveredState} mousePos={mousePos} setMousePos={setMousePos}/>
            <div style={{ position:"absolute", bottom:2, left:6, display:"flex", alignItems:"center", gap:6 }}>
              <span style={{ fontSize:9, color:P.textMuted }}>Low</span>
              <div style={{ width:56, height:4, borderRadius:99, background:`linear-gradient(90deg,rgba(124,58,237,0.1),${P.accent})` }}/>
              <span style={{ fontSize:9, color:P.textMuted }}>High</span>
            </div>
          </div>
          {hoveredState && sd[hoveredState] && (()=>{
            const info=fmtStateVal(locationTab,sd,hoveredState);
            return (
              <div style={{ position:"fixed", left:mousePos.x+14, top:mousePos.y-58, background:"#fff", border:`1px solid ${P.border}`, borderRadius:10, padding:"9px 14px", pointerEvents:"none", zIndex:9999, boxShadow:"0 8px 24px rgba(124,58,237,0.16)" }}>
                <div style={{ color:P.accent, fontWeight:800, fontSize:12, marginBottom:3 }}>
                  {isABM&&<span style={{ fontSize:9, background:P.accentPale, padding:"1px 5px", borderRadius:4, marginRight:5 }}>ABM</span>}
                  Location: {hoveredState}
                </div>
                <div style={{ color:P.textSub, fontSize:12 }}>Visits: <strong style={{ color:P.text }}>{sd[hoveredState].visits}</strong></div>
                {info&&<div style={{ color:P.textSub, fontSize:12, marginTop:3 }}>{info.label}: <strong style={{ color:P.accent, fontFamily:"'DM Mono',monospace" }}>{info.value}</strong></div>}
              </div>
            );
          })()}
        </Card>

        {/* Specialty Wise Spend */}
        <Card highlighted={isABM}>
          <div style={{ marginBottom:10 }}>
            <div style={{ fontSize:13, fontWeight:800, color:P.text }}>Speciality Wise Spend</div>
            <div style={{ fontSize:10, color:P.textSub, marginTop:2 }}>Spend distribution across targeted HCP specialties</div>
          </div>
          <div style={{ display:"flex", justifyContent:"flex-end", marginBottom:7 }}>
            <span style={{ fontSize:10, fontWeight:700, color:P.accent, textTransform:"uppercase", letterSpacing:"0.07em" }}>Spend</span>
          </div>
          {currentSpecialties.map((s,i)=>{
            const pct=(s.spend/maxSpecSpend)*100;
            const [w,setW]=useState(0);
            useEffect(()=>{ setW(0); const t=setTimeout(()=>setW(pct),120+i*80); return ()=>clearTimeout(t); },[s.spend]);
            return (
              <div key={s.name} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 12px", borderRadius:12, marginBottom:6, background:isABM?"#F7F4FF":"#FAFAFA", border:`1px solid ${isABM?"#DDD6FE":P.border}`, transition:"all 0.3s" }}>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                    <span style={{ fontSize:13, fontWeight:700, color:P.text }}>{s.name}</span>
                    <span style={{ fontSize:14, fontWeight:800, color:isABM?P.accent:P.text, fontFamily:"'DM Mono',monospace" }}>$ {s.spend.toLocaleString()}</span>
                  </div>
                  <div style={{ height:4, background:P.border, borderRadius:99, overflow:"hidden" }}>
                    <div style={{ height:"100%", borderRadius:99, width:`${w}%`, background:isABM?`linear-gradient(90deg,${P.accent},${P.accentLight})`:`linear-gradient(90deg,${PLAT_COLORS[i]},${PLAT_COLORS[i]}99)`, transition:"width 0.9s cubic-bezier(0.34,1.56,0.64,1)" }}/>
                  </div>
                </div>
              </div>
            );
          })}
        </Card>
      </div>

      {/* Multimetric Trendline */}
      <Card highlighted={false}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12, flexWrap:"wrap", gap:8 }}>
          <div>
            <div style={{ fontSize:13, fontWeight:800, color:P.text }}>Multimeric Trendline</div>
            <div style={{ fontSize:10, color:P.textSub, marginTop:2 }}>Performance Metrics Trend</div>
          </div>
          <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
            <div style={{ position:"relative" }}>
              <select value={trendMetric} onChange={e=>setTrendMetric(e.target.value)} style={{ padding:"5px 26px 5px 10px", borderRadius:10, border:`1px solid ${P.border}`, background:"#fff", color:P.text, fontSize:11, fontWeight:600, cursor:"pointer", outline:"none", appearance:"none" }}>
                {Object.keys(TREND_COMBOS).map(k=><option key={k}>{k}</option>)}
              </select>
              <span style={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)", fontSize:9, color:P.textMuted, pointerEvents:"none" }}>▼</span>
            </div>
            <PillToggle options={["Daily","Monthly","Quarterly"]} value={trendTab} onChange={setTrendTab} small/>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={185}>
          <LineChart data={trendData} margin={{ top:4, right:10, bottom:0, left:0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={P.border} vertical={false}/>
            <XAxis dataKey="d" tick={{ fill:P.textSub, fontSize:10 }} axisLine={false} tickLine={false}/>
            <YAxis tick={{ fill:P.textMuted, fontSize:9 }} axisLine={false} tickLine={false} tickFormatter={v=>v>=1000?`${(v/1000).toFixed(0)}K`:v}/>
            <Tooltip content={<LineTip/>}/>
            {trendLines.map(l=>(
              <Line key={l.key} type="monotone" dataKey={l.key} stroke={l.color} strokeWidth={2.5}
                dot={{ r:3, fill:l.color, strokeWidth:2, stroke:"#fff" }}
                activeDot={{ r:5, fill:l.color, stroke:"#fff", strokeWidth:2 }}/>
            ))}
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

// ─── MAIN DASHBOARD ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const [brand,setBrand]=useState("Primera");
  const [activeTab,setActiveTab]=useState("Budget Spend");
  const [forecastTab,setForecastTab]=useState("Monthly");
  const [hoveredState,setHoveredState]=useState(null);
  const [mousePos,setMousePos]=useState({x:0,y:0});

  const mapProps = { hoveredState, setHoveredState, mousePos, setMousePos };

  return (
    <div style={{ fontFamily:"'DM Sans',sans-serif", background:P.bg, minHeight:"100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@400;500;600&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        select { font-family:'DM Sans',sans-serif; }
        ::-webkit-scrollbar { width:4px; } ::-webkit-scrollbar-thumb { background:${P.accentMid}; border-radius:99px; }
      `}</style>

      {/* ── TOP NAV ── */}
      <div style={{ background:"#fff", borderBottom:`1px solid ${P.border}`, padding:"0 24px", display:"flex", alignItems:"center", gap:6, height:44 }}>
        <BrandDropdown brand={brand} setBrand={setBrand}/>
        <span style={{ color:P.textMuted, fontSize:12 }}>›</span>
        <span style={{ fontSize:13, fontWeight:600, color:P.textSub }}>Campaign</span>
        <span style={{ color:P.textMuted, fontSize:12 }}>›</span>
        <span style={{ fontSize:13, fontWeight:700, color:P.text }}>Sub-Campaign</span>
        <div style={{ marginLeft:"auto", display:"flex", gap:10, alignItems:"center" }}>
          {["📅","📊","📤","🔽"].map((ic,i)=>(
            <button key={i} style={{ background:"none", border:"none", cursor:"pointer", fontSize:16, color:P.textMuted, padding:"4px 6px", borderRadius:8, transition:"background 0.15s" }}
              onMouseEnter={e=>e.currentTarget.style.background=P.pill}
              onMouseLeave={e=>e.currentTarget.style.background="none"}>{ic}</button>
          ))}
        </div>
      </div>

      {/* ── PAGE HEADER ── */}
      <div style={{ background:"#fff", borderBottom:`1px solid ${P.border}`, padding:"16px 24px 0" }}>
        <h1 style={{ fontSize:28, fontWeight:900, color:P.text, letterSpacing:"-0.02em" }}>{brand}</h1>
        <h2 style={{ fontSize:15, fontWeight:700, color:P.accent, marginTop:2 }}>Brand Overview</h2>
        <p style={{ fontSize:12, color:P.textMuted, marginTop:2, marginBottom:14 }}>Holistic performance view across all brand campaigns</p>
        <div style={{ display:"flex", gap:4 }}>
          {TOP_TABS.map(t=>(
            <button key={t} onClick={()=>setActiveTab(t)} style={{
              padding:"8px 18px", borderRadius:"10px 10px 0 0",
              border:`1px solid ${P.border}`, borderBottom:"none",
              background:activeTab===t?P.accent:"#fff",
              color:activeTab===t?"#fff":P.textSub,
              fontSize:12, fontWeight:700, cursor:"pointer", transition:"all 0.2s",
              boxShadow:activeTab===t?"0 -3px 10px rgba(124,58,237,0.2)":"none",
              display:"flex", alignItems:"center", gap:5,
            }}>
              {t}{t==="NPI Reporting"&&<span style={{ fontSize:11 }}>🔒</span>}
            </button>
          ))}
        </div>
      </div>

      {/* ── BODY ── */}
      <div style={{ display:"flex", alignItems:"flex-start" }}>

        {/* MAIN CONTENT */}
        <div style={{ flex:1, minWidth:0, padding:"18px 20px", overflowY:"auto" }}>
          {activeTab==="Budget Spend" && <BudgetSpendView {...mapProps}/>}
          {activeTab==="Audience Reach" && <AudienceReachView {...mapProps}/>}
          {!["Budget Spend","Audience Reach"].includes(activeTab) && (
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:300, gap:12 }}>
              <div style={{ fontSize:40 }}>🚧</div>
              <div style={{ fontSize:16, fontWeight:700, color:P.textSub }}>{activeTab} — Coming Soon</div>
              <div style={{ fontSize:13, color:P.textMuted }}>This view is under construction.</div>
            </div>
          )}
        </div>

        {/* ── RIGHT AI PANEL ── */}
        <div style={{
          width:272, flexShrink:0, background:"#fff", borderLeft:`1px solid ${P.border}`,
          position:"sticky", top:0, height:"100vh", overflowY:"auto",
          padding:"12px 12px", display:"flex", flexDirection:"column", gap:8,
        }}>
          {/* Header */}
          <div style={{ display:"flex", alignItems:"center", gap:7, flexShrink:0, padding:"8px 10px", borderRadius:11, background:"linear-gradient(135deg,#EDE9FE,#F5F3FF)", border:`1px solid ${P.accentMid}` }}>
            <span style={{ fontSize:16 }}>✦</span>
            <span style={{ fontSize:13, fontWeight:800, color:P.text }}>Dynamic AI Suggestions</span>
          </div>

          {/* Audience Quality Score */}
          <div style={{ background:P.accentPale, borderRadius:11, padding:"10px 12px", flexShrink:0, border:`1px solid ${P.accentMid}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:7 }}>
              <span style={{ fontSize:11, fontWeight:700, color:P.textSub }}>Audience Quality Score ⓘ</span>
              <span style={{ fontSize:24, fontWeight:900, color:P.accent, fontFamily:"'DM Mono',monospace" }}>94</span>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              {[["Current prescriber AQS","94"],["Potential prescriber AQS","94"]].map(([lb,vl])=>(
                <div key={lb} style={{ flex:1, background:"#fff", borderRadius:8, padding:"6px 8px", textAlign:"center" }}>
                  <div style={{ fontSize:9, color:P.textMuted, fontWeight:600 }}>{lb} ⓘ</div>
                  <div style={{ fontSize:16, fontWeight:900, color:P.accent, fontFamily:"'DM Mono',monospace", marginTop:2 }}>{vl}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Campaign Pulse Score */}
          <div style={{ background:"#fff", borderRadius:11, padding:"10px 12px", flexShrink:0, border:`1px solid ${P.border}` }}>
            <div style={{ fontSize:11, fontWeight:700, color:P.textSub, marginBottom:8 }}>Campaign Pulse Score ⓘ</div>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <PulseDonut score={89} delta={8}/>
              <div style={{ flex:1 }}>
                {[{label:"Overall CPS",value:89},{label:"HCP Reach CPS",value:65},{label:"Campaign Pacing CPS",value:35}].map(item=>(
                  <div key={item.label} style={{ marginBottom:6 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
                      <span style={{ fontSize:9, color:P.textMuted, fontWeight:600 }}>{item.label}</span>
                      <span style={{ fontSize:11, fontWeight:800, color:P.accent, fontFamily:"'DM Mono',monospace" }}>{item.value}</span>
                    </div>
                    <div style={{ height:4, background:P.border, borderRadius:99, overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${item.value}%`, borderRadius:99, background:`linear-gradient(90deg,${P.accent},${P.accentLight})`, transition:"width 1s ease" }}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Key Takeaways */}
          <div style={{ flexShrink:0 }}>
            <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:7 }}>
              <span style={{ fontSize:12 }}>✦</span>
              <span style={{ fontSize:12, fontWeight:800, color:P.text }}>AI Key Takeaways</span>
            </div>
            {AI_INSIGHTS.map(insight=><InsightCard key={insight.id} insight={insight}/>)}
          </div>

          {/* Forecasting */}
          <div style={{ background:P.accentPale, borderRadius:11, padding:"10px 12px", flexShrink:0, border:`1px solid ${P.accentMid}` }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8 }}>
              <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                <span style={{ fontSize:12 }}>✦</span>
                <span style={{ fontSize:12, fontWeight:800, color:P.text }}>Forecasting</span>
              </div>
              <PillToggle options={["Daily","Monthly","Quarterly"]} value={forecastTab} onChange={setForecastTab} small/>
            </div>
            <p style={{ fontSize:11, color:P.textSub, lineHeight:1.55, margin:0 }}>{FORECASTING_TEXT[forecastTab]}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
