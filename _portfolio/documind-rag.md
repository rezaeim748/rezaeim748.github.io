---
title: "DocuMind - Full-Stack Hybrid RAG Assistant"
permalink: /portfolio/documind-rag/
excerpt: "FastAPI and React/TypeScript document Q&A app with hybrid BM25/TF-IDF RRF retrieval, clickable grounded citations, automated evaluation harness, pytest, Docker Compose, and CI."
layout: single
author_profile: false
share: false
order: 1
---

<p class="project-context">Dec. 2026</p>

## Overview

DocuMind is a full-stack Retrieval-Augmented Generation (RAG) web application for querying uploaded PDF, Markdown, and text documents with clickable inline citations. It fuses Okapi BM25 and sublinear TF-IDF cosine similarity via Reciprocal Rank Fusion (RRF), stores documents, chunks, query logs, and evaluation runs in SQLite, and includes an automated RAG evaluation harness tracking Recall@k, MRR, citation grounding rate, and latency.

## Engineering & Scope

The backend supports Google Gemini, Groq, OpenAI, and local Ollama, and falls back gracefully to a deterministic offline extractive mode when no external LLM or local runtime is configured. The repository includes `pytest` unit and API integration tests, strict TypeScript checking (`tsc --noEmit`), Docker Compose, and GitHub Actions CI.

[View project on GitHub](https://github.com/rezaeim748/documind-rag){: .btn .btn--primary}

[Back to all projects]({{ "/portfolio/" | relative_url }})
