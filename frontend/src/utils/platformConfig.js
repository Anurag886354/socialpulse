export const PLATFORMS = {
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    icon: '📸',
    maxChars: 2200,
    maxImageSize: 2 * 1024 * 1024,
    maxVideoSize: 12 * 1024 * 1024,
    imageFormats: ['image/jpeg', 'image/png'],
    videoFormats: ['video/mp4', 'video/quicktime'],
    color: '#e6683c',
    gradient: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
    description: 'Photo & video sharing platform',
  },
  facebook: {
    id: 'facebook',
    name: 'Facebook',
    icon: '📘',
    maxChars: 63206,
    maxImageSize: 2 * 1024 * 1024,
    maxVideoSize: 12 * 1024 * 1024,
    imageFormats: ['image/jpeg', 'image/png', 'image/gif'],
    videoFormats: ['video/mp4', 'video/quicktime'],
    color: '#1877f2',
    gradient: 'linear-gradient(135deg, #1877f2, #0d5bbf)',
    description: 'Social networking platform',
  },
  twitter: {
    id: 'twitter',
    name: 'X (Twitter)',
    icon: '𝕏',
    maxChars: 280,
    maxImageSize: 5 * 1024 * 1024,
    maxVideoSize: 15 * 1024 * 1024,
    imageFormats: ['image/jpeg', 'image/png', 'image/gif'],
    videoFormats: ['video/mp4'],
    color: '#000000',
    gradient: 'linear-gradient(135deg, #1da1f2, #000000)',
    description: 'Microblogging platform',
  },
  linkedin: {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: '💼',
    maxChars: 3000,
    maxImageSize: 2 * 1024 * 1024,
    maxVideoSize: 12 * 1024 * 1024,
    imageFormats: ['image/jpeg', 'image/png', 'image/gif'],
    videoFormats: ['video/mp4'],
    color: '#0a66c2',
    gradient: 'linear-gradient(135deg, #0a66c2, #004182)',
    description: 'Professional networking platform',
  },
};

export const PLATFORM_LIST = Object.values(PLATFORMS);

export const STATUS_CONFIG = {
  draft: { label: 'Draft', color: '#8888a8', icon: '📝' },
  scheduled: { label: 'Scheduled', color: '#ffab00', icon: '⏰' },
  publishing: { label: 'Publishing', color: '#00e5ff', icon: '🚀' },
  published: { label: 'Published', color: '#00e676', icon: '✅' },
  failed: { label: 'Failed', color: '#ff1744', icon: '❌' },
};

export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};
