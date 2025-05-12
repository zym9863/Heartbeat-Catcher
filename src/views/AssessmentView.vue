<template>
  <div class="assessment-container">
    <div class="assessment-header">
      <h1>魅力类型评估</h1>
      <p>回答以下问题，发现你的魅力类型</p>
      <div class="progress-bar">
        <el-progress 
          :percentage="progressPercentage" 
          :format="format"
          :stroke-width="20"
          color="#ff6b6b"
        />
      </div>
    </div>
    
    <div class="question-card" v-if="!assessmentCompleted">
      <h2 class="question-text">{{ currentQuestion.question }}</h2>
      
      <div class="options-container">
        <div 
          v-for="option in currentQuestion.options" 
          :key="option.text"
          class="option-item"
          :class="{ 'selected': selectedOption === option }"
          @click="selectOption(option)"
        >
          <div class="option-content">
            <div class="option-text">{{ option.text }}</div>
          </div>
        </div>
      </div>
      
      <div class="navigation-buttons">
        <el-button 
          v-if="currentQuestionIndex > 0" 
          @click="previousQuestion"
          icon="el-icon-arrow-left"
        >
          上一题
        </el-button>
        <el-button 
          type="primary" 
          @click="nextQuestion"
          :disabled="!selectedOption"
        >
          {{ isLastQuestion ? '完成评估' : '下一题' }}
        </el-button>
      </div>
    </div>
    
    <div class="loading-results" v-if="assessmentCompleted && !result">
      <el-icon class="loading-icon"><Loading /></el-icon>
      <p>正在分析你的魅力类型...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { assessmentQuestions, charmTypes } from '../data/assessmentData';
import { Loading } from '@element-plus/icons-vue';

interface Option {
  text: string;
  value: number;
  type: string[];
}

interface Answer {
  questionId: number;
  selectedOption: Option;
}

const router = useRouter();
const currentQuestionIndex = ref(0);
const selectedOption = ref<Option | null>(null);
const answers = ref<Answer[]>([]);
const assessmentCompleted = ref(false);
const result = ref(null);

// 计算当前问题
const currentQuestion = computed(() => {
  return assessmentQuestions[currentQuestionIndex.value];
});

// 计算是否为最后一个问题
const isLastQuestion = computed(() => {
  return currentQuestionIndex.value === assessmentQuestions.length - 1;
});

// 计算进度百分比
const progressPercentage = computed(() => {
  return Math.round(((currentQuestionIndex.value + 1) / assessmentQuestions.length) * 100);
});

// 格式化进度条文本
const format = (percentage: number) => {
  return `${currentQuestionIndex.value + 1}/${assessmentQuestions.length}`;
};

// 选择选项
const selectOption = (option: Option) => {
  selectedOption.value = option;
};

// 下一个问题
const nextQuestion = () => {
  if (!selectedOption.value) return;
  
  // 保存当前答案
  const existingAnswerIndex = answers.value.findIndex(a => a.questionId === currentQuestion.value.id);
  
  if (existingAnswerIndex >= 0) {
    // 更新已有答案
    answers.value[existingAnswerIndex].selectedOption = selectedOption.value;
  } else {
    // 添加新答案
    answers.value.push({
      questionId: currentQuestion.value.id,
      selectedOption: selectedOption.value
    });
  }
  
  if (isLastQuestion.value) {
    // 完成评估
    completeAssessment();
  } else {
    // 前进到下一题
    currentQuestionIndex.value++;
    // 检查下一题是否已有答案
    const nextQuestionAnswer = answers.value.find(a => a.questionId === assessmentQuestions[currentQuestionIndex.value].id);
    selectedOption.value = nextQuestionAnswer ? nextQuestionAnswer.selectedOption : null;
  }
};

// 上一个问题
const previousQuestion = () => {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--;
    // 恢复之前的答案
    const previousAnswer = answers.value.find(a => a.questionId === currentQuestion.value.id);
    selectedOption.value = previousAnswer ? previousAnswer.selectedOption : null;
  }
};

// 完成评估并计算结果
const completeAssessment = () => {
  assessmentCompleted.value = true;
  
  // 模拟计算结果的延迟
  setTimeout(() => {
    const result = calculateResult();
    // 将结果保存到本地存储
    localStorage.setItem('assessmentResult', JSON.stringify(result));
    // 导航到结果页面
    router.push(`/result/${result.charmType.id}`);
  }, 1500);
};

// 计算评估结果
const calculateResult = () => {
  // 统计各类型的分数
  const typeScores: Record<string, number> = {};
  let totalValue = 0;
  
  // 计算每个类型的总分
  answers.value.forEach(answer => {
    totalValue += answer.selectedOption.value;
    
    answer.selectedOption.type.forEach(type => {
      if (!typeScores[type]) {
        typeScores[type] = 0;
      }
      typeScores[type] += answer.selectedOption.value;
    });
  });
  
  // 找出得分最高的类型
  let highestType = '';
  let highestScore = 0;
  
  for (const [type, score] of Object.entries(typeScores)) {
    if (score > highestScore) {
      highestScore = score;
      highestType = type;
    }
  }
  
  // 根据类型特征映射到魅力类型
  let charmTypeId = '';
  
  if (['confident', 'direct', 'leader'].includes(highestType)) {
    charmTypeId = 'confident-charmer';
  } else if (['empathetic', 'caring', 'attentive'].includes(highestType)) {
    charmTypeId = 'empathetic-connector';
  } else if (['intellectual', 'creative', 'deep'].includes(highestType)) {
    charmTypeId = 'intellectual-stimulator';
  } else if (['authentic', 'genuine'].includes(highestType)) {
    charmTypeId = 'authentic-presence';
  } else if (['humorous', 'energetic', 'playful'].includes(highestType)) {
    charmTypeId = 'playful-energizer';
  } else {
    // 默认类型
    charmTypeId = 'authentic-presence';
  }
  
  const charmType = charmTypes.find(type => type.id === charmTypeId)!;
  
  return {
    charmType,
    typeScores,
    totalValue,
    answers: answers.value
  };
};

// 检查是否有保存的答案
onMounted(() => {
  const savedAnswers = localStorage.getItem('assessmentAnswers');
  if (savedAnswers) {
    answers.value = JSON.parse(savedAnswers);
    // 如果有保存的答案，恢复当前问题的选择
    const currentAnswer = answers.value.find(a => a.questionId === currentQuestion.value.id);
    if (currentAnswer) {
      selectedOption.value = currentAnswer.selectedOption;
    }
  }
});
</script>

<style scoped lang="scss">
.assessment-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  animation: fadeIn 0.5s ease;
}

.assessment-header {
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 2.8rem;
    margin-bottom: 0.8rem;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 700;
  }
  
  p {
    font-size: 1.3rem;
    color: var(--text-light);
    margin-bottom: 2rem;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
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

.progress-bar {
  margin-bottom: 3rem;
  
  :deep(.el-progress-bar__outer) {
    border-radius: 10px;
    background-color: rgba(92, 108, 255, 0.1);
  }
  
  :deep(.el-progress-bar__inner) {
    border-radius: 10px;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    transition: width 0.3s ease;
  }
  
  :deep(.el-progress__text) {
    color: var(--text-light);
    font-size: 0.95rem !important;
    font-weight: 500;
  }
}

.question-card {
  background-color: var(--card-background);
  border-radius: var(--border-radius);
  padding: 3rem;
  box-shadow: var(--box-shadow);
  margin-bottom: 2rem;
  border: 1px solid rgba(0, 0, 0, 0.03);
  animation: slideUp 0.5s ease;
}

.question-text {
  font-size: 1.8rem;
  margin-bottom: 2.5rem;
  color: var(--text-color);
  text-align: center;
  font-weight: 600;
  line-height: 1.4;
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

.options-container {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  margin-bottom: 2.5rem;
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
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  }
  
  &.selected {
    background: linear-gradient(45deg, rgba(92, 108, 255, 0.08), rgba(69, 202, 255, 0.08));
    border-color: var(--primary-color);
    box-shadow: 0 5px 20px rgba(92, 108, 255, 0.15);
    
    .option-text {
      color: var(--primary-color);
      font-weight: 500;
    }
  }
}

.option-content {
  display: flex;
  align-items: center;
  position: relative;
  z-index: 1;
}

.option-text {
  font-size: 1.15rem;
  color: var(--text-color);
  transition: var(--transition);
  line-height: 1.5;
}

.navigation-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 3rem;
  gap: 1rem;
  
  .el-button {
    padding: 12px 24px;
    font-size: 1.1rem;
    border-radius: 50px;
    transition: var(--transition);
    
    &:not(:disabled):hover {
      transform: translateY(-2px);
      box-shadow: 0 7px 14px rgba(50, 50, 93, 0.1), 0 3px 6px rgba(0, 0, 0, 0.08);
    }
    
    &:not(:disabled):active {
      transform: translateY(1px);
    }
  }
}

.loading-results {
  text-align: center;
  padding: 6rem 2rem;
  background: var(--card-background);
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  border: 1px solid rgba(0, 0, 0, 0.03);
  animation: fadeIn 0.5s ease;
  
  .loading-icon {
    font-size: 3.5rem;
    color: var(--primary-color);
    margin-bottom: 1.5rem;
    animation: spin 1.5s linear infinite;
    display: inline-block;
  }
  
  p {
    font-size: 1.3rem;
    color: var(--text-light);
    font-weight: 500;
  }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@media (max-width: 768px) {
  .assessment-container {
    padding: 1rem;
  }
  
  .assessment-header {
    h1 {
      font-size: 2.2rem;
    }
    
    p {
      font-size: 1.1rem;
    }
  }
  
  .question-card {
    padding: 2rem 1.5rem;
  }
  
  .question-text {
    font-size: 1.5rem;
  }
  
  .option-item {
    padding: 1.2rem;
  }
  
  .navigation-buttons {
    flex-direction: column-reverse;
    
    .el-button {
      width: 100%;
    }
  }
}
</style>
