import { PLATFORMS } from './platformConfig';

export const validateContent = (content, selectedPlatforms) => {
  const results = {};

  for (const platformId of selectedPlatforms) {
    const platform = PLATFORMS[platformId];
    if (!platform) continue;

    const charCount = content.length;
    const maxChars = platform.maxChars;
    const remaining = maxChars - charCount;
    const percentage = (charCount / maxChars) * 100;

    let status = 'valid';
    let message = '';

    if (charCount === 0) {
      status = 'empty';
      message = 'No content yet';
    } else if (charCount > maxChars) {
      status = 'error';
      message = `Exceeds limit by ${Math.abs(remaining)} characters`;
    } else if (percentage >= 90) {
      status = 'warning';
      message = `${remaining} characters remaining`;
    } else {
      message = `${remaining} characters remaining`;
    }

    results[platformId] = {
      charCount,
      maxChars,
      remaining,
      percentage: Math.min(percentage, 100),
      status,
      message,
    };
  }

  return results;
};

export const validateMedia = (file, selectedPlatforms) => {
  const errors = [];
  const isImage = file.type.startsWith('image/');
  const isVideo = file.type.startsWith('video/');

  if (!isImage && !isVideo) {
    errors.push({ platform: 'all', message: `Unsupported file type: ${file.type}` });
    return errors;
  }

  for (const platformId of selectedPlatforms) {
    const platform = PLATFORMS[platformId];
    if (!platform) continue;

    const formats = isImage ? platform.imageFormats : platform.videoFormats;
    const maxSize = isImage ? platform.maxImageSize : platform.maxVideoSize;

    if (!formats.includes(file.type)) {
      errors.push({
        platform: platformId,
        message: `${platform.name} doesn't support ${file.type.split('/')[1].toUpperCase()} files`,
      });
    }

    if (file.size > maxSize) {
      const maxMB = (maxSize / (1024 * 1024)).toFixed(0);
      const fileMB = (file.size / (1024 * 1024)).toFixed(1);
      errors.push({
        platform: platformId,
        message: `File (${fileMB} MB) exceeds ${platform.name}'s ${maxMB} MB limit`,
      });
    }
  }

  return errors;
};
