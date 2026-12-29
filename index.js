// Importing
import {
  Main,
  GenArgsFunc,
  Args,
  ArgsForCustoms
} from './main.js';
import * as Items from './main.js';

// Classes & Errors
class NoMainError extends Error {
  constructor() {
    super("subJS requires the Main function.");
    this.name = "subJSMainFunctionRequired";
  }
}

// Handling to throw errors
// With safety ofc
let main = null;
try {
  main = Main;
} catch {
  throw new NoMainError();
}
if (typeof main !== "function") {
  throw new NoMainError();
}
main = undefined;

// Variables & functions
const date = new Date();
const pi = Math.PI;
const tau = 2*pi;
const tauDeg = 360;
const uppercaseAlphabet = Array.from({length: 26}, (_, i) => String.fromCharCode(65 + i));
const lowercaseAlphabet = uppercaseAlphabet.map(char => char.toLowerCase());
const allCasesAlphabetSep = [[...uppercaseAlphabet], [...lowercaseAlphabet]];
const allCasesAlphabet = [...uppercaseAlphabet, ...lowercaseAlphabet];
const divalgobin = "dividend = divisor * quotient + remainder";
const divalgo = "dividend = divisor × quotient + remainder";
const toDeg = (r) => r * 180 / pi;
const toRad = (d) => d * pi / 180;
const log = (base, x) => Math.log(x) / Math.log(base);
const print = (...messages) => console.log(...messages);
const hasLeadingSpaces = (str) => str.trim() !== str;
const allowOneSpacePerWord = (str) => str.replace(/ {2,}/g, " ");
const isEven = (x) => x % 2 === 0;
const isOdd = (x) => x % 2 === 1 || x % 2 === -1;
const ln = (x) => Math.log(x) / Math.log(Math.E);
const isPrime = (x) => {
  if (x % 1 !== 0 || x <= 1) return false;
  for (let i = 2; i <= Math.sqrt(x); i++) {
    if (x % i === 0) return false;
  }
  return true;
}
const isComposite = (x) => !isPrime(x)
  && x > 1
  && x % 1 === 0
;
const isFloat = (x) => x % 1 !== 0;
const gendivend = (divisor, quotient, remainder) => `dividend = ${divisor} * ${quotient} + ${remainder}`;
const gendivendnum = (divisor, quotient, remainder = 0) => divisor * quotient + remainder;
const isVowel = (str) => /^[aeiou]/i.test(str);
const isConsonant = (str) => /^[b-dhj-npq-tv-z]/i.test(str);
const strIsNum = (str) => /^\d+$/.test(str);
const type = (anything) => (typeof (anything == undefined ? undefined : anything)).toUpperCase() + "type-i";
const extend = (array, additionalLength, blanksReplacement) => {
  const newArray = [...array];
  for (let i = 0; i < additionalLength; i++) {
    newArray.push(blanksReplacement);
  }
  return newArray;
}
const gcd = (a, b) => {
  const fs = new Set();
  const ss = new Set();
  for (let i = 1; i <= a; i++) {
    if (a % i === 0) fs.add(i);
  }
  for (let i = 1; i <= b; i++) {
    if (b % i === 0) ss.add(i);
  }
  return Math.max(...fs.intersection(ss));
}
const lcm = (a, b) => {
  const fs = new Set();
  const ss = new Set();
  for (let i = 1; i <= a; i++) {
    fs.add(a * i);
  }
  for (let i = 1; i <= b; i++) {
    ss.add(b * i);
  }
  return Math.min(...fs.intersection(ss));
}
const binaryParse = x => {
  let cache = 0;
  for (let i = x.length - 1; i >= 0; i--) {
    cache += Number(x[i]) * 2 ** (x.length - 1 - i);
  }
  return cache;
}
const binaryConvert = x => {
  if (x === 0) return "0";
  let cache = [];
  let i = x;
  while (i > 0) {
    const q = Math.floor(i / 2)
    const r = i % 2;
    cache.push(r);
    i = q;
  }
  return cache.reverse().join("");
}
const binary8bmConvert = x => binaryConvert(x).padStart(8, "0");
const alwaysPos = x => Math.abs(x);
const alwaysNeg = x => -Math.abs(x);
const isNeg = x => Math.abs(x) !== x;
const sum = x => (x * (x + 1)) / 2;
const log10 = x => Math.log(x) / Math.log(10);
const delta = (final, initial) => final - initial;
const percentageChange = (final, initial) => (delta(final, initial) / initial) * 100;
const integralOfX = (upperBound, lowerBound) => (upperBound ** 2 / 2) - (lowerBound ** 2 / 2);
const format = str => `${Math.random()*str.length}, ${Math.random()*str.length**2}: [${[...new TextEncoder().encode(str)].join(", ")}]`;
const remainder = (dividend, divisor) => dividend - Math.trunc(dividend / divisor) * divisor;
const divFloat = (a, b) => (a / b) - Math.floor(a / b);
const arrayer = {
  elementsIs:
    (swap, arr, comparison) => arr[swap](item => item === comparison)
  ,
  elementsNIs:
    (swap, arr, comparison) => arr[swap](item => item !== comparison)
  ,
  elementsGreater:
    (swap, arr, comparison) => arr[swap](item => item > comparison)
  ,
  elementsLess:
    (swap, arr, comparison) => arr[swap](item => item < comparison)
  ,
  elementsLIs:
    (swap, arr, comparison) => arr[swap](item => item == comparison)
  ,
  elementLNIs:
    (swap, arr, comparison) => arr[swap](item => item != comparison)
}
const toDate = o => o.min * 60 + o.sec;
const fromDate = d => ({min: Math.floor(d / 60), sec: d % 60});
const toMs = s => s * 1000;
const fromS = ms => ms / 1000;
const say = (...log) => console.log(...log);
const resultOfDiv = (d, q, r) => {
  const t = q * d;
  return t + r;
}
const argsOfROD = (d, a) => {
  const p = Math.trunc(a / d);
  const w = a % d;
  return [d, p, w];
}

// Code
const args = Array.isArray(Args)
  ? Args
  : []
;
const giveToProgram = typeof GenArgsFunc === "function"
  ? GenArgsFunc
  : function(...args) {}
;
const allFuncsArgs = Array.isArray(ArgsForCustoms)
  ? ArgsForCustoms
  : []
;
const excluded = new Set([
  Main,
  GenArgsFunc,
  Args,
  ArgsForCustoms
]);

giveToProgram({
  date,
  pi,
  tau,
  tauDeg,
  uppercaseAlphabet,
  lowercaseAlphabet,
  allCasesAlphabetSep,
  allCasesAlphabet,
  divalgobin,
  divalgo,
  toDeg,
  toRad,
  log,
  print,
  hasLeadingSpaces,
  HLS: hasLeadingSpaces,
  allowOneSpacePerWord,
  AOSPW: allowOneSpacePerWord,
  isEven,
  isOdd,
  ln,
  isPrime,
  isComposite,
  isCompX: isComposite,
  isFloat,
  gendivend,
  gendivendnum,
  isVowel,
  isConsonant,
  isConsS: isConsonant,
  strIsNum,
  type,
  extend,
  gcd,
  lcm,
  binaryParse,
  binaryConvert,
  binary8bmConvert,
  alwaysPos,
  alwaysNeg,
  isNeg,
  sum,
  log10,
  delta,
  percentageChange,
  percChange: percentageChange,
  integralOfX,
  int: integralOfX,
  format,
  remainder,
  divFloat,
  arrayer,
  toDate,
  fromDate,
  toMs,
  fromS,
  say
});
for (const [name, item] of Object.entries(Items)) {
  if (typeof item === "function" && !excluded.has(item)) {
    item(name, ...allFuncsArgs);
  }
}

Main(...args);
