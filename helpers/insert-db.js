import Recipe from "../models/recipe.js";

export const insertToMongoDB = async (data) => {
    try {
    await Recipe.insertMany(data);
    console.log("Insert to DB was Successfull....");
  } catch (err) {
    console.log(err);
    console.log("Insert to DB was Failed.. " + err);
  }
};
