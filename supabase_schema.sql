-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Tasks Table
create table public.tasks (
    id uuid default uuid_generate_v4() primary key,
    text text not null,
    completed boolean default false,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Subjects Table
create table public.subjects (
    id serial primary key,
    name text not null,
    progress integer default 0,
    icon text,
    color text,
    topics integer default 0,
    completed_topics integer default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Insert sample subjects
insert into public.subjects (name, progress, icon, color, topics, completed_topics) values
('Data Structures', 72, '🏗️', 'cyan', 12, 9),
('Algorithms', 58, '⚡', 'purple', 15, 9),
('Database Systems', 85, '🗄️', 'blue', 10, 8),
('Operating Systems', 45, '💻', 'amber', 14, 6),
('Machine Learning', 35, '🤖', 'pink', 20, 7),
('Python', 90, '🐍', 'green', 8, 7);

-- 3. DSA Problems Table
create table public.dsa_problems (
    id serial primary key,
    title text not null,
    difficulty text not null,
    topic text not null,
    solved boolean default false,
    leetcode_id integer,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Insert sample problems
insert into public.dsa_problems (title, difficulty, topic, solved, leetcode_id) values
('Two Sum', 'Easy', 'Arrays', true, 1),
('Add Two Numbers', 'Medium', 'Linked List', true, 2),
('Longest Substring Without Repeating', 'Medium', 'Strings', false, 3),
('Median of Two Sorted Arrays', 'Hard', 'Arrays', false, 4),
('Valid Parentheses', 'Easy', 'Stack', true, 20),
('Merge Two Sorted Lists', 'Easy', 'Linked List', true, 21),
('Binary Tree Level Order Traversal', 'Medium', 'Trees', false, 102),
('Course Schedule', 'Medium', 'Graphs', false, 207),
('Trapping Rain Water', 'Hard', 'Arrays', false, 42),
('LRU Cache', 'Medium', 'Design', true, 146);

-- 4. Pomodoro Sessions Table
create table public.pomodoro_sessions (
    id uuid default uuid_generate_v4() primary key,
    session_type text not null,
    duration_minutes integer not null,
    completed_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. GPA Records Table
create table public.gpa_records (
    id uuid default uuid_generate_v4() primary key,
    semester text not null,
    course_name text not null,
    credits integer not null,
    grade text not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. Research Papers Table
create table public.research_papers (
    id serial primary key,
    title text not null,
    authors text not null,
    year integer,
    topic text not null,
    abstract text not null,
    ai_summary text,
    saved boolean default false,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Insert sample papers
insert into public.research_papers (title, authors, year, topic, abstract, ai_summary, saved) values
('Attention Is All You Need', 'Vaswani et al.', 2017, 'NLP', 'We propose a new simple network architecture, the Transformer...', 'This groundbreaking paper introduces the Transformer architecture...', true),
('BERT: Pre-training of Deep Bidirectional Transformers', 'Devlin et al.', 2019, 'NLP', 'We introduce BERT, designed to pre-train deep bidirectional representations...', 'BERT is a pre-trained language model that uses bidirectional context...', false),
('Generative Adversarial Networks', 'Goodfellow et al.', 2014, 'Deep Learning', 'We propose a new framework for estimating generative models via an adversarial process...', 'GANs introduce a game-theoretic approach to generative modeling...', true),
('Deep Residual Learning for Image Recognition', 'He et al.', 2015, 'Computer Vision', 'We present a residual learning framework to ease the training of networks...', 'ResNets solve the degradation problem in very deep networks using skip connections...', false),
('GPT-4 Technical Report', 'OpenAI', 2023, 'LLMs', 'We report the development of GPT-4, a large-scale, multimodal model...', 'GPT-4 is a large multimodal model accepting text and images...', false),
('Diffusion Models Beat GANs on Image Synthesis', 'Dhariwal & Nichol', 2021, 'Computer Vision', 'We show that diffusion models can achieve image sample quality superior...', 'This paper demonstrates that diffusion models outperform GANs in image quality...', true);
