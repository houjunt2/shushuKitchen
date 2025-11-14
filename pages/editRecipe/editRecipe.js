const app = getApp()

Page({
  data: {
    recipes: []
  },

  onShow() {
    this.setData({
      recipes: app.globalData.recipes
    })
  }
})