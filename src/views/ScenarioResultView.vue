<template>
  <div class="result-container">
    <div class="result-header">
      <h1>情景互动结果</h1>
      <div class="scenario-title">{{ scenario?.title }}</div>
      
      <div class="result-status" :class="{ 'success': result.success, 'failure': !result.success }">
        {{ result.success ? '成功' : '需要改进' }}
      </div>
    </div>
    
    <div class="result-card">
      <div class="result-section favorability-section">
        <h2>最终好感度</h2>
        <div class="favorability-display">
          <div class="favorability-value">{{ result.finalFavorability }}</div>
          <el-progress 
            :percentage="favorabilityPercentage" 
            :stroke-width="20"
            :color="favorabilityColor"
          />
          <div class="threshold-indicator">
            <span>成功阈值: {{ scenario?.successThreshold }}</span>
          </div>
        </div>
      </div>
      
      <div class="result-section feedback-section">
        <h2>互动反馈</h2>
        <p>{{ result.feedback }}</p>
      </div>
      
      <div class="result-section tips-section">
        <h2>改进建议</h2>
        <div class="tips-list">
          <div 
            v-for="(tip, index) in result.improvementTips" 
            :key="index"
            class="tip-item"
          >
            <div class="tip-number">{{ index + 1 }}</div>
            <div class="tip-content">{{ tip }}</div>
          </div>
        </div>
      </div>
      
      <div class="result-section choices-section">
        <h2>你的选择回顾</h2>
        <div class="choices-timeline">
          <div 
            v-for="(optionId, index) in result.selectedOptions" 
            :key="index"
            class="choice-item"
          >
            <div class="choice-number">{{ index + 1 }}</div>
            <div class="choice-content">
              <div class="choice-text">{{ getOptionText(optionId) }}</div>
              <div class="choice-impact" :class="getImpactClass(optionId)">
                {{ formatFavorabilityChange(getOptionFavorabilityChange(optionId)) }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="action-buttons">
      <el-button type="primary" @click="retryScenario">重新尝试</el-button>
      <el-button type="success" @click="tryAnotherScenario">尝试其他情景</el-button>
      <el-button @click="goToHome">返回首页</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { scenarios } from '../data/scenarioData';
import type { ScenarioResult, DialogOption } from '../data/scenarioData';

const router = useRouter();
const route = useRoute();

const result = ref<ScenarioResult>({
  scenarioId: '',
  finalFavorability: 0,
  success: false,
  selectedOptions: [],
  feedback: '',
  improvementTips: []
});

const scenario = computed(() => {
  return scenarios.find(s => s.id === result.value.scenarioId);
});

// 计算好感度百分比
const favorabilityPercentage = computed(() => {
  if (!scenario.value) return 0;
  const max = 100; // 最大好感度设为100
  return Math.min(Math.round((result.value.finalFavorability / max) * 100), 100);
});

// 好感度颜色
const favorabilityColor = computed(() => {
  if (result.value.finalFavorability < 30) {
    return '#f56c6c'; // 红色
  } else if (result.value.finalFavorability < 60) {
    return '#e6a23c'; // 黄色
  } else {
    return '#67c23a'; // 绿色
  }
});

// 获取选项文本
const getOptionText = (optionId: number): string => {
  if (!scenario.value) return '';
  
  for (const node of scenario.value.dialogNodes) {
    const option = node.options.find(o => o.id === optionId);
    if (option) {
      return option.text;
    }
  }
  
  return '未知选项';
};

// 获取选项好感度变化
const getOptionFavorabilityChange = (optionId: number): number => {
  if (!scenario.value) return 0;
  
  for (const node of scenario.value.dialogNodes) {
    const option = node.options.find(o => o.id === optionId);
    if (option) {
      return option.favorabilityChange;
    }
  }
  
  return 0;
};

// 获取选项影响样式
const getImpactClass = (optionId: number): string => {
  const change = getOptionFavorabilityChange(optionId);
  return change > 0 ? 'positive' : change < 0 ? 'negative' : 'neutral';
};

// 格式化好感度变化
const formatFavorabilityChange = (change: number) => {
  if (change > 0) {
    return `+${change} 好感度`;
  } else if (change < 0) {
    return `${change} 好感度`;
  } else {
    return `无变化`;
  }
};

// 重新尝试当前情景
const retryScenario = () => {
  router.push(`/scenario/${result.value.scenarioId}`);
};

// 尝试其他情景
const tryAnotherScenario = () => {
  // 这里可以导航到情景选择页面
  // 暂时简单地导航到另一个情景
  const currentScenarioId = result.value.scenarioId;
  const otherScenario = scenarios.find(s => s.id !== currentScenarioId);
  
  if (otherScenario) {
    router.push(`/scenario/${otherScenario.id}`);
  } else {
    router.push('/');
  }
};

// 返回首页
const goToHome = () => {
  router.push('/');
};

onMounted(() => {
  // 从本地存储获取结果
  const savedResult = localStorage.getItem('scenarioResult');
  
  if (savedResult) {
    result.value = JSON.parse(savedResult);
  } else {
    // 如果没有保存的结果，返回首页
    router.push('/');
  }
});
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
  animation: fadeInDown 0.8s ease;
  
  h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 800;
  }
  
  .scenario-title {
    font-size: 1.6rem;
    color: var(--text-light);
    margin-bottom: 1.5rem;
    font-weight: 500;
  }
}

.result-status {
  display: inline-flex;
  align-items: center;
  padding: 0.8rem 2rem;
  font-size: 1.4rem;
  font-weight: 700;
  border-radius: 50px;
  margin: 1rem 0 2rem;
  animation: scaleIn 0.6s ease 0.4s both;
  
  &.success {
    background: linear-gradient(135deg, rgba(72, 187, 120, 0.1), rgba(104, 211, 145, 0.1));
    color: #48bb78;
    border: 2px solid rgba(72, 187, 120, 0.2);
    
    &::before {
      content: '🎉';
      margin-right: 0.8rem;
    }
  }
  
  &.failure {
    background: linear-gradient(135deg, rgba(245, 101, 101, 0.1), rgba(229, 62, 62, 0.1));
    color: #f56565;
    border: 2px solid rgba(245, 101, 101, 0.2);
    
    &::before {
      content: '💪';
      margin-right: 0.8rem;
    }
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

.favorability-display {
  position: relative;
  margin: 2rem 0;
  background: linear-gradient(45deg, rgba(92, 108, 255, 0.05), rgba(69, 202, 255, 0.05));
  padding: 2rem;
  border-radius: var(--border-radius);
  border: 1px solid rgba(92, 108, 255, 0.1);
}

.favorability-value {
  font-size: 3.2rem;
  font-weight: 800;
  color: var(--primary-color);
  margin-bottom: 1.5rem;
  text-align: center;
  text-shadow: 2px 2px 4px rgba(92, 108, 255, 0.1);
}

.threshold-indicator {
  margin-top: 1rem;
  text-align: center;
  font-size: 1rem;
  color: var(--text-light);
  font-weight: 500;
  background: rgba(92, 108, 255, 0.05);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  display: inline-block;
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

.choices-timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 0 1rem;
  
  &::before {
    content: '';
    position: absolute;
    left: 2.25rem;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(to bottom, var(--primary-color), var(--secondary-color));
    opacity: 0.2;
  }
}

.choice-item {
  display: flex;
  align-items: flex-start;
  padding: 1.5rem;
  border-radius: var(--border-radius);
  background: var(--card-background);
  box-shadow: var(--box-shadow);
  border: 1px solid rgba(0, 0, 0, 0.03);
  transition: var(--transition);
  position: relative;
  
  &:hover {
    transform: translateX(5px);
  }
}

.choice-number {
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
  position: relative;
  z-index: 1;
}

.choice-content {
  flex: 1;
}

.choice-text {
  font-size: 1.15rem;
  color: var(--text-color);
  margin-bottom: 0.8rem;
  line-height: 1.6;
}

.choice-impact {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 1rem;
  transition: var(--transition);
  
  &.positive {
    background-color: rgba(72, 187, 120, 0.1);
    color: #48bb78;
    border: 1px solid rgba(72, 187, 120, 0.2);
    
    &::before {
      content: '⬆️';
      margin-right: 0.5rem;
    }
  }
  
  &.negative {
    background-color: rgba(245, 101, 101, 0.1);
    color: #f56565;
    border: 1px solid rgba(245, 101, 101, 0.2);
    
    &::before {
      content: '⬇️';
      margin-right: 0.5rem;
    }
  }
  
  &.neutral {
    background-color: rgba(113, 128, 150, 0.1);
    color: #718096;
    border: 1px solid rgba(113, 128, 150, 0.2);
    
    &::before {
      content: '➡️';
      margin-right: 0.5rem;
    }
  }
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
    
    .scenario-title {
      font-size: 1.3rem;
    }
  }
  
  .result-card {
    padding: 1.5rem;
  }
  
  .result-section {
    h2 {
      font-size: 1.6rem;
    }
  }
  
  .favorability-value {
    font-size: 2.5rem;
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
