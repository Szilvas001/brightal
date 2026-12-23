// Market reference for an ideal-cut 1.00 ct stone, in mm (length x width x depth), with table %. Other weights scale with the cube root of the carat weight. One table for the ring designer, the CAD sheet and the diamond list.
// The object below is strict JSON: the server reads it as such (server/cut-standards.js).
export const CUT_STANDARDS = Object.freeze({
  "round": {
    "length": 6.45,
    "width": 6.45,
    "depth": 3.98,
    "table": 57
  },
  "oval": {
    "length": 7.7,
    "width": 5.7,
    "depth": 3.5,
    "table": 58
  },
  "cushion": {
    "length": 5.8,
    "width": 5.8,
    "depth": 3.9,
    "table": 62
  },
  "emerald": {
    "length": 7.0,
    "width": 5.0,
    "depth": 3.25,
    "table": 65
  },
  "pear": {
    "length": 8.5,
    "width": 5.5,
    "depth": 3.3,
    "table": 58
  },
  "princess": {
    "length": 5.5,
    "width": 5.5,
    "depth": 3.9,
    "table": 70
  },
  "marquise": {
    "length": 10.0,
    "width": 5.0,
    "depth": 3.0,
    "table": 58
  },
  "radiant": {
    "length": 6.6,
    "width": 5.3,
    "depth": 3.6,
    "table": 66
  },
  "asscher": {
    "length": 5.5,
    "width": 5.5,
    "depth": 3.6,
    "table": 65
  },
  "heart": {
    "length": 6.5,
    "width": 6.5,
    "depth": 3.9,
    "table": 58
  }
});
