import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

export const generateThumbnailImage = async (prompt) => {
  const stabilityPath =
    "https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image";

  try {
    // --- STEP 1: Generate Image with Stability AI ---
    const response = await fetch(stabilityPath, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${process.env.STABILITY_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        steps: 40,
        width: 1024,
        height: 1024,
        seed: 0,
        cfg_scale: 5,
        samples: 1,
        text_prompts: [
          { text: prompt, weight: 1 },
          { text: "blurry, bad quality, distorted", weight: -1 },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`Stability API Error: ${errorData}`);
    }

    const responseJSON = await response.json();
    const base64Data = responseJSON.artifacts[0].base64;
    const base64Image = `data:image/png;base64,${base64Data}`;

    // --- STEP 2: Upload to Cloudinary and return public HTTPS URL ---
    if (!process.env.CLOUD_NAME || !process.env.CLOUD_API_KEY || !process.env.CLOUD_API_SECRET) {
      throw new Error("Cloudinary environment variables are missing");
    }

    const uploadResponse = await cloudinary.uploader.upload(base64Image, {
      folder: "growthsync",
    });

    return uploadResponse.secure_url;
  } catch (error) {
    console.error("Thumbnail Generation Failed:", error);
    throw error;
  }
};
