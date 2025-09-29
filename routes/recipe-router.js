import express from "express";
import {
  recipeFetchQueryController,
  recipeSearchQueryController,
} from "../controllers/recipe-query-controller.js";
const router = express.Router();

router.get("/", recipeFetchQueryController);
router.get("/search", recipeSearchQueryController);

export default router;
