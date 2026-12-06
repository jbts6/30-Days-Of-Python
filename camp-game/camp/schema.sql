-- 首次初始化，schema 1。迁移在同一事务内完成；失败回滚。
CREATE TABLE IF NOT EXISTS saves (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    snapshot TEXT NOT NULL
);
PRAGMA user_version = 1;
