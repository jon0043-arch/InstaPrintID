const { handler } = require('../netlify/functions/detect-edges.js');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({error:'Method Not Allowed'});
  }
  if (!process.env.WEBEAZZY_API_KEY) {
    return res.status(503).json({error:'Automatic background removal is not configured'});
  }
  try {
    const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    const input = JSON.parse(body);
    if (!input || typeof input.imageBase64 !== 'string' || !input.imageBase64 || !/^image\/(jpeg|png|webp|heic|heif)$/i.test(input.mediaType || '')) {
      return res.status(400).json({error:'Valid image required'});
    }
    const result = await handler({httpMethod:'POST',body});
    if (result.statusCode !== 200) {
      return res.status(502).json({error:'Automatic background removal failed'});
    }
    return res.status(200).send(result.body);
  } catch {
    return res.status(400).json({error:'Unable to process image'});
  }
};
