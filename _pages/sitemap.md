---
layout: single
title: "Sitemap"
permalink: /sitemap/
author_profile: true
---

- [About]({{ '/' | relative_url }})
- [Projects]({{ '/portfolio/' | relative_url }})
- [CV]({{ '/cv/' | relative_url }})
- [Courses & teaching]({{ '/teaching/' | relative_url }})
- [Contact]({{ '/contact/' | relative_url }})

## Project pages

{% for project in site.data.projects %}
- [{{ project.title }}]({{ '/portfolio/' | append: project.id | append: '/' | relative_url }})
{% endfor %}

[XML sitemap]({{ '/sitemap.xml' | relative_url }})
