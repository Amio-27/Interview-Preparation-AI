import cloudinary from "cloudinary";

// Configure Cloudinary
const getCloudinaryConfig = () => {
  return cloudinary.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
};

const upload_file = async (
  file: string,
  folder: string
): Promise<{ id: string; url: string }> => {
  try {
    // Ensure config is fresh
    getCloudinaryConfig();
    
    const result = await cloudinary.v2.uploader.upload(file, {
      resource_type: "auto",
      folder,
      timestamp: Math.round(Date.now() / 1000),
    });

    if (!result) {
      throw new Error("Upload failed - no result returned");
    }

    return {
      id: result.public_id,
      url: result.secure_url,
    };
  } catch (error: any) {
    console.error("Cloudinary upload error:", error);
    throw new Error(error?.message || "Failed to upload file");
  }
};

const delete_file = async (publicId: string): Promise<boolean> => {
  try {
    // Ensure config is fresh
    getCloudinaryConfig();
    
    const res = await cloudinary.v2.uploader.destroy(publicId, {
      invalidate: true,
    });

    if (res?.result === "ok") return true;
    return false;
  } catch (error: any) {
    console.error("Cloudinary delete error:", error);
    return false;
  }
};

export { upload_file, delete_file };
