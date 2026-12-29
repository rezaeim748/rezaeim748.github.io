---
title: "NavLab-ROS2 - LiDAR Obstacle Avoidance & EKF Localization Sandbox"
permalink: /portfolio/navlab-ros2/
excerpt: "Dockerized ROS 2 (Jazzy) C++17 and Python robotics stack with 2D LiDAR obstacle avoidance, Mahalanobis-gated SE(2) EKF localization, ATE/RPE regression testing, and interactive HTML5 replay."
layout: single
author_profile: false
share: false
order: 3
---

<p class="project-context">Dec. 2026</p>

## Overview

NavLab-ROS2 is a modular ROS 2 (Jazzy) robotics software stack written in **C++17 (`rclcpp` / `ament_cmake`)** and **Python (`rclpy` / `ament_python`)**. Core kinematics, 72-beam 2D LiDAR raycasting, reactive Pure-Pursuit obstacle avoidance, SE(2) Extended Kalman Filter localization, and ATE/RPE trajectory metrics are cleanly separated from ROS 2 transport wrappers so they build and pass automated tests both natively (`cmake`/`ctest`, `pytest`) and inside a containerized ROS 2 workspace (`colcon build`, `colcon test`).

## Measured Closed-Loop Simulation Benchmarks

Across three deterministic 2D indoor navigation scenarios (`warehouse_corridor`, `high_drift_loop_with_outliers`, `dense_obstacles`):

- **Trajectory Drift Reduction:** Reduced dead-reckoning odometry ATE RMSE by **95.6%–98.0%** (`1.26–3.74 m` → **`0.053–0.075 m`**) and yaw RMSE from `20.7°–64.4°` down to **`1.1°–1.9°`**.
- **Outlier Rejection & Safety:** The $\chi^2$ Mahalanobis distance gate automatically rejected all injected >2 m visual-SLAM relocalization spikes while the reactive LiDAR controller completed 4/4 waypoints collision-free (`0.37–0.52 m` minimum obstacle clearance).
- **Reproducibility & Visualization:** Includes a zero-dependency interactive HTML5 Canvas replay viewer (`docs/viewer.html`), `Dockerfile` + `docker-compose.yml` (`ros:jazzy-ros-base`), and GitHub Actions CI.

[View project on GitHub](https://github.com/rezaeim748/lidar-ekf-navigation-ROS2){: .btn .btn--primary}

[Back to all projects]({{ "/portfolio/" | relative_url }})
