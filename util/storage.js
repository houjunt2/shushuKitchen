function getRecipes() {
  return wx.getStorageSync('recipes') || []
}

function saveRecipe(recipe) {
  const recipes = getRecipes()
  recipes.push(recipe)
  wx.setStorageSync('recipes', recipes)
}

function deleteRecipe(index) {
  const recipes = getRecipes()
  recipes.splice(index, 1)
  wx.setStorageSync('recipes', recipes)
}

function updateRecipe(index, newRecipe) {
  const recipes = getRecipes()
  recipes[index] = newRecipe
  wx.setStorageSync('recipes', recipes)
}

module.exports = {
  getRecipes,
  saveRecipe,
  deleteRecipe,
  updateRecipe
}
