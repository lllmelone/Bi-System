const express = require('express');
const { buildQuery } = require('../services/queryBuilder');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const queryConfig = req.body;
    const query = await buildQuery(queryConfig, req.user.id);
    const result = await query;
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;