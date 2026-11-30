
/* ==================================================
   SALT WEBSITE
   News Data
   ================================================== */

/*
    NEWS ARTICLE TEMPLATE

    {
        id: "unique-article-name",
        title: "Article title",
        date: "YYYY-MM-DD",
        category: "SALT Updates",
        summary: "A short introduction to the article.",
        content: [
            "First paragraph.",
            "Second paragraph."
        ],
        image: "",
        imageAlt: "",
        imageCaption: "",
        externalLink: "",
        externalLinkText: "",
        published: false
    }


    AVAILABLE CATEGORIES

    - SALT Updates
    - Conference News
    - Professional Learning
    - Curriculum News
    - Partner News


    PUBLICATION

    Set published to true when an article is ready
    to appear on the website.

    Articles marked false will not be displayed.

    Keep confidential drafts offline, as this
    data file is publicly accessible.


    FEATURED NEWS

    The three most recent published articles will
    automatically appear in the News page carousel.

    Articles will be ordered by publication date,
    with the newest article displayed first.

    No manual featured setting is required.


    ARTICLE IMAGES

    Store news images in:

    assets/images/news/

    Example:

    image: "assets/images/news/conference-2026.jpg",

    imageAlt: "Language teachers attending a workshop",

    imageCaption: "Delegates at the SALT Annual Conference."

    If no image is provided, the website will
    display a branded alternative.


    EXTERNAL LINKS

    Use externalLink for an optional link to
    another website or publication.

    Use externalLinkText to customise the button.

    Example:

    externalLink: "https://example.org",
    externalLinkText: "Read the full report"


    ARTICLE IDS

    Every article must have a unique ID.

    Use lowercase letters, numbers and hyphens.

    Article URLs will follow this structure:

    pages/news-article.html?id=website-development

    Avoid changing an article's ID after publication,
    as this would break previously shared links.

*/


window.SALT_NEWS = [

    {
        id: "website-development",
        title: "A new website for SALT",
        date: "2026-11-30",
        category: "Association updates",

        summary:
            "A new online home for Scotland's language teaching community.",

        content: [
            "SALT is developing a new website to support, connect and inspire language educators across Scotland.",

            "The website will bring together association news, conference information and professional learning opportunities in one accessible place."
        ],

        image: "",
        imageAlt: "",
        imageCaption: "",

        externalLink: "",
        externalLinkText: "",

        published: false
    }

];
