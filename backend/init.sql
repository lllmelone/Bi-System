CREATE DATABASE bi_db;
-- \c bi_db;

-- 用户表
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) DEFAULT 'viewer'
);

-- 数据权限规则表
CREATE TABLE data_permissions (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  table_name VARCHAR(50),
  column_name VARCHAR(50),
  operator VARCHAR(10) DEFAULT 'IN',
  allowed_values JSONB
);

-- 示例数据：用户 admin 可看所有区域；用户 view_east 只能看 East 区域
INSERT INTO users (username, password_hash, role) VALUES 
('admin', '$2b$10$8gZ7Z5...', 'admin'),   -- 密码 admin123，需用 bcrypt 生成
('view_east', '$2b$10$...', 'viewer');

INSERT INTO data_permissions (user_id, table_name, column_name, allowed_values) VALUES
(2, 'sales', 'region', '["East"]');

-- 示例业务表
CREATE TABLE sales (
  id SERIAL PRIMARY KEY,
  region VARCHAR(20),
  product VARCHAR(50),
  amount NUMERIC,
  sale_date DATE
);

INSERT INTO sales (region, product, amount, sale_date) VALUES
('East', 'Laptop', 1500, '2025-01-10'),
('West', 'Mouse', 50, '2025-01-12'),
('North', 'Keyboard', 120, '2025-02-01'),
('East', 'Monitor', 800, '2025-02-15');