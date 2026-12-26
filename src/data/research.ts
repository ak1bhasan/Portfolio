import type { ResearchAffiliation, ResearchStudy } from '../types/portfolio'

export const deepnetLabAffiliation: ResearchAffiliation = {
  name: 'DeepNet Lab',
  websiteUrl: 'https://deepnetlab.com/',
  researcherProfileUrl: 'https://deepnetlab.com/team/6852afd2-099e-435b-b76f-7e834449b22f',
}

export const wheatDiseaseResearch: ResearchStudy = {
  slug: 'wheat-disease-classification',
  path: '/research/wheat-disease-classification',
  eyebrow: 'Research in progress',
  title: 'Wheat Plant Disease Classification',
  statusLabel: 'Ongoing Research',
  affiliation: deepnetLabAffiliation,
  role: 'Undergraduate Research Assistant',
  domains: ['Computer Vision', 'Deep Learning', 'CNNs', 'Model Fusion'],
  homepageDescription:
    'At DeepNet Lab, I study CNN-based wheat leaf disease classification, focusing on model fusion, computational efficiency and whether models rely on disease symptoms or background cues.',
  metaDescription:
    'Ongoing undergraduate computer vision research at DeepNet Lab investigating ConvNeXt, EfficientNet, DenseNet, model fusion, efficiency and reliability for wheat plant disease classification.',
  summary:
    'Investigating CNN-based wheat leaf disease classification through comparative model evaluation, model fusion and analysis of computational efficiency and prediction reliability.',
  motivation:
    'Identifying wheat diseases from leaf images is difficult because symptoms vary in scale, texture and lighting and can look similar across classes. Larger vision models also add parameter and compute cost, and classifiers can score well by using background cues such as soil or framing instead of leaf lesions.',
  contributionsIntro:
    'As an Undergraduate Research Assistant at DeepNet Lab, my work on this study covers:',
  contributions: [
    'Dataset preparation and preprocessing.',
    'Training and evaluating baseline CNN models.',
    'Comparing model architectures and running model fusion experiments.',
    'Analyzing classification performance and computational complexity.',
    'Documenting experiments and refining evaluation procedures.',
  ],
  questions: [
    'How effectively can CNN models classify wheat leaf diseases?',
    'Can model fusion improve classification performance?',
    'What trade-offs exist between predictive performance and computational complexity?',
    'Do models rely on disease symptoms or background cues?',
  ],
  architecturesSummary:
    'The experiments compare three convolutional architecture families: ConvNeXt, EfficientNet and DenseNet. Each represents a different trade-off between accuracy and model size on wheat leaf images, and no architecture is selected as final while refinement continues.',
  fusionSummary:
    'In addition to single backbones, the study tests model fusion and ensemble learning to see whether combining architectures improves generalization. Any accuracy gain is weighed against the extra parameters and compute cost.',
  evaluationSummary:
    'Models are compared using classification performance, class-level error analysis and computational complexity. Validation results guide model refinement, while held-out test data supports final evaluation.',
  evaluationCriteria: [
    'Accuracy',
    'Macro-F1',
    'Precision and Recall',
    'Confusion Matrix',
    'Model Complexity',
  ],
  interpretability: {
    summary:
      'High classification accuracy does not guarantee that a model uses leaf lesions instead of background cues such as soil or framing. Checking visual attribution and shortcut sensitivity is part of the reliability analysis alongside ongoing efficiency and architecture work.',
    diagram: {
      src: '/images/wheat-pipeline.svg',
      alt: 'Conceptual CNN pipeline for wheat disease classification comparing leaf lesion cues against background shortcut clues.',
      width: 500,
      height: 320,
      label: 'Conceptual pipeline',
      caption:
        'Conceptual illustration of the ongoing investigation into disease-related visual features and background shortcuts. No experimental results are shown.',
    },
  },
  progressStages: [
    {
      name: 'Dataset preparation',
      status: 'Initial preparation completed',
      phase: 'completed-initial',
    },
    {
      name: 'Baseline model training',
      status: 'Initial experiments completed',
      phase: 'completed-initial',
    },
    {
      name: 'Comparative model evaluation',
      status: 'Initial evaluation completed',
      phase: 'completed-initial',
    },
    {
      name: 'Model fusion experiments',
      status: 'Initial experiments completed',
      phase: 'completed-initial',
    },
    {
      name: 'Computational efficiency analysis',
      status: 'Ongoing',
      phase: 'ongoing',
    },
    {
      name: 'Architecture refinement',
      status: 'Ongoing',
      phase: 'ongoing',
    },
  ],
  statusDisclosure:
    'This research is ongoing. Unpublished experimental findings and selected methodological details remain undisclosed.',
  outputs: [],
}

export const researchStudies: Record<string, ResearchStudy> = {
  [wheatDiseaseResearch.slug]: wheatDiseaseResearch,
}

export function getResearchStudy(slug: string): ResearchStudy | undefined {
  return researchStudies[slug]
}
