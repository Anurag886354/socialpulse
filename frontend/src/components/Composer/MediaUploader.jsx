import { useState, useRef } from 'react';
import { FiUploadCloud, FiX, FiImage, FiVideo, FiFile } from 'react-icons/fi';
import { formatFileSize } from '../../utils/platformConfig';
import { mediaAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import './Composer.css';

const MediaUploader = ({ media, onMediaChange, uploadedMedia, onUploadedChange }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);
  const { error, success } = useToast();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processFiles = (files) => {
    const newFiles = Array.from(files);
    onMediaChange([...media, ...newFiles]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  const removeFile = (index) => {
    onMediaChange(media.filter((_, i) => i !== index));
  };

  const removeUploaded = (index) => {
    onUploadedChange(uploadedMedia.filter((_, i) => i !== index));
  };

  const uploadFiles = async () => {
    if (media.length === 0) return;
    
    setUploading(true);
    setUploadProgress(0);
    const uploaded = [];

    try {
      for (let i = 0; i < media.length; i++) {
        const res = await mediaAPI.upload(media[i]);
        uploaded.push(res.data);
        setUploadProgress(((i + 1) / media.length) * 100);
      }

      onUploadedChange([...uploadedMedia, ...uploaded]);
      onMediaChange([]);
      success(`${uploaded.length} file(s) uploaded successfully`);
    } catch (err) {
      error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const getFileIcon = (file) => {
    if (file.type?.startsWith('image/')) return <FiImage />;
    if (file.type?.startsWith('video/')) return <FiVideo />;
    return <FiFile />;
  };

  return (
    <div className="media-uploader">
      <div
        className={`media-dropzone ${dragActive ? 'media-dropzone-active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <FiUploadCloud className="media-dropzone-icon" />
        <p className="media-dropzone-text">
          Drag & drop files here, or <span>browse</span>
        </p>
        <p className="media-dropzone-hint">
          Images: JPG, PNG, GIF (max 2MB) • Videos: MP4, MOV (max 12MB)
        </p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/gif,video/mp4,video/quicktime"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
      </div>

      {/* Pending files (not yet uploaded) */}
      {media.length > 0 && (
        <div className="media-pending">
          <div className="media-pending-header">
            <span>{media.length} file(s) ready to upload</span>
            <button
              className="btn btn-primary btn-sm"
              onClick={uploadFiles}
              disabled={uploading}
            >
              {uploading ? <div className="spinner" /> : 'Upload'}
            </button>
          </div>

          {uploading && (
            <div className="media-progress">
              <div className="media-progress-bar" style={{ width: `${uploadProgress}%` }} />
            </div>
          )}

          <div className="media-file-list">
            {media.map((file, index) => (
              <div key={index} className="media-file-item">
                <div className="media-file-icon">{getFileIcon(file)}</div>
                <div className="media-file-info">
                  <span className="media-file-name">{file.name}</span>
                  <span className="media-file-size">{formatFileSize(file.size)}</span>
                </div>
                <button className="media-file-remove" onClick={() => removeFile(index)}>
                  <FiX />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Uploaded files */}
      {uploadedMedia.length > 0 && (
        <div className="media-uploaded">
          <span className="media-uploaded-label">Uploaded Media</span>
          <div className="media-preview-grid">
            {uploadedMedia.map((item, index) => (
              <div key={index} className="media-preview-item">
                {item.type === 'image' ? (
                  <img
                    src={mediaAPI.getUrl(item.url)}
                    alt={item.originalName}
                    className="media-preview-img"
                  />
                ) : (
                  <div className="media-preview-video">
                    <FiVideo />
                    <span>{item.originalName}</span>
                  </div>
                )}
                <button className="media-preview-remove" onClick={() => removeUploaded(index)}>
                  <FiX />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaUploader;
