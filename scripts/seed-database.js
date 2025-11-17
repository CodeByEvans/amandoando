const mongoose = require("mongoose")

// You would run this script to populate your database with initial categories and sample products
const categories = [
  {
    name: "Cuadernos",
    slug: "cuadernos",
    description: "Cuadernos y diarios para tu vida espiritual",
    tags: ["Diarios de oración", "Cuadernos de línea", "Cuadernos de organización"],
  },
  {
    name: "Marcapáginas",
    slug: "marcapaginas",
    description: "Marcapáginas inspiradores para tu lectura",
    tags: [],
  },
  {
    name: "Pegatinas",
    slug: "pegatinas",
    description: "Pegatinas con mensajes de fe y esperanza",
    tags: ["Pack pegatinas", "pegatinas waterproof"],
  },
  {
    name: "Regalos",
    slug: "regalos",
    description: "Regalos especiales para compartir tu fe",
    tags: ["Cajas de regalo", "tarjetas de felicitación"],
  },
]

const sampleProducts = [
  {
    name: "Diario de Oración Floral",
    description: "Un hermoso diario para registrar tus oraciones diarias con diseño floral inspirador.",
    price: 15.99,
    stock: 25,
    category: "cuadernos",
    tags: ["Diarios de oración"],
    images: ["/floral-prayer-journal.png"],
    slug: "diario-oracion-floral",
  },
  {
    name: "Cuaderno de Líneas Bendiciones",
    description: "Cuaderno de líneas con versículos bíblicos para tus notas diarias.",
    price: 12.99,
    stock: 18,
    category: "cuadernos",
    tags: ["Cuadernos de línea"],
    images: ["/lined-notebook-blessings.png"],
    slug: "cuaderno-lineas-bendiciones",
  },
  {
    name: "Marcapáginas Inspiradores",
    description: "Set de marcapáginas con versículos bíblicos y diseños inspiradores.",
    price: 3.99,
    stock: 50,
    category: "marcapaginas",
    tags: [],
    images: ["/inspirational-bookmarks.png"],
    slug: "marcapaginas-inspiradores",
  },
  {
    name: "Pack Pegatinas Fe",
    description: "Colección de pegatinas con mensajes de fe y esperanza.",
    price: 8.99,
    stock: 30,
    category: "pegatinas",
    tags: ["Pack pegatinas"],
    images: ["/faith-stickers.png"],
    slug: "pack-pegatinas-fe",
  },
]

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI)

    // Import models
    const Category = require("../lib/models/Category").default
    const Product = require("../lib/models/Product").default

    // Clear existing data
    await Category.deleteMany({})
    await Product.deleteMany({})

    // Insert categories
    await Category.insertMany(categories)
    console.log("Categories seeded successfully")

    // Insert products
    await Product.insertMany(sampleProducts)
    console.log("Products seeded successfully")

    console.log("Database seeded successfully!")
    process.exit(0)
  } catch (error) {
    console.error("Error seeding database:", error)
    process.exit(1)
  }
}

// Run the seed function
seedDatabase()
