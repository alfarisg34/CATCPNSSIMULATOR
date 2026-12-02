import { execSync } from "child_process";
import fs from "fs";

function fail(msg) {
  console.error(`\n[CHANGELOG CHECK GAGAL] ${msg}\n`);
  process.exit(1);
}

// 1. Ensure src/lib/changelog.ts has no uncommitted edits
const dirty = execSync("git status --porcelain src/lib/changelog.ts", {
  encoding: "utf8",
}).trim();
if (dirty) {
  fail(
    "src/lib/changelog.ts memiliki perubahan yang belum di-commit. Commit changelog terlebih dahulu sebelum git push."
  );
}

// 2. Validate SemVer X.Y.Z and YYYY-MM-DD in src/lib/changelog.ts
const content = fs.readFileSync("src/lib/changelog.ts", "utf8");
const versions = [...content.matchAll(/version:\s*"(\d+\.\d+\.\d+)"/g)].map(
  (m) => m[1]
);
const dates = [...content.matchAll(/date:\s*"(\d{4}-\d{2}-\d{2})"/g)].map(
  (m) => m[1]
);

if (versions.length === 0 || versions.length !== dates.length) {
  fail(
    "Format version (X.Y.Z) atau date (YYYY-MM-DD) di src/lib/changelog.ts tidak valid."
  );
}

const parseSemver = (v) => v.split(".").map(Number);
for (let i = 1; i < versions.length; i++) {
  const [a1, a2, a3] = parseSemver(versions[i - 1]);
  const [b1, b2, b3] = parseSemver(versions[i]);
  const gt =
    a1 > b1 || (a1 === b1 && a2 > b2) || (a1 === b1 && a2 === b2 && a3 > b3);
  if (!gt) {
    fail(
      `Urutan versi di src/lib/changelog.ts harus menurun: ${versions[i - 1]} harus lebih besar dari ${versions[i]}.`
    );
  }
}

// 3. If pushing commits that touch src/ or prisma/, ensure src/lib/changelog.ts was updated
try {
  const changedFiles = execSync("git diff @{u}..HEAD --name-only", {
    encoding: "utf8",
    stdio: ["pipe", "pipe", "ignore"],
  })
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  const touchesAppCode = changedFiles.some(
    (f) => f.startsWith("src/") || f.startsWith("prisma/")
  );
  const includesChangelog = changedFiles.includes("src/lib/changelog.ts");

  if (touchesAppCode && !includesChangelog) {
    fail(
      "Anda mengubah file di src/ atau prisma/, tetapi src/lib/changelog.ts belum diperbarui pada commit yang akan di-push. Update versi & catatan rilis di src/lib/changelog.ts terlebih dahulu."
    );
  }
} catch {
  // No upstream tracking branch yet; skip diff check
}

console.log(
  `[CHANGELOG CHECK OK] Versi terbaru: v${versions[0]} (${dates[0]}). Siap untuk git push.`
);
