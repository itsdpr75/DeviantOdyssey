import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const lock = JSON.parse(readFileSync(path.join(root, 'vendor.lock.json'), 'utf8'));

function git(args, cwd = root) {
  const result = spawnSync('git', args, { cwd, stdio: 'inherit' });
  if (result.status !== 0) throw new Error(`git ${args.join(' ')} falló.`);
}

for (const [name, repository] of Object.entries(lock.repositories)) {
  const destination = path.join(root, repository.path);

  if (!existsSync(destination)) {
    console.log(`\n[DeviantRender] Descargando ${name}…`);
    git(['clone', '--depth', '1', repository.url, destination]);
  }

  const current = spawnSync('git', ['-C', destination, 'rev-parse', 'HEAD'], {
    cwd: root,
    encoding: 'utf8',
  });

  if (current.status !== 0) throw new Error(`${name} no es un clon Git válido.`);
  const commit = current.stdout.trim();
  if (commit !== repository.commit) {
    throw new Error(
      `${name} está en ${commit}, pero vendor.lock.json exige ${repository.commit}. ` +
        'No se ha modificado el clon; actualiza la referencia deliberadamente.',
    );
  }

  console.log(`[DeviantRender] ${name}: ${commit.slice(0, 12)} verificado.`);
}
