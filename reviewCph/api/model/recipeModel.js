"use strict";
const { randomUUID } = require("crypto");

class Recipe {
  constructor({ type, title, text, photos = [] }) {
    this.id = randomUUID();                        
    this.type = type || null;       
    this.title = title; 
    this.text = text;                          
    this.photos = photos;             
    this.createdAt = new Date();     
    this.updatedAt = new Date();  
    this.likes = 0;                     
  }
}

module.exports = Recipe;