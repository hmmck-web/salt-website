
/* ==================================================
   SALT WEBSITE — NEWS FUNCTIONALITY
   ================================================== */

(function () {

    "use strict";

    const siteRoot = new URL(
        "../",
        document.currentScript.src
    );

    const categories = [
        "SALT Updates",
        "Conference News",
        "Professional Learning",
        "Curriculum News",
        "Partner News"
    ];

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
            );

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
        `,

        "calendar": `
            <rect x="3" y="5" width="18" height="16" rx="2"/>
            <path d="M8 3v4M16 3v4M3 10h18"/>
        `,

        "clock": `
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 7v5l3 2"/>
        `,

        "video": `
            <rect x="3" y="5" width="13" height="14" rx="2"/>
            <path d="m16 10 5-4v12l-5-4"/>
        `,

        "user": `
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>
        `,

        "location": `
            <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/>
            <circle cx="12" cy="10" r="3"/>
        `,

        "ticket": `
            <path d="M3 5h18v4a3 3 0 0 0 0 6v4H3v-4a3 3 0 0 0 0-6Z"/>
            <path d="M13 5v2m0 4v2m0 4v2"/>
        `,

        "information": `
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 11v6M12 7h.01"/>
        `,

        "previous": `
            <path d="m15 5-7 7 7 7"/>
        `,

        "next": `
            <path d="m9 5 7 7-7 7"/>
        `,

        "pause": `
            <path d="M9 5v14M15 5v14"/>
        `,

        "play": `
            <path d="m8 5 12 7-12 7Z"/>
        `

    };


    function createIcon(name, size = 24) {

        const shape =
            Object.prototype.hasOwnProperty.call(
                iconShapes,
                name
            )
                ? iconShapes[name]
                : iconShapes.information;

        const template = document.createElement("template");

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
       ARTICLE METADATA
       ================================================== */

    function createMetadata(article) {

        const metadata = createElement(
            "div",
            "news-meta"
        );

        const date = createElement(
            "time",
            "news-date",
            formatDate(article.date)
        );

        date.dateTime = article.date || "";

        metadata.appendChild(date);

        const category = createElement(
            "span",
            "news-category news-category-" +
            (categoryKeys[article.category] || "association"),
            article.category || "SALT Updates"
        );

        metadata.appendChild(category);

        return metadata;

    }


    /* ==================================================
       BRANDED NEWS BANNERS
       ================================================== */

    function createPlaceholder(article) {

        const banner = createElement(
            "div",
            "news-placeholder news-text-banner"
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
            "news-banner-icon"
        );

        icon.appendChild(
            createIcon(iconName, 64)
        );

        banner.appendChild(icon);

        const title = createElement(
            "h3",
            "news-banner-title",
            article.title
        );

        banner.appendChild(title);

        return banner;

    }


    function createArticleMedia(article) {

        const media = createElement(
            "div",
            "news-card-media"
        );

        const imageURL = resolvePath(article.image);

        if (imageURL) {

            const image = createElement(
                "img",
                "news-card-image"
            );

            image.src = imageURL;

            image.alt = article.imageAlt || "";

            image.loading = "lazy";

            media.appendChild(image);

        } else {

            media.classList.add(
                "news-card-media-banner"
            );

            media.appendChild(
                createPlaceholder(article)
            );

        }

        return media;

    }


    /* ==================================================
       NEWS CARDS
       ================================================== */

    function createNewsCard(article) {

        const card = createElement(
            "article",
            "news-card"
        );

        const hasImage = Boolean(
            resolvePath(article.image)
        );

        if (!hasImage) {
            card.classList.add("news-card-with-banner");
        }

        card.appendChild(
            createArticleMedia(article)
        );

        const body = createElement(
            "div",
            "news-card-content"
        );

        body.appendChild(
            createMetadata(article)
        );

        /* Only show a body title when a photo is used */

        if (hasImage) {

            body.appendChild(
                createElement(
                    "h3",
                    "news-card-title",
                    article.title
                )
            );

        }

        body.appendChild(
            createElement(
                "p",
                "news-card-summary",
                article.summary || ""
            )
        );

        const link = createLink(
            "Read more →",
            getArticleURL(article),
            "news-read-more"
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
       FEATURED NEWS CAROUSEL
       ================================================== */

    function createFeaturedSlide(article) {

        const slide = createElement(
            "article",
            "news-slide"
        );

        const hasImage = Boolean(
            resolvePath(article.image)
        );

        const media = createArticleMedia(article);

        media.classList.add("news-slide-media");

        slide.appendChild(media);

        const body = createElement(
            "div",
            "news-slide-content"
        );

        body.appendChild(
            createMetadata(article)
        );

        if (hasImage) {

            body.appendChild(
                createElement(
                    "h3",
                    "news-slide-title",
                    article.title
                )
            );

        }

        body.appendChild(
            createElement(
                "p",
                "news-slide-summary",
                article.summary || ""
            )
        );

        const link = createLink(
            "Read more →",
            getArticleURL(article),
            "btn btn-primary"
        );

        link.setAttribute(
            "aria-label",
            "Read more: " + article.title
        );

        body.appendChild(link);

        slide.appendChild(body);

        return slide;

    }


    function renderFeaturedNews(articles) {

        const section = document.getElementById(
            "news-featured"
        );

        const carousel = document.getElementById(
            "news-carousel"
        );

        if (!section || !carousel) {
            return;
        }

        const featured = articles.slice(0, 3);

        carousel.replaceChildren();

        if (!featured.length) {

            section.hidden = true;

            return;

        }

        section.hidden = false;

        const viewport = createElement(
            "div",
            "news-carousel-viewport"
        );

        const slides = featured.map(article =>
            createFeaturedSlide(article)
        );

        slides.forEach(slide =>
            viewport.appendChild(slide)
        );

        carousel.appendChild(viewport);

        let activeIndex = 0;

        let timer = null;

        let hovered = false;

        let focused = false;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let autoplay =
            featured.length > 1 &&
            !reducedMotion.matches;

        const dots = [];

        let pauseButton = null;


        function showSlide(index) {

            activeIndex =
                (index + slides.length) %
                slides.length;

            slides.forEach((slide, i) => {

                const active = i === activeIndex;

                slide.classList.toggle(
                    "is-active",
                    active
                );

                slide.classList.toggle(
                    "active",
                    active
                );

                slide.hidden = !active;

                slide.style.display = active
                    ? "grid"
                    : "none";

                slide.setAttribute(
                    "aria-hidden",
                    String(!active)
                );

            });

            dots.forEach((dot, i) => {

                const active = i === activeIndex;

                dot.classList.toggle(
                    "is-active",
                    active
                );

                dot.classList.toggle(
                    "active",
                    active
                );

                dot.setAttribute(
                    "aria-current",
                    active ? "true" : "false"
                );

            });

        }


        function clearTimer() {

            if (timer !== null) {

                window.clearInterval(timer);

                timer = null;

            }

        }


        function updatePauseButton() {

            if (!pauseButton) {
                return;
            }

            pauseButton.replaceChildren(
                createIcon(
                    autoplay ? "pause" : "play"
                )
            );

            pauseButton.setAttribute(
                "aria-label",
                autoplay
                    ? "Pause featured news"
                    : "Play featured news"
            );

        }


        function startTimer() {

            clearTimer();

            if (
                !autoplay ||
                hovered ||
                focused ||
                document.hidden ||
                slides.length < 2
            ) {
                return;
            }

            timer = window.setInterval(() => {

                showSlide(activeIndex + 1);

            }, 6000);

        }


        function stopAutoplay() {

            autoplay = false;

            clearTimer();

            updatePauseButton();

        }


        function navigate(index) {

            stopAutoplay();

            showSlide(index);

        }


        showSlide(0);

        /* One article does not require carousel controls */

        if (slides.length === 1) {
            return;
        }


        const controls = createElement(
            "div",
            "news-carousel-controls"
        );


        function createControl(label, iconName) {

            const button = createElement(
                "button",
                "news-carousel-arrow"
            );

            button.type = "button";

            button.setAttribute(
                "aria-label",
                label
            );

            button.appendChild(
                createIcon(iconName)
            );

            return button;

        }


        const previous = createControl(
            "Previous featured article",
            "previous"
        );

        previous.addEventListener("click", () => {

            navigate(activeIndex - 1);

        });

        controls.appendChild(previous);


        const dotContainer = createElement(
            "div",
            "news-carousel-dots"
        );

        featured.forEach((article, index) => {

            const dot = createElement(
                "button",
                "news-carousel-dot"
            );

            dot.type = "button";

            dot.setAttribute(
                "aria-label",
                "Show article " + (index + 1)
            );

            dot.addEventListener("click", () => {

                navigate(index);

            });

            dots.push(dot);

            dotContainer.appendChild(dot);

        });

        controls.appendChild(dotContainer);


        const next = createControl(
            "Next featured article",
            "next"
        );

        next.addEventListener("click", () => {

            navigate(activeIndex + 1);

        });

        controls.appendChild(next);


        pauseButton = createControl(
            "Pause featured news",
            "pause"
        );

        pauseButton.classList.add(
            "news-carousel-pause"
        );

        pauseButton.addEventListener("click", () => {

            autoplay = !autoplay;

            updatePauseButton();

            startTimer();

        });

        controls.appendChild(pauseButton);

        carousel.appendChild(controls);


        /* Pause on hover */

        carousel.addEventListener("mouseenter", () => {

            hovered = true;

            clearTimer();

        });

        carousel.addEventListener("mouseleave", () => {

            hovered = false;

            startTimer();

        });


        /* Pause during keyboard interaction */

        carousel.addEventListener("focusin", () => {

            focused = true;

            clearTimer();

        });

        carousel.addEventListener("focusout", event => {

            if (!carousel.contains(event.relatedTarget)) {

                focused = false;

                startTimer();

            }

        });


        /* Keyboard navigation */

        controls.addEventListener("keydown", event => {

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                navigate(activeIndex - 1);

            }

            if (event.key === "ArrowRight") {

                event.preventDefault();

                navigate(activeIndex + 1);

            }

        });


        /* Touch navigation */

        let touchStart = null;

        viewport.addEventListener(
            "touchstart",
            event => {

                touchStart =
                    event.changedTouches[0].clientX;

            },
            { passive: true }
        );

        viewport.addEventListener(
            "touchend",
            event => {

                if (touchStart === null) {
                    return;
                }

                const distance =
                    event.changedTouches[0].clientX -
                    touchStart;

                if (Math.abs(distance) > 50) {

                    navigate(
                        activeIndex +
                        (distance < 0 ? 1 : -1)
                    );

                }

                touchStart = null;

            },
            { passive: true }
        );


        /* Stop rotation when an article is selected */

        viewport.addEventListener("click", event => {

            if (event.target.closest("a")) {

                stopAutoplay();

            }

        });


        document.addEventListener(
            "visibilitychange",
            startTimer
        );


        if (reducedMotion.addEventListener) {

            reducedMotion.addEventListener(
                "change",
                event => {

                    if (event.matches) {
                        stopAutoplay();
                    }

                }
            );

        }

        showSlide(0);

        updatePauseButton();

        startTimer();

    }


    /* ==================================================
       ALL NEWS AND CATEGORY FILTERING
       ================================================== */

    function renderAllNews(articles) {

        const grid = document.getElementById(
            "news-grid"
        );

        const filters = document.getElementById(
            "news-filters"
        );

        const results = document.getElementById(
            "news-results-count"
        );

        if (!grid) {
            return;
        }

        let selectedCategory = "All news";


        function renderGrid() {

            grid.replaceChildren();

            const visible =
                selectedCategory === "All news"
                    ? articles
                    : articles.filter(article =>
                        article.category === selectedCategory
                    );

            if (results) {

                results.hidden = !articles.length;

                results.textContent =
                    visible.length +
                    (visible.length === 1
                        ? " article"
                        : " articles");

            }

            if (!visible.length) {

                const empty = createElement(
                    "div",
                    "news-empty-state"
                );

                empty.appendChild(
                    createElement(
                        "h3",
                        "",
                        articles.length
                            ? "No articles in this category"
                            : "News coming soon"
                    )
                );

                empty.appendChild(
                    createElement(
                        "p",
                        "",
                        "Check back for the latest news and updates from SALT."
                    )
                );

                grid.appendChild(empty);

                return;

            }

            visible.forEach(article => {

                grid.appendChild(
                    createNewsCard(article)
                );

            });

        }


        if (filters) {

            filters.replaceChildren();

            filters.hidden = !articles.length;

            ["All news", ...categories].forEach(category => {

                const button = createElement(
                    "button",
                    "news-filter-button",
                    category
                );

                button.type = "button";

                const active =
                    category === selectedCategory;

                button.classList.toggle(
                    "is-active",
                    active
                );

                button.classList.toggle(
                    "active",
                    active
                );

                button.setAttribute(
                    "aria-pressed",
                    String(active)
                );

                button.addEventListener("click", () => {

                    selectedCategory = category;

                    filters
                        .querySelectorAll("button")
                        .forEach(filter => {

                            const selected =
                                filter === button;

                            filter.classList.toggle(
                                "is-active",
                                selected
                            );

                            filter.classList.toggle(
                                "active",
                                selected
                            );

                            filter.setAttribute(
                                "aria-pressed",
                                String(selected)
                            );

                        });

                    renderGrid();

                });

                filters.appendChild(button);

            });

        }

        renderGrid();

    }


    /* ==================================================
       STRUCTURED ARTICLE CONTENT
       ================================================== */

    function renderContentBlock(block, content) {

        /* Standard paragraph */

        if (typeof block === "string") {

            content.appendChild(
                createElement("p", "", block)
            );

            return;

        }

        if (!block || typeof block !== "object") {
            return;
        }


        /* Bullet-point list */

        if (block.type === "list") {

            const list = createElement(
                "ul",
                "news-article-list"
            );

            const items = Array.isArray(block.items)
                ? block.items
                : [];

            items.forEach(item => {

                if (typeof item === "string") {

                    list.appendChild(
                        createElement("li", "", item)
                    );

                }

            });

            content.appendChild(list);

        }


        /* Information box */

        else if (block.type === "information") {

            const informationBox = createElement(
                "section",
                "news-information-box"
            );

            informationBox.appendChild(
                createElement(
                    "h2",
                    "",
                    block.title || "Information"
                )
            );

            const items = Array.isArray(block.items)
                ? block.items
                : [];

            items.forEach(item => {

                if (!item || !item.text) {
                    return;
                }

                const row = createElement(
                    "div",
                    "news-information-row"
                );

                const icon = createElement(
                    "span",
                    "news-information-icon"
                );

                icon.setAttribute(
                    "aria-hidden",
                    "true"
                );

                icon.appendChild(
                    createIcon(
                        item.icon || "information",
                        24
                    )
                );

                row.appendChild(icon);

                row.appendChild(
                    createElement(
                        "span",
                        "news-information-text",
                        item.text
                    )
                );

                informationBox.appendChild(row);

            });

            content.appendChild(informationBox);

        }

    }


    /* ==================================================
       INDIVIDUAL NEWS ARTICLE
       ================================================== */

    function renderArticle(articles) {

        const header = document.getElementById(
            "news-article-header"
        );

        const content = document.getElementById(
            "news-article-content"
        );

        if (!header || !content) {
            return;
        }

        header.replaceChildren();

        content.replaceChildren();

        const parameters = new URLSearchParams(
            window.location.search
        );

        const articleID = parameters.get("id");

        const article = articles.find(item =>
            item.id === articleID
        );


        /* Missing or unpublished article */

        if (!article) {

            header.appendChild(
                createElement(
                    "h1",
                    "",
                    "Article not found"
                )
            );

            content.appendChild(
                createElement(
                    "p",
                    "",
                    "This article may have been removed or is not currently available."
                )
            );

            content.appendChild(
                createLink(
                    "← Back to all news",
                    resolvePath("pages/news.html"),
                    "btn btn-primary"
                )
            );

            return;

        }


        document.title = article.title + " | SALT";


        /* Yellow/green article header */

        header.appendChild(
            createLink(
                "← Back to all news",
                resolvePath("pages/news.html"),
                "news-article-back"
            )
        );

        header.appendChild(
            createMetadata(article)
        );

        header.appendChild(
            createElement(
                "h1",
                "news-article-title",
                article.title
            )
        );

        header.appendChild(
            createElement(
                "p",
                "news-article-summary",
                article.summary || ""
            )
        );


        /* Optional photograph */

        const imageURL = resolvePath(article.image);

        if (imageURL) {

            const figure = createElement(
                "figure",
                "news-article-figure"
            );

            const image = createElement("img");

            image.src = imageURL;

            image.alt = article.imageAlt || "";

            figure.appendChild(image);

            if (article.imageCaption) {

                figure.appendChild(
                    createElement(
                        "figcaption",
                        "",
                        article.imageCaption
                    )
                );

            }

            content.appendChild(figure);

        }


        /* Article content */

        const blocks = Array.isArray(article.content)
            ? article.content
            : [];

        blocks.forEach(block => {

            renderContentBlock(block, content);

        });


        /* Optional external link */

        const externalURL = resolvePath(
            article.externalLink
        );

        if (externalURL) {

            const external = createElement(
                "div",
                "news-article-external"
            );

            external.appendChild(
                createElement(
                    "h2",
                    "",
                    "Find out more"
                )
            );

            const link = createLink(
                article.externalLinkText ||
                "Visit external website",
                externalURL,
                "btn btn-primary"
            );

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            external.appendChild(link);

            content.appendChild(external);

        }


        /* Article footer */

        const footer = createElement(
            "div",
            "news-article-footer"
        );

        footer.appendChild(
            createLink(
                "← Back to all news",
                resolvePath("pages/news.html"),
                "btn btn-secondary"
            )
        );

        content.appendChild(footer);

        renderRelatedArticles(article, articles);

    }


    /* ==================================================
       RELATED ARTICLES
       ================================================== */

    function renderRelatedArticles(article, articles) {

        const section = document.getElementById(
            "news-related"
        );

        const grid = document.getElementById(
            "news-related-grid"
        );

        if (!section || !grid) {
            return;
        }

        grid.replaceChildren();

        const others = articles.filter(item =>
            item.id !== article.id
        );

        const sameCategory = others.filter(item =>
            item.category === article.category
        );

        const differentCategory = others.filter(item =>
            item.category !== article.category
        );

        const related = [
            ...sameCategory,
            ...differentCategory
        ].slice(0, 3);

        section.hidden = !related.length;

        related.forEach(item => {

            grid.appendChild(
                createNewsCard(item)
            );

        });

    }


    /* ==================================================
       INITIALISE
       ================================================== */

    function initialise() {

        const articles = getPublishedNews();

        renderFeaturedNews(articles);

        renderAllNews(articles);

        renderArticle(articles);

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
