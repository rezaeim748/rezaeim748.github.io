---
title: "DocuMind — Full-Stack Hybrid RAG Assistant"
permalink: /portfolio/documind-rag/
excerpt: "Document Q&A app with hybrid BM25/TF-IDF RRF retrieval, clickable grounded citations, and an automated RAG evaluation harness."
layout: single
author_profile: false
share: false
order: 2
---

<p class="project-context">Dec. 2026 &middot; Generative AI &amp; Full-Stack</p>

<div class="skill-pills" style="margin-bottom: 1.2rem;">
  <span class="skill-pill">Python</span>
  <span class="skill-pill">FastAPI</span>
  <span class="skill-pill">React / TypeScript</span>
  <span class="skill-pill">SQLite</span>
  <span class="skill-pill">Hybrid RAG</span>
  <span class="skill-pill">Docker &amp; CI</span>
</div>

Full-stack Retrieval-Augmented Generation (RAG) web application for querying uploaded PDF, Markdown, and text documents with clickable inline source citations.

<div class="cv-card" style="margin: 1.25rem 0;">
  <h3 class="cv-card__role" style="margin-bottom: 0.6rem;">Key Highlights</h3>
  <ul style="margin: 0; padding-left: 1.2rem;">
    <li><strong>Hybrid Retrieval:</strong> Fuses Okapi BM25 and sublinear TF-IDF cosine similarity via Reciprocal Rank Fusion (RRF) with SQLite document/chunk persistence.</li>
    <li><strong>Flexible Generation:</strong> Supports Google Gemini, Groq, OpenAI, and local Ollama, with a deterministic offline extractive fallback when no API key is configured.</li>
    <li><strong>Automated Evaluation &amp; CI:</strong> Built-in evaluation dashboard tracking Recall@k, MRR, citation grounding rate, and latency, backed by <code>pytest</code>, TypeScript checks, Docker Compose, and CI.</li>
  </ul>
</div>

<div class="landing-actions" style="justify-content: flex-start; margin-top: 1.25rem;">
  <a class="btn btn--cyan" href="https://github.com/rezaeim748/documind-RAG">View on GitHub</a>
  <a class="btn btn--primary" href="{{ '/portfolio/' | relative_url }}">&larr; All Projects</a>
</div>
