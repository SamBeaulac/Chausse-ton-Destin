const express = require("express");
const router = express.Router();

// On exporte une fonction qui reçoit 'io' et retourne le routeur configuré
module.exports = function (io) {
  router.get("/", (req, res) => {
    // Notez qu'on a enlevé "pages/" car Express pointe déjà sur le dossier "pages"
    res.render("index");
  });

  // Vous pouvez utiliser 'io' ici si vous avez besoin d'émettre des événements
  io.on("connection", (socket) => {
    // console.log("Un utilisateur est connecté dans l'index");
  });

  return router;
};
