---
layout: single
title: "Publications"
permalink: /publications/
author_profile: true
classes:
  - wide
  - publications-page
header:
    overlay_image: /header/publications.jpeg
    og_image: /images/favicon/shamshad.webp
page_excerpts: true
---

{% if site.author.googlescholar %}
<p class="publication-scholar"><a href="{{ site.author.googlescholar }}"><i class="ai ai-google-scholar" aria-hidden="true"></i> View my Google Scholar profile</a></p>
{% endif %}
<p>I have contributed to manuscripts published in peer-reviewed scientific journals.</p>


{% include base_path %}

<hr>

<h2>Peer-Reviewed Publications</h2> 
{% for post in site.publications reversed %}
  {% if post.pubtype == 'journal' %}
      {% include archive-single.html %}
  {% endif %}
{% endfor %}

<!-- <h2>Conference Papers</h2>-->
{% for post in site.publications reversed %}
  {% if post.pubtype == 'conference' %}
      {% include archive-single.html %}
  {% endif %}
{% endfor %}

<h2>Books and Book chapters</h2>
{% for post in site.publications reversed %}
  {% if post.pubtype == 'book' %}
      {% include archive-single.html %}
  {% endif %}
{% endfor %}

<!-- <h2>Academic</h2>
{% for post in site.publications reversed %}
  {% if post.pubtype == 'academic' %}
      {% include archive-single.html %}
  {% endif %}
{% endfor %} -->

<hr>


<sup>*</sup> Equal authorship



