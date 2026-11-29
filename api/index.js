import { snapsave } from 'snapsave-media-downloader';

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ error: 'Missing url parameter' });
  }

  try {
    const result = await snapsave(url);

    if (result && result.data && Array.isArray(result.data.media) && result.data.media.length > 0) {
      const mediaList = result.data.media;
      const video = mediaList.find(m => m.type === 'video');
      const photo = mediaList.find(m => m.type === 'photo' || m.type === 'image');

      return res.status(200).json({
        success: true,
        video: video ? video.url : null,
        image: photo ? photo.url : (video ? video.thumbnail : null),
        media: mediaList
      });
    }

    return res.status(404).json({ error: 'Media not found or account is private' });
  } catch (err) {
    console.error('Extraction error:', err);
    return res.status(500).json({ error: 'Failed to extract media', details: err.message });
  }
}
