const fs = require("node:fs");
const path = require("node:path");

const testsDirectory = path.join(__dirname, "tests");

function findSpecs(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      return findSpecs(entryPath);
    }

    if (entry.isFile() && entry.name.endsWith(".spec.ts")) {
      return [path.relative(__dirname, entryPath).split(path.sep).join("/")];
    }

    return [];
  });
}

const specFiles = findSpecs(testsDirectory);

if (specFiles.length === 0) {
  throw new Error(`No .spec.ts files found under ${testsDirectory}`);
}

for (const specFile of specFiles) {
  console.log(specFile);
}
