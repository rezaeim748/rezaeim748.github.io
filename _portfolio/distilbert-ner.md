---
title: "DistilBERT Named Entity Recognition"
permalink: /portfolio/distilbert-ner/
excerpt: "Trained and evaluated a token-classification head on frozen DistilBERT for CoNLL-2003 NER, implementing subword label alignment, a custom PyTorch training loop, and Hugging Face Trainer workflows."
layout: single
author_profile: true
share: false
order: 3
---

<p class="project-context">Sep. 2026</p>

## Overview

CoNLL-2003 provides labels at word level, while DistilBERT tokenizes into subwords. I implemented label alignment and training/evaluation workflows. The pretrained backbone remains frozen while a token-classification head is trained. Token accuracy is not the same as entity-level F1; metric scope matters when interpreting results.

[View project on GitHub](https://github.com/rezaeim748/DistilBERT-for-NER){: .btn .btn--primary}

[Back to all projects]({{ "/portfolio/" | relative_url }})
