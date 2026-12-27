---
layout: none
---

var idx = lunr(function () {
  this.field('title')
  this.field('excerpt')
  this.field('categories')
  this.field('tags')
  this.ref('id')

  this.pipeline.remove(lunr.trimmer)

  for (var item in store) {
    if (!Object.prototype.hasOwnProperty.call(store, item)) continue;
    this.add({
      title: store[item].title,
      excerpt: store[item].excerpt,
      categories: store[item].categories,
      tags: store[item].tags,
      id: item
    })
  }
});

var escapeSearchHTML = function (value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

var renderSearchItem = function (entry) {
  var title = escapeSearchHTML(entry.title);
  var url = escapeSearchHTML(entry.url);
  var excerpt = escapeSearchHTML((entry.excerpt || '').split(' ').slice(0, 20).join(' '));
  var teaser = entry.teaser
    ? '<div class="archive__item-teaser"><img src="' + escapeSearchHTML(entry.teaser) + '" alt=""></div>'
    : '';

  return '<div class="list__item">' +
    '<article class="archive__item" itemscope itemtype="https://schema.org/CreativeWork">' +
      '<h2 class="archive__item-title" itemprop="headline">' +
        '<a href="' + url + '" rel="permalink">' + title + '</a>' +
      '</h2>' +
      teaser +
      '<p class="archive__item-excerpt" itemprop="description">' + excerpt + '...</p>' +
    '</article>' +
  '</div>';
};

$(document).ready(function() {
  $('input#search').on('input', function () {
    var resultdiv = $('#results');
    var query = $(this).val().toLowerCase();
    var result =
      idx.query(function (q) {
        query.split(lunr.tokenizer.separator).forEach(function (term) {
          q.term(term, { boost: 100 })
          if(query.lastIndexOf(" ") != query.length-1){
            q.term(term, {  usePipeline: false, wildcard: lunr.Query.wildcard.TRAILING, boost: 10 })
          }
          if (term != ""){
            q.term(term, {  usePipeline: false, editDistance: 1, boost: 1 })
          }
        })
      });
    resultdiv.empty();
    resultdiv.prepend('<p class="results__found">'+result.length+' {{ site.data.ui-text[site.locale].results_found | default: "Result(s) found" }}</p>');
    result.forEach(function (entry) {
      resultdiv.append(renderSearchItem(store[entry.ref] || {}));
    });
  });

  $('form[role="search"]').on('submit', function (event) {
    event.preventDefault();
    $('input#search').trigger('input');
    $('#results').trigger('focus');
  });
});
