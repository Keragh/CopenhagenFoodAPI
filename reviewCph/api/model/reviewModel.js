"use strict";
const { randomUUID } = require("crypto");

class Review {
  constructor({ placeId, placeName, type, title, text, rating, photos = [] }) {
    this.id = randomUUID();
    this.placeId = placeId;   
    this.title = title;    
    this.placeName = placeName;              
    this.type = type || null;
    this.text = text;
    this.rating = rating;
    this.photos = photos;
    this.createdAt = new Date();
    this.updatedAt = new Date();
    this.likes = 0;
  }
}

module.exports = Review;
