import type { MenuRow } from '../database/menu.ts'
import type { WindowMenu } from '../../shared/types/menu.ts'

export function groupByWindow(rows: MenuRow[]): WindowMenu[] {
  const windows = new Map<number, WindowMenu>()
  for (const { windowId, windowName, ...meal } of rows) {
    let menu = windows.get(windowId)
    if (!menu) {
      menu = { id: windowId, name: windowName, meals: [] }
      windows.set(windowId, menu)
    }
    menu.meals.push(meal)
  }
  return [...windows.values()]
}
