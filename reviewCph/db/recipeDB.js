"use strict";
const mysql = require("mysql2");
const { randomUUID } = require("crypto");
const dotenv = require("dotenv");
dotenv.config();

function getCopenhagenTime() {
  const date = new Date();
  const offset = 2 * 60; 
  date.setMinutes(date.getMinutes() + offset - date.getTimezoneOffset());
  return date.toISOString().slice(0, 19).replace("T", " ");
}

class RecipeDatabase {
  constructor() {
    this.con = mysql.createConnection({
      host: process.env.DBHOST || "host.docker.internal",
      user: process.env.DBUSER,
      password: process.env.DBPW,
      database: process.env.DBNAME,
    });

    this.con.connect((err) => {
      if (err) {
        console.error("Recipe database connection failed:", err);
      } else {
        console.log("Connected to MySQL recipe database.");
      }
    });
  }

  // Create a new recipe
  createRecipe({ title, type, text, photos = [] }) {
    const id = randomUUID();
    const createdAt = getCopenhagenTime();
    const updatedAt = createdAt;
    const likes = 0;

    const sql = `
      INSERT INTO recipes
      (id, title, type, text, photos, createdAt, updatedAt, likes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [id, title, type, text, JSON.stringify(photos), createdAt, updatedAt, likes];

    return new Promise((resolve, reject) => {
      this.con.query(sql, params, (err) => {
        if (err) return reject(err);
        console.log(`Recipe created: ${id}`);
        resolve({ id, title, type, text, photos, createdAt, updatedAt, likes });
      });
    });
  }

  // Get all recipes
  getAllRecipes() {
    return new Promise((resolve, reject) => {
      this.con.query("SELECT * FROM recipes", (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  }

  // Get a recipe by ID
  getRecipeById(id) {
    return new Promise((resolve, reject) => {
      this.con.query("SELECT * FROM recipes WHERE id = ?", [id], (err, result) => {
        if (err) return reject(err);
        resolve(result[0] || null);
      });
    });
  }

  // Update a recipe
  updateRecipe(id, { title, type, text, photos = [] }) {
    const updatedAt = getCopenhagenTime();
    const sql = `
      UPDATE recipes
      SET title = ?, type = ?, text = ?, photos = ?, updatedAt = ?
      WHERE id = ?
    `;
    const params = [title, type, text, JSON.stringify(photos), updatedAt, id];

    return new Promise((resolve, reject) => {
      this.con.query(sql, params, (err, result) => {
        if (err) return reject(err);
        console.log(`Recipe ${id} updated. Rows affected: ${result.affectedRows}`);
        resolve(result);
      });
    });
  }

  // Delete a recipe
  deleteRecipe(id) {
    const sql = "DELETE FROM recipes WHERE id = ?";
    return new Promise((resolve, reject) => {
      this.con.query(sql, [id], (err, result) => {
        if (err) return reject(err);
        console.log(`Recipe ${id} deleted. Rows affected: ${result.affectedRows}`);
        resolve(result);
      });
    });
  }
}

module.exports = RecipeDatabase;
