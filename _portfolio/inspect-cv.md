---
title: "InspectCV — Industrial Visual Defect Inspection"
permalink: /portfolio/inspect-cv/
excerpt: "PyTorch-to-ONNX Runtime defect classification and localization service with FastAPI, React/TypeScript, and drift monitoring."
layout: single
author_profile: false
share: false
order: 1
---

<p class="project-context">Dec. 2026 &middot; Computer Vision &amp; MLOps</p>

<div class="skill-pills" style="margin-bottom: 1.2rem;">
  <span class="skill-pill">PyTorch</span>
  <span class="skill-pill">ONNX Runtime</span>
  <span class="skill-pill">FastAPI</span>
  <span class="skill-pill">React / TypeScript</span>
  <span class="skill-pill">SQLite</span>
  <span class="skill-pill">Docker &amp; CI</span>
</div>

End-to-end industrial optical inspection service that classifies surface defects and generates spatial localization heatmaps in real time, served via a FastAPI API and React inspection dashboard.

<div class="cv-card" style="margin: 1.25rem 0;">
  <h3 class="cv-card__role" style="margin-bottom: 0.6rem;">Key Highlights</h3>
  <ul style="margin: 0; padding-left: 1.2rem;">
    <li><strong>Real Industrial Benchmark:</strong> Fine-tuned MobileNetV3-Small achieved <strong>96.27%</strong> 6-class accuracy, <strong>97.01%</strong> PASS/DEFECT accuracy, and <strong>78.76%</strong> defect mask IoU on the untouched held-out split of the Magnetic Tile dataset (vs. 77.99% scratch CNN ablation).</li>
    <li><strong>Edge Optimization:</strong> ONNX Runtime FP32 runs at <strong>1.89 ms</strong> on CPU (<strong>528 FPS</strong>, 7.2&times; faster than PyTorch eager) with zero accuracy drop, alongside selective INT8 quantization.</li>
    <li><strong>Production Tooling:</strong> Live dataset/runtime switcher, SQLite confidence-drift monitoring, <code>pytest</code> integration tests, Docker Compose, and GitHub Actions CI.</li>
  </ul>
</div>

<div class="landing-actions" style="justify-content: flex-start; margin-top: 1.25rem;">
  <a class="btn btn--cyan" href="https://github.com/rezaeim748/defect-inspection-CV">View on GitHub</a>
  <a class="btn btn--primary" href="{{ '/portfolio/' | relative_url }}">&larr; All Projects</a>
</div>
