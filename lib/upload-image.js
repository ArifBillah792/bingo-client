import { apiFetch } from "@/lib/api";

const MB = 1024 * 1024;
const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

// Vercel rejects requests above 4.5 MB, but we allow images up to 5 MB.
// So an image above 4 MB is made smaller in the browser before it is sent.
async function shrinkImage(file) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 2000 / Math.max(image.width, image.height));

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);

  const context = canvas.getContext("2d");
  context.fillStyle = "white"; // JPG has no transparency
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
}

// Sends the image to Express, which passes it to ImgBB. Returns the image URL.
export async function uploadImage(file) {
  if (!allowedTypes.includes(file.type)) throw new Error("Choose a JPG, PNG or WebP image");
  if (file.size > 5 * MB) throw new Error("The image must be 5 MB or smaller");

  let image = file;
  if (file.size > 4 * MB) {
    image = await shrinkImage(file).catch(() => null);
    if (!image) throw new Error("This image could not be read. Please choose another one.");
  }

  const { data } = await apiFetch("/admin/uploads", {
    method: "POST",
    headers: { "Content-Type": image.type },
    body: image,
  });
  return data.url;
}
