import { useRef, useState, useEffect, useCallback } from 'react';

export default function CameraSection({ onImageCaptured }) {
  const videoRef      = useRef(null);
  const canvasRef     = useRef(null);
  const fileInputRef  = useRef(null);
  const streamRef     = useRef(null);

  const [mode, setMode]         = useState('idle');   // idle | camera | preview
  const [preview, setPreview]   = useState(null);      // data URL
  const [camError, setCamError] = useState('');

  // Stop camera stream helper
  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, []);

  // Start live camera
  const openCamera = async () => {
    setCamError('');
    try {
      const constraints = {
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } },
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setMode('camera');
    } catch (err) {
      setCamError('Camera access denied or unavailable. Please upload an image instead.');
    }
  };

  // Capture frame from video
  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const v = videoRef.current;
    const c = canvasRef.current;
    c.width  = v.videoWidth  || 800;
    c.height = v.videoHeight || 600;
    c.getContext('2d').drawImage(v, 0, 0);
    const dataUrl = c.toDataURL('image/jpeg', 0.92);
    setPreview(dataUrl);
    setMode('preview');
    stopStream();
    // Pass base64 data up (strip the data:image/jpeg;base64, prefix)
    const b64   = dataUrl.split(',')[1];
    onImageCaptured({ base64: b64, mediaType: 'image/jpeg', dataUrl });
  };

  // File upload handler
  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setCamError('Please choose an image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setPreview(dataUrl);
      setMode('preview');
      stopStream();
      const b64 = dataUrl.split(',')[1];
      onImageCaptured({ base64: b64, mediaType: file.type, dataUrl });
    };
    reader.readAsDataURL(file);
    // reset so same file can be re-selected
    e.target.value = '';
  };

  const retake = () => {
    setPreview(null);
    setMode('idle');
    onImageCaptured(null);
    stopStream();
  };

  // Cleanup on unmount
  useEffect(() => () => stopStream(), [stopStream]);

  return (
    <div className="card">
      <div className="card-title">
        <span className="step">1</span>
        Scan Wine List
      </div>

      <div className="camera-area">
        {/* Preview area */}
        <div className="preview-frame">
          {mode === 'idle' && (
            <div className="preview-placeholder">
              <div className="ph-icon">📷</div>
              <p>Take a photo or upload an image of the wine list</p>
            </div>
          )}

          {mode === 'camera' && (
            <video ref={videoRef} playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          )}

          {mode === 'preview' && preview && (
            <img src={preview} alt="Wine list preview" />
          )}
        </div>

        {/* Hidden canvas for capture */}
        <canvas ref={canvasRef} style={{ display: 'none' }} />

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          style={{ display: 'none' }}
          onChange={handleFile}
        />

        {/* Action buttons */}
        <div className="btn-row">
          {mode !== 'camera' && mode !== 'preview' && (
            <>
              <button className="btn btn-primary" onClick={openCamera}>
                📷 Open Camera
              </button>
              <button className="btn btn-secondary" onClick={() => fileInputRef.current?.click()}>
                📁 Upload Image
              </button>
            </>
          )}

          {mode === 'camera' && (
            <>
              <button className="btn btn-primary" onClick={capturePhoto}>
                🔴 Capture Photo
              </button>
              <button className="btn btn-secondary" onClick={retake}>
                ✕ Cancel
              </button>
            </>
          )}

          {mode === 'preview' && (
            <>
              <span className="capture-status">✓ Wine list captured</span>
              <button className="btn btn-secondary" onClick={retake}>
                ↺ Retake
              </button>
            </>
          )}
        </div>

        {camError && (
          <div className="error-banner" style={{ width: '100%', marginTop: 0 }}>
            {camError}
          </div>
        )}
      </div>
    </div>
  );
}
