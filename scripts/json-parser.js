import fs from "fs";
import { insertToMongoDB } from "../helpers/insert-db.js";
import mongoose from "mongoose";

await mongoose.connect("mongodb://localhost:27017/test");

async function processJSON(data) {
  try {
    const jsonData = JSON.parse(data);
    const parsedData = Object.values(jsonData);
    if (!Array.isArray(parsedData)) {
      throw new Error("Parsed data is not an array.");
    }
    const mappedJSON = parsedData.map((entry) => {
      return {
        cuisine: entry.cuisine || "Unknown",
        title: entry.title || "Untitled",
        rating: entry.rating || 1,
        prep_time: entry.prep_time || 0,
        cook_time: entry.cook_time || 0,
        total_time: entry.total_time || 0,
        description: entry.description || "No description available",
        nutrients: entry.nutrients || {},
        serves: entry.serves || "N/A",
      };
    });

    return mappedJSON;
  } catch (error) {
    console.error("Error processing JSON data:", error.message);
    return [];
  }
}

const data = fs.readFileSync("US_recipes_null.json", {
  encoding: "utf-8",
});

const result = await processJSON(data);
console.log(result);
await insertToMongoDB(result);
console.log("Json-parser Done!");
