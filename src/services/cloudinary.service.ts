const FALLBACK_IMAGE_URL =
  'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80';

/**
 * Uploads a local device image URI (file:// or content://) to Cloudinary
 * and returns the public HTTPS secure_url.
 */
export const uploadToCloudinary = async (imageUri?: string | null): Promise<string> => {
  if (!imageUri) {
    return FALLBACK_IMAGE_URL;
  }

  // If already an HTTP/HTTPS web URL, return directly
  if (imageUri.startsWith('http://') || imageUri.startsWith('https://')) {
    return imageUri;
  }

  const cloudName = process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  try {
    const formData = new FormData();
    const extension = imageUri.split('.').pop()?.toLowerCase() || 'jpg';
    const mimeType = `image/${extension === 'png' ? 'png' : extension === 'webp' ? 'webp' : 'jpeg'}`;

    formData.append('file', {
      uri: imageUri,
      type: mimeType,
      name: `meal_${Date.now()}.${extension}`,
    } as any);

    formData.append('upload_preset', uploadPreset);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    const data = await response.json();

    if (data && data.secure_url) {
      return data.secure_url;
    }

    if (data && data.url) {
      return data.url;
    }
  } catch (error) {
    console.error('Error uploading image to Cloudinary:', error);
  }

  return FALLBACK_IMAGE_URL;
};
