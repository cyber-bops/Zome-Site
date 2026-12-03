// Copies the legal documents (Terms, Privacy Policy and the merchant and
// organisation agreements) from the zome repo, so the site
// says exactly what the apps say. The copies are committed: a build without the zome
// repo beside it (Fly's builder) uses them as they are.
//   node tools/sync-legal.mjs [path-to-zome-repo]
import { copyFileSync, existsSync } from 'node:fs'

const repo = process.argv[2] ?? '../zome'
for (const file of ['TERMS-OF-SERVICE.md', 'PRIVACY-POLICY.md', 'MERCHANT-SERVICES-AGREEMENT.md', 'ORGANISATION-AGREEMENT.md']) {
  const from = `${repo}/${file}`
  if (existsSync(from)) {
    copyFileSync(from, new URL(`../content/${file}`, import.meta.url))
    console.log(`content/${file} updated from ${from}`)
  } else {
    console.log(`content/${file}: ${from} not found, keeping the committed copy`)
  }
}
