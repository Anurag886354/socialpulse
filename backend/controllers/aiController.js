import { generateCaptions } from '../services/aiService.js';

// POST /api/ai/suggest
export const suggestCaptions = async (req, res) => {
  try {
    const { topic, mood, platforms, currentContent } = req.body;

    if (!topic && !currentContent) {
      return res.status(400).json({ message: 'Please provide a topic or existing content' });
    }

    const captions = await generateCaptions({
      topic: topic || '',
      mood: mood || 'professional',
      platforms: platforms || ['instagram'],
      currentContent: currentContent || '',
    });

    res.json({ captions });
  } catch (error) {
    console.error('AI caption error:', error);
    res.status(500).json({ message: 'Error generating captions' });
  }
};
