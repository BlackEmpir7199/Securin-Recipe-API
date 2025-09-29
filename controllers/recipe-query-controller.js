import Recipe from "../models/recipe.js";

export const recipeFetchQueryController = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const sortBy = req.query.sortBy || "rating";
    const sortOrder = req.query.sortOrder === "asc" ? 1 : -1;
    const totalRecipes = await Recipe.countDocuments();
    const totalPages = Math.ceil(totalRecipes / limit);

    const sortObj = {};
    sortObj[sortBy] = sortOrder;

    const recipes = await Recipe.find().sort(sortObj).skip(skip).limit(limit);

    if (recipes) {
      res.status(200).json({
        success: true,
        currentPage: page,
        totalPages: totalPages,
        totalRecipes: totalRecipes,
        data: recipes,
      });
    } else {
      res.status(501).json({
        success: false,
        message: "Faced an error in retriving from db",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(501).json({
      success: false,
      message: "Faced an error",
    });
  }
};
export const recipeSearchQueryController = async (req, res) => {
  try {
    const {
      calories,
      minCalories,
      maxCalories,
      title,
      rating,
      cuisine,
      total_time,
    } = req.query;

    const baseFilter = {};

    const pipeline = [];

    const signFilter = (value) => {
      const val = String(value).trim();
      if (val.startsWith(">=")) {
        return { $gte: Number(val.substring(2)) };
      }
      if (val.startsWith("<=")) {
        return { $lte: Number(val.substring(2)) };
      }
      if (val.startsWith(">")) {
        return { $gt: Number(val.substring(1)) };
      }
      if (val.startsWith("<")) {
        return { $lt: Number(val.substring(1)) };
      }
      if (val.startsWith("=")) {
        return Number(val.substring(1));
      }
      return Number(val);
    };

    // if (q && q.trim() !== "") {
    //   baseFilter.$or = [
    //     { title: { $regex: q, $options: "i" } },
    //     { description: { $regex: q, $options: "i" } },
    //   ];
    // }
    if (title) {
      baseFilter.title = { $regex: title, $options: "i" };
    }
    if (cuisine) { 
      baseFilter.cuisine = { $regex: cuisine, $options: "i" };
    }
    if (rating) {
      baseFilter.rating = signFilter(rating);
    }
    if (total_time) {
      baseFilter.total_time = signFilter(total_time);
    }
    if (Object.keys(baseFilter).length > 0) {
      pipeline.push({ $match: baseFilter });
    }
    if (calories || minCalories || maxCalories) {
      pipeline.push({
        $addFields: {
          caloriesNumeric: {
            $toDouble: {
              $arrayElemAt: [{ $split: ["$nutrients.calories", " "] }, 0],
            },
          },
        },
      });
      const calorieFilter = {};
      if (minCalories || maxCalories) {
        calorieFilter.caloriesNumeric = {};
        if (minCalories) {
          calorieFilter.caloriesNumeric.$gte = Number(minCalories);
        }
        if (maxCalories) {
          calorieFilter.caloriesNumeric.$lte = Number(maxCalories);
        }
      } else if (calories) {
        const parsed = signFilter(calories);
        if (typeof parsed === "number") {
          calorieFilter.caloriesNumeric = parsed;
        } else {
          calorieFilter.caloriesNumeric = parsed;
        }
      }
      pipeline.push({ $match: calorieFilter });

      pipeline.push({
        $project: {
          caloriesNumeric: 0,
        },
      });
    }

    const recipes = await Recipe.aggregate(pipeline);

    res.status(200).json({
      success: true,
      totalResults: recipes.length,
      data: recipes,
    });
  } catch (error) {
    console.log(error);
    res.status(501).json({
      success: false,
      message: "Faced an error during search",
    });
  }
};
