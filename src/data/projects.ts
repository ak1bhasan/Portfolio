import type {
  CourseworkRepo,
  FeaturedProject,
  Project,
} from '../types/portfolio'

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'zenflow',
    name: 'ZenFlow',
    category: 'software',
    label: 'Web application · Team project',
    description:
      'A team project for managing student tasks, calendars, budgets and expenses. I worked on the backend API, building the analytics endpoint, scheduled reminders, authentication flows and automated tests.',
    technologies: ['Next.js', 'TypeScript', 'Django REST Framework', 'PostgreSQL'],
    githubUrl: 'https://github.com/ak1bhasan/ZenFlow',
    liveDemoUrl: 'https://zenflowbd.vercel.app/',
    caseStudySlug: 'zenflow',
    caseStudyPath: '/projects/zenflow',
    galleryTone: 'light',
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
  },
  {
    id: 'compilecraft',
    name: 'CompileCraft',
    category: 'software',
    label: 'Compiler design · Individual project',
    description:
      'An educational compiler for subsets of C, C++ and Java. It displays tokens, syntax trees and three-address code, and runs compiled programs on a custom virtual machine.',
    technologies: ['C', 'Flex', 'Bison', 'Electron', 'TypeScript'],
    githubUrl: 'https://github.com/ak1bhasan/CompileCraft',
    caseStudySlug: 'compilecraft',
    caseStudyPath: '/projects/compilecraft',
    galleryTone: 'dark',
    gallery: [
      {
        src: '/images/projects/compilecraft-ide.webp',
        alt: 'CompileCraft desktop editor showing C source code, generated three-address code instructions and virtual machine console output.',
        width: 1280,
        height: 800,
        label: 'TAC & Output',
        caption: 'The Electron editor displays generated three-address code alongside source and VM output.',
      },
      {
        src: '/images/projects/compilecraft-ast.webp',
        alt: 'CompileCraft desktop editor showing the shared Abstract Syntax Tree panel for a compiled C program.',
        width: 1280,
        height: 800,
        label: 'AST',
        caption: 'Unified Abstract Syntax Tree constructed directly during Bison parsing.',
      },
      {
        src: '/images/projects/compilecraft-console.webp',
        alt: 'CompileCraft desktop editor running a C++ program with Flex token inspection and interactive console input.',
        width: 1280,
        height: 800,
        label: 'Tokens & I/O',
        caption: 'Interactive stdin/stdout console streaming through the custom TAC virtual machine with live Flex tokens.',
      },
    ],
  },
]

export const additionalProjects: Project[] = [
  {
    id: 'amazon-sentiment',
    name: 'Amazon Review Sentiment Analysis',
    category: 'ml-dl',
    label: 'Deep learning · Individual project',
    resultHighlight: '90.18% test accuracy (GRU) · LSTM 88.86% · Simple RNN 81.56%',
    description:
      'Compared Simple RNN, LSTM and GRU architectures for sentiment classification on 50,000 Amazon reviews, using a held-out test set for evaluation.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'scikit-learn'],
    githubUrl: 'https://github.com/ak1bhasan/amazon-review-sentiment-analysis',
    screenshot: {
      src: '/images/projects/sentiment-comparison.webp',
      alt: 'Bar chart comparing held-out test accuracy, precision, recall and F1 for Simple RNN, LSTM and GRU, with GRU reaching 90.18% test accuracy, LSTM 88.86% and Simple RNN 81.56%.',
      width: 1280,
      height: 815,
      caption:
        'Held-out test results with sequence masking, where GRU reached 90.18% accuracy, LSTM 88.86% and Simple RNN 81.56%.',
    },
  },
  {
    id: 'movie-recommender',
    name: 'Movie Recommender System',
    category: 'ml-dl',
    label: 'Machine learning · Individual project',
    description:
      'Given a film title, this app recommends five movies with similar themes by vectorizing movie metadata into text features and ranking the closest matches with cosine similarity.',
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
    id: 'study-assistant',
    name: 'AI Study Assistant',
    category: 'ml-dl',
    label: 'Applied AI · Individual project',
    description:
      'Converts lecture materials into structured notes, quizzes and audio explanations using Gemini AI.',
    technologies: ['Python', 'Streamlit', 'Gemini API', 'gTTS'],
    githubUrl: 'https://github.com/ak1bhasan/AI_Study_Assistant',
    liveDemoUrl: 'https://ai-studyassistant.streamlit.app/',
  },
  {
    id: 'code-debugger',
    name: 'AI Code Debugger',
    category: 'ml-dl',
    label: 'Applied AI · Individual project',
    description:
      'Analyzes screenshots of programming errors and provides hints, suggested fixes and step-by-step explanations using Gemini AI.',
    technologies: ['Python', 'Streamlit', 'Gemini API', 'Pillow'],
    githubUrl: 'https://github.com/ak1bhasan/AI_Code_Debugger_App',
    liveDemoUrl: 'https://aidebug.streamlit.app/',
  },
]

export const moreProjects: Project[] = [
  {
    id: 'shopnow',
    name: 'ShopNow',
    category: 'software',
    label: 'Web application',
    description:
      'Flask storefront with separate customer and admin accounts. Customers keep a persistent cart between visits and check out with a simulated payment, while admins track orders and inventory.',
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
      'Collaborative Java desktop app that animates sorting and searching one step at a time. Students can enter their own values and watch how the order changes.',
    technologies: ['Java', 'Swing', 'AWT'],
    githubUrl: 'https://github.com/ak1bhasan/Algorithm-Visualizer',
  },
  {
    id: 'knapsack-visualizer',
    name: '0/1 Knapsack Visualizer',
    category: 'algorithms',
    label: 'Dynamic programming',
    description:
      'Collaborative C++ program that prints the full dynamic programming table and traces each choice to show why a particular item ends up in the knapsack.',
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
