<template>
  <div class="history-container">
    <div class="history-header">
      <h1>成长档案</h1>
      <p class="subtitle">记录你的魅力评估和情景模拟经历</p>
    </div>

    <!-- 魅力评估结果卡片 -->
    <div class="result-section">
      <h2>魅力评估记录</h2>
      <el-card v-if="assessmentResult" class="result-card assessment-card">
        <div class="result-header">
          <div class="charm-type-badge">{{ assessmentResult.charmType.name }}</div>
          <div class="result-date">{{ formatDate(assessmentResult.timestamp) }}</div>
        </div>

        <div class="result-content">
          <h3>你的魅力类型</h3>
          <p class="description">{{ assessmentResult.charmType.description }}</p>

          <div class="strengths-section">
            <h4>你的优势</h4>
            <ul>
              <li v-for="(strength, index) in assessmentResult.charmType.strengths" :key="index">
                {{ strength }}
              </li>
            </ul>
          </div>
        </div>
      </el-card>

      <div v-else class="empty-state">
        <el-icon size="60" color="#ccc"><Document /></el-icon>
        <p>暂无魅力评估记录</p>
        <el-button type="primary" @click="$router.push('/assessment')">开始评估</el-button>
      </div>
    </div>

    <!-- 情景模拟结果卡片 -->
    <div class="result-section">
      <h2>情景模拟记录</h2>
      <div v-if="scenarioResults.length > 0" class="scenario-results-list">
        <el-card
          v-for="(result, index) in scenarioResults"
          :key="index"
          class="result-card scenario-card"
        >
          <div class="result-header">
            <div class="scenario-title">{{ result.scenarioTitle }}</div>
            <div class="result-status" :class="{ 'success': result.success }">
              {{ result.success ? '成功' : '未成功' }}
            </div>
          </div>

          <div class="result-content">
            <div class="result-metrics">
              <div class="metric-item">
                <span class="metric-label">最终好感度</span>
                <span class="metric-value">{{ result.finalFavorability }}</span>
              </div>
              <div class="metric-item">
                <span class="metric-label">完成时间</span>
                <span class="metric-value">{{ formatDate(result.timestamp) }}</span>
              </div>
            </div>

            <div class="feedback-section">
              <h4>反馈</h4>
              <p class="feedback-text">{{ result.feedback }}</p>
            </div>

            <div v-if="result.improvementTips.length > 0" class="improvement-section">
              <h4>改进建议</h4>
              <ul class="improvement-tips">
                <li v-for="(tip, tipIndex) in result.improvementTips" :key="tipIndex">
                  {{ tip }}
                </li>
              </ul>
            </div>
          </div>
        </el-card>
      </div>

      <div v-else class="empty-state">
        <el-icon size="60" color="#ccc"><Message /></el-icon>
        <p>暂无情景模拟记录</p>
        <el-button type="primary" @click="$router.push('/scenario/coffee-shop-meeting')">开始情景模拟</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Document, Message } from '@element-plus/icons-vue'; // 使用 Message 替代 Chat
import type { CharmType } from '../data/assessmentData';
import type { ScenarioResult } from '../data/scenarioData';
import { scenarios } from '../data/scenarioData';

// 定义本地存储中评估结果的类型
interface AssessmentResult {
  charmType: CharmType;
  timestamp: string; // 存储时间戳
}

// 定义扩展的情景结果类型（包含时间戳和情景标题）
interface ExtendedScenarioResult extends ScenarioResult {
  timestamp: string; // 存储时间戳
  scenarioTitle: string; // 情景标题
}

const assessmentResult = ref<AssessmentResult | null>(null);
const scenarioResults = ref<ExtendedScenarioResult[]>([]);

// 从localStorage中读取数据
const loadData = () => {
  try {
    // 读取魅力评估结果
    const savedAssessmentResult = localStorage.getItem('assessmentResult');
    if (savedAssessmentResult) {
      const parsedResult = JSON.parse(savedAssessmentResult);
      // 添加时间戳（如果没有的话）
      if (!parsedResult.timestamp) {
        parsedResult.timestamp = new Date().toISOString();
        localStorage.setItem('assessmentResult', JSON.stringify(parsedResult));
      }
      assessmentResult.value = parsedResult;
    }

    // 读取情景模拟结果
    const savedScenarioResults = localStorage.getItem('scenarioResults');
    if (savedScenarioResults) {
      const parsedResults = JSON.parse(savedScenarioResults);
      // 扩展结果，添加情景标题和时间戳
      const extendedResults = parsedResults.map((result: ScenarioResult & { timestamp?: string }) => {
        const scenario = scenarios.find(s => s.id === result.scenarioId);
        return {
          ...result,
          timestamp: result.timestamp || new Date().toISOString(),
          scenarioTitle: scenario ? scenario.title : '未知情景'
        };
      });
      // 按时间顺序排序（最新的在前）
      scenarioResults.value = extendedResults.sort((a: ExtendedScenarioResult, b: ExtendedScenarioResult) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
    }
  } catch (error) {
    console.error('读取本地存储数据失败:', error);
  }
};

// 格式化日期显示
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// 页面挂载时读取数据
onMounted(() => {
  loadData();
});
</script>

<style scoped lang="scss">
.history-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  animation: fadeIn 0.6s ease;
}

.history-header {
  text-align: center;
  margin-bottom: 3rem;

  h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 800;
  }

  .subtitle {
    font-size: 1.2rem;
    color: var(--text-light);
  }
}

.result-section {
  margin-bottom: 4rem;

  h2 {
    font-size: 2rem;
    margin-bottom: 2rem;
    color: var(--text-color);
    font-weight: 700;
    display: flex;
    align-items: center;

    &::before {
      content: '';
      display: inline-block;
      width: 5px;
      height: 28px;
      background: linear-gradient(to bottom, var(--primary-color), var(--secondary-color));
      margin-right: 1.2rem;
      border-radius: 2px;
    }
  }
}

.result-card {
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  margin-bottom: 2rem;
  border: 1px solid rgba(0, 0, 0, 0.03);
  transition: var(--transition);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 35px rgba(50, 50, 93, 0.1), 0 5px 15px rgba(0, 0, 0, 0.07);
  }
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.charm-type-badge {
  padding: 0.6rem 1.5rem;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color), var(--accent-color));
  color: white;
  font-size: 1.4rem;
  font-weight: 700;
  border-radius: 50px;
  box-shadow: 0 5px 15px rgba(92, 108, 255, 0.2);
}

.scenario-title {
  font-size: 1.4rem;
  color: var(--text-color);
  font-weight: 700;
}

.result-status {
  padding: 0.4rem 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  border-radius: 20px;
  background-color: rgba(239, 83, 80, 0.1);
  color: #ef5350;

  &.success {
    background-color: rgba(67, 160, 71, 0.1);
    color: #43a047;
  }
}

.result-date {
  font-size: 0.9rem;
  color: var(--text-light);
}

.result-content {
  padding: 0;

  h3 {
    font-size: 1.6rem;
    margin-bottom: 1.2rem;
    color: var(--text-color);
    font-weight: 700;
  }

  h4 {
    font-size: 1.2rem;
    margin-bottom: 1rem;
    color: var(--text-color);
    font-weight: 600;
  }
}

.description {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-light);
  margin-bottom: 2rem;
}

.strengths-section ul {
  padding-left: 0;
  list-style: none;

  li {
    font-size: 1.1rem;
    margin-bottom: 0.8rem;
    color: var(--text-light);
    padding-left: 1.8rem;
    position: relative;

    &::before {
      content: '✓';
      color: var(--primary-color);
      font-size: 1.2rem;
      font-weight: 700;
      position: absolute;
      left: 0;
      top: -0.1rem;
    }
  }
}

.result-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background-color: rgba(92, 108, 255, 0.03);
  border-radius: 12px;
}

.metric-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  .metric-label {
    font-size: 0.95rem;
    color: var(--text-light);
    margin-bottom: 0.5rem;
  }

  .metric-value {
    font-size: 1.5rem;
    color: var(--primary-color);
    font-weight: 700;
  }
}

.feedback-section .feedback-text {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-light);
  padding: 1rem;
  background-color: rgba(69, 202, 255, 0.05);
  border-radius: 8px;
  border-left: 4px solid var(--secondary-color);
}

.improvement-section .improvement-tips {
  padding-left: 0;
  list-style: none;

  li {
    font-size: 1.1rem;
    margin-bottom: 0.8rem;
    color: var(--text-light);
    padding: 0.8rem 1rem;
    background-color: rgba(92, 108, 255, 0.05);
    border-radius: 8px;
    border-left: 3px solid var(--primary-color);
    transition: var(--transition);

    &:hover {
      background-color: rgba(92, 108, 255, 0.08);
      transform: translateX(5px);
    }
  }
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background-color: var(--card-background);
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  border: 1px dashed rgba(0, 0, 0, 0.1);

  p {
    font-size: 1.2rem;
    color: var(--text-light);
    margin: 1.5rem 0 2rem;
  }

  .el-button {
    padding: 0.8rem 2rem;
    font-size: 1.1rem;
    border-radius: 50px;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .history-container {
    padding: 1rem;
  }

  .history-header h1 {
    font-size: 2.2rem;
  }

  .result-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .result-metrics {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .empty-state {
    padding: 2rem 1rem;
  }
}
</style>
