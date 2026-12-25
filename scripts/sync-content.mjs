import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const contentRoot = resolve(process.cwd(), '../himsisfo-redaksi-content')
const pairs = [
  [join(contentRoot, 'assets', 'covers'), resolve(process.cwd(), 'public/assets/img/artikel')],
  [join(contentRoot, 'assets', 'works'), resolve(process.cwd(), 'public/assets/img/karya')],
]

for (const [srcDir, destDir] of pairs) {
  if (!existsSync(srcDir)) continue
  mkdirSync(destDir, { recursive: true })
  for (const file of readdirSync(srcDir)) {
    if (file.startsWith('.')) continue
    copyFileSync(join(srcDir, file), join(destDir, file))
  }
}
