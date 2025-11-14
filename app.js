App({
  onLaunch() {
    // 从缓存加载菜谱
    const recipes = wx.getStorageSync('recipes') || []
    this.globalData = { recipes }
  },

  saveRecipes() {
    wx.setStorageSync('recipes', this.globalData.recipes)
  },

  globalData: {
    recipes: []
  }
})
