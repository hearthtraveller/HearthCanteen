import type { DatabaseSync } from 'node:sqlite'
import type { Meal } from '../../shared/types/menu.ts'

export type MenuRow = Meal & { windowId: number, windowName: string }

export function readMenuRows(db: DatabaseSync) {
  return db.prepare(`
    SELECT w.id AS windowId, w.name AS windowName,
           m.id, m.name, m.description, m.price_cents AS priceCents
    FROM meals m JOIN canteen_windows w ON w.id = m.window_id
    ORDER BY w.id, m.id
  `).all() as unknown as MenuRow[]
}
