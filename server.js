// create a robust backend API with endpoint POST /api/recipes to add title ingredients instructions cookTime tags, GET /api/recipes to get all recipes, PUT /api/recipes/:id to put ingredients instructions cookTime tags by id, DELETE /api/recipes/:id to delete recipe by id.
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());
let recipes = [];

// POST /api/recipes to add a new recipe
app.post('/api/recipes', (req, res) => {
    const { title, ingredients, instructions, cookTime, tags } = req.body;
    const newRecipe = {
        id: uuidv4(),
        title,
        ingredients,
        instructions,
        cookTime,
        tags
    };
    recipes.push(newRecipe);
    res.status(201).json(newRecipe);
});

// GET /api/recipes to get all recipes
app.get('/api/recipes', (req, res) => {
    res.status(200).json(recipes);
});

// PUT /api/recipes/:id to update a recipe by id
app.put('/api/recipes/:id', (req, res) => {
    const { id } = req.params;
    const { ingredients, instructions, cookTime, tags } = req.body;
    const recipeIndex = recipes.findIndex(recipe => recipe.id === id);
    if (recipeIndex === -1) {
        return res.status(404).json({ message: 'Recipe not found' });
    }
    recipes[recipeIndex] = {
        ...recipes[recipeIndex],
        ingredients,
        instructions,
        cookTime,
        tags
    };
    res.status(200).json(recipes[recipeIndex]);
});

// DELETE /api/recipes/:id to delete a recipe by id
app.delete('/api/recipes/:id', (req, res) => {
    const { id } = req.params;
    const recipeIndex = recipes.findIndex(recipe => recipe.id === id);
    if (recipeIndex === -1) {
        return res.status(404).json({ message: 'Recipe not found' });
    }
    recipes.splice(recipeIndex, 1);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
});

module.exports = app;