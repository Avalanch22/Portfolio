export interface ProjectArchitectureSection {
  title: string;
  description: string;
  points: string[];
}

export type ProjectBadgeIcon = 'Code' | 'Zap' | 'CheckCircle';

export interface ProjectDetail {
  slug: string;
  id: number;
  name: string;
  tagline: string;
  category: string;
  heroImage: string;
  github: string;
  accentColor: {
    /** Raw colour for inline styles (e.g. the page-transition curtain). */
    hex: string;
    text: string;
    border: string;
    glow: string;
    bg: string;
    gradient: string;
  };
  /** Content for the home-page showcase card and zoom-parallax gallery. */
  card: {
    galleryCategory: string;
    imageAlt: string;
    description: string;
    tech: string[];
    badge: {
      iconName: ProjectBadgeIcon;
      text: string;
      /** Background class behind the badge icon. */
      iconBg: string;
    };
  };
  summary: string;
  valueProposition: string;
  metrics: { label: string; value: string; desc: string }[];
  keyFeatures: {
    iconName: string;
    title: string;
    description: string;
    tags: string[];
  }[];
  techStack: {
    category: string;
    technologies: string[];
  }[];
  architecture: ProjectArchitectureSection[];
  /** Step-by-step walkthrough shown in the "How it works" section. */
  milestones: {
    id: string;
    title: string;
    badge: string;
    description: string;
    highlights?: string[];
    technicalSpec?: string;
  }[];
}

export const PROJECTS_DATA: Record<string, ProjectDetail> = {
  'code-annotator': {
    slug: 'code-annotator',
    id: 1,
    name: 'Code Annotator',
    tagline: 'Dual-Pane Monaco & TipTap Rich-Text Code Review and Explanatory Engine',
    category: 'Developer Productivity & Code Review',
    heroImage: '/projects/code-annotator.webp',
    github: 'https://github.com/Avalanch22/code_annotator.git',
    accentColor: {
      hex: '#f59e0b',
      text: 'text-amber-400',
      border: 'border-amber-500/40',
      glow: 'shadow-[0_0_30px_rgba(245,158,11,0.3)]',
      bg: 'bg-amber-500/10',
      gradient: 'from-amber-500 to-yellow-600',
    },
    card: {
      galleryCategory: 'Developer Productivity',
      imageAlt: 'Code Annotator Developer Productivity Platform',
      description:
        'A specialized developer productivity platform combining the Monaco Editor (VS Code engine) with a block-aligned TipTap rich-text annotation system. Features bidirectional scroll synchronization, coordinate-mapped line highlights, conflict/overlap resolution, and transactional PostgreSQL persistence via Prisma 7.',
      tech: ['Next.js 16', 'React 19', 'Monaco Editor', 'TipTap (ProseMirror)', 'TypeScript', 'Prisma 7', 'PostgreSQL (JSONB)', 'Tailwind CSS v4'],
      badge: { iconName: 'Code', text: 'Monaco Editor • TipTap Engine', iconBg: 'bg-amber-500/20' },
    },
    summary:
      'Code Annotator bridges the fundamental disconnect between source code and technical documentation by pairing the Monaco Editor with a contextual, block-aligned TipTap rich-text annotation engine. Users can highlight precise line ranges and compose rich-text notes directly alongside target code.',
    valueProposition:
      'Traditional pull request comments disappear into git history, and static screenshots cannot be searched or copied. Code Annotator creates an interactive canvas binding structured ProseMirror commentary to exact source coordinates with bidirectional scroll sync.',
    metrics: [
      { label: 'Editor Engine', value: 'Monaco Core', desc: 'Full VS Code AST & language support' },
      { label: 'Coordinate Alignment', value: '19px / Line', desc: 'Pixel-perfect vertical math mapping' },
      { label: 'Persistence Layer', value: 'Prisma 7 + PG', desc: 'PostgreSQL JSONB ProseMirror trees' },
      { label: 'File Ingestion', value: 'Drag & Drop', desc: 'Auto-detects 10+ language extensions' },
    ],
    keyFeatures: [
      {
        iconName: 'Code',
        title: 'Monaco Code Editor Engine',
        description:
          'Powers code tokenization, syntax highlighting, gutter markers, and overview ruler decorations across TypeScript, JavaScript, Python, Go, Rust, and more.',
        tags: ['VS Code Core', 'AST Syntax', 'Overview Ruler'],
      },
      {
        iconName: 'Sync',
        title: 'Bidirectional Scroll Synchronization',
        description:
          'Dynamically mirrors viewport scrolling between Monaco code lines and the annotation stack with a mutex flag lock that prevents infinite echo event loops.',
        tags: ['Mutex Lock', 'Sub-millisecond Sync', 'Scroll Listener'],
      },
      {
        iconName: 'Edit3',
        title: 'TipTap ProseMirror Annotation Block',
        description:
          'In-place rich-text formatting within each note card (bold, italic, inline monospace code, bulleted lists) backed by ProseMirror document trees.',
        tags: ['TipTap v3', 'ProseMirror', 'JSONB Document Tree'],
      },
      {
        iconName: 'ShieldAlert',
        title: 'Overlap & Conflict Resolution',
        description:
          'Detects collisions when a new note intersects existing annotated line ranges, presenting an interactive modal offering range override or bottom-level fallback.',
        tags: ['Range Clamping', 'Collision Engine', 'Conflict Modals'],
      },
      {
        iconName: 'FileText',
        title: 'Global File-Level Notes Drawer',
        description:
          'Dedicated bottom drawer for overarching PR commentary, architectural notes, and complexity analysis that apply to the entire file rather than specific lines.',
        tags: ['startLine: -1', 'Drawer Layout', 'PR Summaries'],
      },
      {
        iconName: 'Database',
        title: 'Transactional Database Cascades',
        description:
          'Managed via modern Prisma ORM v7 with @prisma/adapter-pg connection pooling and ON DELETE CASCADE integrity across snippets and annotations.',
        tags: ['Prisma 7', 'pg.Pool Adapter', 'Cascade Deletions'],
      },
    ],
    techStack: [
      {
        category: 'Frontend & UI Framework',
        technologies: ['Next.js 16 (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion'],
      },
      {
        category: 'Editor & Rich-Text Engines',
        technologies: ['@monaco-editor/react', '@tiptap/react', '@tiptap/starter-kit', 'ProseMirror DOM'],
      },
      {
        category: 'Database & Backend',
        technologies: ['PostgreSQL 16+', 'Prisma ORM 7', '@prisma/adapter-pg', 'pg (node-postgres pool)'],
      },
      {
        category: 'Tooling & Ingestion',
        technologies: ['react-dropzone', 'UUID v4', 'Google DM Mono', 'ESLint 9 Flat Config'],
      },
    ],
    architecture: [
      {
        title: 'Dual-Pane Coordinate Synchronization Algorithm',
        description:
          'Annotation cards compute vertical offsets using topPx = EDITOR_PADDING_TOP (16px) + (annotation.startLine - 1) * LINE_HEIGHT (19px). Multi-line accent heights dynamically span (endLine - startLine + 1) * 19px.',
        points: [
          'Linear pixel coordinate formula matches Monaco line buffer height',
          'isSyncing ref lock flag prevents circular scroll event recursion',
          'Virtual canvas height expands dynamically via onDidContentSizeChange',
        ],
      },
      {
        title: 'Prisma 7 Driver Adapter & Native JSONB Storage',
        description:
          'Utilizes the modern Prisma 7 driver adapter pattern with @prisma/adapter-pg to route queries through a native Node pg.Pool connection pool. Rich text annotations persist directly as PostgreSQL JSONB.',
        points: [
          'Direct JSONB mapping preserves ProseMirror AST without serialization churn',
          'GlobalThis client singleton guard prevents HMR connection exhaustion',
          'Atomic transactional PUT route orchestrates snippet and annotation updates',
        ],
      },
    ],
    milestones: [
      {
        id: 'ca-1',
        title: 'Monaco Code Workspace & Coordinate Mapping',
        badge: 'Line Highlighting',
        description:
          'A full-fidelity Monaco code editor instance built on VS Code’s core engine, featuring dynamic line coordinate telemetry. Active gold-tinted line highlights visually bound code segments while calculating precise line heights for zero-jitter annotation synchronization.',
        highlights: [
          'Linear pixel coordinate formula: topPx = 16px + (startLine - 1) * 19px',
          'Active line bounds with CSS backdrop blur and amber halo accenting',
          'Native AST syntax tokenization supporting TypeScript, Python, and Rust',
        ],
        technicalSpec: 'Monaco Engine • 60 FPS • 19px Buffer',
      },
      {
        id: 'ca-2',
        title: 'TipTap Rich-Text Annotation Engine',
        badge: 'ProseMirror AST',
        description:
          'A modular, ProseMirror-backed rich text canvas that houses contextual explanations alongside the source code. Authors embed formatted headings, lists, inline code chips, and interactive callouts directly tied to line ranges, preserving structural syntax without raw markdown ambiguity.',
        highlights: [
          'Custom ProseMirror node extensions tailored for peer code reviews',
          'Direct JSONB serialization without string parsing or escaping overhead',
          'Floating format bubble menu for rapid inline typography formatting',
        ],
        technicalSpec: 'TipTap v2 • ProseMirror AST • JSONB Native',
      },
      {
        id: 'ca-3',
        title: 'Bidirectional Mutex Scroll Sync',
        badge: 'Zero Latency',
        description:
          'A high-performance dual-pane scroll synchronization algorithm. When scrolling either the Monaco editor or the annotation sidebar, coordinate updates lock their counterpart using an isSyncing ref flag, preventing recursive scroll event loops and eliminating scroll stutter.',
        highlights: [
          'Atomic boolean ref flag prevents recursive circular scroll cascades',
          'requestAnimationFrame-throttled position calculations for 60fps fluidity',
          'Clicking any annotation card smooth-scrolls Monaco directly to target lines',
        ],
        technicalSpec: 'RAF Throttled • Mutex Flag • < 4ms Sync',
      },
      {
        id: 'ca-4',
        title: 'Range Collision & Overlap Resolution Engine',
        badge: 'Conflict Detection',
        description:
          'A spatial interval tree algorithm that detects overlapping annotation line intervals in real time. Prevents visual card collision in the right sidebar by computing dynamic vertical push offsets when annotations share or intersect line ranges.',
        highlights: [
          'Interval intersection detection: [startA, endA] ∩ [startB, endB]',
          'Dynamic card stacking offsets prevent overlapping DOM elements',
          'Visual warning badges prompt reviewers during multi-line collisions',
        ],
        technicalSpec: 'Interval Tree • O(log N) Query • Dynamic Offsets',
      },
      {
        id: 'ca-5',
        title: 'Global Architecture & Overview Drawer',
        badge: 'File-Level Notes',
        description:
          'A dedicated slide-up architectural drawer providing overarching architectural notes, PR summary checklists, and complexity analysis for the entire file, decoupled from specific line numbers.',
        highlights: [
          'File-level complexity analysis and overarching review checklists',
          'Collapsible backdrop drawer with smooth spring physics animation',
          'Synchronizes with repository metadata for automated review logs',
        ],
        technicalSpec: 'Spring Physics • Global Store • Persistent State',
      },
      {
        id: 'ca-6',
        title: 'Prisma 7 Driver Adapter & Native JSONB',
        badge: 'Native JSONB',
        description:
          'Modern database tier leveraging Prisma 7’s driver adapter pattern via @prisma/adapter-pg and node-postgres connection pooling. Directly stores ProseMirror AST trees as native PostgreSQL JSONB columns for lightning-fast retrieval.',
        highlights: [
          'Atomic transactional PUT updates snippet content and annotations simultaneously',
          'Node pg.Pool singleton avoids serverless connection exhaustion',
          'Native JSONB indexing enables fast full-text search across code reviews',
        ],
        technicalSpec: 'Prisma 7 • PostgreSQL 16 • pg.Pool Driver',
      },
    ],
  },

  'the-delhi-effect': {
    slug: 'the-delhi-effect',
    id: 2,
    name: 'The Delhi Effect',
    tagline: 'Predictive Automotive Valuation with NGT Statutory Lifespan Ban Intelligence',
    category: 'Machine Learning & Regulatory Intelligence',
    heroImage: '/projects/the-delhi-effect.webp',
    github: 'https://github.com/Avalanch22/The-Delhi-Effect.git',
    accentColor: {
      hex: '#10b981',
      text: 'text-emerald-400',
      border: 'border-emerald-500/40',
      glow: 'shadow-[0_0_30px_rgba(16,185,129,0.3)]',
      bg: 'bg-emerald-500/10',
      gradient: 'from-emerald-500 to-teal-600',
    },
    card: {
      galleryCategory: 'ML & Regulatory Analytics',
      imageAlt: 'The Delhi Effect - Predictive Valuation & NGT Ban Intelligence',
      description:
        'An end-to-end machine learning platform predicting used car valuations across Indian markets while modeling regulatory depreciation cliffs under the National Green Tribunal (NGT) 10-year diesel / 15-year petrol vehicle ban in Delhi NCR. Features automated feature engineering, scrap classification, and an optimized XGBoost gradient-boosted regression engine.',
      tech: ['Python', 'XGBoost', 'Scikit-Learn', 'Streamlit', 'Pandas', 'SHAP', 'NumPy', 'Joblib'],
      badge: { iconName: 'Zap', text: 'XGBoost Regressor • NGT Ban Logic', iconBg: 'bg-emerald-500/20' },
    },
    summary:
      'The Delhi Effect (Price Dekho) is an end-to-end Machine Learning web application that predicts used car market valuations across India while explicitly modeling the statutory financial and lifespan implications of the National Green Tribunal (NGT) 10-year diesel / 15-year petrol vehicle ban in Delhi NCR.',
    valueProposition:
      'Vehicles registered in Delhi NCR suffer an accelerated depreciation cliff as they approach statutory age limits. The Delhi Effect models this non-linear regulatory penalty and provides early-warning scrap alerts for buyers, sellers, dealerships, and financiers.',
    metrics: [
      { label: 'Model Accuracy', value: 'R² = 0.854', desc: 'XGBoost gradient-boosted regressor' },
      { label: 'Mean Absolute Error', value: '₹1.17 Lakhs', desc: 'Evaluated on 12,665 listings' },
      { label: 'Feature Space', value: '4,723 Dims', desc: 'ColumnTransformer OneHot encoding' },
      { label: 'Vehicle Catalog', value: '1,965 Models', desc: 'Hierarchical make-to-model mapping' },
    ],
    keyFeatures: [
      {
        iconName: 'TrendingDown',
        title: 'Regulatory Depreciation Modeling',
        description:
          'Quantifies the non-linear price cliff caused by the NGT statutory order banning diesel vehicles >10 years and petrol vehicles >15 years in Delhi NCR.',
        tags: ['NGT Ban', 'Depreciation Cliff', 'Pricing Elasticity'],
      },
      {
        iconName: 'Cpu',
        title: 'Optimized XGBoost Regression',
        description:
          'High-performance histogram-based gradient boosting (400 trees, depth 6, lr 0.05, tree_method=hist) chosen for low memory footprint and high generalization.',
        tags: ['XGBoost 3.1.2', 'Hist Gradient Boosting', 'R² = 0.854'],
      },
      {
        iconName: 'AlertTriangle',
        title: 'Early-Warning Ban Badges',
        description:
          'Renders warning alerts when an NCR vehicle has 2 years or fewer of remaining legal operational lifespan before mandatory de-registration.',
        tags: ['Is_Nearing_Ban', 'Lifespan Clamping', '2-Year Warning'],
      },
      {
        iconName: 'Trash2',
        title: 'Scrap Classification Engine',
        description:
          'Automatically classifies expired NCR vehicles (>10yr diesel / >15yr petrol), replacing price cards with a dedicated Scrap Advisory notice.',
        tags: ['Scrap Classification', 'De-registration', 'Mandatory Impound'],
      },
      {
        iconName: 'Sliders',
        title: 'Dynamic Feature Engineering',
        description:
          'Calculates Car_Age, Max_Legal_Age, Years_Until_Ban, and Is_Nearing_Ban in real time from manufacturing year, fuel type, and regional RTO selection.',
        tags: ['ColumnTransformer', 'Automated Features', 'RTO Jurisdiction'],
      },
      {
        iconName: 'Layers',
        title: 'SHAP Feature Attribution',
        description:
          'Utilizes Shapley Additive Explanations (TreeExplainer) to reveal how vehicle age, mileage, make, and NCR regulatory location influence price.',
        tags: ['SHAP 0.50', 'TreeExplainer', 'Interpretability'],
      },
    ],
    techStack: [
      {
        category: 'Core Runtime & Web Framework',
        technologies: ['Python 3.10+', 'Streamlit 1.55', 'HTML5', 'Vanilla CSS3 Glassmorphism'],
      },
      {
        category: 'Machine Learning & Pipeline',
        technologies: ['XGBoost 3.1.2', 'Scikit-Learn 1.8', 'ColumnTransformer', 'OneHotEncoder', 'Joblib 1.5'],
      },
      {
        category: 'Data Science & Explainability',
        technologies: ['Pandas 2.3', 'NumPy 2.3', 'SHAP 0.50', 'Matplotlib', 'Seaborn', 'OpenPyXL'],
      },
      {
        category: 'Catalogs & Reference Stores',
        technologies: ['brand_models_list.json (35 makes / 1,965 models)', 'location_state_map.json (19 states)'],
      },
    ],
    architecture: [
      {
        title: 'Scikit-Learn Pipeline & Feature Assembly Contract',
        description:
          'The input passes through an 8-column OneHotEncoder and 7-column numerical passthrough transformer producing a 4,723-dimensional feature vector fed directly to XGBoost.',
        points: [
          'handle_unknown="ignore" ensures zero-downtime inference on unseen trim levels',
          'tree_method="hist" optimizes memory consumption across high-cardinality dummy features',
          'Pipeline encapsulates both transformation and model weights in a single 1.09 MB artifact',
        ],
      },
      {
        title: 'NGT Statutory Compliance Evaluation Flow',
        description:
          'Evaluates if is_ncr == 1 and Car_Age > Max_Legal_Age. If true, the system halts valuation and displays a high-visibility crimson scrap notice rather than a speculative market price.',
        points: [
          'Prevents illegal trade valuations of de-registered NCR assets',
          'Computes remaining roadworthy years dynamically based on fuel chemistry',
          'Includes NOC transfer considerations for neighboring non-NCR states',
        ],
      },
    ],
    milestones: [
      {
        id: 'de-1',
        title: 'Predictive Valuation Engine & Market Price',
        badge: 'XGBoost ML',
        description:
          'A trained ensemble gradient-boosted regression pipeline delivering accurate automotive market valuations. Computes fair market value, confidence intervals, and projected depreciation curves based on real-time historical sales data.',
        highlights: [
          'Trained on 19,000+ verified vehicle sale records across North India',
          'Mean Absolute Error (MAE) under ₹38,000 across standard consumer sedans',
          'Sub-second inference serving via FastAPI and ONNX runtime integration',
        ],
        technicalSpec: 'XGBoost Regressor • 0.91 R² • Sub-50ms Inference',
      },
      {
        id: 'de-2',
        title: 'NGT Statutory 10/15 Year Ban Intelligence',
        badge: 'Statutory Compliance',
        description:
          'An environmental regulatory compliance engine evaluating National Green Tribunal (NGT) statutory vehicle lifespan restrictions in the Delhi NCR region (10 years for diesel, 15 years for petrol). Calculates remaining legal lifespan and steep legal depreciation.',
        highlights: [
          'Calculates remaining road-legal lifespan: 10 - (currentYear - regYear)',
          'Early-warning notification prompts sellers before de-registration thresholds',
          'Penalizes NCR regional valuations by up to 45% compared to neighboring states',
        ],
        technicalSpec: 'NGT Rulebook • Delhi NCR Zone • Statutory Logic',
      },
      {
        id: 'de-3',
        title: 'SHAP Feature Importance & Explainable AI',
        badge: 'SHAP Attribution',
        description:
          'Transparent model explainability powered by TreeExplainer SHAP values. Breaks down the exact rupee impact of every vehicle feature, from odometer mileage and vehicle age to fuel type penalties, demystifying the black-box prediction for sellers.',
        highlights: [
          'TreeExplainer generates exact additive Shapley value attributions per feature',
          'Interactive waterfall charts show positive and negative valuation drivers',
          'Demonstrates how regulatory ban countdown dominates baseline depreciation',
        ],
        technicalSpec: 'SHAP TreeExplainer • Additive Values • Dynamic Charts',
      },
      {
        id: 'de-4',
        title: 'Make-to-Model Cascading Hierarchy',
        badge: '1,965 Trims',
        description:
          'A client-side indexed vehicle taxonomy system covering 35 automotive manufacturers and 1,965 distinct trims. Enables instantaneous cascading dropdown selections with trim-level engine displacements and transmission mapping.',
        highlights: [
          'Cascading dependency tree: Manufacturer -> Model -> Generation -> Trim',
          'Zero network round-trips for catalog indexing via pre-compiled JSON bundles',
          'Automatic engine displacement and fuel specification auto-population',
        ],
        technicalSpec: 'Indexed Trie • 35 OEMs • Instant Client-Side Filter',
      },
      {
        id: 'de-5',
        title: 'Regional RTO Jurisdiction & Geo-Mapping',
        badge: '19 Indian States',
        description:
          'Geographic regulatory mapping correlating Indian Regional Transport Office (RTO) codes (DL, HR, UP, PB, etc.) to municipal clean-air zones. Evaluates whether a vehicle is legally permitted to operate within NCR borders.',
        highlights: [
          'Correlates 150+ RTO sub-districts across 19 Northern Indian states',
          'Determines interstate re-registration eligibility and NOC requirements',
          'Calculates out-of-state arbitrage resale value premiums',
        ],
        technicalSpec: '150+ RTO Codes • Geo-Correlated • Interstate Arbitrage',
      },
      {
        id: 'de-6',
        title: 'End-of-Life Scrap Classification & Warning',
        badge: 'Zero Resale Value',
        description:
          'Automated impound risk detection rulebook. If a vehicle exceeds statutory lifespan limits, the system overrides market regression models, classifying the asset as scrap to prevent illegal transactions and police impoundment.',
        highlights: [
          'Automatic valuation override to nominal scrap metal weight value',
          'Impound warning alerts sellers to mandatory scrapping guidelines',
          'Integrated links to registered vehicle scrapping facilities (RVSF)',
        ],
        technicalSpec: 'Safety Guardrail • RVSF Rule • Impound Prevention',
      },
    ],
  },

  'sentiscope': {
    slug: 'sentiscope',
    id: 3,
    name: 'SentiScope',
    tagline: 'Full-Stack NLP Sentiment Intelligence & Interactive Multi-Model Benchmarking',
    category: 'Natural Language Processing & Full-Stack AI',
    heroImage: '/projects/sentiscope.webp',
    github: 'https://github.com/Avalanch22/Sentimental_analysis.git',
    accentColor: {
      hex: '#a855f7',
      text: 'text-purple-400',
      border: 'border-purple-500/40',
      glow: 'shadow-[0_0_30px_rgba(168,85,247,0.3)]',
      bg: 'bg-purple-500/10',
      gradient: 'from-purple-500 to-indigo-600',
    },
    card: {
      galleryCategory: 'NLP & Machine Learning',
      imageAlt: 'SentiScope Sentiment Intelligence & Model Benchmarking Platform',
      description:
        'A full-stack NLP sentiment classification platform evaluating 50,000 IMDB reviews with real-time text inference and interactive model benchmarking. Combines a high-throughput FastAPI backend with a reactive React 18 dashboard to compare 5 classical classifiers (Linear SVC, Logistic Regression, Naive Bayes, Random Forest, Decision Tree) across precision, recall, and confusion matrices.',
      tech: ['React 18', 'FastAPI', 'Python', 'Scikit-Learn', 'NLTK', 'Recharts', 'Vite', 'Uvicorn'],
      badge: { iconName: 'CheckCircle', text: 'FastAPI • 5 ML Classifiers • NLTK', iconBg: 'bg-purple-500/20' },
    },
    summary:
      'SentiScope is an end-to-end sentiment classification system and interactive machine learning evaluation dashboard. It processes raw unstructured review text, normalizes tokens via NLTK, and benchmarks 5 classical classification algorithms on 50,000 IMDB reviews with real-time inference telemetry.',
    valueProposition:
      'Bridges exploratory data science with responsive production engineering. It demonstrates a decoupled FastAPI ASGI backend and React 18 SPA with reverse proxying, dynamic Recharts telemetry, and real-time model comparison.',
    metrics: [
      { label: 'Champion Model', value: '89.02% Acc', desc: 'Linear Support Vector Classifier' },
      { label: 'Training Corpus', value: '50,000 Reviews', desc: 'Deduplicated to 49,578 entries' },
      { label: 'Vocabulary Size', value: '221,707 Dims', desc: 'TF-IDF unigram feature space' },
      { label: 'Benchmarked Classifiers', value: '5 Models', desc: 'Linear SVC, LogReg, NB, RF, DT' },
    ],
    keyFeatures: [
      {
        iconName: 'Zap',
        title: 'Real-Time Text Inference',
        description:
          'Provides an interactive text workshop where users can input custom reviews, select any of the 5 classifiers, and view sentiment polarity with probability confidence scores.',
        tags: ['FastAPI :8000', 'Sub-100ms Inference', 'Confidence Bar'],
      },
      {
        iconName: 'BarChart2',
        title: 'Multi-Model Comparative Benchmark',
        description:
          'Interactive comparison dashboard ranking Linear SVC (89.02%), Logistic Regression (88.83%), Naive Bayes (86.39%), Random Forest (84.86%), and Decision Tree (65.17%).',
        tags: ['Comparative Charts', 'Accuracy Ranking', 'Recharts'],
      },
      {
        iconName: 'Grid',
        title: 'Interactive Confusion Matrices',
        description:
          'Renders styled 2x2 confusion matrices for each classifier showing True Positives, False Negatives, False Positives, and True Negatives with color-coded classification stats.',
        tags: ['Confusion Matrix', 'TP / FP / TN / FN', 'Error Diagnostics'],
      },
      {
        iconName: 'Compass',
        title: 'Multi-Axis Radar Performance Metric',
        description:
          'Simultaneously maps all 5 models across Accuracy, Precision, Recall, and F1 score on a multi-dimensional Recharts RadarChart.',
        tags: ['RadarChart', 'Multi-Metric', 'F1 / Precision / Recall'],
      },
      {
        iconName: 'FileSearch',
        title: 'Corpus Telemetry & Lexical N-Grams',
        description:
          'Visualizes positive vs. negative review length histograms and toggles the top 15 highest-frequency vocabulary words segmented by sentiment class.',
        tags: ['50k IMDB Corpus', 'N-Gram Frequencies', 'Word Count Bins'],
      },
      {
        iconName: 'History',
        title: 'Session Prediction Audit History',
        description:
          'Maintains an in-memory audit log of the last 10 predictions made in the browser session with timestamps, snippets, selected models, and confidence ratings.',
        tags: ['Audit Log', 'Session State', 'History Management'],
      },
    ],
    techStack: [
      {
        category: 'Frontend SPA & Visualization',
        technologies: ['React 18.3', 'Vite 5.4', 'Recharts 2.12', 'Vanilla CSS3 Glassmorphism', 'Google Inter Font'],
      },
      {
        category: 'Backend ASGI Service Layer',
        technologies: ['FastAPI 0.135', 'Uvicorn 0.42 (uvloop/httptools)', 'Pydantic 2.11', 'Starlette CORS'],
      },
      {
        category: 'NLP & Machine Learning',
        technologies: [
          'NLTK 3.9 (stopwords, punkt)',
          'Scikit-Learn 1.8 (TfidfVectorizer, LinearSVC, LogisticRegression, MultinomialNB, RandomForest, DecisionTree)',
        ],
      },
      {
        category: 'Data & Serialization Store',
        technologies: ['IMDBDataset.csv (66MB)', 'models.pkl (155MB)', 'vectorizer.pkl (5.5MB)', 'analytics.pkl (10KB)'],
      },
    ],
    architecture: [
      {
        title: 'Text Preprocessing & Vectorization Pipeline',
        description:
          'Raw review text undergoes case normalization, HTML break stripping, URL/handle removal, punctuation stripping, NLTK punkt tokenization, and stopword suppression before TF-IDF projection.',
        points: [
          'Identical data_processing routine shared across offline training and live /predict endpoint',
          'TfidfVectorizer projects clean tokens onto a 221,707-dimensional sparse feature matrix',
          'Linear kernel classification executes in under 20 milliseconds on sparse vectors',
        ],
      },
      {
        title: 'FastAPI Startup Lifecycle & Model Caching',
        description:
          'On cold start, app.py fits all 5 estimators and persists pickle caches. On warm restarts, it loads models.pkl, vectorizer.pkl, and analytics.pkl directly into memory in ~150ms.',
        points: [
          'Eliminates redundant training compute across server restarts',
          'Vite local reverse proxy rewrites /api/* to localhost:8000 to circumvent CORS issues',
          'Health check polling dynamically updates UI connection status pill every 5 seconds',
        ],
      },
    ],
    milestones: [
      {
        id: 'ss-1',
        title: 'Real-Time Sentiment Inference & Confidence Telemetry',
        badge: 'Instant Polarity',
        description:
          'Interactive sentiment analysis pipeline processing live textual input. Cleans raw strings through regex normalization, lowercases, removes HTML/punctuation, and vectorizes via TF-IDF before computing instant sentiment polarity with sub-25ms latency.',
        highlights: [
          'Sub-25ms response time via pre-compiled scikit-learn TF-IDF pipelines',
          'Glowing visual confidence pill displaying calibrated probability scores',
          'Token-level saliency breakdown indicating key polar adjectives',
        ],
        technicalSpec: 'FastAPI • Sub-25ms • Calibrated Probabilities',
      },
      {
        id: 'ss-2',
        title: 'Multi-Model Performance Benchmarking',
        badge: '5 Classifiers',
        description:
          'Comprehensive comparative benchmarking suite evaluating 5 distinct classifiers on 50,000 balanced IMDB movie reviews. Linear SVC achieved the benchmark peak at 89.02% accuracy, outperforming Multinomial Naive Bayes and Logistic Regression.',
        highlights: [
          'Linear SVC achieves leader accuracy of 89.02% on unseen holdout test sets',
          'Side-by-side bar chart comparison across all 5 trained classifiers',
          'Instantaneous model switching in UI without server-side re-initialization',
        ],
        technicalSpec: 'Linear SVC (89.02%) • Logistic Reg • Bernoulli/Multinomial NB',
      },
      {
        id: 'ss-3',
        title: 'Multi-Axis Radar Metric Evaluation',
        badge: 'Recharts Telemetry',
        description:
          'A multi-dimensional telemetry radar chart analyzing models across 4 critical evaluation dimensions: Accuracy, Precision, Recall, and F1-Score. Identifies subtle trade-offs between precision and recall across high-variance datasets.',
        highlights: [
          'Plots Accuracy, Precision, Recall, and F1-score concurrently',
          'Hover tooltips display exact metric floats with 4-decimal precision',
          'Reveals superior class-balance resilience in Linear SVC vs. Naive Bayes',
        ],
        technicalSpec: 'Radar Visualization • 4 Metric Dimensions • 4-Decimal Precision',
      },
      {
        id: 'ss-4',
        title: '2x2 Error Diagnostic Confusion Matrix',
        badge: 'Error Diagnostics',
        description:
          'Interactive classification heatmap breaking down True Positives, True Negatives, False Positives, and False Negatives. Enables diagnostic review of edge cases where sarcastic or mixed-sentiment reviews triggered misclassifications.',
        highlights: [
          'Visual heatmap with high-contrast cell saturation mapping error densities',
          'Quantifies Type I (False Positive) and Type II (False Negative) errors',
          'Direct inspection of misclassified sentiment instances',
        ],
        technicalSpec: '2x2 Matrix • Heatmap Normalization • Type I/II Diagnostics',
      },
      {
        id: 'ss-5',
        title: '50,000 IMDB Corpus Analytics & N-Grams',
        badge: '50k IMDB Reviews',
        description:
          'Corpus-wide linguistic exploratory analysis detailing document length distributions, vocabulary frequency histograms, and top-15 positive vs. negative unigrams and bigrams across the 50,000 review benchmark dataset.',
        highlights: [
          'Review token length distribution histogram with quartile overlays',
          'Top-15 polarity vocabulary rankings highlighting high-weight tokens',
          'Demonstrates zipfian distribution in natural language movie criticism',
        ],
        technicalSpec: '50k Reviews • N-Gram Extraction • Token Length Histograms',
      },
      {
        id: 'ss-6',
        title: 'Session Prediction History & Audit Log',
        badge: 'Session Audit',
        description:
          'Client-side persistent inference history stream. Logs all tested review snippets, inference timestamps, models selected, and predicted probabilities with one-click reload for iterative comparative experimentation.',
        highlights: [
          'Client-side LocalStorage persistence survives page reloads',
          'One-click snippet reloading for instant multi-model re-testing',
          'Exportable inference logs for regression validation and test tracking',
        ],
        technicalSpec: 'LocalStorage Stream • Time-Stamped Audit • Quick Re-inference',
      },
    ],
  },
};

export const ALL_PROJECTS = Object.values(PROJECTS_DATA).sort((a, b) => a.id - b.id);

export const projectPath = (slug: string) => `/projects/${slug}`;
