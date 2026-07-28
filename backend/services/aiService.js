/**
 * AI Caption Service
 * Uses Google Gemini API if key is provided, otherwise falls back to template-based generation.
 */

const PLATFORM_TONES = {
  instagram: 'casual, trendy, emoji-rich, hashtag-friendly, engaging',
  facebook: 'friendly, informative, conversational, community-oriented',
  snapchat: 'ultra-casual, fun, short, Gen-Z vibes, playful',
  linkedin: 'professional, insightful, thought-leadership, industry-focused',
};

// Template-based fallback captions
const CAPTION_TEMPLATES = {
  instagram: [
    (topic, mood) => `✨ ${topic} vibes only! Drop a 🔥 if you agree. #${topic.replace(/\s+/g, '')} #trending #instagood`,
    (topic, mood) => `POV: You just discovered the secret to ${topic} 🤫💫 Save this for later! #${topic.replace(/\s+/g, '')} #lifestyle`,
    (topic, mood) => `${topic} hits different when you do it right 🎯\n\nDouble tap if you're feeling this energy ❤️ #${topic.replace(/\s+/g, '')} #motivation`,
  ],
  facebook: [
    (topic, mood) => `🌟 Let's talk about ${topic}!\n\nI've been thinking about this a lot lately, and here's what I've learned... What are your thoughts? Share in the comments! 👇`,
    (topic, mood) => `Have you ever wondered about ${topic}? 🤔\n\nHere's something that might change your perspective. Let me know if you agree!`,
    (topic, mood) => `📢 Big thoughts on ${topic}!\n\nThis is something more people need to know about. Tag someone who needs to see this! 💡`,
  ],
  snapchat: [
    (topic, mood) => `${topic} check ✅🔥`,
    (topic, mood) => `no cap, ${topic} is everything rn 💯`,
    (topic, mood) => `${topic} szn 🚀✨`,
  ],
  linkedin: [
    (topic, mood) => `I've been reflecting on ${topic} and its impact on our industry.\n\nHere are 3 key takeaways:\n\n1️⃣ Innovation starts with understanding the fundamentals\n2️⃣ Collaboration drives meaningful results\n3️⃣ Continuous learning is non-negotiable\n\nWhat's your experience with ${topic}? I'd love to hear your thoughts. #${topic.replace(/\s+/g, '')} #Leadership #Innovation`,
    (topic, mood) => `${topic} — a game-changer for professionals in 2024.\n\nThe data speaks for itself: teams that embrace ${topic} see measurable improvements in productivity and outcomes.\n\nAre you leveraging this in your organization? Let's discuss. 💼\n\n#${topic.replace(/\s+/g, '')} #ProfessionalDevelopment`,
    (topic, mood) => `Unpopular opinion: Most people approach ${topic} the wrong way.\n\nAfter years of experience, I've learned that success comes from focusing on quality over quantity.\n\nAgree or disagree? Share your perspective below. 👇\n\n#${topic.replace(/\s+/g, '')} #ThoughtLeadership`,
  ],
};

const generateWithTemplates = (topic, mood, platforms) => {
  const captions = [];

  for (const platform of platforms) {
    const templates = CAPTION_TEMPLATES[platform] || CAPTION_TEMPLATES.instagram;
    const template = templates[Math.floor(Math.random() * templates.length)];
    captions.push({
      platform,
      caption: template(topic, mood),
      tone: PLATFORM_TONES[platform],
    });
  }

  return captions;
};

const generateWithGemini = async (topic, mood, platforms, currentContent) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    const platformList = platforms.map(p => `${p} (tone: ${PLATFORM_TONES[p]})`).join(', ');
    
    const prompt = `Generate social media captions for the following platforms: ${platformList}.

Topic: ${topic}
Mood: ${mood}
${currentContent ? `Existing content to improve: ${currentContent}` : ''}

Return exactly one caption per platform. Format your response as JSON array:
[{"platform": "platform_name", "caption": "the caption text", "tone": "description of tone used"}]

Requirements:
- Each caption should be platform-appropriate in length and style
- Instagram: include emojis and hashtags, max 2200 chars
- Facebook: conversational and engaging, max 500 chars
- Snapchat: ultra-short, casual, max 250 chars
- LinkedIn: professional and insightful, max 3000 chars
- Return ONLY the JSON array, no other text`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 1024,
          },
        }),
      }
    );

    if (!response.ok) return null;

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return null;

    // Parse JSON from response (handle markdown code blocks)
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) return null;

    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error('Gemini API error:', error.message);
    return null;
  }
};

export const generateCaptions = async ({ topic, mood, platforms, currentContent }) => {
  // Try Gemini first
  const geminiResult = await generateWithGemini(topic, mood, platforms, currentContent);
  if (geminiResult) return geminiResult;

  // Fallback to templates
  return generateWithTemplates(topic, mood, platforms);
};
