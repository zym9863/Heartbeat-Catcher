<template>
  <div class="home-container">
    <div class="hero-section">
      <h1 class="app-title">心动捕手</h1>
      <p class="app-subtitle">发现你的魅力类型，提升你的社交技巧</p>
      
      <div class="action-buttons">
        <el-button type="primary" size="large" @click="goToAssessment" class="action-button">
          开始魅力评估
        </el-button>
        <el-button type="success" size="large" @click="goToScenarios" class="action-button">
          情景互动练习
        </el-button>
      </div>
    </div>
    
    <div class="features-section">
      <div class="feature-card">
        <div class="feature-icon">🔍</div>
        <h3>发现你的魅力类型</h3>
        <p>通过科学的评估问卷，了解你的魅力特质和风格</p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">💪</div>
        <h3>提升社交技能</h3>
        <p>获取针对性的建议和练习，强化你的优势，改善你的弱点</p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">🎭</div>
        <h3>情景模拟练习</h3>
        <p>在真实场景中练习你的社交技巧，获得即时反馈</p>
      </div>
    </div>
    
    <div class="about-section">
      <h2>关于心动捕手</h2>
      <p>心动捕手是一款帮助你发现和提升个人魅力的应用。通过科学的评估和互动练习，你将了解自己的魅力类型，掌握有效的社交技巧，在各种场合中展现最佳的自己。</p>
      <p>无论你是想在约会中更有吸引力，还是希望在社交场合中更加自信，心动捕手都能为你提供个性化的指导和练习。</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const goToAssessment = () => {
  router.push('/assessment');
};

const goToScenarios = () => {
  // 暂时先导航到第一个情景
  router.push('/scenario/coffee-shop-meeting');
};
</script>

<style scoped lang="scss">
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.hero-section {
  text-align: center;
  padding: 5rem 1.5rem;
  margin-bottom: 4rem;
  background: radial-gradient(circle at top right, rgba(92, 108, 255, 0.1), rgba(69, 202, 255, 0.05)),
              linear-gradient(135deg, rgba(255, 101, 132, 0.1) 0%, rgba(92, 108, 255, 0.1) 100%);
  border-radius: var(--border-radius);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='rgba(92, 108, 255, 0.05)' fill-rule='evenodd'/%3E%3C/svg%3E");
    opacity: 0.5;
  }
}

.app-title {
  font-size: 4.2rem;
  margin-bottom: 1.2rem;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color), var(--accent-color));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 800;
  letter-spacing: -1px;
  position: relative;
  animation: fadeInUp 0.8s ease;
}

.app-subtitle {
  font-size: 1.6rem;
  color: var(--text-light);
  margin-bottom: 3rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.4;
  animation: fadeInUp 0.8s ease 0.2s both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 2rem;
  animation: fadeInUp 0.8s ease 0.4s both;
}

.action-button {
  padding: 1rem 2.5rem;
  font-size: 1.1rem;
  border-radius: 50px;
  font-weight: 600;
  letter-spacing: 0.5px;
  position: relative;
  overflow: hidden;
  transition: var(--transition);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 7px 14px rgba(50, 50, 93, 0.1), 0 3px 6px rgba(0, 0, 0, 0.08);
  }
  
  &:active {
    transform: translateY(1px);
  }
}

.features-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2.5rem;
  margin: 0 auto 5rem;
  max-width: 1400px;
  padding: 0 1rem;
}

.feature-card {
  background-color: var(--card-background);
  border-radius: var(--border-radius);
  padding: 2.5rem 2rem;
  box-shadow: var(--box-shadow);
  text-align: center;
  transition: var(--transition);
  border: 1px solid rgba(0, 0, 0, 0.03);
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(50, 50, 93, 0.1), 0 5px 15px rgba(0, 0, 0, 0.07);
    
    .feature-icon {
      transform: scale(1.1) rotate(5deg);
      background-position: right center;
    }
  }

  h3 {
    color: var(--text-color);
    font-size: 1.4rem;
    margin: 1rem 0;
    font-weight: 600;
  }

  p {
    color: var(--text-light);
    line-height: 1.6;
  }
}

.feature-icon {
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  display: inline-block;
  transition: var(--transition);
  background: linear-gradient(to right, var(--primary-color), var(--secondary-color));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% auto;
}

.about-section {
  background-color: var(--card-background);
  padding: 4rem;
  border-radius: var(--border-radius);
  margin: 4rem auto;
  max-width: 1000px;
  box-shadow: var(--box-shadow);
  border: 1px solid rgba(0, 0, 0, 0.03);
  
  h2 {
    margin-bottom: 2rem;
    color: var(--text-color);
    font-size: 2rem;
    font-weight: 700;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    display: inline-block;
  }
  
  p {
    font-size: 1.15rem;
    line-height: 1.8;
    color: var(--text-light);
    margin-bottom: 1.5rem;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
}

@media (max-width: 768px) {
  .home-container {
    padding: 1rem;
  }

  .hero-section {
    padding: 3rem 1rem;
  }

  .app-title {
    font-size: 3rem;
  }

  .app-subtitle {
    font-size: 1.3rem;
  }

  .action-buttons {
    flex-direction: column;
    padding: 0 1rem;
  }

  .about-section {
    padding: 2rem;
    
    h2 {
      font-size: 1.8rem;
    }
  }
}
</style>
