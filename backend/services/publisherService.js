import { v4 as uuidv4 } from 'uuid';

/**
 * Mock publisher service — simulates publishing to social media platforms.
 * Returns realistic mock responses with random delays.
 */

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const mockPublish = async (platform, post) => {
  // Simulate network delay (1-3 seconds)
  const publishDelay = 1000 + Math.random() * 2000;
  await delay(publishDelay);

  // 95% success rate for realistic simulation
  const isSuccess = Math.random() < 0.95;

  if (isSuccess) {
    return {
      platform,
      status: 'published',
      publishedAt: new Date(),
      mockPostId: `${platform}_${uuidv4().split('-')[0]}`,
      error: null,
    };
  } else {
    return {
      platform,
      status: 'failed',
      publishedAt: null,
      mockPostId: null,
      error: `Mock error: ${platform} API temporarily unavailable`,
    };
  }
};

export const publishToplatforms = async (post) => {
  const results = await Promise.all(
    post.platforms.map(platform => mockPublish(platform, post))
  );
  return results;
};
