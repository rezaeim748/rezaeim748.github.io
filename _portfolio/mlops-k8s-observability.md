---
title: "Cloud-Native ML Observability & Kubernetes"
permalink: /portfolio/mlops-k8s-observability/
excerpt: "FastAPI ML service with Prometheus /metrics drift gauges, Kubernetes Deployment/HPA manifests, Helm chart, Terraform IaC, and Grafana dashboard JSON."
layout: single
author_profile: false
share: false
order: 8
---

<p class="project-context">Jul. 2026 &middot; Cloud MLOps &amp; Kubernetes</p>

<div class="skill-pills" style="margin-bottom: 1.2rem;">
  <span class="skill-pill">Kubernetes / HPA</span>
  <span class="skill-pill">Helm</span>
  <span class="skill-pill">Terraform IaC</span>
  <span class="skill-pill">Prometheus</span>
  <span class="skill-pill">Grafana</span>
  <span class="skill-pill">FastAPI &amp; Docker</span>
</div>

Cloud-native deployment and observability reference stack for serving and monitoring ML APIs with Prometheus, Grafana, Kubernetes, Helm, and Terraform.

<div class="cv-card" style="margin: 1.25rem 0;">
  <h3 class="cv-card__role" style="margin-bottom: 0.6rem;">Key Highlights</h3>
  <ul style="margin: 0; padding-left: 1.2rem;">
    <li><strong>Native Prometheus Exposition:</strong> Exposes <code>/metrics</code> with request counters, latency histograms, rolling confidence, and a binary drift-alert gauge alongside K8s liveness/readiness probes.</li>
    <li><strong>Infrastructure as Code:</strong> Production non-root Kubernetes Deployment + Service + 2–6 replica CPU HPA, Helm chart, Terraform module, and 4-panel Grafana dashboard JSON.</li>
    <li><strong>Verified Load &amp; Schemas:</strong> Automated <code>pytest</code> suite validates drift alerting, Prometheus scrapes, and YAML/JSON manifests; 300-request load test measured <strong>110.4 RPS</strong> (p50 <strong>8.09 ms</strong>, p95 <strong>11.68 ms</strong>).</li>
  </ul>
</div>

<div class="landing-actions" style="justify-content: flex-start; margin-top: 1.25rem;">
  <a class="btn btn--cyan" href="https://github.com/rezaeim748/cloud-mlops-prometheus-K8s">View on GitHub</a>
  <a class="btn btn--primary" href="{{ '/portfolio/' | relative_url }}">&larr; All Projects</a>
</div>
