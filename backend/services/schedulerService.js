import cron from 'node-cron';
import Post from '../models/Post.js';
import { publishToplatforms } from './publisherService.js';

/**
 * Scheduler service — runs every minute checking for posts that should be published.
 */

const processScheduledPosts = async () => {
  try {
    const now = new Date();
    
    // Find posts that are scheduled and their time has arrived
    const duePosts = await Post.find({
      status: 'scheduled',
      scheduledAt: { $lte: now },
    });

    if (duePosts.length === 0) return;

    console.log(`📅 Found ${duePosts.length} scheduled post(s) due for publishing`);

    for (const post of duePosts) {
      try {
        post.status = 'publishing';
        await post.save();

        console.log(`🚀 Publishing scheduled post: ${post._id}`);
        
        const results = await publishToplatforms(post);
        post.publishHistory = results;
        
        const allSuccessful = results.every(r => r.status === 'published');
        post.status = allSuccessful ? 'published' : 'failed';
        await post.save();

        console.log(`${allSuccessful ? '✅' : '❌'} Post ${post._id}: ${post.status}`);
      } catch (error) {
        post.status = 'failed';
        await post.save();
        console.error(`❌ Error publishing post ${post._id}:`, error.message);
      }
    }
  } catch (error) {
    console.error('❌ Scheduler error:', error.message);
  }
};

export const startScheduler = () => {
  // Run every minute
  cron.schedule('* * * * *', processScheduledPosts);
  console.log('⏰ Post scheduler started (checking every minute)');
};
