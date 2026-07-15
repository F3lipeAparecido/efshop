"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/require-admin";
import { createProduct, updateProduct, deleteProduct, saveUploadedImage } from "@/lib/store";

function extractFields(formData) {
  return {
    name: String(formData.get("name") || "").trim(),
    price: String(formData.get("price") || "").trim(),
    category: String(formData.get("category") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    imageUrl: String(formData.get("imageUrl") || "").trim(),
  };
}

export async function createProductAction(prevState, formData) {
  await requireAdmin();
  const { name, price, category, description, imageUrl } = extractFields(formData);

  if (!name || !price) {
    return { error: "Nome e preço são obrigatórios." };
  }

  let image = imageUrl || null;
  const file = formData.get("imageFile");
  if (file && typeof file !== "string" && file.size > 0) {
    image = await saveUploadedImage(file);
  }

  await createProduct({ name, price, category, description, image });
  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}

export async function updateProductAction(prevState, formData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const { name, price, category, description, imageUrl } = extractFields(formData);

  if (!id) return { error: "Produto inválido." };
  if (!name || !price) return { error: "Nome e preço são obrigatórios." };

  const data = { name, price, category, description };
  const file = formData.get("imageFile");
  if (file && typeof file !== "string" && file.size > 0) {
    data.image = await saveUploadedImage(file);
  } else if (imageUrl) {
    data.image = imageUrl;
  }

  await updateProduct(id, data);
  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}

export async function deleteProductAction(id) {
  await requireAdmin();
  await deleteProduct(id);
  revalidatePath("/");
  revalidatePath("/admin");
}
