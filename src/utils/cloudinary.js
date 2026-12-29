import cloudinary from "../config/cloudinary.js";

export const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "bike-rental",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      },
    );

    uploadStream.end(fileBuffer);
  });
};

export const deleteFromCloudinary = async (publicId) => {
  return await cloudinary.uploader.destroy(publicId);
};

export const uploadImagesWithRetry = async (files) => {
  const uploadResults = await Promise.allSettled(
    files.map((file) => uploadToCloudinary(file.buffer)),
  );

  const uploadedImages = uploadResults
    .filter((result) => result.status === "fulfilled")
    .map((result) => result.value);

  const failedFiles = uploadResults
    .map((result, index) =>
      result.status === "rejected" ? files[index] : null,
    )
    .filter(Boolean);

  // Retry only failed uploads once
  const retryResults = await Promise.allSettled(
    failedFiles.map((file) => uploadToCloudinary(file.buffer)),
  );

  const retrySuccesses = retryResults
    .filter((result) => result.status === "fulfilled")
    .map((result) => result.value);

  uploadedImages.push(...retrySuccesses);

  const stillFailed = retryResults.some(
    (result) => result.status === "rejected",
  );

  if (stillFailed) {
    await Promise.allSettled(
      uploadedImages.map((image) => deleteFromCloudinary(image.publicId)),
    );

    throw new Error("Image upload failed after retry");
  }

  return uploadedImages;
};
