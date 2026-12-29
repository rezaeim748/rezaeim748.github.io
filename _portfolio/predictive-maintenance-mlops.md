---
title: "Predictive Maintenance MLOps — NASA C-MAPSS RUL"
permalink: /portfolio/predictive-maintenance-mlops/
excerpt: "MLflow-tracked Remaining Useful Life forecasting on NASA C-MAPSS FD001 comparing Ridge, HistGradientBoosting, and PyTorch 1D-CNN."
layout: single
author_profile: false
share: false
order: 0
---

<p class="project-context">Nov. 2026 &middot; Time Series &amp; MLOps</p>

<div class="skill-pills" style="margin-bottom: 1.2rem;">
  <span class="skill-pill">Python</span>
  <span class="skill-pill">MLflow</span>
  <span class="skill-pill">PyTorch 1D-CNN</span>
  <span class="skill-pill">Scikit-Learn</span>
  <span class="skill-pill">FastAPI</span>
  <span class="skill-pill">Docker &amp; CI</span>
</div>

End-to-end industrial Remaining Useful Life (RUL) forecasting and MLOps service trained and benchmarked on the official 100-engine **NASA C-MAPSS FD001** turbofan degradation dataset.

<div class="cv-card" style="margin: 1.25rem 0;">
  <h3 class="cv-card__role" style="margin-bottom: 0.6rem;">Key Highlights</h3>
  <ul style="margin: 0; padding-left: 1.2rem;">
    <li><strong>Official NASA FD001 Benchmark:</strong> HistGradientBoosting achieved <strong>17.11 RMSE</strong> (12.29 MAE) and PyTorch 1D-CNN achieved <strong>17.14 RMSE</strong> with the best <strong>573.9</strong> NASA asymmetric safety score at <strong>2.51 ms</strong> CPU latency (56%–61% lower risk score than Ridge).</li>
    <li><strong>Leakage-Free Engineering:</strong> Engine-grouped validation split and strictly causal per-engine rolling features verified by automated <code>pytest</code> leakage tests.</li>
    <li><strong>MLOps &amp; Fleet UI:</strong> Tracks all runs in MLflow (SQLite backend) and serves a live 100-engine Fleet Health &amp; sensor-degradation dashboard via FastAPI and Docker.</li>
  </ul>
</div>

<div class="landing-actions" style="justify-content: flex-start; margin-top: 1.25rem;">
  <a class="btn btn--cyan" href="https://github.com/rezaeim748/predictive-maintenance-MLOps">View on GitHub</a>
  <a class="btn btn--primary" href="{{ '/portfolio/' | relative_url }}">&larr; All Projects</a>
</div>
