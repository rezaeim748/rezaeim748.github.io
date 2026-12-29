---
title: "YOLO ONNX + SORT Multi-Object Tracking"
permalink: /portfolio/yolo-object-tracking-onnx/
excerpt: "YOLOv8 ONNX decoder + vectorized NMS, 7-state Kalman/Hungarian SORT multi-object tracker, and unique-ID zone-crossing analytics."
layout: single
author_profile: false
share: false
order: 7
---

<p class="project-context">Aug. 2026 &middot; Real-Time Computer Vision</p>

<div class="skill-pills" style="margin-bottom: 1.2rem;">
  <span class="skill-pill">ONNX Runtime</span>
  <span class="skill-pill">YOLOv8 Decoder</span>
  <span class="skill-pill">Kalman Filter</span>
  <span class="skill-pill">Hungarian SORT</span>
  <span class="skill-pill">Docker &amp; CI</span>
</div>

Real-time multi-object detection post-processing and tracking pipeline combining vectorized IoU NMS, 7-state Kalman/SORT tracking, and unique-ID zone-crossing counts.

<div class="cv-card" style="margin: 1.25rem 0;">
  <h3 class="cv-card__role" style="margin-bottom: 0.6rem;">Key Highlights</h3>
  <ul style="margin: 0; padding-left: 1.2rem;">
    <li><strong>High-Accuracy Tracking:</strong> Achieved <strong>95.78% MOTA</strong>, <strong>0 false positives</strong>, and persistent Track IDs across simulated occlusion dropouts.</li>
    <li><strong>Zone Analytics &amp; Speed:</strong> Counted <strong>6/6</strong> exact directional line crossings (3 IN / 3 OUT) with zero double-counting, running at <strong>1,023.5 FPS</strong> on CPU.</li>
    <li><strong>Animated Replay &amp; Tests:</strong> Includes an HTML5 Canvas bounding-box/trail replay viewer, <code>pytest</code> suite, Docker, and GitHub Actions CI.</li>
  </ul>
</div>

<div class="landing-actions" style="justify-content: flex-start; margin-top: 1.25rem;">
  <a class="btn btn--cyan" href="https://github.com/rezaeim748/yolo-sort-tracking-ONNX">View on GitHub</a>
  <a class="btn btn--primary" href="{{ '/portfolio/' | relative_url }}">&larr; All Projects</a>
</div>
