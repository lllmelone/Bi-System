const db = require('../config/database');

// 白名单：允许查询的表及其列（防注入）
const schema = {
  sales: ['id', 'region', 'product', 'amount', 'sale_date'],
};

function validateColumn(table, column) {
  const baseCol = column.split('.').pop();
  if (!schema[table] || !schema[table].includes(baseCol)) {
    throw new Error(`Invalid column: ${column}`);
  }
  return true;
}

async function buildQuery(config, userId) {
  let query = db(config.table);
  const { dimensions = [], measures = [], filters = [], sort = [], limit, offset } = config;

  // 维度 + 度量 select
  dimensions.forEach(dim => {
    validateColumn(config.table, dim);
    query = query.select(dim);
  });
  measures.forEach(meas => {
    // 度量可能是聚合表达式，跳过列验证（信任后端配置）
    query = query.select(db.raw(meas));
  });

  // 自动 GROUP BY
  if (measures.length && dimensions.length) {
    query = query.groupBy(dimensions);
  }

  // 获取数据权限过滤条件
  const permFilters = await require('./permissionService').getUserFilters(userId, config.table);
  const allFilters = [...filters, ...permFilters];

  allFilters.forEach(f => {
    const { col, op, val } = f;
    validateColumn(config.table, col);
    switch (op) {
      case '=': query.where(col, val); break;
      case 'IN': query.whereIn(col, val); break;
      case 'BETWEEN': query.whereBetween(col, val); break;
      default: break;
    }
  });

  if (sort.length) {
    sort.forEach(s => query.orderBy(s.col, s.dir || 'ASC'));
  }
  if (limit) query.limit(limit);
  if (offset) query.offset(offset);

  return query;
}

module.exports = { buildQuery };