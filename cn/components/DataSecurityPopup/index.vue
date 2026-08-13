<!--
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2024-12-19
 * @Description: 数据安全弹窗组件
-->
<script setup>
const isVisible = ref(true);

const closePopup = () => {
  isVisible.value = false;
};
</script>

<template>
  <Transition name="fade">
    <div v-if="isVisible" class="data-security-popup">
      <div class="popup-content">
        <button class="close-btn" @click="closePopup">关闭</button>
        <div class="popup-text">
          <p class="title">致每一位关注数据安全的您：</p>
          <p>在盛视科技，我们深知您数据的敏感与重要。</p>
          <p class="subtitle">因此我们郑重承诺：</p>
          <p><strong>您的数据，您的领地：</strong>我们的产品、信息化系统等，<br/>只在您的私有局域网环境运行。它不连接外部互联网，<br/>从根源上保障您数据的私密与安全。</p>
          <p><strong>技术，为美好而生：</strong>我们致力于用技术赋能智慧生活<br/>与社会发展，并郑重声明，我们的技术将始终服务于<br/>民生福祉。</p>
          <p><strong>让我们携手，用安全的技术，创造更美好的未来。</strong></p>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.data-security-popup {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 9999;
  max-width: 400px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  border: 2px solid #e5e5e5;
  overflow: hidden;
}

.popup-content {
  position: relative;
  padding: 20px;
  padding-top: 40px;
}

.close-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  color: #999;
  font-size: 14px;
  cursor: pointer;
  padding: 5px 10px;
  transition: color 0.3s;

  &:hover {
    color: #333;
  }
}

.popup-text {
  font-size: 14px;
  line-height: 1.8;
  color: #333;

  p {
    margin: 10px 0;
  }

  .title {
    font-size: 16px;
    font-weight: 600;
    color: red;
    margin-bottom: 15px;
  }

  .subtitle {
    font-weight: 600;
    margin-top: 15px;
    margin-bottom: 10px;
  }

  strong {
    color: red;
    font-weight: 600;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

// 响应式设计
@media (max-width: 768px) {
  .data-security-popup {
    right: 10px;
    bottom: 10px;
    max-width: calc(100vw - 20px);
  }

  .popup-content {
    padding: 15px;
    padding-top: 35px;
  }

  .popup-text {
    font-size: 13px;
  }
}
</style>

