---
title: "OpsAgent MCP — Tool-Calling Incident Agent"
permalink: /portfolio/tool-use-agent-mcp/
excerpt: "Multi-step incident-investigation agent backed by a Model Context Protocol (MCP) JSON-RPC 2.0 server, SQL read-only guardrails, and an 8-case eval suite."
layout: single
author_profile: false
share: false
order: 5
---

<p class="project-context">Oct. 2026 &middot; Agentic AI &amp; MCP</p>

<div class="skill-pills" style="margin-bottom: 1.2rem;">
  <span class="skill-pill">MCP JSON-RPC 2.0</span>
  <span class="skill-pill">AI Agents</span>
  <span class="skill-pill">FastAPI</span>
  <span class="skill-pill">Pydantic v2</span>
  <span class="skill-pill">SQL Guardrails</span>
  <span class="skill-pill">Docker &amp; CI</span>
</div>

Multi-step operational incident-investigation agent backed by a typed Model Context Protocol (MCP) server with read-only SQL guardrails and step-by-step execution tracing.

<div class="cv-card" style="margin: 1.25rem 0;">
  <h3 class="cv-card__role" style="margin-bottom: 0.6rem;">Key Highlights</h3>
  <ul style="margin: 0; padding-left: 1.2rem;">
    <li><strong>MCP Protocol Server:</strong> Implements <code>initialize</code>, <code>tools/list</code>, and <code>tools/call</code> over both stdio and HTTP across 4 typed tools (SQL telemetry, anomaly correlation, runbook search, SLA impact).</li>
    <li><strong>Verified Guardrails:</strong> Blocks <code>DROP</code>, <code>DELETE</code>, <code>UPDATE</code>, comment injections, and stacked queries at the MCP boundary (<strong>100%</strong> block rate on adversarial tests).</li>
    <li><strong>Evaluation &amp; Trace UI:</strong> Interactive execution-trace dashboard and automated 8-case benchmark achieving <strong>8/8 (100%)</strong> pass rate and <strong>100%</strong> tool recall.</li>
  </ul>
</div>

<div class="landing-actions" style="justify-content: flex-start; margin-top: 1.25rem;">
  <a class="btn btn--cyan" href="https://github.com/rezaeim748/incident-agent-guardrails-MCP">View on GitHub</a>
  <a class="btn btn--primary" href="{{ '/portfolio/' | relative_url }}">&larr; All Projects</a>
</div>
