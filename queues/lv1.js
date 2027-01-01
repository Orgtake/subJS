class Vector {
  constructor(...array) {
    this.vec = array;
  }
  *[Symbol.iterator]() {
    yield* this.vec;
  }
}
class Emoticon {
  static symbols = {
    cute: "ω",
    bullet: "•",
    tsu: "ツ",
    leftShrug: "¯\\_",
    rightShrug: "_/¯"
  }
  constructor(leftHand, addOutline, leftEye, rightEye, mouth, rightHand) {
    const replaceVals = (val) => val != null
      ? String(val).replace(/{(.+?)}/g, (_, prop) => 
        Emoticon.symbols[prop] ?? prop
      )
      : ""
    ;
    leftHand = replaceVals(leftHand);
    rightHand = replaceVals(rightHand);
    mouth = replaceVals(mouth);
    leftEye = replaceVals(leftEye);
    rightEye = replaceVals(rightEye == null
      ? null
      : rightEye.replace(/{leftEye}/g, leftEye)
    );
    const daFace = `${leftEye}${mouth}${rightEye}`;
    const face = addOutline ? `(${daFace})` : daFace;
    this.emoticon = `${leftHand}${face}${rightHand}`;
  }
  static emoticons = {
    shrug: "¯\\_(ツ)_/¯",
    smiling: "(•⌣•)",
    yay: "\\(^O^)/",
    cuteYay: "\\(^ω^)/"
  }
  toString() {
    return this.emoticon;
  }
  [Symbol.toPrimitive](hint) {
    if (hint === "number") return [...this.emoticon].length;
    return this.emoticon;
  }
  *everyChar() {
    yield* this.emoticon;
  }
  *[Symbol.iterator]() {
    yield* this.everyChar();
  }
}
class Firework {
  constructor(celebration) {
    console.log("      .' |\n    .'   |\n    /`-._'\n   /   /\n  /   /\n /   /\n(`-./\n )\n'\n" + celebration);
  }
}
class InstancePreview {
  #instance;
  constructor(qClass, ...args) {
    this.#instance = new qClass(...args);
  }
  get instancePrototype() {
    return Object.getPrototypeOf(this.#instance);
  }
  get iterator() {
    return this.#instance[Symbol.iterator];
  }
  *[Symbol.iterator]() {
    if (!this.#instance[Symbol.iterator]) { yield undefined; return; }
    yield* this.#instance;
  }
  get preview() {
    return this.#instance;
  }
  get class() {
    return this.#instance.constructor;
  }
  get isList() {
    return this.#instance instanceof Array;
  }
}

const safeInt = Number.MAX_SAFE_INTEGER;
const belowInfinity = Number.MAX_VALUE;
const smallestSafeInt = Number.MIN_SAFE_INTEGER;
const aboveSmallInfinity = Number.MIN_VALUE;
const hdSpeakersId = "GET16QyEBSsGsTr^DANCEsTr_N&N=*";
const randomize = str => [...str].map(char => Math.floor(Math.random() * char.charCodeAt(0) + 1))
const randomizeFive = str => randomize(str).map(digit => digit * 5);
const randomizeNum = (str, multiplier = 1) => randomize(str).map(digit => digit * multiplier);
const randomRange = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const parseInts = str => [...str.matchAll(/-?\d+/g)]
  .map(array => Number(array[0]))
;
const parseFloats = str => [...str.matchAll(/-?\d+\.\d+/g)]
  .map(array => Number(array[0]))
;
const createBlankClass = name => ({[name]: class {}}[name]);
const isValidJsIdentifier = str => /^[a-zA-Z_$][\w$]*$/.test(str);
const isValidGeneralIdentifier = str => /^[a-zA-Z_$#][\w$-+]*$/.test(str);
const type = str => /^(?:null|undefined)$/.test(str)
  ? "nothing"
  : /^[a-z]+$/.test(str)
    ? "lowercase"
    : /^[A-Z]+$/.test(str)
      ? "uppercase"
      : /^[-+]{0,}?\d+(?:\.\d+)?(?:[eE][+-]{0,}\d+)?$/.test(str)
        ? "number"
        : /^[a-zA-Z]+$/.test(str)
          ? "mixed"
          : /^$/.test(str)
            ? "empty"
            : /^\s+$/.test(str)
              ? "whitespace"
              : /^(?:{.*?}|\[.*?\])$/s.test(str)
                ? "json"
                : /^(?:true|false)$/.test(str)
                  ? "binary"
                  : /^.*?[#@].*?\..*?$/.test(str)
                    ? "email"
                    : /^#(?:[\da-fA-F]{3,4}|[\da-fA-F]{6}|[\da-fA-F]{8})$/.test(str)
                      ? "hexColor"
                      : "indeterminate";
const unicodeChar = x => String.fromCharCode(x);
const charsOf = str => [...str];
const charCodesOf = str => charsOf(str).map(char => char.charCodeAt(0));
const truncDiv = (a, b) => Math.trunc(a / b);
const randomMin0 = max => Math.floor(Math.random() * max);
const norm = vec => Math.sqrt([...vec].reduce((prev, element) => prev + element ** 2, 0));
const incRange = (min, max) => {
  let x = [];
  for (let i = min; i <= max; i++) x.push(i);
  return x;
}
const decRange = (max, min) => {
  let x = [];
  for (let i = max; i >= min; i--) x.push(i);
  return x;
}
const remaindersOf = b => new Set(incRange(0, b - 1));
const format = (x) => {
  if (x >= 10 ** 12) {
    return x / 10 ** 12 + "T";
  } else if (x >= 10 ** 9) {
    return x / 10 ** 9 + "B";
  } else if (x >= 10 ** 6) {
    return x / 10 ** 6 + "M";
  } else if (x >= 10 ** 3) {
    return x / 10 ** 3 + "K";
  } else if (x <= 10 ** -12) {
    return x / 10 ** -12 + "E-12";
  } else if (x <= 10 ** -9) {
    return x / 10 ** -9 + "E-9";
  } else if (x <= 10 ** -6) {
    return x / 10 ** -6 + "E-6";
  } else if (x <= 10 ** -3) {
    return x / 10 ** -3 + "E-3";
  } else {
    return x;
  }
}
const amountOfCommas = x => Math.floor(
  Math.log(Math.abs(x)) / Math.log(10 ** 3)
);
const aEb = (a, b) => a * 10 ** b;
const da = exp => Math.sin(10 ** exp) / Math.tan(Math.E) + Math.PI;
const de = vec => da(norm(vec));
const newCustomElement = (className, obj, elementName) => {
  try {
    let exists;
    exists = HTMLElement;
  } catch {
    return null;
  }
  
  const daClass = {[className]: class extends HTMLElement {
    constructor() {
      super();
      obj.constructor.call(this);
    }
    connectedCallback() {
      obj.connected.call(this);
    }
  }}[className];
  return daClass;
}
const int = x => parseInt(String(x));
const strFloat = x => x % 1 === 0 ? `${x}.0` : String(x);
const sqrtUntilOne = x => {
  let result = x;
  while (int(result) !== 1) {
    result = Math.sqrt(result);
  }
  return result;
}
const css = (obj) => {
  return Object.entries(obj).map(([selector, body]) => {
    body = Object.entries(body).map(([key, val]) => `  ${
      key.replace(/([A-Z])/g, (_, char) => `-${char.toLowerCase()}`)
    }: ${val};`);
    return `${selector} {\n${body.join("\n")}\n}`;
  }).join("\n");
}
const cbrt = x => Math.cbrt(x);
const sqrt = x => Math.sqrt(x);
const to32Bit = x => x % 2 ** 32;
const finitetoXBit = (x, w) => w % 2 ** x;
const infinitetoXBit = (x, w) => w % BigInt(2n ** x - 1n);
const parts = (chars, str) => [...
  str.matchAll(new RegExp(`[\\s\\S]{1,${chars}}`, "g"))
].map(arr => arr[0]);
const regexpFormat = str => str.replace(/[.*+?^${}()|[\]\\]/g, (_, char) => "\\$&");
const timesAppears = (appear, str) => [...
  str.matchAll(new RegExp(regexpFormat(appear), "g"))
].length;
const containsMD = str =>
  /(?:\*+.*?\*+|_+.*?_+|`+.*?`+|~~.*?~~|# {1,6}|> .*?|-+ .*?|1\. .*?|!?\[.*?\]\(.*?\)|---|\$\$.*?\$\$|\\\[.*?\\\]|\\\(.*?\\\)|\|---(?:\|---)+\||- \[[ x]\])/.test(str)
;
const indexInfo = (indexGetter, str) => ({
  first: {
    start: str.indexOf(indexGetter),
    end: str.indexOf(indexGetter) + indexGetter.length - 1
  },
  final: {
    start: str.lastIndexOf(indexGetter),
    end: str.lastIndexOf(indexGetter) + indexGetter.length - 1
  },
  ff: [
    indexGetter[0],
    indexGetter[indexGetter.length - 1]
  ]
});
const positionInfo = (indexGetter, str) => ({
  first: {
    start: str.indexOf(indexGetter) + 1,
    end: str.indexOf(indexGetter) + indexGetter.length
  },
  final: {
    start: str.lastIndexOf(indexGetter) + 1,
    end: str.lastIndexOf(indexGetter) + indexGetter.length
  },
  ff: [
    indexGetter[0],
    indexGetter[indexGetter.length - 1]
  ]
});
const degreeSin = x => {
  const r = Math.sin(x * Math.PI / 180);
  return Math.abs(r) < 1e-12 ? 0 : r;
}
const sinBase2Remainder = x => degreeSin(90 * x);
const roundDecPlaces = (decPlaces, x) => Number(x.toFixed(decPlaces));
const lenIntoArr = (qClass, incLength, props = index => index) => {
  const instance = new qClass(incLength);
  for (let i = 0; i < incLength; i++) {
    instance[i] = props(i);
  }
  return instance;
}
const revokedProxy = (obj, target) => {
  const { proxy, revoke } = Proxy.revocable(obj, target);
  revoke();
  return proxy;
}
const removeTrailingSemicolons = code => code.replace(/;$/gm, "");

console.log(randomize("Hello"));
console.log(randomizeFive("Hello"));
console.log(randomizeNum("Hello", 9));
console.log(randomRange(4, 10));
console.log(parseFloats("63 Hello 2329Ggspx -3.5px 8162.0 71.7"));
console.log(parseInts("63 Hello 2329Ggspx -3.5px"));
console.log(createBlankClass("Hello"));
console.log(isValidJsIdentifier("helloWorld"));
console.log(isValidGeneralIdentifier("hello-world"));
console.log(type("#fffa4faa"));
console.log(type("-+56.23E32"))
console.log(unicodeChar(72));
console.log(charsOf("Hello"));
console.log(charCodesOf("Hello"));
console.log(randomMin0(10));
console.log(norm(new Vector(1, 2, 3)));
console.log(incRange(5, 10));
console.log(decRange(10, 5));
console.log(remaindersOf(6));
console.log(format(5900));
console.log(da(3));
console.log(de(new Vector(2, 4, 8)));
console.log(int(56.5340));
console.log(strFloat(5));
console.log(sqrtUntilOne(654));
console.log(new Emoticon(null, true, "{bullet}", "{bullet}", "{cute}", null).emoticon);
console.log(new Firework("Happy christmas and happy new year 2027"));
console.log(parts(3, "abcdefg"));
console.log(regexpFormat("Hello, world/////3(2-1)#-#+&$;3-3(#;2(2/1)#!$)"));
console.log(timesAppears("l", "Hello, world!"));
console.log(containsMD("- [ ] Hello"))
const str = "if you owned this or if you have a cookie or if nothing happened";
const other = "hmm Hello, world! Hello, world! Hello, world!";
console.log(indexInfo("if", str));
console.log(positionInfo("if", str));
console.log(indexInfo("Hello", other));
console.log(other[36]);
console.log(roundDecPlaces(2, degreeSin(30)));
const instance = new InstancePreview(Number, 4);
console.log(instance.class);
console.log(lenIntoArr(Uint8Array, 5, index => index + 257));
console.log(revokedProxy({hello: "world"}, {}));
