const app = getApp()

Page({
  data: {
    name: "",
    ingredients: [],
    steps: []
  },

  onNameInput(e) {
    this.setData({ name: e.detail.value })
  },

  onIngredientNameInput(e) {
    const i = e.currentTarget.dataset.index
    const ingredients = this.data.ingredients
    ingredients[i].name = e.detail.value
    this.setData({ ingredients })
  },

  onIngredientAmountInput(e) {
    const i = e.currentTarget.dataset.index
    const ingredients = this.data.ingredients
    ingredients[i].amount = e.detail.value
    this.setData({ ingredients })
  },

  onIngredientUnitInput(e) {
    const i = e.currentTarget.dataset.index
    const ingredients = this.data.ingredients
    ingredients[i].unit = e.detail.value
    this.setData({ ingredients })
  },

  onStepInput(e) {
    const i = e.currentTarget.dataset.index
    const steps = this.data.steps
    steps[i] = e.detail.value
    this.setData({ steps })
  },

  addIngredient() {
    const ingredients = [...this.data.ingredients, { name: "", amount: "", unit: "" }]
    this.setData({ ingredients })
  },

  addStep() {
    const steps = [...this.data.steps, ""]
    this.setData({ steps })
  },

  onSave() {
    const { name, ingredients, steps } = this.data
    if (!name) {
      wx.showToast({ title: '请输入菜名', icon: 'none' })
      return
    }

    const newRecipe = { name, ingredients, steps }
    app.globalData.recipes.push(newRecipe)
    app.saveRecipes()

    wx.showToast({ title: '保存成功！' })
    wx.switchTab({ url: '/pages/recipeList/recipeList' })
  }
})
