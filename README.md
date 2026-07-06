# GRE Mastery Lab — Full-Suite Prep Platform

A professional, fully offline GRE preparation platform designed to help students master GRE Vocabulary, Advanced Quantitative Reasoning, Logical Reasoning, and Data Analysis. 

Built entirely with pure **HTML5, Vanilla CSS, and Vanilla JavaScript**, the platform requires no compile steps, no package managers, and no external frameworks. It works completely offline, persisting progress and stats locally via the browser's `localStorage` API.

---

## 🚀 Key Features

### 1. Vocabulary Lab (1,000+ Words)
* **10 Progressive Levels**: From fundamental vocabulary to Expert-level summits.
* **Interactive Spaced Repetition System (SRS)**: Smart reviews scheduled at 1, 3, 7, 15, and 30-day intervals.
* **Multiple Study Modes**: Learn mode, flashcards, sentence completion drills, and comprehensive level tests.
* **Reading Passages**: 10 full-length GRE-style reading comprehension passages utilizing vocabulary from their respective levels.
* **Learning Games**: Speed Matching, Drag & Drop, and Memory Flip games for rapid recall.

### 2. Advanced Quant Mastery
* **Set Theory & Venn Diagrams**: Interactive, clickable 2- and 3-set Venn diagram tool using HTML5 Canvas composite operations.
* **Permutations, Combinations & Counting**: Core formulas, restrictions, and FCP tutorials.
* **Word Problems**: Elite 168–170 level multi-concept quant questions.
* **Quantitative Comparison (QC)**: Integrated ETS-style comparison questions with full explanations.

### 3. Logical Reasoning (Syllogisms)
* **Inference Rules**: Deep-dive tutorials on premises, contrapositives, negations, and necessary vs. sufficient conditions.
* **Syllogism Quizzes**: Focused question bank with logical diagrams, trap analysis, and shortcut guides.

### 4. Data Analysis Mastery Lab
* **14 Case Studies**: Visual diagrams, frequency tables, line charts, grouped bars, histograms, box plots, and scatter plots drawn dynamically in responsive SVG.
* **116 ETS-Style Questions**: Single choice, multiple select, numeric entry, and QC items.
* **Gauntlet Mode**: A 20-question 170-level challenge that automatically re-orders itself to prioritize your weakest concepts.
* **Personalized Plans**: Dynamic suggestions and GRE shortcuts generated based on topic performance.

### 5. Unified Dashboard & Analytics
* **Score Estimation**: Predicts your GRE Quant readiness score (130–170 range) dynamically using difficulty-weighted performance.
* **Real-time Accuracy Tracking**: Breaks down accuracy per concept, case study, and category.
* **Streak and Goal Management**: Encourages daily practice with custom daily goals and study streaks.
* **Tabbed Statistics Hub**: Dedicated analysis views for Vocabulary, Quant, and Data Analysis progress.
* **Theme Synchronization**: Integrated Dark / Light flat enterprise styling (resembles GitHub/Linear/Vercel) synced instantly across all sub-modules and SVG graphics.

---

## 📂 Folder Structure

```text
├── css/
│   └── styles.css                   # Main application stylesheet & design tokens
├── js/
│   ├── data/
│   │   ├── passages.js              # Reading comprehension passages
│   │   ├── quant-schema.js          # Helpers for compiling quant questions
│   │   ├── quant-settheory.js       # Set theory lesson content and quiz banks
│   │   ├── quant-tables.js          # Tables & Data Interpretation question banks
│   │   ├── quant-permcomb.js        # Permutations & Combinations lessons & banks
│   │   ├── quant-wordproblems.js    # Mixed elite word problems
│   │   ├── syllogisms.js            # Syllogisms lessons & question banks
│   │   ├── schema.js                # Vocab level loaders & schemas
│   │   └── words-01.js to words-10.js # Vocab database (100 words per level)
│   ├── lib/
│   │   └── lucide.min.js            # Offline Lucide icon pack
│   ├── app.js                       # Sidebar router, dashboard render, and stats controller
│   ├── games.js                     # Word matching, drag-and-drop, and memory games
│   ├── generators.js                # Quiz generator engine
│   ├── icons.js                     # Font-Awesome to Lucide shim and mutation observer
│   ├── learn.js                     # Vocab learning slides and SRS manager
│   ├── practice.js                  # Global practice and level test quiz engine
│   ├── quant.js                     # Quant hub renderer, VennTool, and Data Analysis iframe mounts
│   └── storage.js                   # LocalStorage adapters and aggregators
├── modules/
│   └── data-analysis/               # Data Analysis Sub-Module
│       ├── styles/
│       │   └── data-analysis.css    # Responsive theme-aware sub-module stylesheet
│       ├── index.html               # Sub-module iframe target entry-point
│       ├── data.js                  # 14 Case Studies + 20 Challenge gauntlet questions
│       ├── charts.js                # Pure SVG dynamic chart renderers
│       ├── progress.js              # postMessage progress synchronization bridge
│       └── renderer.js              # Data Analysis page state and interaction renderer
├── index.html                       # Global application entry point
├── STATUS.md                        # Project build status and validation log
└── README.md                        # Documentation and deployment guide
```

---

## 💻 Running the Project Locally

No local server setup or node server is required! You can run the app directly in your browser:

1. **Clone the repository**:
   ```bash
   git clone <your-github-repo-url>
   cd gre-mastery-lab
   ```
2. **Open `index.html`** directly in any modern browser (Chrome, Firefox, Safari, Edge).
   * *Alternatively*, you can use any standard static server like **Live Server** (VS Code extension) or run:
     ```bash
     # Using Python 3
     python -m http.server 8000
     ```
     Then navigate to `http://localhost:8000`.

---

## 🌐 Deploying to GitHub Pages

Since the app has no backend dependencies and runs entirely client-side, you can host it for free on GitHub Pages:

1. Push this folder to a new repository on GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of GRE Mastery Lab"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. On GitHub, navigate to your repository's **Settings** tab.
3. Click on the **Pages** section in the left sidebar.
4. Under **Build and deployment → Branch**, select `main` (or `master`) and folder `/ (root)`.
5. Click **Save**. Within 1–2 minutes, your website will be live at `https://<your-username>.github.io/<your-repo-name>/`!
