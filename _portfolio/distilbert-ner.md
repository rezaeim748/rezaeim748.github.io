---
title: "DistilBERT Named Entity Recognition"
permalink: /portfolio/distilbert-ner/
excerpt: "Token-classification head on frozen DistilBERT for CoNLL-2003 NER with subword label alignment and PyTorch / Hugging Face workflows."
layout: single
author_profile: false
share: false
order: 7
---

<p class="project-context">Sep. 2026 &middot; Natural Language Processing</p>

<div class="skill-pills" style="margin-bottom: 1.2rem;">
  <span class="skill-pill">PyTorch</span>
  <span class="skill-pill">Hugging Face</span>
  <span class="skill-pill">DistilBERT</span>
  <span class="skill-pill">NER</span>
</div>

Named entity recognition pipeline training a token-classification head over a frozen DistilBERT encoder on CoNLL-2003.

<div class="cv-card" style="margin: 1.25rem 0;">
  <h3 class="cv-card__role" style="margin-bottom: 0.6rem;">Key Highlights</h3>
  <ul style="margin: 0; padding-left: 1.2rem;">
    <li><strong>Subword Alignment:</strong> Implemented word-to-subword label alignment to map CoNLL-2003 entity tags cleanly onto DistilBERT tokens.</li>
    <li><strong>Dual Workflows:</strong> Compared a custom PyTorch training loop against Hugging Face Trainer evaluation pipelines.</li>
    <li><strong>Metric Discipline:</strong> Distinguished token-level accuracy from entity-level F1 when interpreting NER performance.</li>
  </ul>
</div>

<div class="landing-actions" style="justify-content: flex-start; margin-top: 1.25rem;">
  <a class="btn btn--cyan" href="https://github.com/rezaeim748/DistilBERT-for-NER">View on GitHub</a>
  <a class="btn btn--primary" href="{{ '/portfolio/' | relative_url }}">&larr; All Projects</a>
</div>
