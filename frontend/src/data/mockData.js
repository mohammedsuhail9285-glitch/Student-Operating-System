import {
  LayoutDashboard, BookOpen, Code2, Briefcase, FileText, Search,
  Brain, Zap, Target, TrendingUp, Award, Rocket,
  MessageSquare, Timer, Calculator
} from 'lucide-react';

// ─── Navigation ───
export const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'AI Chat', path: '/chat', icon: MessageSquare },
  { label: 'Study Agent', path: '/study', icon: BookOpen },
  { label: 'Coding Agent', path: '/coding', icon: Code2 },
  { label: 'Pomodoro Timer', path: '/pomodoro', icon: Timer },
  { label: 'Career Agent', path: '/career', icon: Briefcase },
  { label: 'Resume Agent', path: '/resume', icon: FileText },
  { label: 'Research Agent', path: '/research', icon: Search },
  { label: 'GPA Calculator', path: '/gpa', icon: Calculator },
];

// ─── Dashboard Stats ───
export const dashboardStats = [
  { label: 'Placement Readiness', value: 78, suffix: '%', color: 'supernova', icon: Target },
  { label: 'Study Progress', value: 65, suffix: '%', color: 'nebula', icon: TrendingUp },
  { label: 'Problems Solved', value: 142, suffix: '', color: 'stardust', icon: Zap },
];

export const initialTasks = [
  { id: 1, text: 'Learn SQL Basics', completed: true },
  { id: 2, text: 'Solve 5 DSA Problems', completed: false },
  { id: 3, text: 'Complete Python Practice', completed: false },
  { id: 4, text: 'Improve Resume', completed: false },
  { id: 5, text: 'Read ML Research Paper', completed: false },
];

export const aiRecommendations = [
  "Focus on Data Structures & Algorithms for the next 2 weeks to improve placement readiness by 15%.",
  "Your Python skills are strong — consider learning TensorFlow to complement your ML coursework.",
  "Schedule mock interviews this week. Companies like Google and Microsoft are hiring for summer internships.",
  "Complete the DBMS normalization module — it's a high-frequency interview topic.",
  "Your resume lacks project descriptions. Add 2-3 bullet points per project highlighting impact.",
];

export const quickActions = [
  { label: 'Start Studying', path: '/study', icon: BookOpen, color: 'supernova' },
  { label: 'Practice Code', path: '/coding', icon: Code2, color: 'nebula' },
  { label: 'Plan Career', path: '/career', icon: Briefcase, color: 'stardust' },
  { label: 'Build Resume', path: '/resume', icon: FileText, color: 'green' },
];

// ─── Study Agent ───
export const subjects = [
  { id: 1, name: 'Data Structures', progress: 72, icon: '🏗️', color: 'cyan', topics: 12, completed: 9 },
  { id: 2, name: 'Algorithms', progress: 58, icon: '⚡', color: 'purple', topics: 15, completed: 9 },
  { id: 3, name: 'Database Systems', progress: 85, icon: '🗄️', color: 'blue', topics: 10, completed: 8 },
  { id: 4, name: 'Operating Systems', progress: 45, icon: '💻', color: 'amber', topics: 14, completed: 6 },
  { id: 5, name: 'Machine Learning', progress: 35, icon: '🤖', color: 'pink', topics: 20, completed: 7 },
  { id: 6, name: 'Python', progress: 90, icon: '🐍', color: 'green', topics: 8, completed: 7 },
];

export const weeklySchedule = [
  { day: 'Mon', slots: ['DSA Practice', 'ML Theory', 'Project Work'] },
  { day: 'Tue', slots: ['DBMS Lab', 'Algorithm Design', 'Resume Update'] },
  { day: 'Wed', slots: ['OS Concepts', 'Python Practice', 'Mock Interview'] },
  { day: 'Thu', slots: ['DSA Practice', 'ML Lab', 'Research Paper'] },
  { day: 'Fri', slots: ['Career Planning', 'Code Review', 'System Design'] },
  { day: 'Sat', slots: ['Contest Practice', 'Project Work', 'Revision'] },
  { day: 'Sun', slots: ['Rest / Light Review', '', ''] },
];

// ─── Coding Agent ───
export const dsaProblems = [
  { id: 1, title: 'Two Sum', difficulty: 'Easy', topic: 'Arrays', solved: true, leetcodeId: 1 },
  { id: 2, title: 'Add Two Numbers', difficulty: 'Medium', topic: 'Linked List', solved: true, leetcodeId: 2 },
  { id: 3, title: 'Longest Substring Without Repeating', difficulty: 'Medium', topic: 'Strings', solved: false, leetcodeId: 3 },
  { id: 4, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', topic: 'Arrays', solved: false, leetcodeId: 4 },
  { id: 5, title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack', solved: true, leetcodeId: 20 },
  { id: 6, title: 'Merge Two Sorted Lists', difficulty: 'Easy', topic: 'Linked List', solved: true, leetcodeId: 21 },
  { id: 7, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', topic: 'Trees', solved: false, leetcodeId: 102 },
  { id: 8, title: 'Course Schedule', difficulty: 'Medium', topic: 'Graphs', solved: false, leetcodeId: 207 },
  { id: 9, title: 'Trapping Rain Water', difficulty: 'Hard', topic: 'Arrays', solved: false, leetcodeId: 42 },
  { id: 10, title: 'LRU Cache', difficulty: 'Medium', topic: 'Design', solved: true, leetcodeId: 146 },
];

export const codingLanguages = ['Python', 'C++', 'Java', 'JavaScript'];

export const codingTips = [
  { title: "Master the Two Pointer Technique", tip: "Two pointers can reduce O(n²) to O(n) for sorted array problems. Practice with problems like Container With Most Water and 3Sum." },
  { title: "Think Before You Code", tip: "Spend 5-10 minutes understanding the problem and edge cases before writing any code. Draw diagrams for tree/graph problems." },
  { title: "Learn Time Complexity", tip: "Always analyze your solution's Big O before submitting. Interviewers expect you to discuss trade-offs between time and space." },
  { title: "Dynamic Programming Pattern", tip: "For DP problems: identify the state, write the recurrence relation, then decide top-down (memo) or bottom-up (tabulation)." },
  { title: "Graph Traversal", tip: "BFS for shortest path in unweighted graphs, DFS for exploring all paths. Use adjacency lists for sparse graphs." },
];

export const defaultCode = `# Welcome to AI-SOS Coding Agent
# Select a language and start coding!

def two_sum(nums, target):
    """Find two numbers that add up to target."""
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

# Test
print(two_sum([2, 7, 11, 15], 9))  # Output: [0, 1]
`;

// ─── Career Agent ───
export const careerRoadmap = [
  { semester: 'Sem 1-2', title: 'Foundation', description: 'Master programming basics, data structures, and mathematics.', status: 'completed', skills: ['C/C++', 'Python', 'Math'] },
  { semester: 'Sem 3-4', title: 'Core CS', description: 'Deep dive into algorithms, DBMS, OS, and computer networks.', status: 'completed', skills: ['Algorithms', 'DBMS', 'OS'] },
  { semester: 'Sem 5', title: 'Specialization', description: 'Choose your domain — AI/ML, Web Dev, Cloud, or Systems.', status: 'current', skills: ['Machine Learning', 'Deep Learning', 'NLP'] },
  { semester: 'Sem 6', title: 'Projects & Internship', description: 'Build 2-3 strong projects and secure a summer internship.', status: 'upcoming', skills: ['Project Building', 'Git', 'Deployment'] },
  { semester: 'Sem 7', title: 'Interview Prep', description: 'DSA mastery, system design, and mock interviews.', status: 'upcoming', skills: ['System Design', 'DSA', 'Behavioral'] },
  { semester: 'Sem 8', title: 'Placement', description: 'Apply, interview, and secure your dream role.', status: 'upcoming', skills: ['Negotiation', 'Communication'] },
];

export const skillGapData = [
  { skill: 'Data Structures', current: 75, required: 90 },
  { skill: 'Algorithms', current: 60, required: 85 },
  { skill: 'System Design', current: 30, required: 70 },
  { skill: 'Machine Learning', current: 45, required: 80 },
  { skill: 'Python', current: 85, required: 90 },
  { skill: 'SQL', current: 70, required: 80 },
];

export const jobSuggestions = [
  { company: 'Google', role: 'SWE Intern', location: 'Bangalore', type: 'Internship', match: 72, emoji: '🟢' },
  { company: 'Microsoft', role: 'ML Engineer Intern', location: 'Hyderabad', type: 'Internship', match: 68, emoji: '🔵' },
  { company: 'Amazon', role: 'SDE Intern', location: 'Chennai', type: 'Internship', match: 75, emoji: '🟠' },
  { company: 'Flipkart', role: 'Backend Developer', location: 'Bangalore', type: 'Full-time', match: 80, emoji: '🟡' },
  { company: 'Razorpay', role: 'Software Engineer', location: 'Bangalore', type: 'Full-time', match: 82, emoji: '🔵' },
];

export const industryTrends = [
  { name: 'Generative AI', growth: '+340%', hot: true },
  { name: 'LLM Engineering', growth: '+280%', hot: true },
  { name: 'Cloud Native', growth: '+120%', hot: false },
  { name: 'Cybersecurity', growth: '+95%', hot: false },
  { name: 'Edge Computing', growth: '+75%', hot: false },
  { name: 'MLOps', growth: '+180%', hot: true },
  { name: 'Rust Programming', growth: '+150%', hot: true },
  { name: 'Web3 / Blockchain', growth: '+45%', hot: false },
];

// ─── Resume Agent ───
export const defaultResumeData = {
  name: 'Suhail Ahmed',
  email: 'suhail@example.com',
  phone: '+91 98765 43210',
  linkedin: 'linkedin.com/in/suhail',
  github: 'github.com/suhail',
  summary: 'Aspiring AI Engineer with strong foundations in data structures, algorithms, and machine learning. Passionate about building intelligent systems that solve real-world problems.',
  education: [
    { degree: 'B.Tech in Computer Science (AI & ML)', institution: 'XYZ University', year: '2023 - 2027', gpa: '8.5' },
  ],
  skills: ['Python', 'C++', 'Machine Learning', 'TensorFlow', 'React', 'SQL', 'Git', 'Data Structures'],
  projects: [
    { title: 'AI Student Operating System', description: 'Multi-agent AI dashboard for student productivity with study planning, coding practice, and career guidance.', tech: 'React, FastAPI, TailwindCSS' },
    { title: 'Sentiment Analysis Engine', description: 'NLP-based sentiment classifier trained on 50K movie reviews achieving 92% accuracy.', tech: 'Python, NLTK, scikit-learn' },
  ],
  experience: [
    { role: 'ML Research Intern', company: 'ABC Labs', duration: 'May 2025 - Jul 2025', description: 'Built a recommendation system that improved user engagement by 25%.' },
  ],
};

// ─── Research Agent ───
export const researchPapers = [
  {
    id: 1, title: 'Attention Is All You Need',
    authors: 'Vaswani et al.', year: 2017, topic: 'NLP',
    abstract: 'We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.',
    aiSummary: 'This groundbreaking paper introduces the Transformer architecture that revolutionized NLP. Key innovation: self-attention mechanism replaces RNNs/CNNs for sequence modeling. The model achieves state-of-the-art translation quality while being more parallelizable and requiring significantly less time to train.',
    saved: true
  },
  {
    id: 2, title: 'BERT: Pre-training of Deep Bidirectional Transformers',
    authors: 'Devlin et al.', year: 2019, topic: 'NLP',
    abstract: 'We introduce BERT, designed to pre-train deep bidirectional representations from unlabeled text by jointly conditioning on both left and right context in all layers.',
    aiSummary: 'BERT is a pre-trained language model that uses bidirectional context (looks at words before AND after) unlike previous models. It uses masked language modeling (predicting hidden words) and next sentence prediction for pre-training. Fine-tuning BERT set new records on 11 NLP tasks.',
    saved: false
  },
  {
    id: 3, title: 'Generative Adversarial Networks',
    authors: 'Goodfellow et al.', year: 2014, topic: 'Deep Learning',
    abstract: 'We propose a new framework for estimating generative models via an adversarial process, in which we simultaneously train two models: a generative model G and a discriminative model D.',
    aiSummary: 'GANs introduce a game-theoretic approach to generative modeling. Two networks compete: a Generator creates fake data, a Discriminator detects fakes. Through adversarial training, the Generator learns to produce increasingly realistic data. Applications include image generation, style transfer, and data augmentation.',
    saved: true
  },
  {
    id: 4, title: 'Deep Residual Learning for Image Recognition',
    authors: 'He et al.', year: 2015, topic: 'Computer Vision',
    abstract: 'We present a residual learning framework to ease the training of networks that are substantially deeper than those used previously.',
    aiSummary: 'ResNets solve the degradation problem in very deep networks using skip connections (residual connections). Instead of learning the full mapping, layers learn residual functions. This enabled training networks with 100+ layers, winning ImageNet 2015 with 3.57% error rate.',
    saved: false
  },
  {
    id: 5, title: 'GPT-4 Technical Report',
    authors: 'OpenAI', year: 2023, topic: 'LLMs',
    abstract: 'We report the development of GPT-4, a large-scale, multimodal model which can accept image and text inputs and produce text outputs.',
    aiSummary: 'GPT-4 is a large multimodal model accepting text and images. It achieves human-level performance on many professional benchmarks (e.g., bar exam top 10%). Key improvements over GPT-3.5 include better reasoning, reduced hallucinations, and broader knowledge. Training used RLHF for alignment.',
    saved: false
  },
  {
    id: 6, title: 'Diffusion Models Beat GANs on Image Synthesis',
    authors: 'Dhariwal & Nichol', year: 2021, topic: 'Computer Vision',
    abstract: 'We show that diffusion models can achieve image sample quality superior to the current state-of-the-art generative models.',
    aiSummary: 'This paper demonstrates that diffusion models (which learn to denoise images step by step) outperform GANs in image quality. Key contributions: classifier guidance for conditional generation, architectural improvements. This work laid the groundwork for DALL-E 2 and Stable Diffusion.',
    saved: true
  },
];

export const researchTopics = ['NLP', 'Computer Vision', 'Deep Learning', 'LLMs', 'Reinforcement Learning', 'Robotics', 'MLOps', 'Graph Neural Networks'];

// ─── Landing Page Features ───
export const landingFeatures = [
  { icon: BookOpen, title: 'Study Agent', description: 'Personalized study plans, progress tracking, and smart scheduling powered by AI.', color: 'supernova' },
  { icon: Code2, title: 'Coding Agent', description: 'Built-in code editor, DSA problem tracker, and AI-powered coding tips.', color: 'nebula' },
  { icon: Briefcase, title: 'Career Agent', description: 'Career roadmaps, skill gap analysis, and curated job recommendations.', color: 'stardust' },
  { icon: FileText, title: 'Resume Agent', description: 'AI-assisted resume builder with live preview and one-click export.', color: 'green' },
  { icon: Search, title: 'Research Agent', description: 'Paper search, AI summaries, and topic exploration for academic research.', color: 'amber' },
  { icon: Brain, title: 'AI Core', description: 'Central intelligence that connects all agents and provides unified recommendations.', color: 'pink' },
];
