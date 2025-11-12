const express = require("express");
const Router = express.Router();

// ✅ import Sequelize model
const db = require("../models");
const Mgamego = db.mgamego; // matches model file name (mgamego.js)
 
Router.get("/getUser/:cardId", async (req, res) => {
  try {
    const { cardId } = req.params;

    const user = await Mgamego.findOne({
      where: { idno: cardId },
      attributes: ["idno","firstname", "lastname", "profile"],
    });

    if (!user) {
      return res.status(404).json({ message: "Card not found" });
    }

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = Router;
