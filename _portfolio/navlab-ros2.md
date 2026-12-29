---
title: "NavLab-ROS2 — LiDAR & EKF Navigation Sandbox"
permalink: /portfolio/navlab-ros2/
excerpt: "Dockerized ROS 2 (C++17 & Python) 2D autonomous navigation stack with LiDAR obstacle avoidance, EKF localization, and HTML5 replay."
layout: single
author_profile: false
share: false
order: 3
---

<p class="project-context">Dec. 2026 &middot; Robotics &amp; ROS 2</p>

<div class="skill-pills" style="margin-bottom: 1.2rem;">
  <span class="skill-pill">ROS 2 Jazzy</span>
  <span class="skill-pill">C++17 (rclcpp)</span>
  <span class="skill-pill">Python (rclpy)</span>
  <span class="skill-pill">SE(2) EKF</span>
  <span class="skill-pill">2D LiDAR</span>
  <span class="skill-pill">Docker &amp; CI</span>
</div>

Modular ROS 2 simulation and regression-testing sandbox separating C++17 kinematics/control and Python EKF localization from ROS 2 transport wrappers.

<div class="cv-card" style="margin: 1.25rem 0;">
  <h3 class="cv-card__role" style="margin-bottom: 0.6rem;">Key Highlights</h3>
  <ul style="margin: 0; padding-left: 1.2rem;">
    <li><strong>Sensor Fusion &amp; Outlier Rejection:</strong> Mahalanobis-gated SE(2) EKF cut dead-reckoning odometry ATE drift by <strong>95.6%–98.0%</strong> across 3 scenarios while blocking injected &gt;2 m SLAM pose spikes.</li>
    <li><strong>Collision-Free C++17 Control:</strong> 72-beam 2D LiDAR raycaster and reactive waypoint controller completed all missions with <strong>0.37–0.52 m</strong> minimum obstacle clearance.</li>
    <li><strong>Interactive Replay &amp; CI:</strong> Includes a zero-dependency HTML5 Canvas replay viewer, <code>Dockerfile</code>, and GitHub Actions running both native CTest/pytest and ROS 2 Jazzy <code>colcon</code> builds.</li>
  </ul>
</div>

<div class="landing-actions" style="justify-content: flex-start; margin-top: 1.25rem;">
  <a class="btn btn--cyan" href="https://github.com/rezaeim748/lidar-ekf-navigation-ROS2">View on GitHub</a>
  <a class="btn btn--primary" href="{{ '/portfolio/' | relative_url }}">&larr; All Projects</a>
</div>
