import mongoose from "mongoose";

const recipeSchema = await mongoose.Schema({
  cuisine: {
    type: String,
  },
  title: {
    type: String,
  },
  rating: {
    type: Number,
    min: [1.0],
    max: [10.0],
  },
  prep_time: {
    type: Number,
  },
  cook_time: {
    type: Number,
  },
  total_time: {
    type: Number,
  },
  description: {
    type: String,
  },
  nutrients: {
    type: Object,
  },
  serves: {
    type: String,
  },
});

const Recipe = await mongoose.model("Recipe", recipeSchema);

export default Recipe;
