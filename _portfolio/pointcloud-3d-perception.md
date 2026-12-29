---
title: "3D Point-Cloud Perception & ICP Registration"
permalink: /portfolio/pointcloud-3d-perception/
excerpt: "3D LiDAR voxel downsampling, RANSAC ground segmentation, KDTree 3D clustering, and Kabsch SVD ICP registration with an interactive 3D orbit viewer."
layout: single
author_profile: false
share: false
order: 6
---

<p class="project-context">Sep. 2026 &middot; 3D Perception &amp; Robotics</p>

<div class="skill-pills" style="margin-bottom: 1.2rem;">
  <span class="skill-pill">3D Point Clouds</span>
  <span class="skill-pill">RANSAC</span>
  <span class="skill-pill">KDTree Clustering</span>
  <span class="skill-pill">SVD ICP</span>
  <span class="skill-pill">NumPy / SciPy</span>
  <span class="skill-pill">Docker &amp; CI</span>
</div>

Modular 3D LiDAR point-cloud perception and SE(3) scan-registration pipeline with an interactive browser-based 3D orbit viewer.

<div class="cv-card" style="margin: 1.25rem 0;">
  <h3 class="cv-card__role" style="margin-bottom: 0.6rem;">Key Highlights</h3>
  <ul style="margin: 0; padding-left: 1.2rem;">
    <li><strong>3D Segmentation &amp; Clustering:</strong> Voxel grid downsampling + RANSAC ground-plane removal + <code>cKDTree</code> Euclidean clustering detected <strong>4/4</strong> 3D obstacles with tight 3D bounding boxes.</li>
    <li><strong>Millimeter ICP Alignment:</strong> Kabsch SVD point-to-point ICP recovered 6-DoF transforms within <strong>0.001 m</strong> translation error and <strong>0.01&deg;</strong> rotation error across 3 motion levels (124–197 ms).</li>
    <li><strong>Interactive 3D Viewer:</strong> Drag-to-orbit HTML5 Canvas viewer toggling Ground/Clusters vs. ICP Before/After alignment.</li>
  </ul>
</div>

<div class="landing-actions" style="justify-content: flex-start; margin-top: 1.25rem;">
  <a class="btn btn--cyan" href="https://github.com/rezaeim748/pointcloud-clustering-ICP">View on GitHub</a>
  <a class="btn btn--primary" href="{{ '/portfolio/' | relative_url }}">&larr; All Projects</a>
</div>
