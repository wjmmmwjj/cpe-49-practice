// The legacy sources remain in legacy49-catalog.json; CPE56 is now the default.
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const result=spawnSync(process.platform==='win32'?'python':'python3',['scripts/build-cpe56.py'],{cwd:root,stdio:'inherit'});
process.exit(result.status ?? 1);
