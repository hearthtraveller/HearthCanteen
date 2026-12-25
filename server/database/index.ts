import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { DatabaseSync } from 'node:sqlite'

export function openDatabase(filename = resolve('.data/hearth.sqlite')) {
  if (filename !== ':memory:') {
    mkdirSync(dirname(filename), { recursive: true })
  }

  const db = new DatabaseSync(filename)
  try {
    db.exec('PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 3000;')
    // 只在首次建库时写入样例，后续启动保留窗口员工对菜单的修改。
    if (db.prepare('PRAGMA user_version').get()?.user_version === 0) {
      db.exec(`
        BEGIN;
        CREATE TABLE canteen_windows (
          id INTEGER PRIMARY KEY,
          name TEXT NOT NULL UNIQUE
        );
        CREATE TABLE meals (
          id INTEGER PRIMARY KEY,
          window_id INTEGER NOT NULL REFERENCES canteen_windows(id),
          name TEXT NOT NULL,
          description TEXT NOT NULL DEFAULT '',
          price_cents INTEGER NOT NULL CHECK (price_cents >= 0)
        ) STRICT;

        INSERT INTO canteen_windows (id, name) VALUES (1, '一号窗口'), (2, '二号窗口');
        INSERT INTO meals (window_id, name, description, price_cents) VALUES
          (1, '照烧鸡腿饭', '去骨鸡腿、溏心蛋、时蔬', 1200),
          (1, '番茄牛腩饭', '番茄炖牛腩、土豆、青菜', 1500),
          (1, '香菇滑鸡饭', '香菇、嫩鸡肉、上海青', 1150),
          (2, '红烧牛肉面', '红烧牛肉、手工面、青菜', 1300),
          (2, '番茄鸡蛋面', '番茄炒蛋、手工面、葱花', 850),
          (2, '鲜肉小馄饨', '鲜肉馄饨、紫菜、蛋皮', 900);
        PRAGMA user_version = 1;
        COMMIT;
      `)
    }
    return db
  } catch (error) {
    db.close()
    throw error
  }
}

let connection: DatabaseSync | undefined

export function getDatabase() {
  return connection ??= openDatabase()
}
