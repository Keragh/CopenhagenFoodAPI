"use strict";
const express = require("express");
const router = express.Router();
const recipeController = require("../controllers/recipeController");
const basicAuth = require('../../misc/auth');

router.get("/", recipeController.getAll);
router.get("/:id", recipeController.getById);
router.post("/", basicAuth, recipeController.create);
router.put("/:id", basicAuth, recipeController.update);
router.delete("/:id", basicAuth, recipeController.delete);

module.exports = router;
