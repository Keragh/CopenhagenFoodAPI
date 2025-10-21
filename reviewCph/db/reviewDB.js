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

class ReviewDatabase {
  constructor() {
    this.con = mysql.createConnection({
      host: process.env.DBHOST || "host.docker.internal",
      user: process.env.DBUSER,
      password: process.env.DBPW,
      database: process.env.DBNAME,
    });

    this.con.connect((err) => {
      if (err) console.error("Database connection failed:", err);
      else console.log("Connected to MySQL database.");
    });
  }

  // Create a new review
  createReview({ place, type, title, text, rating, photos = [] }) {
    const id = randomUUID();
    const createdAt = getCopenhagenTime();
    const updatedAt = createdAt;
    const likes = 0;

    const sql = `
      INSERT INTO reviews
    (id, place, type, text, rating, photos, createdAt, updatedAt, likes, title)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const params = [
      id,
      place,
     type,
     text,
     rating,
     JSON.stringify(photos),
     createdAt,
     updatedAt,
     likes,
     title
  ];



    return new Promise((resolve, reject) => {
      this.con.query(sql, params, (err) => {
        if (err) return reject(err);
        console.log(`Review created: ${id}`);
        resolve({ id, place, type, title, text, rating, photos, createdAt, updatedAt, likes });
      });
    });
  }

  // Get all reviews
  getAllReviews() {
    return new Promise((resolve, reject) => {
      this.con.query("SELECT * FROM reviews", (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  }

  // Get review by ID
  getReviewById(id) {
    return new Promise((resolve, reject) => {
      this.con.query("SELECT * FROM reviews WHERE id = ?", [id], (err, result) => {
        if (err) return reject(err);
        resolve(result[0] || null);
      });
    });
  }

  // Update a review
  updateReview(id, { place, type, title, text, rating, photos = [] }) {
    const updatedAt = getCopenhagenTime();
    const sql = `
      UPDATE reviews
      SET place = ?, type = ?, text = ?, rating = ?, photos = ?, updatedAt = ?, title = ?
      WHERE id = ?
    `;
    const params = [place, type, text, rating, JSON.stringify(photos), updatedAt, title, id];


    return new Promise((resolve, reject) => {
      this.con.query(sql, params, (err, result) => {
        if (err) return reject(err);
        console.log(`Review ${id} updated. Rows affected: ${result.affectedRows}`);
        resolve(result);
      });
    });
  }

  // Delete a review
  deleteReview(id) {
    const sql = "DELETE FROM reviews WHERE id = ?";
    return new Promise((resolve, reject) => {
      this.con.query(sql, [id], (err, result) => {
        if (err) return reject(err);
        console.log(`Review ${id} deleted. Rows affected: ${result.affectedRows}`);
        resolve(result);
      });
    });
  }
}

module.exports = ReviewDatabase;
