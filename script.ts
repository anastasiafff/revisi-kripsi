import fs from "fs"
import Papa from "papaparse"

const csv = fs.readFileSync("./data/data_fix.csv", "utf8") // membaca file CSV dari path yang ditentukan

const parsed = Papa.parse(csv, { // parsing CSV menjadi format JSON
  header: true, // menganggap baris pertama sebagai header
  skipEmptyLines: true
})

const cleaned = parsed.data.map((r: any, i: number) => ({ // membersihkan dan memformat data dari CSV
  id: i + 1,
  category: r.Label?.trim(),
  brand: r.brand?.trim(),
  name: r.name?.trim(),
  price: Number(r.price),
  rating: Number(r.rank),
  ingredients: r.ingredients?.split(",") ?? [],
  skin: {
    combination: r.Combination === "1", //untuk menandai apakah produk cocok untuk kulit kombinasi
    dry: r.Dry === "1",
    normal: r.Normal === "1",
    oily: r.Oily === "1",
    sensitive: r.Sensitive === "1", //untuk menandai apakah produk cocok untuk kulit sensitif
  }
}))

fs.writeFileSync(
  "./data/skincare_fix.json", // path untuk menyimpan file JSON
  JSON.stringify(cleaned) //untuk menyimpan data yang telah dibersihkan ke dalam file JSON
)

console.log("JSON dataset generated")