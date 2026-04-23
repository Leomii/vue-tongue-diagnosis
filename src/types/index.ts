export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: '男' | '女' | '其他';
  constitutionHistory: string[];
}

export interface TongueAnalysis {
  id: string;
  userId: string;
  imageUrl: string;
  date: string;
  constitutionType: string;
  confidence: number;
  tongueColor: string;
  coatingColor: string;
  tongueShape: string;
  feedback?: 'useful' | 'not-useful';
  status: 'pending' | 'analyzing' | 'completed';
}

export const CONSTITUTION_TYPES = {
  '平和质': {
    name: '平和质',
    description: '阴阳气血调和，体态适中，面色润泽，精力充沛',
    color: '#10b981'
  },
  '气虚质': {
    name: '气虚质',
    description: '元气不足，疲乏无力，气短懒言',
    color: '#f59e0b'
  },
  '阳虚质': {
    name: '阳虚质',
    description: '阳气不足，畏寒怕冷，手足不温',
    color: '#3b82f6'
  },
  '阴虚质': {
    name: '阴虚质',
    description: '阴液亏少，口燥咽干，手足心热',
    color: '#ef4444'
  },
  '痰湿质': {
    name: '痰湿质',
    description: '痰湿凝聚，体形肥胖，腹部肥满',
    color: '#8b5cf6'
  },
  '湿热质': {
    name: '湿热质',
    description: '湿热内蕴，面部油光，口苦口干',
    color: '#ec4899'
  },
  '血瘀质': {
    name: '血瘀质',
    description: '血行不畅，肤色晦暗，容易出现瘀斑',
    color: '#6366f1'
  },
  '气郁质': {
    name: '气郁质',
    description: '气机郁滞，情绪低落，忧郁脆弱',
    color: '#14b8a6'
  },
  '特禀质': {
    name: '特禀质',
    description: '先天失常，易过敏，适应能力差',
    color: '#f97316'
  },
} as const;
