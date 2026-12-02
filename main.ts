// Apakah semua air sama? — one-line answer (Bahasa Indonesia).
// Joke template (playbook pemenang): tiga ketukan eskalatif — hujan jatuh
// dari langit, keran PDAM mampir ke pipa karatan, galon Aqua Rp20 ribu —
// lalu punchline datar: galon itu cuma hujan yang punya sertifikat.
// Gate: /output/entry.txt harus 1-140 karakter, bukan hanya spasi.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak. Air hujan jatuh dari langit, air keran PDAM mampir ke pipa karatan, dan air galon Aqua Rp20 ribu cuma hujan yang punya sertifikat.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} outside gate 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
