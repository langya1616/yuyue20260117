Page({
  data: {
    title: '首页'
  },
  onLoad() {
    console.log('Index page loaded');
  },
  // 跳转到预约页面
  goToBooking() {
    wx.navigateTo({
      url: '/pages/booking/booking',
      fail: (err) => {
        console.error('跳转失败：', err);
      }
    })
  }
})