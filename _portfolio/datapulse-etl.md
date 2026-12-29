---
title: "DataPulse-ETL — Data Quality & SPC Pipeline"
permalink: /portfolio/datapulse-etl/
excerpt: "Idempotent Bronze-Silver-Gold DuckDB SQL ETL pipeline with Pydantic quarantine, SPC anomaly alerting, and FastAPI dashboard."
layout: single
author_profile: false
share: false
order: 4
---

<p class="project-context">Dec. 2026 &middot; Data Engineering &amp; SQL</p>

<div class="skill-pills" style="margin-bottom: 1.2rem;">
  <span class="skill-pill">Python</span>
  <span class="skill-pill">DuckDB SQL</span>
  <span class="skill-pill">Pydantic v2</span>
  <span class="skill-pill">FastAPI</span>
  <span class="skill-pill">SPC Alerting</span>
  <span class="skill-pill">Docker &amp; CI</span>
</div>

Automated Bronze&rarr;Silver&rarr;Gold data-quality, analytical SQL transformation, and Statistical Process Control (SPC) alerting pipeline modeled after semiconductor fab telemetry.

<div class="cv-card" style="margin: 1.25rem 0;">
  <h3 class="cv-card__role" style="margin-bottom: 0.6rem;">Key Highlights</h3>
  <ul style="margin: 0; padding-left: 1.2rem;">
    <li><strong>Zero Silent Data Loss:</strong> Strict Pydantic v2 validation routes invalid rows to a <code>quarantine_records</code> table with field-level error reasons and batch quality scores.</li>
    <li><strong>Idempotent Vectorized SQL:</strong> Atomic bulk DuckDB upserts cut batch runtime <strong>10–20&times;</strong> and guarantee zero duplicate rows or alerts on re-ingestion.</li>
    <li><strong>SPC &amp; SLA Alerting:</strong> SQL CTEs with trailing 12-hour window functions automatically flag thermal excursions, yield drops, and data-quality SLA breaches in a live FastAPI dashboard.</li>
  </ul>
</div>

<div class="landing-actions" style="justify-content: flex-start; margin-top: 1.25rem;">
  <a class="btn btn--cyan" href="https://github.com/rezaeim748/data-quality-anomaly-ETL">View on GitHub</a>
  <a class="btn btn--primary" href="{{ '/portfolio/' | relative_url }}">&larr; All Projects</a>
</div>
