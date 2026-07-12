import fs from "fs";

// Load JSON
const data = JSON.parse(
  fs.readFileSync("./data/skincare_fix.json", "utf8")
);

// Escape CSV
function escapeCSV(value: any) {
  if (value === null || value === undefined) return '';
  const str = String(value);
  return `"${str.replace(/"/g, '""')}"`;
}

// Convert array ke format PostgreSQL text[]
function toPgArray(arr: string[]) {
  return `{${arr.map(v => `"${v.trim().replace(/"/g, '\\"')}"`).join(",")}}`;
}

// Convert JSON ke string
function toPgJson(obj: any) {
  return JSON.stringify(obj);
}

// Transform data sesuai schema
const rows = data.map((item: any) => ({
  id: item.id,
  category: item.category,
  brand: item.brand,
  name: item.name,
  price: item.price,
  rating: item.rating,
  image: item.image || null,
  ingredients: toPgArray(item.ingredients),
  skin: toPgJson(item.skin),
}));

// Header sesuai table
const headers = [
  "id",
  "category",
  "brand",
  "name",
  "price",
  "rating",
  "image",
  "ingredients",
  "skin",
];

// Build CSV
const csv = [
  headers.join(","),
  ...rows.map(row =>
    headers.map(h => escapeCSV(row[h])).join(",")
  ),
].join("\n");

// Save
fs.writeFileSync("output_fix.csv", csv);

console.log("CSV siap untuk PostgreSQL 🚀");