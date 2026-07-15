import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const DATA_FILE = path.join(process.cwd(), "data", "products.json");
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

export const PRODUCT_CATEGORIES = [
  "Alimentos",
  "Bebidas",
  "Higiene",
  "Limpeza",
  "Pet Shop",
  "Bomboniere",
];

export async function getProducts() {
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(raw);
}

export async function getProduct(id) {
  const products = await getProducts();
  return products.find((p) => p.id === id) || null;
}

async function writeProducts(products) {
  await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), "utf-8");
}

export async function createProduct({ name, price, category, description, image }) {
  const products = await getProducts();
  const product = {
    id: randomUUID(),
    name,
    price,
    category: category || null,
    description: description || "",
    image: image || null,
  };
  products.push(product);
  await writeProducts(products);
  return product;
}

export async function updateProduct(id, data) {
  const products = await getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    throw new Error("Produto não encontrado.");
  }
  products[index] = { ...products[index], ...data };
  await writeProducts(products);
  return products[index];
}

export async function deleteProduct(id) {
  const products = await getProducts();
  await writeProducts(products.filter((p) => p.id !== id));
}

// Salva a imagem enviada em /public/uploads (funciona em dev local; em produção na
// Vercel o filesystem é somente leitura — ver README para conectar Vercel Blob).
export async function saveUploadedImage(file) {
  if (!file || typeof file === "string" || !file.size) return null;

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const originalExt = (file.name?.split(".").pop() || "jpg")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const ext = originalExt || "jpg";
  const filename = `${randomUUID()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);
  return `/uploads/${filename}`;
}
