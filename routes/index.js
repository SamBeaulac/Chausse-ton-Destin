const express = require("express");
const router = express.Router();
const products = require("../data/products");

// On exporte une fonction qui reçoit 'io' et retourne le routeur configuré
module.exports = function (io) {
  router.get("/", (req, res) => {
    res.render("index");
  });

  router.get("/:gender", (req, res) => {
    const gender = req.params.gender;
    
    // Vérifier que le gender est valide
    if (gender !== "femme" && gender !== "homme") {
      return res.status(404).render("404");
    }

    const category = req.query.category || "all";
    
    let filtered = products.filter(p => p.gender === gender);
    
    if (category !== "all") {
      filtered = filtered.filter(p => p.category === category);
    }

    const categories = [
      { value: "all", label: "Tous" },
      { value: "entraînement", label: "Entraînement" },
      { value: "randonnée", label: "Randonnée" },
      { value: "urbain", label: "Urbain" },
      { value: "sport", label: "Sport" },
      { value: "tennis", label: "Tennis" }
    ];

    res.render("products", {
      gender,
      products: filtered,
      categories,
      activeCategory: category
    });
  });

  router.get("/produit/:id", (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    
    if (!product) {
      return res.status(404).render("404");
    }

    const relatedProducts = products
      .filter(p => p.gender === product.gender && p.id !== product.id)
      .slice(0, 3);

    res.render("product-detail", {
      product,
      relatedProducts
    });
  });

  // Vous pouvez utiliser 'io' ici si vous avez besoin d'émettre des événements
  io.on("connection", (socket) => {
    // console.log("Un utilisateur est connecté dans l'index");
  });

  return router;
};
