"use strict";
const express = require("express");
const ReviewController = require("../controllers/reviewController");
const router = express.Router();
const basicAuth = require('../../misc/auth');

router.get("/", (req, res) => ReviewController.getAll(req, res));
router.get("/:id", (req, res) => ReviewController.getById(req, res));
router.post("/", basicAuth, (req, res) => ReviewController.create(req, res));
router.put("/:id", basicAuth, (req, res) => ReviewController.update(req, res));
router.delete("/:id", basicAuth, (req, res) => ReviewController.delete(req, res));

module.exports = router;
