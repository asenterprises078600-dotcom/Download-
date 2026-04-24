const axios = require('axios');

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { url } = req.body;

    try {
        const response = await axios({
            method: 'get',
            url: `https://api.vkrtool.com/api/v1/get?url=${encodeURIComponent(url)}`,
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36'
            },
            timeout: 10000
        });

        res.status(200).json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Server busy or Link blocked' });
    }
}
