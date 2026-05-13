// Post-build fixup: rename CJS .js → .cjs and .d.ts → .d.cts in dist/cjs,
// and rewrite intra-package relative require/import paths to match.
// Also drops a package.json shim into dist/cjs so Node treats it as CommonJS
// despite the root "type":"module".

import { promises as fs } from 'node:fs';
import path from 'node:path';

const CJS_DIR = path.resolve('dist/cjs');

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

async function renameAll(files) {
  const renamed = [];
  for (const file of files) {
    let target = file;
    if (file.endsWith('.d.ts')) {
      target = file.slice(0, -'.d.ts'.length) + '.d.cts';
    } else if (file.endsWith('.d.ts.map')) {
      target = file.slice(0, -'.d.ts.map'.length) + '.d.cts.map';
    } else if (file.endsWith('.js')) {
      target = file.slice(0, -'.js'.length) + '.cjs';
    } else if (file.endsWith('.js.map')) {
      target = file.slice(0, -'.js.map'.length) + '.cjs.map';
    }
    if (target !== file) {
      await fs.rename(file, target);
      renamed.push(target);
    } else {
      renamed.push(file);
    }
  }
  return renamed;
}

async function rewriteReferences(files) {
  for (const file of files) {
    if (
      !file.endsWith('.cjs') &&
      !file.endsWith('.d.cts') &&
      !file.endsWith('.cjs.map') &&
      !file.endsWith('.d.cts.map')
    ) {
      continue;
    }
    const original = await fs.readFile(file, 'utf8');
    let updated = original;

    if (file.endsWith('.cjs')) {
      // Rewrite intra-package require('./foo.js') → require('./foo.cjs').
      // Match both single and double quotes, relative paths only.
      updated = updated.replace(/(require\(\s*["'])(\.\.?\/[^"']+?)\.js(["']\s*\))/g, '$1$2.cjs$3');

      // sourceMappingURL pointer
      updated = updated.replace(
        /\/\/# sourceMappingURL=(.+?)\.js\.map/g,
        '//# sourceMappingURL=$1.cjs.map',
      );
    }

    if (file.endsWith('.d.cts')) {
      // Rewrite import/export "from './foo.js'" → "from './foo.cjs'" in d.cts files.
      updated = updated.replace(/(from\s+["'])(\.\.?\/[^"']+?)\.js(["'])/g, '$1$2.cjs$3');

      // sourceMappingURL pointer in d.cts
      updated = updated.replace(
        /\/\/# sourceMappingURL=(.+?)\.d\.ts\.map/g,
        '//# sourceMappingURL=$1.d.cts.map',
      );
    }

    if (file.endsWith('.cjs.map') || file.endsWith('.d.cts.map')) {
      updated = updated.replace(/("file"\s*:\s*"[^"]+?)\.js"/g, '$1.cjs"');
      updated = updated.replace(/("file"\s*:\s*"[^"]+?)\.d\.ts"/g, '$1.d.cts"');
    }

    if (updated !== original) {
      await fs.writeFile(file, updated, 'utf8');
    }
  }
}

async function writeCjsPackageJson() {
  const pkg = { type: 'commonjs' };
  await fs.writeFile(
    path.join(CJS_DIR, 'package.json'),
    JSON.stringify(pkg, null, 2) + '\n',
    'utf8',
  );
}

async function main() {
  try {
    await fs.access(CJS_DIR);
  } catch {
    console.error(`fixup-cjs: ${CJS_DIR} not found — did build:cjs run?`);
    process.exit(1);
  }

  const files = await walk(CJS_DIR);
  const renamed = await renameAll(files);
  await rewriteReferences(renamed);
  await writeCjsPackageJson();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
