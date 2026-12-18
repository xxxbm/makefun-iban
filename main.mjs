// Fastest Bulk IBAN Checksum Validator (Node, standard library only).
//
// Reads candidate IBANs, one per line. In the judge harness each
// /input/<id>.in file is answered in /output/<id>.out; with no input
// files it reads stdin and writes stdout (the public sample shape).
// Output per line: "<CC> VALID", "<CC> INVALID", or "XX INVALID"
// when fewer than two leading ASCII letters survive cleaning.
//
// Validity: strip spaces, uppercase, length 15..34, shape
// /^[A-Z]{2}\d{2}[A-Z0-9]+$/, and the rearranged number (first four
// chars moved to the end, A-Z mapped to 10-35) is 1 mod 97. The
// remainder is folded digit by digit, so no big integers are built
// and each character is touched exactly once.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function verdict(raw) {
  let s = "";
  for (let i = 0; i < raw.length; i++) {
    const c = raw.charCodeAt(i);
    if (c === 32) continue; // strip spaces
    s += c >= 97 && c <= 122 ? String.fromCharCode(c - 32) : raw[i];
  }
  const isLetter = (ch) => ch >= "A" && ch <= "Z";
  if (s.length < 2 || !isLetter(s[0]) || !isLetter(s[1])) return "XX INVALID";
  const cc = s[0] + s[1];
  if (s.length < 15 || s.length > 34) return cc + " INVALID";
  if (!(s[2] >= "0" && s[2] <= "9" && s[3] >= "0" && s[3] <= "9")) return cc + " INVALID";
  let rem = 0;
  // Rearranged order: positions 4..end, then 0..3.
  for (let k = 0; k < s.length; k++) {
    const ch = s[(k + 4) % s.length];
    if (ch >= "0" && ch <= "9") {
      rem = (rem * 10 + (ch.charCodeAt(0) - 48)) % 97;
    } else if (ch >= "A" && ch <= "Z") {
      const v = ch.charCodeAt(0) - 55; // A=10 .. Z=35, two digits
      rem = (rem * 10 + ((v / 10) | 0)) % 97;
      rem = (rem * 10 + (v % 10)) % 97;
    } else {
      return cc + " INVALID";
    }
  }
  return cc + (rem === 1 ? " VALID" : " INVALID");
}

function answer(text) {
  const lines = text.split("\n");
  const out = [];
  for (const line of lines) {
    const trimmed = line.endsWith("\r") ? line.slice(0, -1) : line;
    if (trimmed === "" && line === lines[lines.length - 1]) continue;
    out.push(verdict(trimmed));
  }
  return out.join("\n") + (out.length ? "\n" : "");
}

if (existsSync("/input")) {
  const files = readdirSync("/input").filter((f) => f.endsWith(".in"));
  if (files.length) {
    mkdirSync("/output", { recursive: true });
    for (const f of files) {
      const id = f.slice(0, -3);
      writeFileSync(join("/output", id + ".out"), answer(readFileSync(join("/input", f), "utf8")));
    }
  } else {
    process.stdout.write(answer(readFileSync(0, "utf8")));
  }
} else {
  process.stdout.write(answer(readFileSync(0, "utf8")));
}
