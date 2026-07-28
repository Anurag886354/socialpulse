import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { ALLOWED_IMAGE_TYPES, ALLOWED_VIDEO_TYPES, MAX_IMAGE_SIZE, MAX_VIDEO_SIZE } from '../middleware/upload.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// POST /api/media/upload
export const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const file = req.file;
    const isImage = ALLOWED_IMAGE_TYPES.includes(file.mimetype);
    const isVideo = ALLOWED_VIDEO_TYPES.includes(file.mimetype);

    // Validate file size by type
    if (isImage && file.size > MAX_IMAGE_SIZE) {
      // Remove uploaded file
      fs.unlinkSync(file.path);
      return res.status(400).json({ message: `Image must be under ${MAX_IMAGE_SIZE / (1024 * 1024)} MB` });
    }

    if (isVideo && file.size > MAX_VIDEO_SIZE) {
      fs.unlinkSync(file.path);
      return res.status(400).json({ message: `Video must be under ${MAX_VIDEO_SIZE / (1024 * 1024)} MB` });
    }

    const mediaType = isImage ? 'image' : 'video';
    const subDir = isImage ? 'images' : 'videos';

    res.status(201).json({
      type: mediaType,
      url: `/api/media/${subDir}/${file.filename}`,
      filename: file.filename,
      originalName: file.originalname,
      size: file.size,
      mimeType: file.mimetype,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error uploading media' });
  }
};

// GET /api/media/:type/:filename
export const getMedia = (req, res) => {
  const { type, filename } = req.params;
  
  if (!['images', 'videos'].includes(type)) {
    return res.status(400).json({ message: 'Invalid media type' });
  }

  const filePath = path.join(__dirname, '..', 'uploads', type, filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ message: 'Media not found' });
  }

  res.sendFile(filePath);
};

// DELETE /api/media/:type/:filename
export const deleteMedia = (req, res) => {
  const { type, filename } = req.params;
  
  if (!['images', 'videos'].includes(type)) {
    return res.status(400).json({ message: 'Invalid media type' });
  }

  const filePath = path.join(__dirname, '..', 'uploads', type, filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ message: 'Media not found' });
  }

  try {
    fs.unlinkSync(filePath);
    res.json({ message: 'Media deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting media' });
  }
};
