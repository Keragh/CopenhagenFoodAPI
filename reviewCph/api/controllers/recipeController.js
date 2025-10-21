"use strict";
const RecipeDatabase = require("../../db/recipeDB");
const recipeDB = new RecipeDatabase();

class RecipeController {
  async getAll(_req, res) {
    try {
      const recipes = await recipeDB.getAllRecipes();
      res.json(recipes);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error fetching recipes" });
    }
  }

  async getById(req, res) {
    try {
      const recipe = await recipeDB.getRecipeById(req.params.id);
      if (!recipe) return res.status(404).json({ message: "Recipe not found" });
      res.json(recipe);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error fetching recipe" });
    }
  }

  async create(req, res) {
    try {
      const recipe = await recipeDB.createRecipe(req.body);
      res.status(201).json(recipe);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error creating recipe" });
    }
  }

  async update(req, res) {
    try {
      const result = await recipeDB.updateRecipe(req.params.id, req.body);
      res.json({ message: "Recipe updated", result });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error updating recipe" });
    }
  }

  async delete(req, res) {
    try {
      const result = await recipeDB.deleteRecipe(req.params.id);
      res.json({ message: "Recipe deleted", result });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error deleting recipe" });
    }
  }
}

module.exports = new RecipeController();
