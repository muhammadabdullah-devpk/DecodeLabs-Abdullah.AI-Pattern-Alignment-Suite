# DecodeLabs – Abdullah.AI Pattern Alignment Suite
### Project 3: Cognitive Personalization & Similarity Engine

<!-- High-Fidelity Badges -->
<div align="left">
  <img src="https://img.shields.io/badge/Algorithm-Cosine%20Similarity-blueviolet?style=for-the-badge" alt="Cosine Similarity Badge">
  <img src="https://img.shields.io/badge/Logic-Jaccard%20Index-emerald?style=for-the-badge" alt="Jaccard Index Badge">
  <img src="https://img.shields.io/badge/Architecture-Feedback%20Reinforcement-ff4f81?style=for-the-badge" alt="Reinforcement Learning Badge">
  <img src="https://img.shields.io/badge/Verification-Math%20Assertions%20Passed-success?style=for-the-badge" alt="Verification Status Badge">
  <img src="https://img.shields.io/badge/Engineer-Muhammad%20Abdullah-blue?style=for-the-badge" alt="Developer Badge">
</div>

---

## 📌 Project Overview
**DecodeLabs – Abdullah.AI Pattern Alignment Suite** is an advanced cognitive recommendation sandbox designed and built by **Muhammad Abdullah**. Rather than relying on black-box neural networks, this suite operates on explicit vector geometry, demonstrating how raw user interaction profiles map to multi-dimensional content attributes through mathematical alignment.

The system incorporates:
1. **150 Highly Localized Items** (50 Movies, 50 Books, and 50 Games relevant to Pakistan's classic and modern pop-culture).
2. **Cosine Similarity Matching** to calculate alignment angles in a 5D metric space.
3. **Jaccard Tag Overlap Boost** to combine user textual search with coordinate projections.
4. **Reinforcement Feedback Loops** that automatically tune user profile coordinate vectors.

---

## 🗺️ System Architecture & Data Pipeline

The flow diagram below illustrates how user interactions adjust parameters and how calculations are combined to produce instant rank-sorted recommendations:

```mermaid
graph TD
    A[User Sliders & Filters] -->|Generate| B(User Profile Vector U)
    C[User Text Tag Input] -->|Generate| D(User Tags List)
    
    B -->|Cosine Similarity Math| E{Matching Engine}
    D -->|Jaccard Overlap Math| E
    
    F[(Database: 150 Pak Items)] -->|Vectors & Tags| E
    E -->|Combine Scores: w_v * Cos + w_t * Jacc| G[Rank-Sorted Recommendations]
    
    G -->|User Likes/Dislikes Card| H[Reinforcement Loop]
    H -->|Nudge Vector: +α / -α| A
```

---

## 🧮 Algorithmic Mechanics

Both the user state and content items are projected onto a **5-Dimensional Metric Vector Space**:

$$\mathbf{X} = [x_{\text{action}}, x_{\text{pacing}}, x_{\text{vibe}}, x_{\text{complexity}}, x_{\text{era}}]$$

where all dimension coordinates are normalized: $x_n \in [0.0, 1.0]$.

### 1. Vector Projection (Cosine Similarity)
The core alignment engine computes the cosine of the angle between the User Vector ($\mathbf{U}$) and the Item Vector ($\mathbf{I}$), measuring relative trait ratios rather than scale:

$$\text{Similarity}(\mathbf{U}, \mathbf{I}) = \frac{\mathbf{U} \cdot \mathbf{I}}{\|\mathbf{U}\| \|\mathbf{I}\|} = \frac{\sum_{i=1}^5 U_i I_i}{\sqrt{\sum_{i=1}^5 U_i^2} \sqrt{\sum_{i=1}^5 I_i^2}}$$

### 2. Keyword Blending (Jaccard Index)
User tags are compared to item tag arrays to compute textual alignment:

$$\text{TagOverlapScore} = \frac{|\text{User Input Tags} \cap \text{Item Tags}|}{|\text{User Input Tags}|}$$

### 3. Project Directory Topology & File Mapping
Below is the directory architecture demonstrating the structural layout of the Pattern Alignment Suite:

```bash
DecodeLabs-Pattern-Alignment-Suite/
│
├── index.html        # Core Presentation Layer: Custom responsive DOM layouts, 
│                     # slider controls, MathJax configuration block, and profile modal.
│
├── style.css         # Visual Styling System: Dark-themed glassmorphism, floating glow
│                     # backgrounds, micro-interaction states, and modal layout classes.
│
├── app.js            # Cognitive Logic Engine: 150-item database (Movies, Books, Games), 
│                     # Cosine Similarity mathematics, Jaccard indexing, and live DOM updates.
│
├── .gitignore        # Staging & Committing Filters: Excludes Windows cache files, local 
│                     # python caches, and server logs from being pushed to GitHub.
│
└── README.md         # Portfolio-Grade Documentation: Details mathematics, data flows, 
                      # running procedures, and the developer profile of Muhammad Abdullah.
```

---

## 💻 Tech Stack & Performance
- **Frontend Architecture**: Single Page Application (SPA) using HTML5 semantic structure.
- **Styling System**: CSS3 variables, floating blur orbs, and dark glassmorphic responsive grids.
- **Logic Engine**: Native JavaScript ES6 implementation running client-side vector calculations in $O(N)$ time complexity.
- **Math Renderer**: MathJax SVG compilation for rendering formulas inside the browser.

---

## 🛠️ Setup & Local Hosting

Since the suite is fully self-contained, no heavy server setups are required:

1. Clone the repository:
   ```bash
   git clone https://github.com/muhammadabdullah-devpk/DecodeLabs-Abdullah.AI-Pattern-Alignment-Suite.git
   ```
2. Run the application:
   - Double-click [index.html](index.html) to open it directly in any browser.
   - Alternatively, spin up a local development server:
     ```bash
     npx serve .
     ```
3. Open `http://localhost:3000` (or the active port) to view.

---

## 👨‍💻 AI Engineer Profile

**Muhammad Abdullah**  
*AI / ML & Full-Stack AI Engineer*  
📍 Lahore, Pakistan  

- **Mission**: Pioneering the next generation of predictive logic, machine learning pipelines, and agentic AI systems.
- **Competencies**: Large Language Models (LLMs), NLP Orchestration, Deep Learning, Full-Stack AI Integration, and clean scalable software engineering.
- **GitHub**: [muhammadabdullah-devpk](https://github.com/muhammadabdullah-devpk)
- **LinkedIn**: [muhammad-abdullah-devpk](https://linkedin.com/in/muhammad-abdullah-devpk)
- **Email**: meharabdullah4337@gmail.com
