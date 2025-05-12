// 魅力评估问题数据
export interface AssessmentQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    value: number;
    type: string[];
  }[];
}

// 魅力类型定义
export interface CharmType {
  id: string;
  name: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  improvementTips: string[];
  tasks: {
    title: string;
    description: string;
    difficulty: number; // 1-5
  }[];
}

// 评估问题列表
export const assessmentQuestions: AssessmentQuestion[] = [
  {
    id: 1,
    question: "在社交场合中，你通常会：",
    options: [
      { text: "主动找话题与陌生人交流", value: 5, type: ["extrovert", "confident"] },
      { text: "和认识的人交谈，偶尔加入新对话", value: 3, type: ["balanced"] },
      { text: "等待他人来找你聊天", value: 1, type: ["introvert", "reserved"] },
      { text: "尽量避免社交场合", value: 0, type: ["introvert", "anxious"] }
    ]
  },
  {
    id: 2,
    question: "当你对某人有好感时，你会：",
    options: [
      { text: "直接表达你的兴趣和感受", value: 5, type: ["direct", "confident"] },
      { text: "通过小动作和暗示表达好感", value: 3, type: ["subtle", "romantic"] },
      { text: "等待对方先表达兴趣", value: 1, type: ["cautious", "reserved"] },
      { text: "隐藏自己的感受，担心被拒绝", value: 0, type: ["anxious", "overthinking"] }
    ]
  },
  {
    id: 3,
    question: "在对话中，你更倾向于：",
    options: [
      { text: "分享个人故事和经历", value: 4, type: ["open", "expressive"] },
      { text: "提问并专注倾听对方", value: 5, type: ["attentive", "empathetic"] },
      { text: "保持轻松的话题和幽默", value: 3, type: ["humorous", "light"] },
      { text: "讨论深度话题和想法", value: 4, type: ["intellectual", "deep"] }
    ]
  },
  {
    id: 4,
    question: "你认为自己最吸引人的特质是：",
    options: [
      { text: "自信和决断力", value: 4, type: ["confident", "leader"] },
      { text: "同理心和善良", value: 5, type: ["empathetic", "caring"] },
      { text: "智慧和创造力", value: 4, type: ["intellectual", "creative"] },
      { text: "幽默感和活力", value: 4, type: ["humorous", "energetic"] }
    ]
  },
  {
    id: 5,
    question: "在约会或社交场合，你最注重：",
    options: [
      { text: "你的外表和穿着", value: 3, type: ["appearance-conscious", "stylish"] },
      { text: "展现真实的自我", value: 5, type: ["authentic", "genuine"] },
      { text: "让对方感到舒适和被重视", value: 5, type: ["attentive", "caring"] },
      { text: "创造难忘和有趣的体验", value: 4, type: ["adventurous", "creative"] }
    ]
  }
];

// 魅力类型数据
export const charmTypes: CharmType[] = [
  {
    id: "confident-charmer",
    name: "自信魅力型",
    description: "你天生具有自信和领导气质，能够轻松吸引他人的注意力。你直接、坦率，知道自己想要什么。",
    strengths: ["自然的领导能力", "清晰的沟通技巧", "决断力强", "积极主动"],
    weaknesses: ["有时可能显得过于强势", "可能不够倾听他人", "偶尔缺乏耐心"],
    improvementTips: [
      "练习积极倾听，不要急于表达自己的观点",
      "在自信的同时，展现你的脆弱一面，这会让你更加真实",
      "学会欣赏他人的想法和贡献"
    ],
    tasks: [
      {
        title: "一天倾听挑战",
        description: "在一整天的交流中，尝试让对方说话的时间比你多。专注倾听，提出后续问题，而不是急于分享你自己的故事。",
        difficulty: 3
      },
      {
        title: "脆弱分享",
        description: "与朋友或潜在伴侣分享一个你不太确定或曾经失败的经历，展示你的真实一面。",
        difficulty: 4
      }
    ]
  },
  {
    id: "empathetic-connector",
    name: "共情连接型",
    description: "你擅长建立深度情感连接，具有很强的同理心和倾听能力。人们喜欢和你在一起是因为你让他们感到被理解和重视。",
    strengths: ["出色的倾听技巧", "强烈的同理心", "创造情感安全感的能力", "真诚关心他人"],
    weaknesses: ["可能过度关注他人需求而忽视自己", "有时缺乏设立界限的能力", "可能显得过于敏感"],
    improvementTips: [
      "学会设立健康的个人界限",
      "在关心他人的同时也要照顾自己的需求",
      "适当展现你的独立和自信一面"
    ],
    tasks: [
      {
        title: "自我优先日",
        description: "安排一天时间完全按照自己的意愿行动，不过度考虑他人的需求和期望。",
        difficulty: 3
      },
      {
        title: "礼貌拒绝练习",
        description: "当收到不合理请求时，练习礼貌但坚定地说\"不\"，而不需要详细解释或感到愧疚。",
        difficulty: 4
      }
    ]
  },
  {
    id: "intellectual-stimulator",
    name: "智慧启发型",
    description: "你通过思想和创意吸引他人，擅长有深度的对话和智慧的幽默。你的知识面广，能激发他人的思考。",
    strengths: ["丰富的知识和见解", "思维敏捷", "有趣的对话能力", "原创性思考"],
    weaknesses: ["有时可能显得过于理性或学究气", "可能忽视情感层面的连接", "偶尔过度分析"],
    improvementTips: [
      "平衡智性讨论与轻松对话",
      "学习通过肢体语言和表情增强情感连接",
      "培养实用的幽默感，不要总是过于严肃"
    ],
    tasks: [
      {
        title: "情感表达练习",
        description: "在一次对话中，有意识地表达你的感受而不仅是想法。使用\"我感到...\"而不仅是\"我认为...\"的句式。",
        difficulty: 3
      },
      {
        title: "即兴互动",
        description: "参加一个需要即兴反应的活动，如即兴喜剧、即兴舞蹈或即兴游戏，练习不过度思考。",
        difficulty: 4
      }
    ]
  },
  {
    id: "authentic-presence",
    name: "真实存在型",
    description: "你的魅力来源于真实和自然。你不伪装，不做作，这种真诚让人感到舒适和信任。",
    strengths: ["真诚的自我表达", "自然的亲和力", "值得信赖", "不做作的魅力"],
    weaknesses: ["有时可能缺乏社交策略", "在某些正式场合可能显得过于随意", "可能不善于处理复杂的社交动态"],
    improvementTips: [
      "学习一些基本的社交技巧，同时保持你的真实性",
      "提升你的自我意识，了解你的言行如何影响他人",
      "适当调整你的表达方式以适应不同的社交环境"
    ],
    tasks: [
      {
        title: "社交观察",
        description: "在社交场合中，观察那些社交技巧出色的人，注意他们如何调整行为以适应不同情境，同时保持真实。",
        difficulty: 2
      },
      {
        title: "有意识的自我表达",
        description: "在下次社交活动前，设定一个小目标（如主动介绍自己给陌生人），同时保持你的真实风格。",
        difficulty: 3
      }
    ]
  },
  {
    id: "playful-energizer",
    name: "活力趣味型",
    description: "你充满活力和幽默感，能够创造轻松愉快的氛围。你的存在为周围环境注入乐趣和积极能量。",
    strengths: ["天然的幽默感", "感染力强的积极能量", "创造有趣体验的能力", "轻松化解紧张局面"],
    weaknesses: ["有时可能难以处理严肃话题", "可能被误认为不够深沉", "在需要严肃的场合可能不够适应"],
    improvementTips: [
      "学习在适当时候展现你的深度和思考能力",
      "培养倾听和共情的能力，不总是试图活跃气氛",
      "发展处理严肃话题和情感的舒适度"
    ],
    tasks: [
      {
        title: "深度对话",
        description: "与朋友或约会对象进行一次关于人生目标、价值观或深度话题的对话，练习认真倾听和分享。",
        difficulty: 3
      },
      {
        title: "情感支持练习",
        description: "当朋友分享困难或挑战时，专注于提供情感支持而不是立即尝试用幽默来缓解情况。",
        difficulty: 3
      }
    ]
  }
];