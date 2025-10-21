"use strict";
const ReviewDatabase = require("../../db/reviewDB");
const reviewDB = new ReviewDatabase();

class ReviewController {
  async getAll(req, res) {
    try {
      const reviews = await reviewDB.getAllReviews();
      res.json(reviews);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error fetching reviews" });
    }
  }

  async getById(req, res) {
    try {
      const review = await reviewDB.getReviewById(req.params.id);
      if (!review) return res.status(404).json({ message: "Review not found" });
      res.json(review);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error fetching review" });
    }
  }

  async create(req, res) {
    try {
      const review = await reviewDB.createReview(req.body);
      res.status(201).json(review);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error creating review" });
    }
  }

  async update(req, res) {
    try {
      const result = await reviewDB.updateReview(req.params.id, req.body);
      res.json({ message: "Review updated", result });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error updating review" });
    }
  }

  async delete(req, res) {
    try {
      const result = await reviewDB.deleteReview(req.params.id);
      res.json({ message: "Review deleted", result });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error deleting review" });
    }
  }
}

module.exports = new ReviewController();