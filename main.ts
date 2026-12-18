// Entrypoint shim: the validator itself lives in main.mjs so the
// brief's "node main.mjs" sample command and this main.ts entry
// run exactly the same code. Importing it executes the program:
// it reads /input/*.in (or stdin) and writes one verdict per line.
import "./main.mjs";
