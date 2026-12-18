import type { ResearchAffiliation, ResearchStudy } from '../types/portfolio'

export const deepnetLabAffiliation: ResearchAffiliation = {
  name: 'DeepNet Lab',
  websiteUrl: 'https://deepnetlab.com/',
  researcherProfileUrl: 'https://deepnetlab.com/team/6852afd2-099e-435b-b76f-7e834449b22f',
}

export const wheatDiseaseResearch: ResearchStudy = {
  slug: 'wheat-disease-classification',
  path: '/research/wheat-disease-classification',
  eyebrow: 'Research in progress · DeepNet Lab',
  title: 'Wheat Plant Disease Classification',
  statusLabel: 'Ongoing Research',
  affiliation: deepnetLabAffiliation,
  role: 'Undergraduate Research Assistant',
  domains: ['Computer Vision', 'Deep Learning', 'CNNs', 'Model Fusion'],
  homepageDescription:
    'Investigating how deep learning models identify diseases in wheat leaf images, with a focus on classification performance, computational efficiency and whether models rely on disease symptoms or background cues.',
  homepageSupporting:
    'My work explores CNN-based architectures, comparative model evaluation and ensemble learning for plant disease classification.',
  metaDescription:
    'Ongoing undergraduate computer vision research at DeepNet Lab investigating ConvNeXt, EfficientNet, DenseNet, model fusion, efficiency and reliability for wheat plant disease classification.',
  summary:
    'Ongoing undergraduate computer vision research at DeepNet Lab investigating CNN architectures, comparative model evaluation, ensemble learning and prediction reliability for wheat leaf disease classification.',
  motivation: [
    'Classifying plant diseases from wheat leaf images is challenging because symptoms vary across scale, texture and lighting while visually overlapping across categories. Stronger vision models also tend to increase parameter count and compute cost, making the trade-off between accuracy and efficiency a practical concern.',
    'Equally important is model reliability: convolutional classifiers can score well while relying on background cues such as soil, foliage or framing rather than genuine leaf lesions. This study investigates both predictive performance and what visual evidence models actually use.',
  ],
  questions: [
    'How effectively can CNN-based architectures classify wheat plant diseases from leaf imagery?',
    'Can model fusion improve classification performance compared with individual CNN architectures?',
    'How can classification performance be balanced against parameter complexity and computational cost?',
    'Do classification models rely on disease-related visual features on the leaf or on irrelevant background information?',
  ],
  methodologyIntro:
    'The study progresses from standardized dataset preparation and single-backbone baselines to comparative evaluation, model fusion experiments and ongoing efficiency and architecture refinement.',
  methodologyStages: [
    {
      name: 'Dataset preparation',
      status: 'Initial preparation completed',
      phase: 'completed-initial',
      summary:
        'Structured image splits and standardized preprocessing workflows for consistent baseline training.',
    },
    {
      name: 'Baseline model training',
      status: 'Initial experiments completed',
      phase: 'completed-initial',
      summary:
        'Trained initial transfer-learning CNN baselines across candidate convolutional families.',
    },
    {
      name: 'Comparative model evaluation',
      status: 'Initial evaluation completed',
      phase: 'completed-initial',
      summary:
        'Conducted initial cross-architecture comparisons under unified validation criteria.',
    },
    {
      name: 'Model fusion',
      status: 'Initial experiments completed',
      phase: 'completed-initial',
      summary:
        'Completed initial ensemble learning and model fusion experiments combining complementary CNN backbones.',
    },
    {
      name: 'Computational efficiency analysis',
      status: 'Ongoing',
      phase: 'ongoing',
      summary:
        'Evaluating parameter complexity and computational overhead against classification performance.',
    },
    {
      name: 'Architecture refinement',
      status: 'Ongoing',
      phase: 'ongoing',
      summary:
        'Refining candidate architectures and experimental protocols prior to final validation.',
    },
  ],
  architecturesIntro:
    'Comparative evaluation spans three established convolutional architecture families representing distinct structural trade-offs. No architecture or combination is reported as final while refinement remains ongoing.',
  architectures: [
    {
      name: 'ConvNeXt',
      role: 'Modernized pure-convolutional family studied for hierarchical spatial representation on fine-grained leaf textures.',
    },
    {
      name: 'EfficientNet',
      role: 'Compound-scaled convolutional family examined for its balance between classification accuracy and lower parameter complexity.',
    },
    {
      name: 'DenseNet',
      role: 'Densely connected convolutional family evaluated for multi-scale feature reuse across shallow and deep visual layers.',
    },
  ],
  fusionIntro:
    'Alongside single backbones, the study investigates model fusion and ensemble learning to examine whether complementary CNN representations improve generalization, while weighing any added complexity against computational efficiency.',
  fusionPoints: [
    {
      title: 'Complementary predictions and generalization',
      detail:
        'Combining distinct CNN families can offset individual model blind spots on ambiguous leaf samples, provided gains hold under out-of-sample evaluation.',
    },
    {
      title: 'Performance versus complexity trade-offs',
      detail:
        'Ensemble approaches raise parameter count and inference cost, so fusion behavior is assessed jointly with efficiency rather than accuracy alone.',
    },
  ],
  evaluationIntro:
    'Models are evaluated jointly on classification quality and computational cost. Unpublished metrics, fusion configurations and benchmark tables are intentionally omitted while validation is ongoing.',
  evaluationValidationNote:
    'Validation splits guide comparative analysis and refinement, while final generalization assessment is reserved for held-out test data.',
  evaluationCriteria: [
    {
      name: 'Accuracy',
      purpose: 'Overall proportion of correctly classified leaf samples.',
    },
    {
      name: 'Precision & Recall',
      purpose: 'Class-level reliability of positive predictions and detection coverage per disease category.',
    },
    {
      name: 'Macro-F1 score',
      purpose: 'Equal-weight harmonic balance across all classes, preventing majority classes from masking weak categories.',
    },
    {
      name: 'Confusion matrix',
      purpose: 'Pinpoints recurring misclassifications between visually similar leaf conditions.',
    },
    {
      name: 'Parameter count & compute cost',
      purpose: 'Tracks model footprint and inference overhead across single backbones and fused models.',
    },
  ],
  interpretability: {
    summary: [
      'Accuracy alone cannot guarantee that a classifier relies on actual disease pathology rather than background shortcuts. Investigating visual attribution and shortcut sensitivity remains an active research priority before final conclusions are drawn.',
    ],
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
  contributionsIntro:
    'As an Undergraduate Research Assistant at DeepNet Lab, my work covers experimental execution, comparative analysis and documentation.',
  contributions: [
    'Dataset preparation, preprocessing setup and controlled split organization.',
    'Training and evaluating baseline CNN architectures across ConvNeXt, EfficientNet and DenseNet families.',
    'Running initial comparative evaluations and model fusion experiments.',
    'Analyzing performance versus computational efficiency trade-offs and refining experimental workflows.',
    'Documenting methodology, protocols and ongoing observations.',
  ],
  statusDisclosure:
    'This is ongoing undergraduate research. Selected methodological details are presented here, while unpublished experimental findings remain undisclosed.',
  currentActivities: [
    'Initial dataset preparation, baseline training, comparative evaluation and initial model fusion experiments completed.',
    'Ongoing computational efficiency analysis across candidate architectures and ensembles.',
    'Ongoing architecture refinement and experimental protocol tightening.',
  ],
  futureObjectives: [
    'Conduct interpretability and background-shortcut sensitivity analysis on refined models.',
    'Complete final held-out validation across finalized architectures and fusion candidates.',
    'Prepare verified results for formal academic reporting once validation concludes.',
  ],
  outputs: [],
}

export const researchStudies: Record<string, ResearchStudy> = {
  [wheatDiseaseResearch.slug]: wheatDiseaseResearch,
}

export function getResearchStudy(slug: string): ResearchStudy | undefined {
  return researchStudies[slug]
}
