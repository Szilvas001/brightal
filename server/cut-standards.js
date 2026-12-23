'use strict';
// The market reference table of stone sizes, shared with the ring designer
// (public/builder/cut-standards.mjs, whose table is strict JSON).
const fs=require('node:fs'),path=require('node:path');
const text=fs.readFileSync(path.join(__dirname,'../public/builder/cut-standards.mjs'),'utf8');
module.exports=Object.freeze(JSON.parse(text.match(/Object\.freeze\((\{[\s\S]*\})\);/)[1]));
