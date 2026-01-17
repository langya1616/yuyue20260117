Component({
  data: {
    width: 0,
    height: 0
  },

  lifetimes: {
    attached() {
      this.initCanvas();
    }
  },

  methods: {
    async initCanvas() {
      const query = this.createSelectorQuery();
      query.select('#goldBgCanvas')
        .fields({ node: true, size: true })
        .exec((res) => {
          const canvas = res[0].node;
          const ctx = canvas.getContext('2d');

          const dpr = wx.getSystemInfoSync().pixelRatio;
          canvas.width = res[0].width * dpr;
          canvas.height = res[0].height * dpr;
          ctx.scale(dpr, dpr);

          // 设置画布大小
          this.setData({
            width: res[0].width,
            height: res[0].height
          });

          // 开始绘制
          this.drawBackground(ctx, res[0].width, res[0].height);
        });
    },

    drawBackground(ctx, width, height) {
      // 1. 绘制深黑底色
      const bgGradient = ctx.createRadialGradient(
        width / 2, height / 2, 0,
        width / 2, height / 2, Math.hypot(width, height) / 2
      );
      bgGradient.addColorStop(0, '#0C0C0C'); // 中心稍亮
      bgGradient.addColorStop(1, '#000000'); // 四周纯黑
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      // 2. 绘制噪波/流动效果 (核心高级感来源)
      this.drawFlowNoise(ctx, width, height);
    },

    drawFlowNoise(ctx, width, height) {
      // 这里模拟一种“金色光晕”的流动感
      const centerX = width / 2;
      const centerY = height / 2;
      const maxRadius = Math.max(width, height);

      // 创建一个径向渐变的“光斑”
      const glow = ctx.createRadialGradient(
        centerX, centerY * 0.8, 0,
        centerX, centerY, maxRadius * 0.6
      );
      
      // 黑金渐变：从透明到金色再到透明
      glow.addColorStop(0, 'rgba(212, 175, 55, 0.05)');
      glow.addColorStop(0.5, 'rgba(212, 175, 55, 0.02)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0.5)');

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 3. 随机绘制一些微小的金色粒子 (模拟酒液中的悬浮物)
      const particleCount = 50;
      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const radius = Math.random() * 2 + 0.5; // 0.5 - 2.5 像素

        // 金色粒子
        const particleGradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        particleGradient.addColorStop(0, '#FFF8DC');
        particleGradient.addColorStop(1, '#D4AF37');

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = particleGradient;
        ctx.fill();
      }
    }
  }
});