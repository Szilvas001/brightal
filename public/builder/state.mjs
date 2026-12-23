import {CUT_STANDARDS} from './cut-standards.mjs';
export const ATELIER_STYLES = ['aurora','orbit','lotus','shield','braid'];
export const FASHION_STYLES = [
  "wave",
  "rope",
  "dome",
  "signet",
  "open",
  "stack",
  "fluted", "petal", "twist", "saddle", "ripple", "tapered",
  ...ATELIER_STYLES,
];
export const isFashion = (s) => FASHION_STYLES.includes(s.style);
export const DAILY_STYLES = ['bezelrow','scatter','chevron','ribbon','graduated','eastwest','alternating','crown','curvedoval','wavebezel','openpair','contour','asymmetric','fullcircle'];
export const isDaily = s => DAILY_STYLES.includes(s.style);
export const SQUARE_SHAPES = ['round','princess','asscher','cushion'];
export const singleStone = s => ['band','eastwest','curvedoval','wavebezel'].includes(s.style) || isFashion(s);
// Length / width of each cut, from the market reference table.
export const CUT_RATIO = Object.fromEntries(Object.entries(CUT_STANDARDS).map(([k, v]) => [k, Math.round(v.length / v.width * 100) / 100]));
export const minCutRatio = shape => SQUARE_SHAPES.includes(shape) ? 1 : shape==='marquise' ? 1.5 : 1.1;
export const maxStoneWidth = s => Math.min(s.style === 'openpair' ? 2.5 : 5, Math.floor(maxStoneLength(s)/Math.max(minCutRatio(s.shape),s.style==='alternating'&&s.dailyCount>1?minCutRatio(s.sideShape):1)*10+1e-8)/10);
export const minStoneLength = s => Math.ceil(s.stoneWidth*minCutRatio(s.shape)*10-1e-8)/10;
export function stoneDimensions(s, shape=s.shape) {
  const length=shape===s.shape?s.stoneLength:SQUARE_SHAPES.includes(shape)?s.stoneWidth:Math.min(maxStoneLength(s),s.stoneWidth*CUT_RATIO[shape]);
  return {width:s.stoneWidth,length,depth:s.stoneDepth};
}
export const longestStone = s => Math.max(s.stoneLength,s.style==='alternating'&&s.dailyCount>1?stoneDimensions(s,s.sideShape).length:0);
// A cut click must set the cut's proportions; merging a round stone's equal
// dimensions into an oval used to cancel the outline's elongation completely.
export function applyDesignPatch(current, patch) {
  const next={...current,...patch};
  if(isModern(next)&&patch.shape&&patch.shape!==current.shape&&patch.stoneLength===undefined){
    next.stoneWidth=Math.min(next.stoneWidth,maxStoneWidth(next));
    next.stoneLength=Math.min(maxStoneLength(next),next.stoneWidth*CUT_RATIO[patch.shape]);
  }
  return normalize(next);
}
export const maxStoneLength = s => s.style === 'openpair' ? 3 : 6;
export const maxStoneDepth = s => Math.min(s.style === 'openpair' ? 1.5 : 3.5, Math.floor(s.stoneWidth*.75*10+1e-8)/10);
export const minBandThickness = s => Math.ceil(Math.max(1.4,s.stoneDepth*.72+.8)*10-1e-8)/10;
export const minBandWidth = s => Math.ceil(Math.max(1.6,(s.orientation==='east'?s.stoneWidth:longestStone(s))+2*s.bezelWall+.6,s.style==='stack'?s.layers*1.25+(s.layers-1)*s.gap:0)*10-1e-8)/10;
// Pavé and channel stones keep at least 0.35 mm of metal on each side of a
// row (and 0.15 mm between two rows), the usual bench minimum.
const railWidth = s => ['split','tension'].includes(s.style) ? Math.max(s.width*.55, 1.06) : s.width;
export const maxAccentSize = s => Math.floor(Math.min(2, s.accentRows === 2 ? (railWidth(s)-.85)/2 : railWidth(s)-.7)*10+1e-8)/10;
// Narrowest classic band: 1.6 mm plain; with a row of stones 1.8 mm (two rows
// 2.1 mm); a split shank's rails need 2.4 mm in all to carry stones.
export const minClassicWidth = s => s.accents === 'none' ? 1.6 : ['split','tension'].includes(s.style) ? 2.4 : s.accentRows === 2 ? 2.1 : 1.8;
export const isModern = s => isDaily(s) || isFashion(s) || ['band','eternity'].includes(s.style);
export function maxDailyStones(s) {
  if(singleStone(s)) return 1;
  const r=s.size/(2*Math.PI)+Math.max(s.thickness,s.stoneDepth*.72+.8);
  const step=2*Math.asin(Math.min(.7,(Math.max(longestStone(s),s.stoneWidth)+2*s.bezelWall+s.dailySpacing+.35)/(2*r)));
  return Math.max(1,Math.min(9,Math.floor(2.2/step)+1));
}
export const OPTIONS = {
  style: [
    "solitaire",
    "hiddenhalo", "bezel", "tension",
    "halo", "pinkmarquise",
    "trilogy",
    "vintage",
    "pave",
    "band",
    "duet",
    "cathedral",
    "split",
    "eternity",
    ...DAILY_STYLES,
    ...FASHION_STYLES,
  ],
  shape: [
    "round",
    "oval",
    "cushion",
    "emerald",
    "pear",
    "princess",
    "marquise",
    "radiant",
    "asscher",
  ],
  metal: [
    "yellow14",
    "yellow18",
    "white14",
    "white18",
    "rose14",
    "rose18",
  ],
  finish: ["polished", "satin", "brushed"],
  color: ["D", "E", "F", "G", "H", "I", "J"],
  clarity: ["FL", "IF", "VVS1", "VVS2", "VS1", "VS2", "SI1"],
  certificate: ["IGI"],
  origin: ["lab"],
  accents: ["none", "pave", "channel"],
  profile: ["round", "flat", "knife"],
  light: ["studio", "daylight", "evening"],
  gemTone: [
    "ice",
    "champagne",
    "blush",
    "canary",
    "sapphire",
    "emeraldGreen",
    "ruby",
  ],
  sideTone: [
    "ice",
    "champagne",
    "blush",
    "canary",
    "sapphire",
    "emeraldGreen",
    "ruby",
  ],
  sideShape: [
    "round",
    "oval",
    "pear",
    "emerald",
    "marquise",
    "princess",
    "asscher",
  ],
  sideMode: ["none", "pair", "cluster", "five"],
  setting: ["claw", "bezel", "doubleclaw"],
  orientation: ["north", "east"],
  headMetal: ["match", "white18", "yellow18", "rose18"],
  coverage: ["shoulders", "half", "full"],
  halo: ["single", "double"],
  engravingFont: ["serif", "script", "modern"],
  face: ["oval", "cushion", "round"],
  inlay: ["metal", "onyx", "ivory", "teal", "coral"],
  secondaryMetal: ["white18", "yellow18", "rose18"],
};
export const DEFAULT = Object.freeze({
  style: "solitaire",
  shape: "oval",
  metal: "yellow18",
  finish: "polished",
  carat: 1.5,
  color: "F",
  clarity: "VS1",
  certificate: "IGI",
  origin: "lab",
  accents: "none",
  profile: "round",
  width: 2,
  size: 54,
  prongs: 4,
  engraving: "",
  light: "studio",
  rotate: false,
  gemTone: "ice",
  sideTone: "ice",
  sideShape: "round",
  sideMode: "none",
  sideCarat: 0.3,
  sideMainGap: 0,
  sideSpacing: 0,
  setting: "claw",
  orientation: "north",
  headMetal: "match",
  coverage: "shoulders",
  accentSize: 1,
  accentRows: 1,
  halo: "single",
  haloSize: 1,
  height: 1,
  engravingFont: "serif",
  fire: 1,
  hiddenHalo: false,
  sculpt: 1.2,
  rhythm: 4,
  layers: 3,
  gap: 0.7,
  faceSize: 7,
  face: "oval",
  inlay: "metal",
  secondaryMetal: "white18",
  mixedMetal: false,
  dailyCount: 5,
  dailyCarat: .1,
  dailySpacing: .15,
  alternateGems: false,
  stoneLength: 2.6,
  stoneWidth: 2.6,
  stoneDepth: 1.6,
  thickness: 1.6,
  bezelWall: .5,
  fashionStone: true,
  motifDepth: .5,
  motifOffset: 0,
  edgeSoftness: .7,
});
export function normalize(input = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) input = {};
  // Preserve the white-metal appearance of older saved platinum designs.
  input = { ...input };
  for (const key of ["metal", "headMetal", "secondaryMetal"])
    if (input[key] === "platinum") input[key] = "white18";
  const s = { ...DEFAULT };
  for (const [key, choices] of Object.entries(OPTIONS))
    if (choices.includes(input[key])) s[key] = input[key];
  for (const [key, min, max, step] of [
    ["carat", 0.3, 5, 0.1],
    ["width", 1.6, 10, 0.1],
    ["size", 44, 72, 1],
    ["sideCarat", 0.1, 1.5, 0.05],
    ["sideMainGap", 0, 1, 0.05],
    ["sideSpacing", 0, 0.8, 0.05],
    ["accentSize", 0.6, 2, 0.1],
    ["haloSize", 0.6, 1.6, 0.1],
    ["height", 0.5, 2.5, 0.1],
    ["fire", 0.5, 1.5, 0.1],
    ["sculpt", 0.4, 2.5, 0.1],
    ["rhythm", 2, 8, 1],
    ["layers", 2, 4, 1],
    ["gap", 0.3, 1.5, 0.1],
    ["faceSize", 5, 11, 0.5],
    ['dailyCount',1,9,1],
    ['dailyCarat',.05,.3,.01],
    ['dailySpacing',0,.5,.05],
    ['stoneLength',1.5,6,.1],
    ['stoneWidth',1.5,5,.1],
    ['stoneDepth',1,3.5,.1],
    ['thickness',1.4,3.4,.1],
    ['bezelWall',.5,.7,.05],
    ['motifDepth',0,1.2,.1],
    ['motifOffset',-1,1,.1],
    ['edgeSoftness',.35,1.2,.05],
  ]) {
    const n = Number(input[key]);
    if (Number.isFinite(n) && input[key] !== undefined)
      s[key] = Number(
        (Math.round(Math.min(max, Math.max(min, n)) / step) * step).toFixed(2),
      );
  }
  s.prongs = [4, 6, 8].includes(Number(input.prongs))
    ? Number(input.prongs)
    : 4;
  // A marquise is held by at least six claws (one on each point).
  if (s.shape === "marquise" && s.prongs === 4) s.prongs = 6;
  s.accentRows = Number(input.accentRows) === 2 ? 2 : 1;
  if(s.style==='split'||s.style==='tension'&&s.width<2.7) s.accentRows=1;
  if (!isModern(s)) s.width = Math.max(s.width, minClassicWidth(s));
  s.accentSize = Math.max(.6, Math.min(s.accentSize,maxAccentSize(s)));
  s.hiddenHalo =
    (input.hiddenHalo === true || input.accents === "hidden") && !isBand(s);
  s.engraving =
    typeof input.engraving === "string"
      ? input.engraving.replace(/[\u0000-\u001f]/g, "").slice(0, 24)
      : "";
  s.rotate = input.rotate === true;
  s.mixedMetal = input.mixedMetal === true;
  s.alternateGems = input.alternateGems === true;
  // Every sellable design includes diamonds, including older saved plain bands.
  s.fashionStone = true;
  if(s.style==='hiddenhalo' && input.hiddenHalo===undefined) s.hiddenHalo=true;
  if(['bezel','tension'].includes(s.style)&&input.setting===undefined) s.setting='bezel';
  if(!isModern(s)) s.width=Math.min(5,s.width);
  if(isModern(s)) {
    s.setting='bezel'; s.mixedMetal=false; s.inlay='metal'; s.headMetal='match';
    if(s.style==='eastwest') s.orientation='east';
  }
  if(s.style==='openpair') {s.dailyCount=2;s.stoneWidth=Math.min(2.5,s.stoneWidth);s.stoneLength=Math.min(3,s.stoneLength);s.stoneDepth=Math.min(1.5,s.stoneDepth);s.gap=Math.max(.5,s.gap);}
  if(isModern(s)) {
    s.stoneWidth=Math.min(s.stoneWidth,maxStoneWidth(s));
    // Repair older saved elongated cuts whose two axes were accidentally equal.
    if(!SQUARE_SHAPES.includes(s.shape)&&s.stoneLength<=s.stoneWidth) s.stoneLength=Math.round(s.stoneWidth*CUT_RATIO[s.shape]*10)/10;
    s.stoneLength=SQUARE_SHAPES.includes(s.shape)?s.stoneWidth:Math.max(minStoneLength(s),Math.min(s.stoneLength,maxStoneLength(s)));
    s.stoneDepth=Math.min(s.stoneDepth,maxStoneDepth(s));
    s.thickness=Math.max(s.thickness,minBandThickness(s));
    s.width=Math.max(s.width,minBandWidth(s));
    if(s.style==='signet') s.faceSize=Math.max(s.faceSize,Math.ceil(minBandWidth(s)*2)/2);
  }
  s.dailyCount=Math.min(s.dailyCount,maxDailyStones(s));
  if(isDaily(s)) {s.accents='none';s.sideMode='none';s.hiddenHalo=false;}
  if (["wave", "dome"].includes(s.style)) s.mixedMetal = false;
  if (isFashion(s)) {
    s.accents = "none";
    s.profile = "round";
    s.engraving = "";
  }
  if (isBand(s) && s.accents === "hidden") s.accents = "none";
  if (isBand(s)) s.sideMode = "none";
  if(isModern(s)) s.accents='none';
  if (s.style === "eternity") {
    s.coverage = "full";
  }
  if (s.style === "trilogy" && s.sideMode === "none") s.sideMode = "pair";
  // The photo-calibrated design has a bespoke fixed stone layout; sizing and metal remain selectable.
  // Rózsa Navette is the fixed V7 workshop model, made in EU 54 (the goldsmith sizes it).
  if(s.style==='pinkmarquise') Object.assign(s,{size:54,shape:'marquise',gemTone:'blush',sideTone:'ice',sideShape:'round',setting:'claw',orientation:'north',prongs:6,width:2.3,thickness:1.6,carat:1.5,accents:'none',sideMode:'none',hiddenHalo:false,halo:'single',haloSize:1,headMetal:'match',profile:'round',height:1,sideMainGap:0,sideSpacing:0,alternateGems:false});
  return s;
}
export const isBand = (s) =>
  ["band", "eternity", ...FASHION_STYLES, ...DAILY_STYLES].includes(s.style);
export function readDesign() {
  try {
    const shared = new URLSearchParams(location.hash.slice(1)).get("design");
    if (shared && shared.length < 5000) return normalize(JSON.parse(shared));
    return normalize(
      JSON.parse(localStorage.getItem("brightal-design-v1") || "{}"),
    );
  } catch {
    return { ...DEFAULT };
  }
}
export function description(s) {
  s=normalize(s);
  const fashionKeys=['sculpt','rhythm','layers','gap','faceSize','face','inlay','secondaryMetal','mixedMetal'];
  const dailyKeys=['dailyCount','dailyCarat','dailySpacing','alternateGems'];
  return (
    "BRIGHTAL Atelier / v2\n" +
    Object.entries(normalize(s))
      .filter(([k]) => !["rotate", "light"].includes(k))
      .filter(([k]) => (isFashion(s)||k==='sculpt'&&['chevron','ribbon','crown'].includes(s.style)||!fashionKeys.includes(k)) && (isDaily(s)||!dailyKeys.includes(k)))
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n")
  );
}
const LEGACY_PRESETS = [
  {
    name: ["Pavé ragyogás", "Pavé brilliance"],
    config: {
      ...DEFAULT,
      style: "pave",
      accents: "pave",
      coverage: "half",
      accentSize: 1,
      accentRows: 1,
    },
  },
  { name: ["Örök klasszikus", "Timeless oval"], config: { ...DEFAULT } },
  ...[
    ['Selyemfény', 'Silk diamonds', 'ribbon', 'oval', 'rose18'],
    ['Fénylépcső', 'Crescendo', 'graduated', 'round', 'yellow18'],
    ['Horizont', 'Horizon', 'eastwest', 'emerald', 'white18'],
    ['Ritmus', 'Diamond rhythm', 'alternating', 'oval', 'yellow18'],
    ['Fénykorona', 'Light crown', 'crown', 'pear', 'rose18'],
  ].map(([hu,en,style,shape,metal])=>({name:[hu,en],config:{...DEFAULT,style,shape,metal,dailyCarat:.1,dailyCount:5,setting:'bezel',sideShape:'round',width:2.5}})),
  {name:['Mindennapi ragyogás','Everyday light'],config:{...DEFAULT,style:'bezelrow',setting:'bezel',dailyCount:5,dailyCarat:.1,metal:'yellow18'}},
  {name:['Csillagtérkép','Star map'],config:{...DEFAULT,style:'scatter',dailyCount:5,shape:'round',dailyCarat:.08,alternateGems:true,sideTone:'sapphire',width:3.2}},
  {name:['Diamond V','Diamond V'],config:{...DEFAULT,style:'chevron',dailyCount:5,dailyCarat:.07,sculpt:1.6,metal:'white18'}},
  {
    name: ["Liquid Wave", "Liquid Wave"],
    config: {
      ...DEFAULT,
      style: "wave",
      width: 2.5,
      sculpt: 1.5,
      rhythm: 3,
      metal: "yellow18",
    },
  },
  {
    name: ["Soft Armor", "Soft Armor"],
    config: {
      ...DEFAULT,
      style: "dome",
      width: 4.5,
      sculpt: 2,
      metal: "rose18",
    },
  },
  {
    name: ["Midnight Seal", "Midnight Seal"],
    config: {
      ...DEFAULT,
      style: "signet",
      width: 3.5,
      faceSize: 8,
      inlay: "onyx",
      metal: "yellow14",
    },
  },
  {
    name: ["Orbit Stack", "Orbit Stack"],
    config: {
      ...DEFAULT,
      style: "stack",
      width: 1.8,
      layers: 3,
      gap: 0.7,
      mixedMetal: true,
      metal: "yellow18",
      secondaryMetal: "white18",
    },
  },
  {
    name: ["Golden Rope", "Golden Rope"],
    config: {
      ...DEFAULT,
      style: "rope",
      width: 2.5,
      rhythm: 6,
      mixedMetal: true,
      secondaryMetal: "rose18",
    },
  },
  {
    name: ["Open Current", "Open Current"],
    config: {
      ...DEFAULT,
      style: "open",
      sculpt: 1.4,
      gap: 1.1,
      width: 2.4,
      metal: "white18",
      mixedMetal: true,
    },
  },
  {
    name: ["Párizsi fények", "Parisian halo"],
    config: {
      ...DEFAULT,
      style: "halo",
      shape: "round",
      metal: "white18",
      accents: "pave",
      carat: 2,
    },
  },
  {
    name: ["Art déco", "Art deco"],
    config: {
      ...DEFAULT,
      style: "trilogy",
      sideMode: "pair",
      sideShape: "emerald",
      sideCarat: 0.5,
      shape: "emerald",
      metal: "yellow18",
      carat: 2.4,
    },
  },
  {
    name: ["Rózsakert", "Rose garden"],
    config: {
      ...DEFAULT,
      style: "vintage",
      shape: "pear",
      metal: "rose18",
      accents: "hidden",
    },
  },
  {
    name: ["Mindörökké", "Forever band"],
    config: {
      ...DEFAULT,
      style: "band",
      metal: "yellow14",
      width: 3,
      accents: "channel",
    },
  },
  {
    name: ["Éjszakai múzsa", "Midnight muse"],
    config: {
      ...DEFAULT,
      style: "cathedral",
      gemTone: "sapphire",
      shape: "cushion",
      sideMode: "pair",
      sideCarat: 0.4,
      metal: "white18",
    },
  },
  {
    name: ["Toi & Moi", "Toi & Moi"],
    config: {
      ...DEFAULT,
      style: "duet",
      shape: "pear",
      sideShape: "emerald",
      sideTone: "blush",
      sideCarat: 1.1,
      metal: "rose18",
    },
  },
  {
    name: ["Aranyhíd", "Golden bridge"],
    config: {
      ...DEFAULT,
      style: "split",
      shape: "radiant",
      setting: "bezel",
      headMetal: "white18",
      accents: "pave",
      width: 3,
    },
  },
];
export const PRESETS = LEGACY_PRESETS;
