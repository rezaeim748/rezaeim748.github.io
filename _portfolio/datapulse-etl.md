---
title: "DataPulse-ETL - Automated Data-Quality, SQL ETL & SPC Alerting Pipeline"
permalink: /portfolio/datapulse-etl/
excerpt: "Idempotent Bronze-Silver-Gold DuckDB SQL ETL pipeline with Pydantic v2 validation/quarantine, rolling window-function SPC anomaly alerting, FastAPI dashboard, Docker Compose, and CI."
layout: single
author_profile: false
share: false
order: 4
---

<p class="project-context">Dec. 2026</p>

## Overview

DataPulse-ETL is an automated **Bronze → Silver → Gold** data-quality, SQL transformation, and Statistical Process Control (SPC) alerting pipeline built with **Python**, **DuckDB SQL**, **Pydantic v2**, and **FastAPI**. Modeled after semiconductor fab process telemetry (`LITHO-01`, `ETCH-02`, `CVD-03`, `CMP-04`), it validates every incoming CSV batch, quarantines invalid records with field-level failure reasons (zero silent data loss), computes analytical Gold marts via SQL CTEs and trailing 12-hour window functions, and serves a live monitoring dashboard.

## Engineering Highlights & Measured Results

- **Verified Idempotency:** Re-ingesting `fab_batch_04.csv` produced **0 duplicate Silver rows** (`768` unchanged), **0 duplicate Gold hourly KPIs** (`128` unchanged), and **0 duplicate alerts** (`19` active, `6` CRITICAL).
- **Vectorized DuckDB Performance:** Replacing row-by-row `executemany` (~6.7 s/batch) with atomic transactional multi-row SQL upserts cut batch ingestion latency by **10–20×** (`306–1,021 ms`).
- **SPC & Data-Quality Alerting:** Automatically flagged injected chamber thermal excursions (`ETCH-02`), yield drops (`LITHO-01`), and Data-Quality SLA breaches (`8.9%` invalid rate, `5.4%` duplicate rate), backed by `pytest` tests, Docker Compose, and GitHub Actions CI.

[View project on GitHub](https://github.com/rezaeim748/data-quality-anomaly-ETL){: .btn .btn--primary}

[Back to all projects]({{ "/portfolio/" | relative_url }})
