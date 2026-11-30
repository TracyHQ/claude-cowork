// Every receiver data file of the Joomla engine (lib/*.json) ships in the component beside the engine. build.sh copies
// them by name, so a new one it forgets is a receiver that silently does nothing: 0.24.96 and 0.24.97 shipped phone.link
// without lib/phone-links.json, and no site advertised a phone slot. Run after ./build.sh, from joomla/cowork.
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

const LIB = 'lib'
const SHIPPED = 'com_claudecowork/administrator/lib'

test('every lib/*.json data file is in the built component, byte for byte', () => {
  assert.ok(existsSync(SHIPPED), `run ./build.sh first: ${SHIPPED} is missing`)
  const data = readdirSync(LIB).filter((name) => name.endsWith('.json'))
  assert.ok(data.includes('phone-links.json'))
  for (const name of data) {
    const built = join(SHIPPED, name)
    assert.ok(existsSync(built), `${name} is not in the component: build.sh must copy it`)
    assert.ok(readFileSync(join(LIB, name)).equals(readFileSync(built)), `${name} in the component differs from lib/`)
  }
})
