const BASE_URL = 'https://your-nodejs-server.com';

function request(url, method, data) {
  return wx.request({
    url: BASE_URL + url,
    method: method,
    data: data,
    header: { 'content-type': 'application/json' }
  })
}

module.exports = { request };