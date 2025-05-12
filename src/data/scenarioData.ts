// 情景模拟数据模型

// 对话选项接口
export interface DialogOption {
  id: number;
  text: string;
  favorabilityChange: number; // 好感度变化值
  nextNodeId?: number; // 下一个对话节点ID，如果没有则为对话结束
  traits: string[]; // 体现的性格特质
  feedback?: string; // 选择该选项后的反馈
}

// 对话节点接口
export interface DialogNode {
  id: number;
  character: string; // 对话角色
  text: string; // 对话内容
  options: DialogOption[]; // 可选回应
  image?: string; // 场景或角色图片
  mood?: string; // 角色情绪状态
}

// 情景场景接口
export interface Scenario {
  id: string;
  title: string;
  description: string;
  difficulty: number; // 1-5，难度系数
  targetCharmTypes: string[]; // 适合的魅力类型
  initialFavorability: number; // 初始好感度
  successThreshold: number; // 成功所需好感度阈值
  dialogNodes: DialogNode[]; // 对话节点列表
  tips: string[]; // 情景提示
}

// 情景结果接口
export interface ScenarioResult {
  scenarioId: string;
  finalFavorability: number;
  success: boolean;
  selectedOptions: number[]; // 用户选择的选项ID列表
  feedback: string; // 整体反馈
  improvementTips: string[]; // 改进建议
}

// 情景场景数据
export const scenarios: Scenario[] = [
  {
    id: "coffee-shop-meeting",
    title: "咖啡厅初遇",
    description: "你在一家安静的咖啡厅里，偶然注意到一个吸引你的人正独自看书。这是一个展示你初次搭讪魅力的机会。",
    difficulty: 2,
    targetCharmTypes: ["confident-charmer", "authentic-presence", "playful-energizer"],
    initialFavorability: 30,
    successThreshold: 60,
    dialogNodes: [
      {
        id: 1,
        character: "你",
        text: "你注意到对方正在看一本你也很喜欢的书，这是一个搭讪的好机会。你会怎么做？",
        options: [
          { 
            id: 101, 
            text: "直接走过去，自信地介绍自己，并提到你们有相同的阅读兴趣", 
            favorabilityChange: 10, 
            nextNodeId: 2,
            traits: ["confident", "direct"],
            feedback: "你的自信给对方留下了良好的第一印象，自然的开场让对话顺利开始。"
          },
          { 
            id: 102, 
            text: "先在附近坐下，等待一个合适的时机，然后礼貌地询问那本书的内容", 
            favorabilityChange: 5, 
            nextNodeId: 2,
            traits: ["cautious", "respectful"],
            feedback: "你的礼貌和对时机的把握让对方感到舒适，虽然少了些惊喜感。"
          },
          { 
            id: 103, 
            text: "用一个关于那本书的有趣评论或幽默问题开场", 
            favorabilityChange: 8, 
            nextNodeId: 2,
            traits: ["humorous", "creative"],
            feedback: "你的幽默让气氛轻松，对方被你的创意和风趣所吸引。"
          },
          { 
            id: 104, 
            text: "犹豫不决，最终决定不打扰对方的阅读时间", 
            favorabilityChange: -5, 
            nextNodeId: 10,
            traits: ["overthinking", "anxious"],
            feedback: "你错过了一个可能的连接机会，过度顾虑有时会阻碍你展示真实的自己。"
          }
        ],
        image: "coffee-shop.jpg",
        mood: "curious"
      },
      {
        id: 2,
        character: "对方",
        text: "对方微笑着回应了你的搭讪，看起来对交谈持开放态度。'这本书确实很棒，你读过作者的其他作品吗？'",
        options: [
          { 
            id: 201, 
            text: "分享你对这位作者其他作品的见解，展示你的知识深度", 
            favorabilityChange: 8, 
            nextNodeId: 3,
            traits: ["intellectual", "knowledgeable"],
            feedback: "你的见解让对话更有深度，对方欣赏你的思考能力和知识面。"
          },
          { 
            id: 202, 
            text: "诚实地说你只读过这一本，但很想了解更多，请对方推荐", 
            favorabilityChange: 10, 
            nextNodeId: 3,
            traits: ["authentic", "curious"],
            feedback: "你的真诚和求知欲让对方感到被重视，愿意分享更多。"
          },
          { 
            id: 203, 
            text: "转移话题，询问对方在这家咖啡厅常来吗", 
            favorabilityChange: 0, 
            nextNodeId: 3,
            traits: ["conversational", "casual"],
            feedback: "突然的话题转换让对话失去了一些深度，但保持了基本的礼貌。"
          },
          { 
            id: 204, 
            text: "开玩笑说你其实是冲着封面来的，并没有真正读过内容", 
            favorabilityChange: -3, 
            nextNodeId: 3,
            traits: ["humorous", "careless"],
            feedback: "你的玩笑没有很好地传达，显得有些敷衍，对方略感失望。"
          }
        ],
        image: "coffee-shop-conversation.jpg",
        mood: "interested"
      },
      {
        id: 3,
        character: "对方",
        text: "谈话进行得很顺利，对方看起来很享受与你的交流。'我得说，今天遇到你真是个惊喜。你平时喜欢做什么？'",
        options: [
          { 
            id: 301, 
            text: "分享你的真实兴趣爱好，展现你的热情和深度", 
            favorabilityChange: 15, 
            nextNodeId: 4,
            traits: ["passionate", "authentic"],
            feedback: "你的热情感染了对方，真实的分享创造了情感连接。"
          },
          { 
            id: 302, 
            text: "询问对方的兴趣，表现出你对了解他/她的好奇心", 
            favorabilityChange: 10, 
            nextNodeId: 4,
            traits: ["attentive", "empathetic"],
            feedback: "你的关注让对方感到被重视，但也错过了分享自己的机会。"
          },
          { 
            id: 303, 
            text: "提到一些你认为会令人印象深刻的活动，即使不是你真正的爱好", 
            favorabilityChange: -5, 
            nextNodeId: 4,
            traits: ["insecure", "pretentious"],
            feedback: "你的不真实被对方敏锐地察觉，降低了信任感。"
          },
          { 
            id: 304, 
            text: "幽默地说你的生活很普通，没什么特别的爱好", 
            favorabilityChange: 0, 
            nextNodeId: 4,
            traits: ["self-deprecating", "modest"],
            feedback: "你的谦虚有些过度，错过了展示自己独特之处的机会。"
          }
        ],
        image: "deeper-conversation.jpg",
        mood: "engaged"
      },
      {
        id: 4,
        character: "对方",
        text: "时间过得真快，对方看了看手表。'我得走了，今天聊得很愉快。'",
        options: [
          { 
            id: 401, 
            text: "自然地提出交换联系方式，表达希望再次见面的意愿", 
            favorabilityChange: 15, 
            nextNodeId: 5,
            traits: ["confident", "direct"],
            feedback: "你把握了完美的时机，自信而不强求地提出了进一步联系的可能。"
          },
          { 
            id: 402, 
            text: "表示理解，说很高兴认识对方，但不主动要求联系方式", 
            favorabilityChange: 0, 
            nextNodeId: 10,
            traits: ["respectful", "passive"],
            feedback: "你的礼貌无可挑剔，但过于被动可能会错过潜在的机会。"
          },
          { 
            id: 403, 
            text: "提议下次在这家咖啡厅'偶遇'，暗示你会经常来", 
            favorabilityChange: 5, 
            nextNodeId: 5,
            traits: ["subtle", "romantic"],
            feedback: "你的含蓄暗示既浪漫又不会给对方压力，留下了一些神秘感。"
          },
          { 
            id: 404, 
            text: "急切地询问对方是否单身，表现出强烈的追求意愿", 
            favorabilityChange: -10, 
            nextNodeId: 10,
            traits: ["impatient", "intense"],
            feedback: "你的急切让对方感到不适，破坏了之前建立的良好氛围。"
          }
        ],
        image: "parting-moment.jpg",
        mood: "thoughtful"
      },
      {
        id: 5,
        character: "对方",
        text: "对方微笑着同意了你的提议，你们交换了联系方式。'期待下次见面！'",
        options: [
          { 
            id: 501, 
            text: "表达你的期待，并提到可能的下次见面活动", 
            favorabilityChange: 10, 
            nextNodeId: 11,
            traits: ["organized", "thoughtful"],
            feedback: "你的规划和周到给对方留下了深刻印象，展示了你的认真态度。"
          },
          { 
            id: 502, 
            text: "简单地道别，保持一点神秘感", 
            favorabilityChange: 5, 
            nextNodeId: 11,
            traits: ["mysterious", "confident"],
            feedback: "你留下了让对方想要了解更多的余地，保持了适当的吸引力。"
          },
          { 
            id: 503, 
            text: "告诉对方你会很快联系，显得有些急切", 
            favorabilityChange: 0, 
            nextNodeId: 11,
            traits: ["eager", "enthusiastic"],
            feedback: "你的热情是真诚的，但可能给人留下了过于急切的印象。"
          },
          { 
            id: 504, 
            text: "幽默地说这是你搭讪的第一次成功", 
            favorabilityChange: -5, 
            nextNodeId: 11,
            traits: ["self-deprecating", "honest"],
            feedback: "你的幽默自嘲有些过度，可能降低了你在对方心中的形象。"
          }
        ],
        image: "successful-connection.jpg",
        mood: "pleased"
      },
      {
        id: 10,
        character: "旁白",
        text: "这次互动结束了，但没有建立进一步的联系。",
        options: [
          { 
            id: 1001, 
            text: "结束场景", 
            favorabilityChange: 0, 
            traits: ["reflective"],
            feedback: "有时候，时机和勇气同样重要。希望下次你能把握更好的机会。"
          }
        ],
        mood: "neutral"
      },
      {
        id: 11,
        character: "旁白",
        text: "你成功地建立了联系，这是一个良好的开始。",
        options: [
          { 
            id: 1101, 
            text: "结束场景", 
            favorabilityChange: 0, 
            traits: ["accomplished"],
            feedback: "恭喜你成功建立了连接！你的魅力和社交技巧帮助你创造了一个美好的开始。"
          }
        ],
        mood: "positive"
      }
    ],
    tips: [
      "真实比完美更重要，展现你的真实兴趣和性格",
      "倾听与分享同样重要，保持对话的平衡",
      "注意对方的反应，及时调整你的交流方式",
      "自信但不自负，谦虚但不自卑"
    ]
  },
  {
    id: "dinner-date",
    title: "晚餐约会",
    description: "你和心仪的对象在一家精致的餐厅共进晚餐。这是你们的第二次约会，你希望加深彼此的了解和感情。",
    difficulty: 3,
    targetCharmTypes: ["empathetic-connector", "intellectual-stimulator", "authentic-presence"],
    initialFavorability: 45,
    successThreshold: 75,
    dialogNodes: [
      {
        id: 1,
        character: "你",
        text: "你们刚刚入座，对方看起来有些紧张。你会如何开始这次约会？",
        options: [
          { 
            id: 101, 
            text: "赞美对方今天的装扮，表达你的欣赏", 
            favorabilityChange: 8, 
            nextNodeId: 2,
            traits: ["attentive", "appreciative"],
            feedback: "你的赞美让对方感到被注意和欣赏，缓解了初始的紧张感。"
          },
          { 
            id: 102, 
            text: "询问对方最近的工作或生活，表现出你的关心", 
            favorabilityChange: 10, 
            nextNodeId: 2,
            traits: ["empathetic", "caring"],
            feedback: "你的关心让对方感到被重视，为深入交流创造了良好的开端。"
          },
          { 
            id: 103, 
            text: "分享一个关于餐厅或菜品的有趣故事或评论", 
            favorabilityChange: 5, 
            nextNodeId: 2,
            traits: ["conversational", "easy-going"],
            feedback: "你的轻松话题帮助缓解了气氛，但没有立即建立深度连接。"
          },
          { 
            id: 104, 
            text: "直接讨论菜单和点餐，保持实用的交流", 
            favorabilityChange: 0, 
            nextNodeId: 2,
            traits: ["practical", "task-oriented"],
            feedback: "你的实用性错过了建立情感连接的机会，对方可能期待更多的个人互动。"
          }
        ],
        image: "restaurant-setting.jpg",
        mood: "anticipating"
      },
      {
        id: 2,
        character: "对方",
        text: "对方放松了一些，微笑着与你交谈。'上次见面后，我一直在想你提到的那个话题。'",
        options: [
          { 
            id: 201, 
            text: "表达你的惊喜和感动，深入讨论那个话题", 
            favorabilityChange: 15, 
            nextNodeId: 3,
            traits: ["engaged", "intellectual"],
            feedback: "你的热情回应和深度讨论创造了强烈的思想连接，对方欣赏你的思考能力。"
          },
          { 
            id: 202, 
            text: "询问对方的想法和感受，展示你的倾听能力", 
            favorabilityChange: 12, 
            nextNodeId: 3,
            traits: ["attentive", "curious"],
            feedback: "你的专注倾听让对方感到被理解和重视，建立了情感共鸣。"
          },
          { 
            id: 203, 
            text: "幽默地转换话题，避免过于严肃的讨论", 
            favorabilityChange: -5, 
            nextNodeId: 3,
            traits: ["avoidant", "light-hearted"],
            feedback: "你回避深度交流的做法让对方感到失望，错过了建立更深连接的机会。"
          },
          { 
            id: 204, 
            text: "表示你已经忘记那个话题了，请对方提醒你", 
            favorabilityChange: -8, 
            nextNodeId: 3,
            traits: ["inattentive", "careless"],
            feedback: "你的健忘让对方感到你并不真正关心之前的交流，降低了信任感。"
          }
        ],
        image: "dinner-conversation.jpg",
        mood: "engaged"
      }
    ],
    tips: [
      "在约会中，展示你的倾听能力与表达能力同样重要",
      "注意对方的情绪变化，及时调整话题和互动方式",
      "分享个人故事和经历，但避免过度分享或独占对话",
      "真诚的赞美和关心能创造情感连接"
    ]
  }
];

// 计算情景结果的函数
export function calculateScenarioResult(scenarioId: string, selectedOptions: number[]): ScenarioResult {
  // 查找对应的情景
  const scenario = scenarios.find(s => s.id === scenarioId);
  if (!scenario) {
    throw new Error(`情景不存在: ${scenarioId}`);
  }
  
  // 计算最终好感度
  let favorability = scenario.initialFavorability;
  const selectedOptionDetails: DialogOption[] = [];
  
  // 收集所有选择的选项详情
  selectedOptions.forEach(optionId => {
    // 在所有对话节点中查找该选项
    for (const node of scenario.dialogNodes) {
      const option = node.options.find(o => o.id === optionId);
      if (option) {
        favorability += option.favorabilityChange;
        selectedOptionDetails.push(option);
        break;
      }
    }
  });
  
  // 确定是否成功
  const success = favorability >= scenario.successThreshold;
  
  // 生成反馈和改进建议
  let feedback = success 
    ? "你成功地完成了这个情景！你的魅力和社交技巧给对方留下了深刻印象。" 
    : "这次互动没有达到理想效果，但这是提升你社交技巧的宝贵经验。";
  
  // 根据选择的特质生成改进建议
  const traits = selectedOptionDetails.flatMap(option => option.traits);
  const improvementTips: string[] = [];
  
  // 分析特质并生成建议
  if (traits.includes("anxious") || traits.includes("overthinking")) {
    improvementTips.push("尝试减少过度思考，相信自己的直觉和能力。");
  }
  
  if (traits.includes("passive")) {
    improvementTips.push("在适当的时候更加主动一些，不要错过表达兴趣的机会。");
  }
  
  if (traits.includes("inattentive") || traits.includes("careless")) {
    improvementTips.push("提高你的专注度和倾听能力，记住对方分享的重要信息。");
  }
  
  if (traits.includes("pretentious") || traits.includes("insecure")) {
    improvementTips.push("真实比完美更重要，展现真实的自我会建立更深的连接。");
  }
  
  if (traits.includes("impatient") || traits.includes("intense")) {
    improvementTips.push("给关系留出发展的空间和时间，避免过于急切。");
  }
  
  // 如果没有特定问题，添加一般性建议
  if (improvementTips.length === 0) {
    improvementTips.push("继续保持你的魅力风格，同时尝试在不同情境中灵活运用。");
    improvementTips.push("关注对方的反馈和情绪变化，及时调整你的互动方式。");
  }
  
  return {
    scenarioId,
    finalFavorability: favorability,
    success,
    selectedOptions,
    feedback,
    improvementTips
  };
}