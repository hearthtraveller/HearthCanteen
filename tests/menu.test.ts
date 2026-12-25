import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { openDatabase } from '../server/database/index.ts'
import { readMenuRows } from '../server/database/menu.ts'
import { groupByWindow } from '../server/services/menu.ts'

test('按窗口分组，保留套餐归属和以分计价的金额', (t) => {
  const db = openDatabase(':memory:')
  t.after(() => db.close())
  const menus = groupByWindow(readMenuRows(db))
  assert.deepEqual(menus.map(menu => menu.name), ['一号窗口', '二号窗口'])
  assert.equal(menus[0]?.meals[0]?.priceCents, 1200)
  assert.equal(menus[1]?.meals[0]?.name, '红烧牛肉面')
  assert.equal(menus.flatMap(menu => menu.meals).length, 6)
})

test('没有套餐时菜单为空', (t) => {
  const db = openDatabase(':memory:')
  t.after(() => db.close())
  db.exec('DELETE FROM meals')
  assert.deepEqual(groupByWindow(readMenuRows(db)), [])
})

test('拒绝不存在的窗口和负价格', (t) => {
  const db = openDatabase(':memory:')
  t.after(() => db.close())
  const insert = db.prepare('INSERT INTO meals (window_id, name, price_cents) VALUES (?, ?, ?)')
  assert.throws(() => insert.run(99, '测试套餐', 1000), /FOREIGN KEY/)
  assert.throws(() => insert.run(1, '测试套餐', -1), /CHECK/)
})

test('重新打开文件数据库时保留改动，不重复插入样例', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'hearth-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const filename = join(dir, 'db', 'test.sqlite')
  const first = openDatabase(filename)
  try {
    first.exec('UPDATE meals SET price_cents = 1350 WHERE id = 1')
  } finally {
    first.close()
  }
  const second = openDatabase(filename)
  t.after(() => second.close())
  const rows = readMenuRows(second)
  assert.equal(rows.length, 6)
  assert.equal(rows[0]?.priceCents, 1350)
})
