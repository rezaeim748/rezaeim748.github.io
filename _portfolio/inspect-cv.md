---
title: "InspectCV - Industrial Visual Defect Inspection & ONNX Service"
permalink: /portfolio/inspect-cv/
excerpt: "PyTorch-to-ONNX Runtime industrial defect classification and spatial localization service with FastAPI, React/TypeScript dashboard, SQLite drift monitoring, Docker Compose, and CI."
layout: single
author_profile: false
share: false
order: 2
---

<p class="project-context">Dec. 2026</p>

## Overview

InspectCV is an end-to-end industrial visual defect inspection service that trains multi-task defect classification and spatial localization models in PyTorch, exports them to ONNX Runtime (FP32 and INT8), benchmarks CPU inference latency, and serves real-time defect verdicts with spatial heatmap overlays through a FastAPI API and React + TypeScript dashboard.

## Real Industrial Benchmark & Ablation

On the untouched 20% held-out test split (268 real industrial camera images across 6 classes: `ok`, `blowhole`, `break`, `crack`, `fray`, `uneven`) of the public **Magnetic Tile Surface Defect Dataset** (*Huang et al., IEEE CASE 2018*):

- **Fine-tuned MobileNetV3-Small (`224×224`, 1.09M params):** **96.27%** 6-class accuracy (`0.9095` macro F1), **97.01%** binary PASS/DEFECT accuracy, and **78.76%** spatial defect mask IoU, running at **1.89 ms** mean CPU latency (**528 FPS**, **7.2×** faster than PyTorch eager) via ONNX Runtime FP32 with zero accuracy drop.
- **Scratch DefectNet ablation (`128×128`, 127k params):** **77.99%** 6-class accuracy (`80.97%` PASS/DEFECT) at **0.35 ms** (2,886 FPS) on CPU, alongside a deterministic 4-class synthetic wafer benchmark (`99.69%` accuracy, `83.58%` mask IoU) for offline CI testing.

## Engineering & Operations

The service logs every inspection to SQLite with rolling confidence-drift monitoring, supports live dataset and runtime switching (`ONNX FP32`, `ONNX INT8`, `PyTorch FP32`), and includes `pytest` API integration tests, strict TypeScript checking, Docker Compose, and GitHub Actions CI.

[View project on GitHub](https://github.com/rezaeim748/defect-inspection-CV){: .btn .btn--primary}

[Back to all projects]({{ "/portfolio/" | relative_url }})
