import Post from '../models/Post.js';
import { publishToplatforms } from '../services/publisherService.js';

// Platform validation rules
const PLATFORM_RULES = {
  instagram: { maxChars: 2200, maxImageSize: 2 * 1024 * 1024, maxVideoSize: 12 * 1024 * 1024 },
  facebook:  { maxChars: 63206, maxImageSize: 2 * 1024 * 1024, maxVideoSize: 12 * 1024 * 1024 },
  snapchat:  { maxChars: 250, maxImageSize: 1 * 1024 * 1024, maxVideoSize: 10 * 1024 * 1024 },
  linkedin:  { maxChars: 3000, maxImageSize: 2 * 1024 * 1024, maxVideoSize: 12 * 1024 * 1024 },
};

// GET /api/posts
export const getPosts = async (req, res) => {
  try {
    const { status, platform, sort = '-createdAt', page = 1, limit = 20 } = req.query;
    const query = { user: req.user._id };

    if (status) query.status = status;
    if (platform) query.platforms = platform;

    const skip = (Number(page) - 1) * Number(limit);
    const posts = await Post.find(query)
      .sort(sort)
      .skip(skip)
      .limit(Number(limit));

    const total = await Post.countDocuments(query);

    res.json({
      posts,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching posts' });
  }
};

// GET /api/posts/stats
export const getStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const [total, published, scheduled, drafts, failed] = await Promise.all([
      Post.countDocuments({ user: userId }),
      Post.countDocuments({ user: userId, status: 'published' }),
      Post.countDocuments({ user: userId, status: 'scheduled' }),
      Post.countDocuments({ user: userId, status: 'draft' }),
      Post.countDocuments({ user: userId, status: 'failed' }),
    ]);

    // Platform distribution
    const platformCounts = await Post.aggregate([
      { $match: { user: userId, status: { $in: ['published', 'scheduled'] } } },
      { $unwind: '$platforms' },
      { $group: { _id: '$platforms', count: { $sum: 1 } } },
    ]);

    const platforms = {};
    platformCounts.forEach(p => { platforms[p._id] = p.count; });

    // Recent posts
    const recentPosts = await Post.find({ user: userId })
      .sort('-updatedAt')
      .limit(5);

    res.json({ total, published, scheduled, drafts, failed, platforms, recentPosts });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats' });
  }
};

// GET /api/posts/:id
export const getPost = async (req, res) => {
  try {
    const post = await Post.findOne({ _id: req.params.id, user: req.user._id });
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching post' });
  }
};

// POST /api/posts
export const createPost = async (req, res) => {
  try {
    const { content, platforms, media, status, scheduledAt } = req.body;

    // Validate platforms
    if (platforms && platforms.length > 0) {
      const validPlatforms = Object.keys(PLATFORM_RULES);
      const invalidPlatforms = platforms.filter(p => !validPlatforms.includes(p));
      if (invalidPlatforms.length > 0) {
        return res.status(400).json({ message: `Invalid platforms: ${invalidPlatforms.join(', ')}` });
      }

      // Validate character count per platform
      for (const platform of platforms) {
        const rule = PLATFORM_RULES[platform];
        if (content && content.length > rule.maxChars) {
          return res.status(400).json({
            message: `Content exceeds ${platform} character limit of ${rule.maxChars}`,
          });
        }
      }
    }

    const post = await Post.create({
      user: req.user._id,
      content: content || '',
      platforms: platforms || [],
      media: media || [],
      status: status || 'draft',
      scheduledAt: scheduledAt || null,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error creating post' });
  }
};

// PUT /api/posts/:id
export const updatePost = async (req, res) => {
  try {
    const post = await Post.findOne({ _id: req.params.id, user: req.user._id });
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Don't allow editing published posts
    if (post.status === 'published' || post.status === 'publishing') {
      return res.status(400).json({ message: 'Cannot edit a published or publishing post' });
    }

    const { content, platforms, media, status, scheduledAt } = req.body;

    if (content !== undefined) post.content = content;
    if (platforms !== undefined) post.platforms = platforms;
    if (media !== undefined) post.media = media;
    if (status !== undefined) post.status = status;
    if (scheduledAt !== undefined) post.scheduledAt = scheduledAt;

    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error updating post' });
  }
};

// DELETE /api/posts/:id
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting post' });
  }
};

// POST /api/posts/:id/publish
export const publishPost = async (req, res) => {
  try {
    const post = await Post.findOne({ _id: req.params.id, user: req.user._id });
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.platforms.length === 0) {
      return res.status(400).json({ message: 'Select at least one platform to publish' });
    }

    if (!post.content && post.media.length === 0) {
      return res.status(400).json({ message: 'Post must have content or media' });
    }

    post.status = 'publishing';
    await post.save();

    // Mock publish to all selected platforms
    const results = await publishToplatforms(post);
    
    post.publishHistory = results;
    const allSuccessful = results.every(r => r.status === 'published');
    post.status = allSuccessful ? 'published' : 'failed';
    await post.save();

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error publishing post' });
  }
};

// POST /api/posts/:id/schedule
export const schedulePost = async (req, res) => {
  try {
    const { scheduledAt } = req.body;
    if (!scheduledAt) {
      return res.status(400).json({ message: 'Please provide a scheduled date and time' });
    }

    const scheduleDate = new Date(scheduledAt);
    if (scheduleDate <= new Date()) {
      return res.status(400).json({ message: 'Scheduled time must be in the future' });
    }

    const post = await Post.findOne({ _id: req.params.id, user: req.user._id });
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.platforms.length === 0) {
      return res.status(400).json({ message: 'Select at least one platform before scheduling' });
    }

    post.status = 'scheduled';
    post.scheduledAt = scheduleDate;
    await post.save();

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error scheduling post' });
  }
};
