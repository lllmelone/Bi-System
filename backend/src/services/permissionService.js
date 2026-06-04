const db = require('../config/database');

async function getUserFilters(userId, tableName) {
  const perms = await db('data_permissions')
    .where({ user_id: userId, table_name: tableName })
    .select('column_name', 'operator', 'allowed_values');
  
  return perms.map(p => ({
    col: p.column_name,
    op: p.operator,
    val: p.allowed_values,
  }));
}

module.exports = { getUserFilters };