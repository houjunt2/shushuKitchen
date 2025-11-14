Page({
  data: {
    recipes: [],
    filteredRecipes: []
  },

  onShow() {
    const recipes = wx.getStorageSync('recipes') || []
    this.setData({ recipes, filteredRecipes: recipes })
  },

  onSearch(e) {
    const keyword = e.detail.value.toLowerCase()
    const filtered = this.data.recipes.filter(r => r.name.toLowerCase().includes(keyword))
    this.setData({ filteredRecipes: filtered })
  },

  editRecipe(e) {
    const index = e.currentTarget.dataset.index
    wx.navigateTo({
      url: `/pages/editRecipe/editRecipe?index=${index}`
    })
  },

  clearRecipes() {
    wx.showModal({
      title: '确认删除',
      content: '确定要删除所有菜谱吗？',
      success: res => {
        if (res.confirm) {
          wx.removeStorageSync('recipes')
          this.setData({ recipes: [], filteredRecipes: [] })
        }
      }
    })
  }
})
