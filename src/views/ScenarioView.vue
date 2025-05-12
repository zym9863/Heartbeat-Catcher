<template>
  <div class="scenario-container">
    <div class="scenario-header">
      <h1>{{ scenario.title }}</h1>
      <p class="scenario-description">{{ scenario.description }}</p>
      
      <div class="favorability-meter">
        <div class="favorability-label">好感度</div>
        <el-progress 
          :percentage="favorabilityPercentage" 
          :format="formatFavorability"
          :stroke-width="20"
          :color="favorabilityColor"
        />
      </div>
    </div>
    
    <div class="dialog-container">
      <div class="dialog-card">
        <div class="character-info">
          <div class="character-name">{{ currentNode.character }}</div>
          <div v-if="currentNode.mood" class="character-mood">心情: {{ currentNode.mood }}</div>
        </div>
        
        <div class="dialog-content">
          <p>{{ currentNode.text }}</p>
        </div>
        
        <div v-if="currentNode.options && currentNode.options.length > 0" class="options-container">
          <div 
            v-for="option in currentNode.options" 
            :key="option.id"
            class="option-item"
            @click="selectOption(option)"
          >
            <div class="option-text">{{ option.text }}</div>
          </div>
        </div>
        
        <div v-if="selectedOption" class="feedback-container">
          <div class="feedback-header">反馈</div>
          <div class="feedback-content">
            <p>{{ selectedOption.feedback }}</p>
            <div class="favorability-change" :class="favorabilityChangeClass">
              {{ formatFavorabilityChange(selectedOption.favorabilityChange) }}
            </div>
          </div>
          <el-button type="primary" @click="proceedToNextNode">继续</el-button>
        </div>
      </div>
    </div>
    
    <div class="scenario-tips">
      <h3>情景提示</h3>
      <ul>
        <li v-for="(tip, index) in scenario.tips" :key="index">{{ tip }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { scenarios, calculateScenarioResult } from '../data/scenarioData';
import type { DialogOption, DialogNode, Scenario } from '../data/scenarioData';

const router = useRouter();
const route = useRoute();

const scenario = ref<Scenario>({
  id: '',
  title: '',
  description: '',
  difficulty: 1,
  targetCharmTypes: [],
  initialFavorability: 0,
  successThreshold: 0,
  dialogNodes: [],
  tips: []
});

const currentNodeId = ref(1); // 默认从第一个节点开始
const currentFavorability = ref(0);
const selectedOption = ref<DialogOption | null>(null);
const selectedOptions = ref<number[]>([]); // 记录所有选择的选项ID

// 计算当前对话节点
const currentNode = computed(() => {
  const node = scenario.value.dialogNodes.find(node => node.id === currentNodeId.value);
  return node || {
    id: 0,
    character: '',
    text: '对话已结束',
    options: []
  };
});

// 计算好感度百分比
const favorabilityPercentage = computed(() => {
  const max = 100; // 最大好感度设为100
  return Math.min(Math.round((currentFavorability.value / max) * 100), 100);
});

// 好感度颜色
const favorabilityColor = computed(() => {
  if (currentFavorability.value < 30) {
    return '#f56c6c'; // 红色
  } else if (currentFavorability.value < 60) {
    return '#e6a23c'; // 黄色
  } else {
    return '#67c23a'; // 绿色
  }
});

// 好感度变化样式
const favorabilityChangeClass = computed(() => {
  if (!selectedOption.value) return '';
  return selectedOption.value.favorabilityChange > 0 ? 'positive' : 
         selectedOption.value.favorabilityChange < 0 ? 'negative' : 'neutral';
});

// 格式化好感度显示
const formatFavorability = (percentage: number) => {
  return `${currentFavorability.value}`;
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

// 选择选项
const selectOption = (option: DialogOption) => {
  selectedOption.value = option;
  // 更新好感度
  currentFavorability.value += option.favorabilityChange;
  // 确保好感度不小于0
  currentFavorability.value = Math.max(0, currentFavorability.value);
  // 记录选择
  selectedOptions.value.push(option.id);
};

// 进入下一个对话节点
const proceedToNextNode = () => {
  if (!selectedOption.value) return;
  
  if (selectedOption.value.nextNodeId) {
    // 进入下一个节点
    currentNodeId.value = selectedOption.value.nextNodeId;
    selectedOption.value = null;
  } else {
    // 对话结束，计算结果
    const result = calculateScenarioResult(scenario.value.id, selectedOptions.value);
    // 保存结果
    localStorage.setItem('scenarioResult', JSON.stringify(result));
    // 导航到结果页面
    router.push(`/scenario-result/${scenario.value.id}`);
  }
};

onMounted(() => {
  const scenarioId = route.params.scenarioId as string;
  const foundScenario = scenarios.find(s => s.id === scenarioId);
  
  if (foundScenario) {
    scenario.value = foundScenario;
    currentFavorability.value = foundScenario.initialFavorability;
  } else {
    // 如果找不到情景，返回首页
    router.push('/');
  }
});
</script>

<style scoped lang="scss">
.scenario-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
  animation: fadeIn 0.5s ease;
}

.scenario-header {
  margin-bottom: 3rem;
  
  h1 {
    font-size: 3rem;
    margin-bottom: 0.8rem;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 800;
    text-align: center;
    animation: fadeInDown 0.8s ease;
  }
  
  .scenario-description {
    font-size: 1.3rem;
    color: var(--text-light);
    margin-bottom: 2rem;
    text-align: center;
    line-height: 1.6;
    max-width: 800px;
    margin-left: auto;
    margin-right: auto;
    animation: fadeIn 0.8s ease 0.2s both;
  }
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

.favorability-meter {
  background: linear-gradient(45deg, rgba(92, 108, 255, 0.05), rgba(69, 202, 255, 0.05));
  padding: 1.5rem;
  border-radius: var(--border-radius);
  margin-bottom: 3rem;
  border: 1px solid rgba(92, 108, 255, 0.1);
  box-shadow: var(--box-shadow);
  animation: scaleIn 0.6s ease 0.4s both;
  
  .favorability-label {
    font-size: 1.1rem;
    color: var(--text-color);
    margin-bottom: 0.8rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    
    &::before {
      content: '❤️';
      margin-right: 0.5rem;
      font-size: 1.2rem;
    }
  }
  
  :deep(.el-progress-bar__outer) {
    border-radius: 10px;
    background-color: rgba(92, 108, 255, 0.1);
  }
  
  :deep(.el-progress-bar__inner) {
    border-radius: 10px;
    transition: width 0.6s ease;
  }
  
  :deep(.el-progress__text) {
    color: var(--text-color);
    font-weight: 600;
    font-size: 1rem !important;
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.dialog-container {
  margin-bottom: 3rem;
  perspective: 1000px;
}

.dialog-card {
  background-color: var(--card-background);
  border-radius: var(--border-radius);
  padding: 3rem;
  box-shadow: var(--box-shadow);
  border: 1px solid rgba(0, 0, 0, 0.03);
  animation: dialogCard 0.6s ease;
  transform-origin: center;
}

@keyframes dialogCard {
  from {
    opacity: 0;
    transform: translateY(20px) rotateX(-5deg);
  }
  to {
    opacity: 1;
    transform: translateY(0) rotateX(0);
  }
}

.character-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  
  .character-name {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text-color);
    padding: 0.5rem 1.2rem;
    background: linear-gradient(45deg, rgba(92, 108, 255, 0.1), rgba(69, 202, 255, 0.1));
    border-radius: 30px;
    border: 1px solid rgba(92, 108, 255, 0.2);
  }
  
  .character-mood {
    font-size: 1rem;
    color: var(--text-light);
    background: rgba(92, 108, 255, 0.05);
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-weight: 500;
    display: flex;
    align-items: center;
    
    &::before {
      content: '😊';
      margin-right: 0.5rem;
    }
  }
}

.dialog-content {
  font-size: 1.3rem;
  line-height: 1.7;
  color: var(--text-color);
  margin-bottom: 2.5rem;
  padding: 2rem;
  background: linear-gradient(45deg, rgba(92, 108, 255, 0.03), rgba(69, 202, 255, 0.03));
  border-radius: var(--border-radius);
  border-left: 4px solid var(--primary-color);
  position: relative;
  
  &::before {
    content: '"';
    position: absolute;
    top: 1rem;
    left: 1rem;
    font-size: 3rem;
    color: var(--primary-color);
    opacity: 0.2;
    font-family: serif;
  }
  
  p {
    position: relative;
    z-index: 1;
  }
}

.options-container {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.option-item {
  padding: 1.5rem;
  border-radius: var(--border-radius);
  border: 2px solid rgba(0, 0, 0, 0.04);
  cursor: pointer;
  transition: var(--transition);
  position: relative;
  overflow: hidden;
  background: var(--card-background);
  
  &:hover {
    border-color: rgba(92, 108, 255, 0.3);
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(92, 108, 255, 0.1);
    
    &::before {
      transform: translateX(0);
      opacity: 0.1;
    }
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
    opacity: 0;
    transform: translateX(-100%);
    transition: all 0.6s ease;
  }
  
  .option-text {
    font-size: 1.15rem;
    color: var(--text-color);
    line-height: 1.6;
    position: relative;
    z-index: 1;
  }
}

.feedback-container {
  margin-top: 2.5rem;
  padding: 2rem;
  background: linear-gradient(45deg, rgba(92, 108, 255, 0.05), rgba(69, 202, 255, 0.05));
  border-radius: var(--border-radius);
  border: 1px solid rgba(92, 108, 255, 0.1);
  animation: slideUp 0.6s ease;
  
  .feedback-header {
    font-size: 1.3rem;
    font-weight: 700;
    color: var(--text-color);
    margin-bottom: 1.2rem;
    display: flex;
    align-items: center;
    
    &::before {
      content: '💭';
      margin-right: 0.8rem;
    }
  }
  
  .feedback-content {
    margin-bottom: 2rem;
    
    p {
      font-size: 1.15rem;
      line-height: 1.7;
      color: var(--text-light);
      margin-bottom: 1.2rem;
    }
  }
  
  .favorability-change {
    display: inline-flex;
    align-items: center;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-weight: 600;
    font-size: 1.1rem;
    transition: var(--transition);
    animation: fadeIn 0.4s ease;
    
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
  
  .el-button {
    margin-top: 1.5rem;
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

.scenario-tips {
  background: var(--card-background);
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  border: 1px solid rgba(0, 0, 0, 0.03);
  animation: fadeIn 0.6s ease 0.8s both;
  
  h3 {
    font-size: 1.4rem;
    color: var(--text-color);
    margin-bottom: 1.5rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    
    &::before {
      content: '💡';
      margin-right: 0.8rem;
    }
  }
  
  ul {
    padding-left: 0;
    list-style: none;
    
    li {
      font-size: 1.1rem;
      color: var(--text-light);
      margin-bottom: 1rem;
      line-height: 1.6;
      padding-left: 2rem;
      position: relative;
      
      &::before {
        content: '•';
        color: var(--primary-color);
        font-size: 1.5rem;
        position: absolute;
        left: 0.5rem;
        top: -0.2rem;
      }
      
      &:last-child {
        margin-bottom: 0;
      }
    }
  }
}

@media (max-width: 768px) {
  .scenario-container {
    padding: 1rem;
  }
  
  .scenario-header {
    h1 {
      font-size: 2.2rem;
    }
    
    .scenario-description {
      font-size: 1.1rem;
    }
  }
  
  .dialog-card {
    padding: 1.5rem;
  }
  
  .character-info {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  
  .dialog-content {
    font-size: 1.1rem;
    padding: 1.5rem;
  }
  
  .option-item {
    padding: 1.2rem;
  }
  
  .feedback-container {
    padding: 1.5rem;
  }
  
  .scenario-tips {
    padding: 1.5rem;
  }
}
</style>
