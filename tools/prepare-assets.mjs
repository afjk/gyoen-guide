// Keep the larger model and WASM files in two pieces in Git. The site serves
// the unmodified, full-size files. Verify their contents before writing them.
import {readFile, writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'

const files = {
  'asr/chibi-asr-int4.bin': '1d64ede8a7e205bdfc69b4dc04fdbd890b17923ac7dbd490b4057d20a16abb05',
  'qwen/compat.wasm': '2e2607e958db4acb1938fdda61bced292eefbde8d79bb6e3293db2392be8cd3d',
  'search/ort.wasm': '4b884c203b0fa48d057be3332c65513ff85aa3c5bddd6946acc0fab7ecda001d'
}
for (const [name, expected] of Object.entries(files)) {
  const parts = await Promise.all([0, 1].map(n => readFile(new URL('../assets/' + name + '.part' + n, import.meta.url))))
  const bytes = Buffer.concat(parts)
  if (createHash('sha256').update(bytes).digest('hex') !== expected) {
    throw new Error('Invalid asset: ' + name)
  }
  await writeFile(new URL('../dist/' + name, import.meta.url), bytes)
  console.log('Prepared', name, bytes.length, 'bytes')
}
