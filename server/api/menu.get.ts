import { defineHandler } from 'nuxt/server'
import { getDatabase } from '../database'
import { readMenuRows } from '../database/menu'
import { groupByWindow } from '../services/menu'

export default defineHandler(() => groupByWindow(readMenuRows(getDatabase())))
