// pages/booking/booking.js
Page({
  data: {
    formData: {
      date: '',
      timeRange: '',
      name: '',
      phone: '',
      remark: '' // <-- 新增 remark 字段
    },
    timeRanges: ['午餐 11:00-14:00', '晚餐 17:00-21:00', '深夜场 21:00-02:00']
  },

  // ... 其他事件 (onDateChange, onNameInput 等)

  // 备注输入事件
  onRemarkInput(e) {
    this.setData({
      'formData.remark': e.detail.value
    });
  },

  // 提交函数
  handleSubmit() {
    console.log('提交的预约信息：', this.data.formData);
    // 这里跳转到成功页或发送请求
    wx.navigateTo({
      url: '/pages/success/success'
    });
  }
});