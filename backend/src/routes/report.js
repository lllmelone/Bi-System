const express = require('express');
const auth = require('../middleware/auth');
const db = require('../config/database');
const router = express.Router();

// 保存报表配置
router.post('/', auth, async (req, res) => {
  const { name, layout, charts } = req.body;
  const userId = req.user.id;
  await db('reports').insert({ user_id: userId, name, layout, charts });
  res.json({ success: true });
});

// 加载用户的报表列表
router.get('/', auth, async (req, res) => {
  const reports = await db('reports')
    .where({ user_id: req.user.id })
    .select('id', 'name', 'layout', 'charts');
  res.json(reports);
});

module.exports = router;