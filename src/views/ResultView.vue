<template>
  <div class="result-container">
    <div class="result-header">
      <h1>你的魅力类型</h1>
      <div class="charm-type-badge">{{ charmType.name }}</div>
    </div>
    
    <div class="result-card">
      <div class="result-section description-section">
        <h2>类型描述</h2>
        <p>{{ charmType.description }}</p>
      </div>
      
      <div class="result-section strengths-section">
        <h2>你的优势</h2>
        <ul>
          <li v-for="(strength, index) in charmType.strengths" :key="index">
            {{ strength }}
          </li>
        </ul>
      </div>
      
      <div class="result-section weaknesses-section">
        <h2>需要注意的方面</h2>
        <ul>
          <li v-for="(weakness, index) in charmType.weaknesses" :key="index">
            {{ weakness }}
          </li>
        </ul>
      </div>
      
      <div class="result-section tips-section">
        <h2>提升建议</h2>
        <div class="tips-list">
          <div 
            v-for="(tip, index) in charmType.improvementTips" 
            :key="index"
            class="tip-item"
          >
            <div class="tip-number">{{ index + 1 }}</div>
            <div class="tip-content">{{ tip }}</div>
          </div>
        </div>
      </div>
      
      <div class="result-section tasks-section">
        <h2>实践任务</h2>
        <div class="tasks-list">
          <div 
            v-for="(task, index) in charmType.tasks" 
            :key="index"
            class="task-card"
          >
            <div class="task-header">
              <h3>{{ task.title }}</h3>
              <div class="difficulty-indicator">
                <span>难度:</span>
                <div class="difficulty-dots">
                  <span 
                    v-for="n in 5" 
                    :key="n"
                    class="difficulty-dot"
                    :class="{ 'active': n <= task.difficulty }"
                  ></span>
                </div>
              </div>
            </div>
            <p class="task-description">{{ task.description }}</p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="action-buttons">
      <el-button type="primary" @click="goToScenario">开始情景练习</el-button>
      <el-button @click="goToHome">返回首页</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { charmTypes } from '../data/assessmentData';
import type { CharmType } from '../data/assessmentData';

const router = useRouter();
const route = useRoute();
const charmType = ref<CharmType>({
  id: '',
  name: '',
  description: '',
  strengths: [],
  weaknesses: [],
  improvementTips: [],
  tasks: []
});

onMounted(() => {
  const resultId = route.params.resultId as string;
  
  // 从本地存储获取结果或使用路由参数查找
  const savedResult = localStorage.getItem('assessmentResult');
  
  if (savedResult) {
    const parsedResult = JSON.parse(savedResult);
    charmType.value = parsedResult.charmType;
  } else {
    // 如果没有保存的结果，根据ID查找
    const foundType = charmTypes.find(type => type.id === resultId);
    if (foundType) {
      charmType.value = foundType;
    } else {
      // 如果找不到，重定向到评估页面
      router.push('/assessment');
    }
  }
});

const goToScenario = () => {
  // 根据魅力类型选择合适的情景
  // 这里简单地导航到第一个情景
  router.push('/scenario/coffee-shop-meeting');
};

const goToHome = () => {
  router.push('/');
};
</script>

<style scoped lang="scss">
.result-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
  animation: fadeIn 0.6s ease;
}

.result-header {
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 3rem;
    margin-bottom: 1.5rem;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 800;
    animation: fadeInDown 0.8s ease;
  }
}

.charm-type-badge {
  display: inline-block;
  padding: 0.8rem 2rem;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color), var(--accent-color));
  color: white;
  font-size: 1.8rem;
  font-weight: 700;
  border-radius: 50px;
  margin-bottom: 1.5rem;
  box-shadow: 0 10px 25px rgba(92, 108, 255, 0.25);
  animation: scaleIn 0.6s ease 0.3s both;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.result-card {
  background-color: var(--card-background);
  border-radius: var(--border-radius);
  padding: 3rem;
  box-shadow: var(--box-shadow);
  margin-bottom: 3rem;
  border: 1px solid rgba(0, 0, 0, 0.03);
  animation: slideUp 0.8s ease;
}

.result-section {
  margin-bottom: 3.5rem;
  animation: fadeIn 0.6s ease;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  h2 {
    font-size: 2rem;
    margin-bottom: 1.8rem;
    color: var(--text-color);
    font-weight: 700;
    display: flex;
    align-items: center;
    
    &::before {
      content: '';
      display: inline-block;
      width: 4px;
      height: 24px;
      background: linear-gradient(to bottom, var(--primary-color), var(--secondary-color));
      margin-right: 1rem;
      border-radius: 2px;
    }
  }
  
  p {
    font-size: 1.15rem;
    line-height: 1.8;
    color: var(--text-light);
  }
  
  ul {
    padding-left: 0;
    list-style: none;
    
    li {
      font-size: 1.15rem;
      margin-bottom: 1rem;
      color: var(--text-light);
      padding-left: 2rem;
      position: relative;
      
      &::before {
        content: '•';
        color: var(--primary-color);
        font-size: 1.5rem;
        position: absolute;
        left: 0;
        top: -0.2rem;
      }
    }
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.tips-list {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.tip-item {
  display: flex;
  align-items: flex-start;
  background: linear-gradient(45deg, rgba(92, 108, 255, 0.05), rgba(69, 202, 255, 0.05));
  padding: 1.5rem;
  border-radius: var(--border-radius);
  border: 1px solid rgba(92, 108, 255, 0.1);
  transition: var(--transition);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(92, 108, 255, 0.1);
  }
}

.tip-number {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: white;
  border-radius: 50%;
  font-weight: 600;
  margin-right: 1.2rem;
  flex-shrink: 0;
  font-size: 1.1rem;
  box-shadow: 0 4px 10px rgba(92, 108, 255, 0.2);
}

.tip-content {
  font-size: 1.15rem;
  color: var(--text-color);
  line-height: 1.6;
}

.tasks-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
}

.task-card {
  background-color: var(--card-background);
  border-radius: var(--border-radius);
  padding: 2rem;
  box-shadow: var(--box-shadow);
  border: 1px solid rgba(0, 0, 0, 0.03);
  transition: var(--transition);
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 35px rgba(50, 50, 93, 0.1), 0 5px 15px rgba(0, 0, 0, 0.07);
  }
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  
  h3 {
    font-size: 1.4rem;
    color: var(--text-color);
    margin: 0;
    font-weight: 600;
    line-height: 1.4;
  }
}

.difficulty-indicator {
  display: flex;
  align-items: center;
  font-size: 0.95rem;
  color: var(--text-light);
  background: rgba(92, 108, 255, 0.05);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  
  span {
    margin-right: 0.8rem;
    font-weight: 500;
  }
}

.difficulty-dots {
  display: flex;
  gap: 4px;
}

.difficulty-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: rgba(92, 108, 255, 0.1);
  transition: var(--transition);
  
  &.active {
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  }
}

.task-description {
  font-size: 1.1rem;
  color: var(--text-light);
  line-height: 1.6;
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 3rem;
  animation: fadeIn 0.6s ease 1s both;
  
  .el-button {
    padding: 12px 30px;
    font-size: 1.1rem;
    border-radius: 50px;
    font-weight: 600;
    transition: var(--transition);
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 7px 14px rgba(50, 50, 93, 0.1), 0 3px 6px rgba(0, 0, 0, 0.08);
    }
    
    &:active {
      transform: translateY(1px);
    }
  }
}

@media (max-width: 768px) {
  .result-container {
    padding: 1rem;
  }
  
  .result-header {
    h1 {
      font-size: 2.2rem;
    }
  }
  
  .charm-type-badge {
    font-size: 1.4rem;
    padding: 0.6rem 1.5rem;
  }
  
  .result-card {
    padding: 1.5rem;
  }
  
  .result-section {
    margin-bottom: 2.5rem;
    
    h2 {
      font-size: 1.6rem;
      margin-bottom: 1.2rem;
    }
  }
  
  .task-card {
    padding: 1.5rem;
  }
  
  .task-header {
    flex-direction: column;
    gap: 1rem;
    
    h3 {
      font-size: 1.3rem;
    }
  }
  
  .action-buttons {
    flex-direction: column;
    padding: 0 1rem;
    
    .el-button {
      width: 100%;
    }
  }
}
</style>
