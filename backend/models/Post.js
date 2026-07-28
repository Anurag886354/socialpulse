import mongoose from 'mongoose';

const publishRecordSchema = new mongoose.Schema({
  platform: {
    type: String,
    enum: ['instagram', 'facebook', 'snapchat', 'linkedin'],
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'publishing', 'published', 'failed'],
    default: 'pending',
  },
  publishedAt: Date,
  mockPostId: String,
  error: String,
}, { _id: false });

const mediaSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['image', 'video'],
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  filename: {
    type: String,
    required: true,
  },
  originalName: String,
  size: Number,
  mimeType: String,
}, { _id: true });

const postSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  content: {
    type: String,
    default: '',
  },
  platforms: [{
    type: String,
    enum: ['instagram', 'facebook', 'snapchat', 'linkedin'],
  }],
  media: [mediaSchema],
  status: {
    type: String,
    enum: ['draft', 'scheduled', 'publishing', 'published', 'failed'],
    default: 'draft',
  },
  scheduledAt: {
    type: Date,
    default: null,
  },
  publishHistory: [publishRecordSchema],
}, {
  timestamps: true,
});

// Index for efficient queries
postSchema.index({ user: 1, status: 1 });
postSchema.index({ status: 1, scheduledAt: 1 });

const Post = mongoose.model('Post', postSchema);
export default Post;
