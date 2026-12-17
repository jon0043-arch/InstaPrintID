module.exports = (req, res) => { res.setHeader('Cache-Control', 'no-store'); return res.status(410).json({ error: 'Background removal service retired' }); };
