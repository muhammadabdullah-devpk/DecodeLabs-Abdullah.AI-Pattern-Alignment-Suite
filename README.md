# Abdullah.AI // Cognitive Recommendation Suite
### DecodeLabs AI Engineering — Project 3: Pattern Alignment Engine

<!-- Technical Badges -->
<div align="left">
  <img src="https://img.shields.io/badge/Algorithm-Cosine%20Similarity-blueviolet?style=for-the-badge" alt="Cosine Similarity Badge">
  <img src="https://img.shields.io/badge/Logic-Jaccard%20Index-emerald?style=for-the-badge" alt="Jaccard Index Badge">
  <img src="https://img.shields.io/badge/Stack-Vanilla%20JS%20%7C%20CSS3%20%7C%20HTML5-blue?style=for-the-badge" alt="Technology Stack Badge">
  <img src="https://img.shields.io/badge/Verification-Math%20Assertions%20Passed-success?style=for-the-badge" alt="Verification Status Badge">
  <img src="https://img.shields.io/badge/Developer-Muhammad%20Abdullah-ff69b4?style=for-the-badge" alt="Developer Badge">
</div>

---

Welcome to **Abdullah.AI**, an interactive, production-ready **Cognitive Recommendation Suite** built from first principles. This application demonstrates the core mathematical foundations of recommendation engineering, bridging the gap between raw user vector states and multi-dimensional content coordinates without relying on heavy deep-learning frameworks.

It hosts a massive, culturally rich database of **150 items** (50 Movies, 50 Books, and 50 Games popular in Pakistan), computes angular similarity states in real-time, and integrates a dynamic feedback loop that acts as a client-side reinforcement learning agent.

---

## 🧠 System Architecture & Mathematical Foundations

The core engine maps both user profiles and database items into a unified **5-Dimensional Metric Vector Space**:

$$\mathbf{X} = [x_{\text{action}}, x_{\text{pacing}}, x_{\text{vibe}}, x_{\text{complexity}}, x_{\text{era}}]$$

where each dimension is a normalized coefficient $x_n \in [0.0, 1.0]$.

### 1. Vector Space Dimensions
- **ACT (Action/Energy vs Drama/Chill)**: Measures kinematic intensity, pacing spikes, and energy levels.
- **PAC (Fast & Snappy vs Slow & Deep)**: Distinguishes quick gameplay/editing from meditative, slow-burn narratives.
- **VIB (Light/Uplifting vs Dark/Gritty)**: Maps emotional tone, thematic shadows, and color theory.
- **CPX (Complex/Deep vs Casual/Simple)**: Represents cognitive load, mechanical depth, or narrative complexity.
- **ERA (Modern/Future vs Vintage/Classic)**: Locates production era or setting (classicLollywood/Golden Era vs futuristic sci-fi).

### 2. Match-Making Similarity Logic

The engine blends two distinct algorithmic scoring mechanisms to calculate the final match percentage:

#### A. Vector Alignment (Cosine Similarity)
Measures the angular projection between the User Preference Vector ($\mathbf{U}$) and the Item Vector ($\mathbf{I}$), focusing on parameter ratios rather than absolute vector scale:

$$\text{Similarity}(\mathbf{U}, \mathbf{I}) = \frac{\mathbf{U} \cdot \mathbf{I}}{\|\mathbf{U}\| \|\mathbf{I}\|} = \frac{\sum_{i=1}^5 U_i I_i}{\sqrt{\sum_{i=1}^5 U_i^2} \sqrt{\sum_{i=1}^5 I_i^2}}$$

- **Scale**: Yields a value in $[0.0, 1.0]$ due to positive boundary coordinates.
- **Rationale**: If a user prefers high Action and high Pacing, items sharing this exact ratio score 1.0 (100% Match) regardless of magnitude offsets.

#### B. Keyword Overlap (Jaccard-like Match)
To support textual keyword input, the engine computes a query overlap score against item tag arrays:

$$\text{TagOverlapScore} = \frac{|\text{User Input Tags} \cap \text{Item Tags}|}{|\text{User Input Tags}|}$$

#### C. Blended Linear Composite
Users can dynamically adjust the blending weight ($w_v$) between mathematical vector alignment and tag keyword search:

$$\text{Final Score} = (w_{v} \cdot \text{CosineSimilarity}) + ((1.0 - w_{v}) \cdot \text{TagOverlapScore})$$

---

## ⚡ Real-Time Feedback Loop & Adaptability

The engine acts as a **dynamic learning agent**. When a user interacts with a card's feedback controls, it nudges the active user profile coordinate vector ($\mathbf{U}$) toward or away from the item vector ($\mathbf{I}_R$) by a learning step rate ($\alpha = 0.15$):

- **Thumbs Up (Positive Reinforcement)**:
  $$\mathbf{U}_{\text{new}} = \text{Clamp}_{[0.0, 1.0]} \left( \mathbf{U}_{\text{old}} + \alpha (\mathbf{I}_R - \mathbf{U}_{\text{old}}) \right)$$
- **Thumbs Down (Negative Punishment)**:
  $$\mathbf{U}_{\text{new}} = \text{Clamp}_{[0.0, 1.0]} \left( \mathbf{U}_{\text{old}} + \alpha (\mathbf{U}_{\text{old}} - \mathbf{I}_R) \right)$$

*Result*: Liking/Disliking an item dynamically shifts the profile sliders in the sidebar, causing the dashboard items to rank-sort instantly.

---

## 📂 Project Structure

```bash
├── index.html       # Dynamic HTML5 layout containing sliders, grid, and MathJax
├── style.css        # Premium slate-dark glassmorphism styling and custom animations
├── app.js           # Real-time mathematical matching engine & 150 item database
├── .gitignore       # Clean repository filters
└── README.md        # Production-grade engineering documentation (this file)
```

---

## 🛠️ How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/muhammadabdullah-devpk/DecodeLabs-Abdullah.AI-Pattern-Alignment-Suite.git
   ```
2. Navigate to the project folder and open `index.html` in any browser, or serve it using a lightweight server:
   ```bash
   npx serve .
   ```
3. Open `http://localhost:3000` (or the corresponding active port) to run.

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
