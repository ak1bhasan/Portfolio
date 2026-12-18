import type { CourseworkRepo, FeaturedProject, Project } from '../types/portfolio'

export const zenflowFeatured: FeaturedProject = {
  id: 'zenflow',
  name: 'ZenFlow',
  label: 'Web application · Team project',
  category: 'systems-web',
  description:
    'ZenFlow combines a student’s calendar, task list and expense tracker in one web application, supporting multi-currency spending logs, monthly category budgets and spending charts.',
  contribution: 'I worked on backend features in Django REST Framework and collaborated with my team across the application.',
  technologies: ['Next.js', 'TypeScript', 'Django REST Framework', 'PostgreSQL'],
  githubUrl: 'https://github.com/ak1bhasan/ZenFlow',
  liveDemoUrl: 'https://zenflowbd.vercel.app/',
  gallery: [
    {
      src: '/images/projects/zenflow-dashboard.webp',
      alt: 'ZenFlow dashboard with a daily task list, weekly activity and monthly spending.',
      width: 1280,
      height: 988,
      label: 'Overview',
      caption: 'Today’s tasks and reminders alongside a summary of this month’s expenses.',
    },
    {
      src: '/images/projects/zenflow-expenses.webp',
      alt: 'ZenFlow ledger with category filters and expenses in multiple currencies.',
      width: 1280,
      height: 1244,
      label: 'Expenses',
      caption: 'The expense ledger groups purchases by date, category and currency.',
    },
    {
      src: '/images/projects/zenflow-budgets.webp',
      alt: 'ZenFlow budget screen showing spending against limits for each category.',
      width: 1280,
      height: 1643,
      label: 'Budgets',
      caption: 'Each category shows spending against its monthly limit.',
    },
    {
      src: '/images/projects/zenflow-analytics.webp',
      alt: 'ZenFlow charts showing spending by date, category and payment method.',
      width: 1280,
      height: 1268,
      label: 'Analytics',
      caption: 'Spending trends by day, category and payment method.',
    },
  ],
}

export const studies: Project[] = [
  {
    id: 'compilecraft',
    name: 'CompileCraft',
    category: 'systems-web',
    label: 'Compiler design · Individual project',
    description:
      'I built an educational compiler for subsets of C, C++ and Java. The desktop editor lets students inspect the syntax tree and step through the three-address code on a custom virtual machine.',
    technologies: ['C', 'Flex', 'Bison', 'Electron', 'TypeScript'],
    githubUrl: 'https://github.com/ak1bhasan/CompileCraft',
    screenshot: {
      src: '/images/projects/compilecraft-ide.webp',
      alt: 'CompileCraft desktop editor showing the source code, intermediate instructions and console.',
      width: 1280,
      height: 800,
      caption: 'The Electron editor displays generated instructions alongside the source.',
    },
  },
  {
    id: 'amazon-sentiment',
    name: 'Amazon review sentiment',
    category: 'ml-dl',
    label: 'Deep learning · Individual project',
    description:
      'I compared Simple RNN, LSTM and GRU models on 50,000 Amazon reviews, monitoring validation splits during training before evaluating held-out test accuracy. Masking sequence padding in short reviews improved the gated models substantially, with GRU reaching 90.18% test accuracy ahead of LSTM at 88.86% and Simple RNN at 81.56%.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'scikit-learn'],
    githubUrl: 'https://github.com/ak1bhasan/amazon-review-sentiment-analysis',
    screenshot: {
      src: '/images/projects/sentiment-comparison.webp',
      alt: 'Bar chart comparing held-out test accuracy, precision, recall and F1 for Simple RNN, LSTM and GRU, with GRU reaching 90.18% test accuracy, LSTM 88.86% and Simple RNN 81.56%.',
      width: 1280,
      height: 815,
      caption: 'Held-out test results with sequence masking, where GRU reached 90.18% accuracy, LSTM 88.86% and Simple RNN 81.56%.',
    },
  },
  {
    id: 'study-assistant',
    name: 'AI Study Assistant',
    category: 'ml-dl',
    label: 'Multimodal AI · Individual project',
    description:
      'I built a study tool that turns images of course material into structured notes and quizzes. It uses the Gemini API to interpret uploaded pages and text-to-speech to read the notes aloud.',
    technologies: ['Python', 'Streamlit', 'Gemini API', 'gTTS'],
    githubUrl: 'https://github.com/ak1bhasan/AI_Study_Assistant',
    liveDemoUrl: 'https://ai-studyassistant.streamlit.app/',
  },
  {
    id: 'code-debugger',
    name: 'AI Code Debugger',
    category: 'ml-dl',
    label: 'Multimodal AI · Individual project',
    description:
      'I built a Streamlit app that reads screenshots of programming errors with Gemini. A learner can ask for a hint first or view a suggested fix with a step-by-step explanation.',
    technologies: ['Python', 'Streamlit', 'Gemini API', 'Pillow'],
    githubUrl: 'https://github.com/ak1bhasan/AI_Code_Debugger_App',
    liveDemoUrl: 'https://aidebug.streamlit.app/',
  },
]

export const otherProjects: Project[] = [
  {
    id: 'movie-recommender',
    name: 'Movie Recommender System',
    category: 'ml-dl',
    label: 'Machine learning',
    description:
      'Given a film title, this app recommends five movies with similar themes. I vectorized movie metadata into text features and used cosine similarity to rank the closest matches.',
    technologies: ['Python', 'scikit-learn', 'NLTK', 'Streamlit'],
    githubUrl: 'https://github.com/ak1bhasan/Movie-Recommender-System',
    liveDemoUrl: 'https://movie-recommender-system-iqko7nhkvwvuoeglp4pwid.streamlit.app/',
    screenshot: {
      src: '/images/projects/movie-recommender.webp',
      alt: 'Streamlit recommendations for Se7en with five film posters, titles and similarity scores.',
      width: 1280,
      height: 1132,
      caption: 'Five films ranked by content similarity to the selected title.',
    },
  },
  {
    id: 'shopnow',
    name: 'ShopNow',
    category: 'systems-web',
    label: 'Web application',
    description:
      'I built a Flask storefront with separate customer and admin accounts. Customers can keep a cart between visits and check out with a simulated payment. Admins can track orders and inventory.',
    technologies: ['Python', 'Flask', 'MySQL', 'SQLAlchemy'],
    githubUrl: 'https://github.com/ak1bhasan/ShopNow',
    screenshot: {
      src: '/images/projects/shopnow-home.webp',
      alt: 'ShopNow welcome page with links to the product catalog and account sign-in.',
      width: 1280,
      height: 603,
      caption: 'ShopNow’s server-rendered home page.',
    },
  },
  {
    id: 'algorithm-visualizer',
    name: 'Algorithm Visualizer',
    category: 'algorithms',
    label: 'Sorting and searching',
    description:
      'A teammate and I built a Java desktop app that animates sorting and searching one step at a time. Students can enter their own values and watch how the order changes.',
    technologies: ['Java', 'Swing', 'AWT'],
    githubUrl: 'https://github.com/ak1bhasan/Algorithm-Visualizer',
  },
  {
    id: 'knapsack-visualizer',
    name: '0/1 Knapsack Visualizer',
    category: 'algorithms',
    label: 'Dynamic programming',
    description:
      'A teammate and I wrote a C++ program that prints the full dynamic programming table. It traces each choice to show why a particular item ends up in the knapsack.',
    technologies: ['C++', 'Dynamic programming'],
    githubUrl: 'https://github.com/ak1bhasan/0-1_Knapsack_Visualizer',
  },
]

export const courseworkRepos: CourseworkRepo[] = [
  {
    name: 'ML_Journey',
    description: 'Data exploration, preprocessing, regression, classification, clustering and PCA.',
    technologies: ['scikit-learn', 'NumPy', 'Pandas'],
    githubUrl: 'https://github.com/ak1bhasan/ML_Journey',
  },
  {
    name: 'Deep-Learning',
    description: 'Perceptrons, backpropagation and building a training loop.',
    technologies: ['PyTorch', 'NumPy'],
    githubUrl: 'https://github.com/ak1bhasan/Deep-Learning',
  },
  {
    name: 'Advanced_Deep_Learning',
    description: 'Convolutional networks, sequence models and text representation.',
    technologies: ['PyTorch', 'torchvision', 'NLTK', 'spaCy'],
    githubUrl: 'https://github.com/ak1bhasan/Advanced_Deep_Learning',
  },
]
