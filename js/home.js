
/* ==================================================
   SALT WEBSITE — HOMEPAGE
   ================================================== */

(function () {

    "use strict";

    const siteRoot = new URL(
        "../",
        document.currentScript.src
    );


    /* ==================================================
       NEWS CATEGORIES
       ================================================== */

    const categoryKeys = {
        "SALT Updates": "association",
        "Conference News": "conference",
        "Professional Learning": "clpl",
        "Curriculum News": "languages",
        "Partner News": "partner"
    };

    const categoryIcons = {
        "SALT Updates": "megaphone",
        "Conference News": "users",
        "Professional Learning": "graduation-cap",
        "Curriculum News": "book-open",
        "Partner News": "handshake"
    };


    /* ==================================================
       GENERAL HELPERS
       ================================================== */

    function createElement(tag, className, text) {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined && text !== null) {
            element.textContent = text;
        }

        return element;

    }


    function createLink(text, href, className) {

        const link = createElement(
            "a",
            className,
            text
        );

        link.href = href;

        return link;

    }


    function resolvePath(path) {

        if (!path || typeof path !== "string") {
            return "";
        }

        try {

            const url = new URL(path, siteRoot);

            if (
                ["http:", "https:", "file:"]
                    .includes(url.protocol)
            ) {
                return url.href;
            }

        } catch (error) {

            return "";

        }

        return "";

    }


    function formatDate(date) {

        if (!date) {
            return "";
        }

        const value = new Date(date + "T12:00:00");

        if (Number.isNaN(value.getTime())) {
            return "";
        }

        return value.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    }


    function getPublishedNews() {

        const news = Array.isArray(window.SALT_NEWS)
            ? window.SALT_NEWS
            : [];

        return news
            .filter(article =>
                article &&
                article.published === true &&
                article.id &&
                article.title
            )
            .sort((a, b) =>
                String(b.date || "").localeCompare(
                    String(a.date || "")
                )
            )
            .slice(0, 3);

    }


    function getArticleURL(article) {

        return resolvePath(
            "pages/news-article.html?id=" +
            encodeURIComponent(article.id)
        );

    }


    /* ==================================================
       SVG ICONS
       ================================================== */

    const iconShapes = {

        "online-learning": `
            <rect x="3" y="2" width="18" height="15" rx="2"/>
            <path d="M3 17 1 21h22l-2-4"/>
            <path d="M10 19h4"/>
            <path d="m6 8 6-3 6 3-6 3-6-3Z"/>
            <path d="M8 9v4c2 2 6 2 8 0V9"/>
            <path d="M18 8v5"/>
        `,

        "megaphone": `
            <path d="m3 9 16-5v16L3 15Z"/>
            <path d="M3 9H1v6h2"/>
            <path d="m6 16 2 5h4l-2-6"/>
            <path d="M22 9v6"/>
        `,

        "users": `
            <circle cx="9" cy="7" r="3"/>
            <path d="M2 21v-3a7 7 0 0 1 14 0v3"/>
            <path d="M17 4a3 3 0 0 1 0 6"/>
            <path d="M18 13a5 5 0 0 1 4 5v3"/>
        `,

        "graduation-cap": `
            <path d="m2 9 10-5 10 5-10 5Z"/>
            <path d="M6 11v6c4 4 8 4 12 0v-6"/>
            <path d="M22 9v8"/>
        `,

        "book-open": `
            <path d="M12 6C8 3 4 3 2 4v15c4-1 7 0 10 2"/>
            <path d="M12 6c4-3 8-3 10-2v15c-4-1-7 0-10 2Z"/>
            <path d="M12 6v15"/>
        `,

        "handshake": `
            <path d="m2 8 4-4 4 2"/>
            <path d="m22 8-4-4-5 2-5 5 2 2 4-3 6 6"/>
            <path d="m2 8 2 7 7 6 3-2"/>
            <path d="m22 8-2 8-3 3-3-3"/>
            <path d="m11 15 5 5"/>
            <path d="m8 18 3 3"/>
        `

    };


    function createIcon(name, size = 64) {

        const shape =
            Object.prototype.hasOwnProperty.call(
                iconShapes,
                name
            )
                ? iconShapes[name]
                : iconShapes.megaphone;

        const template = document.createElement(
            "template"
        );

        template.innerHTML = `
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="${size}"
                height="${size}"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                focusable="false"
            >
                ${shape}
            </svg>
        `.trim();

        return template.content.firstElementChild;

    }


    /* ==================================================
       NEWS METADATA
       ================================================== */

    function createMetadata(article) {

        const metadata = createElement(
            "div",
            "home-news-meta"
        );

        const date = createElement(
            "time",
            "home-news-date",
            formatDate(article.date)
        );

        date.dateTime = article.date || "";

        metadata.appendChild(date);

        const category = createElement(
            "span",
            "home-news-category home-news-category-" +
            (categoryKeys[article.category] || "association"),
            article.category || "SALT Updates"
        );

        metadata.appendChild(category);

        return metadata;

    }


    /* ==================================================
       BRANDED NEWS BANNERS
       ================================================== */

    function createNewsBanner(article) {

        const banner = createElement(
            "div",
            "home-news-banner"
        );

        const iconName =
            article.bannerIcon &&
            article.bannerIcon !== "automatic" &&
            Object.prototype.hasOwnProperty.call(
                iconShapes,
                article.bannerIcon
            )
                ? article.bannerIcon
                : categoryIcons[article.category] ||
                  "megaphone";

        const icon = createElement(
            "div",
            "home-news-banner-icon"
        );

        icon.appendChild(
            createIcon(iconName)
        );

        banner.appendChild(icon);

        banner.appendChild(
            createElement(
                "h3",
                "home-news-banner-title",
                article.title
            )
        );

        return banner;

    }


    /* ==================================================
       NEWS PHOTOGRAPHS AND BANNERS
       ================================================== */

    function createNewsMedia(article) {

        const media = createElement(
            "div",
            "home-news-media"
        );

        const imageURL = resolvePath(
            article.image
        );

        if (imageURL) {

            const image = createElement(
                "img",
                "home-news-image"
            );

            image.src = imageURL;

            image.alt = article.imageAlt || "";

            image.loading = "lazy";

            media.appendChild(image);

        } else {

            media.classList.add(
                "home-news-media-banner"
            );

            media.appendChild(
                createNewsBanner(article)
            );

        }

        return media;

    }


    /* ==================================================
       HOMEPAGE NEWS CARDS
       ================================================== */

    function createNewsCard(article) {

        const card = createElement(
            "article",
            "home-news-card"
        );

        const hasImage = Boolean(
            resolvePath(article.image)
        );

        if (!hasImage) {

            card.classList.add(
                "home-news-card-with-banner"
            );

        }

        card.appendChild(
            createNewsMedia(article)
        );

        const body = createElement(
            "div",
            "home-news-card-content"
        );

        body.appendChild(
            createMetadata(article)
        );


        /* Only repeat the title when using a photo */

        if (hasImage) {

            body.appendChild(
                createElement(
                    "h3",
                    "home-news-card-title",
                    article.title
                )
            );

        }


        /* Article summary */

        body.appendChild(
            createElement(
                "p",
                "home-news-summary",
                article.summary || ""
            )
        );


        /* Direct link to the full article */

        const link = createLink(
            "Read more →",
            getArticleURL(article),
            "home-news-read-more"
        );

        link.setAttribute(
            "aria-label",
            "Read more: " + article.title
        );

        body.appendChild(link);

        card.appendChild(body);

        return card;

    }


    /* ==================================================
       EMPTY NEWS STATE
       ================================================== */

    function createEmptyState() {

        const empty = createElement(
            "div",
            "home-news-empty"
        );

        empty.appendChild(
            createElement(
                "h3",
                "",
                "News coming soon"
            )
        );

        empty.appendChild(
            createElement(
                "p",
                "",
                "Check back for the latest news, events and professional learning opportunities from SALT."
            )
        );

        return empty;

    }


    /* ==================================================
       FIND HOMEPAGE NEWS CONTAINER
       ================================================== */

    function findNewsContainer() {

        const selectors = [
            "#home-news-grid",
            "#latest-news-grid",
            "#homepage-news-grid",
            "#home-news-list",
            "#latest-news-list",
            "#news-grid",
            ".home-news-grid",
            ".latest-news-grid",
            ".home-news .news-grid",
            "#latest-news .news-grid"
        ];

        for (const selector of selectors) {

            const container =
                document.querySelector(selector);

            if (container) {
                return container;
            }

        }

        return null;

    }


    /* ==================================================
       RENDER LATEST NEWS
       ================================================== */

    function renderLatestNews() {

        const container = findNewsContainer();

        if (!container) {
            return;
        }

        const articles = getPublishedNews();

        container.classList.add(
            "home-news-grid"
        );

        container.replaceChildren();

        if (!articles.length) {

            container.appendChild(
                createEmptyState()
            );

            return;

        }

        articles.forEach(article => {

            container.appendChild(
                createNewsCard(article)
            );

        });

    }


    /* ==================================================
       INITIALISE HOMEPAGE
       ================================================== */

    function initialise() {

        renderLatestNews();

    }


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialise
        );

    } else {

        initialise();

    }

})();

/* ==================================================
   SALT WEBSITE
   Homepage JavaScript
   ================================================== */

(function () {

    "use strict";


    /* ==================================================
       1. WEBSITE PATHS
       ================================================== */

    const siteRoot = new URL(
        "../",
        document.currentScript.src
    );

    function siteUrl(path) {

        if (!path || typeof path !== "string") {
            return "";
        }

        try {

            const url = new URL(path, siteRoot);

            if (
                ["http:", "https:", "file:"]
                    .includes(url.protocol)
            ) {
                return url.href;
            }

        } catch (error) {

            return "";

        }

        return "";

    }


    /* ==================================================
       2. NEWS CATEGORIES
       ================================================== */

    const categoryKeys = {

        "SALT Updates": "association",

        "Conference News": "conference",

        "Professional Learning": "clpl",

        "Curriculum News": "languages",

        "Partner News": "partner"

    };


    const categoryIcons = {

        "SALT Updates": "megaphone",

        "Conference News": "users",

        "Professional Learning": "graduation-cap",

        "Curriculum News": "book-open",

        "Partner News": "handshake"

    };


    /* ==================================================
       3. SVG ICON LIBRARY
       ================================================== */

    const iconShapes = {

        "online-learning": `
            <rect x="3" y="2" width="18" height="15" rx="2"/>
            <path d="M3 17 1 21h22l-2-4"/>
            <path d="M10 19h4"/>
            <path d="m6 8 6-3 6 3-6 3-6-3Z"/>
            <path d="M8 9v4c2 2 6 2 8 0V9"/>
            <path d="M18 8v5"/>
        `,

        "megaphone": `
            <path d="m3 9 16-5v16L3 15Z"/>
            <path d="M3 9H1v6h2"/>
            <path d="m6 16 2 5h4l-2-6"/>
            <path d="M22 9v6"/>
        `,

        "users": `
            <circle cx="9" cy="7" r="3"/>
            <path d="M2 21v-3a7 7 0 0 1 14 0v3"/>
            <path d="M17 4a3 3 0 0 1 0 6"/>
            <path d="M18 13a5 5 0 0 1 4 5v3"/>
        `,

        "graduation-cap": `
            <path d="m2 9 10-5 10 5-10 5Z"/>
            <path d="M6 11v6c4 4 8 4 12 0v-6"/>
            <path d="M22 9v8"/>
        `,

        "book-open": `
            <path d="M12 6C8 3 4 3 2 4v15c4-1 7 0 10 2"/>
            <path d="M12 6c4-3 8-3 10-2v15c-4-1-7 0-10 2Z"/>
            <path d="M12 6v15"/>
        `,

        "handshake": `
            <path d="m2 8 4-4 4 2"/>
            <path d="m22 8-4-4-5 2-5 5 2 2 4-3 6 6"/>
            <path d="m2 8 2 7 7 6 3-2"/>
            <path d="m22 8-2 8-3 3-3-3"/>
            <path d="m11 15 5 5"/>
            <path d="m8 18 3 3"/>
        `

    };


    /* ==================================================
       4. GENERAL HELPERS
       ================================================== */

    function createElement(tag, className, text) {

        const element = document.createElement(tag);

        if (className) {

            element.className = className;

        }

        if (text !== undefined && text !== null) {

            element.textContent = text;

        }

        return element;

    }


    function formatDate(date) {

        if (!date) {
            return "";
        }

        const value = new Date(date + "T12:00:00");

        if (Number.isNaN(value.getTime())) {
            return "";
        }

        return value.toLocaleDateString("en-GB", {

            day: "numeric",

            month: "long",

            year: "numeric"

        });

    }


    function createIcon(name) {

        const shape =
            Object.prototype.hasOwnProperty.call(
                iconShapes,
                name
            )
                ? iconShapes[name]
                : iconShapes.megaphone;

        const template = document.createElement(
            "template"
        );

        template.innerHTML = `
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="64"
                height="64"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                focusable="false"
            >
                ${shape}
            </svg>
        `.trim();

        return template.content.firstElementChild;

    }


    /* ==================================================
       5. GET PUBLISHED NEWS
       ================================================== */

    function getPublishedNews() {

        const articles = Array.isArray(window.SALT_NEWS)
            ? window.SALT_NEWS
            : [];

        return articles

            .filter(article =>

                article &&
                article.published === true &&
                article.id &&
                article.title

            )

            .sort((a, b) =>

                String(b.date || "").localeCompare(
                    String(a.date || "")
                )

            )

            .slice(0, 3);

    }


    /* ==================================================
       6. ARTICLE LINKS
       ================================================== */

    function getArticleURL(article) {

        return siteUrl(

            "pages/news-article.html?id=" +
            encodeURIComponent(article.id)

        );

    }


    /* ==================================================
       7. NEWS METADATA
       ================================================== */

    function createMetadata(article) {

        const metadata = createElement(

            "div",

            "home-news-meta"

        );


        /* Publication date */

        if (article.date) {

            const date = createElement(

                "time",

                "home-news-date",

                formatDate(article.date)

            );

            date.dateTime = article.date;

            metadata.appendChild(date);

        }


        /* News category */

        const categoryName =
            article.category || "SALT Updates";

        const categoryKey =
            categoryKeys[categoryName] || "association";

        const category = createElement(

            "span",

            "home-news-category " +
            "home-news-category-" + categoryKey,

            categoryName

        );

        metadata.appendChild(category);

        return metadata;

    }


    /* ==================================================
       8. BRANDED NEWS BANNERS
       ================================================== */

    function createNewsBanner(article) {

        const banner = createElement(

            "div",

            "home-news-banner"

        );


        /* Select the appropriate icon */

        let iconName =
            categoryIcons[article.category] ||
            "megaphone";


        /* Use a custom icon when specified */

        if (

            article.bannerIcon &&

            article.bannerIcon !== "automatic" &&

            Object.prototype.hasOwnProperty.call(
                iconShapes,
                article.bannerIcon
            )

        ) {

            iconName = article.bannerIcon;

        }


        /* Create icon container */

        const iconContainer = createElement(

            "div",

            "home-news-banner-icon"

        );

        iconContainer.appendChild(
            createIcon(iconName)
        );

        banner.appendChild(iconContainer);


        /* Article title */

        const title = createElement(

            "h3",

            "home-news-banner-title",

            article.title

        );

        banner.appendChild(title);

        return banner;

    }


    /* ==================================================
       9. NEWS MEDIA
       ================================================== */

    function createNewsMedia(article, imageURL) {

        const media = createElement(

            "div",

            "home-news-media"

        );


        /* Use a photograph if one is available */

        if (imageURL) {

            const image = createElement(

                "img",

                "home-news-image"

            );

            image.src = imageURL;

            image.alt = article.imageAlt || "";

            image.loading = "lazy";

            media.appendChild(image);

        } else {


            /* Otherwise use a branded text banner */

            media.classList.add(
                "home-news-media-banner"
            );

            media.appendChild(
                createNewsBanner(article)
            );

        }

        return media;

    }


    /* ==================================================
       10. CREATE NEWS CARD
       ================================================== */

    function createNewsCard(article) {

        const card = createElement(

            "article",

            "home-news-card"

        );

        const imageURL = siteUrl(article.image);

        const hasImage = Boolean(imageURL);


        /* Banner or photograph */

        if (!hasImage) {

            card.classList.add(
                "home-news-card-with-banner"
            );

        }

        card.appendChild(

            createNewsMedia(article, imageURL)

        );


        /* White content area */

        const content = createElement(

            "div",

            "home-news-card-content"

        );


        /* Publication date and category */

        content.appendChild(

            createMetadata(article)

        );


        /* Title is only added here when using a photo */

        if (hasImage) {

            content.appendChild(

                createElement(

                    "h3",

                    "home-news-card-title",

                    article.title

                )

            );

        }


        /* Article summary */

        if (article.summary) {

            content.appendChild(

                createElement(

                    "p",

                    "home-news-summary",

                    article.summary

                )

            );

        }


        /* Read more link */

        const readMore = createElement(

            "a",

            "home-news-read-more",

            "Read more →"

        );

        readMore.href = getArticleURL(article);

        readMore.setAttribute(

            "aria-label",

            "Read more: " + article.title

        );

        content.appendChild(readMore);


        /* Assemble the card */

        card.appendChild(content);

        return card;

    }


    /* ==================================================
       11. EMPTY NEWS STATE
       ================================================== */

    function createEmptyState() {

        const empty = createElement(

            "div",

            "home-news-empty"

        );

        empty.appendChild(

            createElement(

                "h3",

                "",

                "News coming soon"

            )

        );

        empty.appendChild(

            createElement(

                "p",

                "",

                "Check back for the latest news, announcements and professional learning opportunities from SALT."

            )

        );

        return empty;

    }


    /* ==================================================
       12. ERROR STATE
       ================================================== */

    function createErrorState() {

        const error = createElement(

            "div",

            "home-news-empty"

        );

        error.appendChild(

            createElement(

                "h3",

                "",

                "Latest news is temporarily unavailable"

            )

        );

        error.appendChild(

            createElement(

                "p",

                "",

                "Please visit our News page or try again later."

            )

        );

        return error;

    }


    /* ==================================================
       13. RENDER LATEST NEWS
       ================================================== */

    function renderLatestNews() {


        /* Exact container ID from index.html */

        const container = document.getElementById(

            "latest-news"

        );


        if (!container) {

            console.warn(
                "SALT: Latest News container not found."
            );

            return;

        }


        try {


            /* Check that news data has loaded */

            if (!Array.isArray(window.SALT_NEWS)) {

                throw new Error(
                    "SALT news data could not be loaded."
                );

            }


            /* Get the three latest published articles */

            const articles = getPublishedNews();


            /* Remove the loading message */

            container.replaceChildren();


            /* Display an empty state if necessary */

            if (articles.length === 0) {

                container.appendChild(
                    createEmptyState()
                );

                return;

            }


            /* Generate the news cards */

            articles.forEach(article => {

                container.appendChild(

                    createNewsCard(article)

                );

            });


        } catch (error) {

            console.error(

                "SALT: Unable to display latest news.",

                error

            );

            container.replaceChildren(

                createErrorState()

            );

        }

    }


    /* ==================================================
       14. INITIALISE HOMEPAGE
       ================================================== */

    function initialise() {

        renderLatestNews();

    }


    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialise

        );

    } else {

        initialise();

    }

})();
