---
title: "Applied Research"
layout: single
permalink: /research/
author_profile: true
classes: wide
excerpt: "Sugarcane breeding · Cotton breeding · Wheat breeding · Sunflower breeding · Rice breeding"
header:
  overlay_image: /header/research.jpeg
  og_image: /images/favicon/shamshad.webp
---
My sugarcane breeding program brings together five research areas to develop productive, resilient cultivars for Punjab and neighboring regions:

1. **Variety development:** Evaluate high-yielding clones for sucrose content, ratooning ability, maturity, and adaptation across environments.
2. **Disease and pest resistance:** Use targeted breeding and multi-location screening for durable resistance to red rot, smut, wilt, and major insect pests.
3. **Breeding technologies:** Apply molecular markers, marker-assisted selection, genomic selection, and biotechnology to improve selection and breeding efficiency.
4. **Genetic resources:** Conserve and characterize diverse germplasm and use strategic hybridization to broaden the genetic base and support resilience to biotic and abiotic stresses.
5. **Multipurpose cultivars:** Explore sugarcane for sugar production, bioethanol, and other bioenergy applications.
{: .text-justify}

<hr>
### Previous work in wheat and cotton

My previous research in wheat and cotton aimed to improve crop yield, quality, and resilience to environmental stresses and pests. In wheat, this work included breeding for disease resistance, drought tolerance, and improved nutritional content, alongside marker-assisted selection, genomic selection, and agronomic practices for soil health and water-use efficiency.
In cotton, research efforts concentrate on enhancing fiber quality, pest and disease management, and reducing environmental impact. Genetic engineering plays a crucial role in developing cotton varieties resistant to pests like bollworm and tolerant to herbicides. Moreover, researchers explore innovative farming techniques such as precision agriculture and integrated pest management to optimize resource use and minimize chemical inputs.
Collaborative efforts between public institutions, private companies, and agricultural organizations drive advancements in wheat and cotton research. Sharing knowledge and resources facilitates the development and adoption of improved technologies and practices, ultimately benefiting farmers and consumers alike by ensuring a more sustainable and resilient agricultural system.
{: .text-justify}

<nbsp>
{% include base_path %}

{% assign ordered_pages = site.research | sort:"order_number" %}

<div class="grid__wrapper research-grid">
{% for post in ordered_pages %}
  {% include archive-single.html type="grid" %}
{% endfor %}
</div>
