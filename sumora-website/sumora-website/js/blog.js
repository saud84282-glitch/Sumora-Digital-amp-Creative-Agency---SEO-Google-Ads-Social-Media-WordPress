/* =========================================================
   Sumora - blog.js
   Add or edit articles in the POSTS array below.
   The same data powers:
   - index.html   (latest 3 posts preview)
   - blog.html    (all posts)
   - blog-post.html?slug=... (single article)
   Body text: each item is a paragraph. Items starting with "## " become subheadings.
   ========================================================= */
(function () {
  'use strict';

  var POSTS = [
    {
      slug: 'seo-basics-for-small-business',
      title: 'SEO basics every small business should get right',
      date: '2026-12-22',
      readTime: '5 min read',
      excerpt: 'Before you spend on ads, make sure customers can actually find you. Here are the SEO fundamentals that matter most for small businesses.',
      metaDescription: 'The essential SEO basics for small businesses: keywords, page titles, speed, mobile design and Google Business Profile.',
      body: [
        'Search engine optimization is the process of making your website easier for search engines to understand and rank. For a small business, it is often the most cost-effective way to win steady enquiries, because people who search for a service are already looking to buy.',
        '## Start with the right keywords',
        'Find out the words your customers type into Google when they need what you sell. Use those phrases in your page titles, headings and descriptions, and write content that answers the questions behind them.',
        '## Keep your pages fast and mobile-friendly',
        'Most local searches happen on phones. If your site loads slowly or is hard to use on a small screen, visitors leave quickly and search engines take notice. Compress images, avoid unnecessary plugins and check your layout on real devices.',
        '## Set up your Google Business Profile',
        'For local businesses, a complete Google Business Profile with accurate hours, photos, services and reviews can bring more visibility than a website alone. Keep it updated and reply to reviews.',
        '## Measure what matters',
        'Track rankings, organic traffic and enquiries each month. Good SEO is a steady process, not a one-time task, so review your results and keep improving.'
      ]
    },
    {
      slug: 'google-ads-or-seo',
      title: 'Google Ads or SEO: which should you start with?',
      date: '2026-12-18',
      readTime: '4 min read',
      excerpt: 'Both bring customers from Google, but they work differently. Here is how to choose based on your budget, timeline and goals.',
      metaDescription: 'Compare Google Ads and SEO to decide which is the right starting point for your business budget and timeline.',
      body: [
        'Google Ads and SEO both put your business in front of people who are searching. The difference is speed and cost structure. Ads deliver visibility from day one, but you pay for every click. SEO takes months to build, but the traffic it brings is free once it ranks.',
        '## When Google Ads makes sense',
        'Choose paid search if you need enquiries quickly, have a clear offer and can track conversions. It is also useful for testing which keywords and messages convert before you invest in long-term content.',
        '## When SEO makes sense',
        'SEO suits businesses that can wait a few months for results and want long-term, compounding traffic. It also builds trust, because organic results are often seen as more credible than ads.',
        '## Use both together',
        'Many businesses run ads while their SEO builds up. The ad data shows which keywords convert, and those insights guide your content plan. Start with a small test budget, measure and scale what works.'
      ]
    },
    {
      slug: 'consistent-social-media',
      title: 'Why consistent social media beats occasional viral posts',
      date: '2026-12-14',
      readTime: '4 min read',
      excerpt: 'One viral post is luck. A steady rhythm of useful content builds trust, recognition and enquiries over time.',
      metaDescription: 'Why consistent social media posting, clear branding and audience engagement matter more than one-off viral posts.',
      body: [
        'Going viral is exciting, but it is rarely a plan. Most businesses grow because their audience sees them regularly, learns what they do and starts to trust them. Consistency is what makes that happen.',
        '## Decide what you will post',
        'Choose three or four content themes that connect to your services, such as tips, behind-the-scenes work, client results and common questions. Keep the themes simple so your team can produce them every week.',
        '## Keep your brand recognisable',
        'Use the same colours, fonts and tone across every platform. When people recognise your style at a glance, they are more likely to stop, read and remember your business.',
        '## Reply and engage',
        'Social media is a conversation. Reply to comments and messages quickly. Those interactions often turn into the first enquiry a business receives.'
      ]
    },
    {
      slug: 'website-speed-and-conversions',
      title: 'Why website speed decides whether visitors stay',
      date: '2026-12-10',
      readTime: '3 min read',
      excerpt: 'A slow website loses visitors before they read a word. Here are the quick wins that make a real difference to speed and enquiries.',
      metaDescription: 'How website speed affects visitor retention, SEO rankings and enquiries, plus simple fixes for WordPress sites.',
      body: [
        'Visitors expect a page to load in a moment. When it takes too long, many leave before seeing your offer. Speed affects both your conversion rate and how search engines rank your site.',
        '## Simple speed fixes',
        'Compress and resize images before uploading them. Use a lightweight theme, remove plugins you do not need and enable caching. For WordPress sites, these steps often produce noticeable gains without a full redesign.',
        '## Make the next step obvious',
        'A fast site should also make it easy to act. Place a clear call to action, such as a WhatsApp or contact button, near the top of each page and repeat it at the end of the content.'
      ]
    }
  ];

  /* ---------- Helpers ---------- */
  var page = document.body.getAttribute('data-page');

  function formatDate(iso) {
    var d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function sortedPosts() {
    return POSTS.slice().sort(function (a, b) {
      return a.date < b.date ? 1 : -1;
    });
  }

  function postCard(post) {
    return (
      '<article class="blog-card">' +
        '<p class="meta">' + formatDate(post.date) + ' &middot; ' + post.readTime + '</p>' +
        '<h3><a href="blog-post.html?slug=' + post.slug + '">' + post.title + '</a></h3>' +
        '<p>' + post.excerpt + '</p>' +
        '<a class="text-link" href="blog-post.html?slug=' + post.slug + '">Read article</a>' +
      '</article>'
    );
  }

  function renderPostBody(body) {
    return body
      .map(function (block) {
        if (block.indexOf('## ') === 0) {
          return '<h2>' + block.slice(3) + '</h2>';
        }
        return '<p>' + block + '</p>';
      })
      .join('');
  }

  function setMeta(name, value, attr) {
    var selector = attr === 'property' ? 'meta[property="' + name + '"]' : 'meta[name="' + name + '"]';
    var el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  /* ---------- Page renderers ---------- */

  // Home page: latest three posts
  if (page === 'home') {
    var latest = document.getElementById('latest-blogs');
    if (latest) {
      latest.innerHTML = sortedPosts().slice(0, 3).map(postCard).join('');
    }
  }

  // Blog listing page: all posts
  if (page === 'blog') {
    var list = document.getElementById('blog-list');
    if (list) {
      list.innerHTML = sortedPosts().map(postCard).join('');
    }
  }

  // Single post page
  if (page === 'post') {
    var container = document.getElementById('post');
    var slug = new URLSearchParams(window.location.search).get('slug');
    var post = POSTS.filter(function (p) { return p.slug === slug; })[0];

    if (container) {
      if (!post) {
        document.title = 'Article not found | Sumora Blog';
        container.innerHTML =
          '<a class="post-back" href="blog.html">&larr; Back to blog</a>' +
          '<h1>Article not found</h1>' +
          '<p>The article you are looking for may have moved. Browse all our articles on the blog page.</p>';
      } else {
        document.title = post.title + ' | Sumora Blog';
        setMeta('description', post.metaDescription);
        setMeta('og:title', post.title, 'property');
        setMeta('og:description', post.metaDescription, 'property');
        setMeta('og:url', window.location.origin + '/blog-post.html?slug=' + post.slug, 'property');

        container.innerHTML =
          '<a class="post-back" href="blog.html">&larr; Back to blog</a>' +
          '<p class="meta">' + formatDate(post.date) + ' &middot; ' + post.readTime + '</p>' +
          '<h1>' + post.title + '</h1>' +
          renderPostBody(post.body) +
          '<div class="post-cta">' +
            '<p>Want help with this for your business? Message the Sumora team on WhatsApp.</p>' +
            '<a class="btn btn-wa" data-wa href="#">Chat on WhatsApp</a>' +
          '</div>';
      }
    }
  }

  // Make sure WhatsApp links rendered above work (main.js sets them for static HTML)
  if (window.Sumora && typeof window.Sumora.bindContactLinks === 'function') {
    var root = document.getElementById('latest-blogs') ||
               document.getElementById('blog-list') ||
               document.getElementById('post');
    if (root) window.Sumora.bindContactLinks(root);
  }
})();
