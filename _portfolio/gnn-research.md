---
title: "GNN Weight Matrix Comparison"
permalink: /portfolio/gnn-research/
excerpt: "Systematic comparison of GCN, GAT, and LightGCN with and without learnable weights on node classification and link prediction."
layout: single
author_profile: false
share: false
order: 8
---

<p class="project-context">May 2025 &middot; B.Sc. Research, Amirkabir University of Technology</p>

<div class="skill-pills" style="margin-bottom: 1.2rem;">
  <span class="skill-pill">PyTorch Geometric</span>
  <span class="skill-pill">GraphGym</span>
  <span class="skill-pill">GCN / GAT / LightGCN</span>
  <span class="skill-pill">Graph ML</span>
</div>

Empirical study comparing Graph Neural Network architectures with and without learnable weight matrices across standard graph benchmarks.

<div class="cv-card" style="margin: 1.25rem 0;">
  <h3 class="cv-card__role" style="margin-bottom: 0.6rem;">Key Highlights</h3>
  <ul style="margin: 0; padding-left: 1.2rem;">
    <li><strong>Benchmarking:</strong> Evaluated GCN, GAT, and LightGCN on node classification and link prediction across Cora, Amazon Photo, PubMed, and CiteSeer.</li>
    <li><strong>Reproducible Pipelines:</strong> Built modular PyTorch Geometric and GraphGym training/evaluation scripts tracking accuracy, F1-score, and AUC-ROC.</li>
    <li><strong>Takeaway:</strong> Examined accuracy-vs-complexity tradeoffs, showing that removing learnable weights depends strongly on dataset and task structure.</li>
  </ul>
</div>

<div class="landing-actions" style="justify-content: flex-start; margin-top: 1.25rem;">
  <a class="btn btn--cyan" href="https://github.com/rezaeim748/GNN-Weight-Matrix-Effect">View on GitHub</a>
  <a class="btn btn--primary" href="{{ '/portfolio/' | relative_url }}">&larr; All Projects</a>
</div>
