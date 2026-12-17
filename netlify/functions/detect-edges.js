exports.handler = async () => ({ statusCode: 410, headers: { 'Cache-Control': 'no-store' }, body: JSON.stringify({ error: 'Background removal service retired' }) });
