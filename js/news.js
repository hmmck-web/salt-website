
/* ==============================================
   SALT – NEWS FUNCTIONALITY
   ============================================== */

(function () {

    "use strict";

    const siteRoot = new URL(
        "../",
        document.currentScript.src
    );

    const news = Array.isArray(window.SALT_NEWS)
        ? window.SALT_NEWS
        : [];

    const categories = [
        "Association updates",
        "Conference news",
        "Professional learning",
        "Languages in Scotland",
        "Partner news"
    ];

    const categoryKeys = {
        "SALT Updates": "association",
        "Conference News": "conference",
        "Professional Learning": "clpl",
        "Curriculum News": "languages",
        "Partner News": "partner"
    };

    const rotationInterval = 6000;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let selectedCategory = "All news";


    /* ==========================================
       1. HELPER FUNCTIONS
       ========================================== */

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

    function resolvePath(path) {

        if (!path) return "";

        try {

            const url = new URL(path, siteRoot);

            if (
                url.protocol === "https:" ||
                url.protocol === "http:" ||
                url.protocol === "file:"
            ) {
                return url.href;
            }

        } catch (error) {

            console.warn("Invalid news path:", path);

        }

        return "";

    }

    function getPublishedNews() {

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

    function formatDate(date) {

        if (!date) return "";

        const value = new Date(date + "T12:00:00");

        if (Number.isNaN(value.getTime())) {
            return date;
        }

        return value.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    }

    function getCategoryKey(category) {

        return categoryKeys[category] || "association";

    }

    function getArticleURL(article) {

        const url = new URL(
            "pages/news-article.html",
            siteRoot
        );

        url.searchParams.set("id", article.id);

        return url.href;

    }

    function createLink(text, url, className) {

        const link = createElement(
            "a",
            className,
            text
        );

        link.href = url;

        return link;

    }


    /* ==========================================
       2. ICONS
       ========================================== */

    function createIcon(type) {

        const icons = {

            newspaper: `
                <rect x="4" y="3" width="16"
                      height="18" rx="2"/>
                <path d="M8 7h8M8 11h8
                         M8 15h3M8 18h3
                         M14 15h2v3h-2z"/>
            `,

            association: `
                <circle cx="9" cy="7" r="3"/>
                <circle cx="17" cy="8" r="2.5"/>
                <path d="M3 20v-3a6 6 0 0 1 12 0v3
                         M15 13a5 5 0 0 1 6 5v2"/>
            `,

            conference: `
                <rect x="3" y="3" width="18"
                      height="13" rx="2"/>
                <path d="M12 16v5M8 21h8
                         M7 12l4-4 3 3 3-5"/>
            `,

            clpl: `
                <path d="m2 9 10-5 10 5-10 5z
                         M6 11v6c4 3 8 3 12 0v-6
                         M22 9v7"/>
            `,

            languages: `
                <circle cx="12" cy="12" r="9"/>
                <ellipse cx="12" cy="12"
                         rx="4" ry="9"/>
                <path d="M3 12h18
                         M5 7h14M5 17h14"/>
            `,

            partner: `
                <path d="m3 12 5-5 4 3 4-3 5 5
                         -7 7-2-2-2 2z"/>
                <path d="m8 7 4 4 3-2"/>
            `,

            previous: `
                <path d="m15 6-6 6 6 6"/>
            `,

            next: `
                <path d="m9 6 6 6-6 6"/>
            `,

            pause: `
                <path d="M9 5v14M15 5v14"
                      stroke-width="3"/>
            `,

            play: `
                <path d="m8 5 12 7-12 7z"
                      fill="currentColor"/>
            `,

            arrow: `
                <path d="M4 12h16m-6-6 6 6-6 6"/>
            `,

            back: `
                <path d="M20 12H4m6-6-6 6 6 6"/>
            `

        };

        const wrapper = createElement("span");

        wrapper.setAttribute("aria-hidden", "true");
        wrapper.style.display = "inline-flex";

        wrapper.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.8"
                 stroke-linecap="round"
                 stroke-linejoin="round">

                ${icons[type] || icons.newspaper}

            </svg>
        `;

        return wrapper;

    }


    /* ==========================================
       3. ARTICLE METADATA
       ========================================== */

    function createMetadata(article) {

        const metadata = createElement(
            "div",
            "news-meta"
        );

        if (article.date) {

            const date = createElement(
                "time",
                "news-date",
                formatDate(article.date)
            );

            date.dateTime = article.date;

            metadata.appendChild(date);

        }

        if (article.category) {

            metadata.appendChild(
                createElement(
                    "span",
                    "news-category news-category-" +
                    getCategoryKey(article.category),
                    article.category
                )
            );

        }

        return metadata;

    }


    /* ==========================================
       4. ARTICLE IMAGES
       ========================================== */

    function createPlaceholder(article) {

        const category = getCategoryKey(
            article.category
        );

        const placeholder = createElement(
            "div",
            "news-image-placeholder " +
            "news-placeholder-" + category
        );

        placeholder.setAttribute(
            "aria-hidden",
            "true"
        );

        placeholder.appendChild(
            createIcon(category)
        );

        return placeholder;

    }

    function createArticleMedia(article, featured) {

        const media = createElement(
            "div",
            featured
                ? "news-slide-media"
                : "news-card-media"
        );

        const imagePath = resolvePath(article.image);

        if (!imagePath) {

            media.appendChild(
                createPlaceholder(article)
            );

            return media;

        }

        const image = createElement(
            "img",
            featured
                ? "news-slide-image"
                : "news-card-image"
        );

        image.alt = article.imageAlt || "";
        image.loading = featured ? "eager" : "lazy";
        image.decoding = "async";

        image.addEventListener(
            "error",
            function () {

                media.replaceChildren(
                    createPlaceholder(article)
                );

            },
            { once: true }
        );

        image.src = imagePath;

        media.appendChild(image);

        return media;

    }


    /* ==========================================
       5. EMPTY STATES
       ========================================== */

    function createEmptyState(title, message) {

        const container = createElement(
            "div",
            "news-empty"
        );

        const icon = createElement(
            "div",
            "news-empty-icon"
        );

        icon.appendChild(
            createIcon("newspaper")
        );

        container.appendChild(icon);

        container.appendChild(
            createElement("h3", "", title)
        );

        container.appendChild(
            createElement("p", "", message)
        );

        return container;

    }


    /* ==========================================
       6. FEATURED NEWS SLIDES
       ========================================== */

    function createFeaturedSlide(article, index, total) {

        const slide = createElement(
            "article",
            "news-slide"
        );

        slide.setAttribute("role", "group");

        slide.setAttribute(
            "aria-roledescription",
            "slide"
        );

        slide.setAttribute(
            "aria-label",
            `${index + 1} of ${total}: ${article.title}`
        );

        slide.hidden = true;

        slide.appendChild(
            createArticleMedia(article, true)
        );

        const content = createElement(
            "div",
            "news-slide-content"
        );

        content.appendChild(
            createMetadata(article)
        );

        content.appendChild(
            createElement(
                "h3",
                "",
                article.title
            )
        );

        if (article.summary) {

            content.appendChild(
                createElement(
                    "p",
                    "",
                    article.summary
                )
            );

        }

        const link = createLink(
            "Read full article →",
            getArticleURL(article),
            "btn btn-primary"
        );

        link.setAttribute(
            "aria-label",
            `Read full article: ${article.title}`
        );

        content.appendChild(link);

        slide.appendChild(content);

        return slide;

    }

    function createCarouselButton(
        className,
        label,
        iconType
    ) {

        const button = createElement(
            "button",
            className
        );

        button.type = "button";

        button.setAttribute("aria-label", label);

        button.title = label;

        button.appendChild(
            createIcon(iconType)
        );

        return button;

    }


    /* ==========================================
       7. FEATURED NEWS CAROUSEL
       ========================================== */

    function renderFeaturedNews() {

        const section = document.getElementById(
            "news-featured"
        );

        const container = document.getElementById(
            "news-carousel"
        );

        if (!section || !container) return;

        const articles = getPublishedNews().slice(0, 3);

        container.replaceChildren();

        section.hidden = !articles.length;

        if (!articles.length) return;

        container.setAttribute(
            "aria-roledescription",
            "carousel"
        );

        container.setAttribute(
            "role",
            "region"
        );

        container.setAttribute(
            "aria-label",
            "Latest SALT news"
        );

        const viewport = createElement(
            "div",
            "news-carousel-viewport"
        );

        const slides = articles.map(
            (article, index) => {

                const slide = createFeaturedSlide(
                    article,
                    index,
                    articles.length
                );

                viewport.appendChild(slide);

                return slide;

            }
        );

        container.appendChild(viewport);

        const status = createElement(
            "div",
            "news-carousel-status"
        );

        status.setAttribute(
            "aria-live",
            "polite"
        );

        status.setAttribute(
            "aria-atomic",
            "true"
        );

        container.appendChild(status);

        let activeIndex = 0;
        let timer = null;

        let manuallyPaused = reducedMotion.matches;
        let hovering = false;
        let focused = false;

        const dots = [];

        let pauseButton = null;


        /* Display a selected slide */

        function showSlide(index, announce = false) {

            activeIndex =
                (index + slides.length) % slides.length;

            slides.forEach((slide, i) => {

                const active = i === activeIndex;

                slide.hidden = !active;

                slide.classList.toggle(
                    "is-active",
                    active
                );

            });

            dots.forEach((dot, i) => {

                const active = i === activeIndex;

                dot.classList.toggle(
                    "is-active",
                    active
                );

                if (active) {

                    dot.setAttribute(
                        "aria-current",
                        "true"
                    );

                } else {

                    dot.removeAttribute(
                        "aria-current"
                    );

                }

            });

            if (announce) {

                status.textContent =
                    `Article ${activeIndex + 1} of ` +
                    `${slides.length}: ` +
                    articles[activeIndex].title;

            }

        }


        /* Stop automatic rotation */

        function stopRotation() {

            if (timer !== null) {

                window.clearInterval(timer);

                timer = null;

            }

        }


        /* Start automatic rotation */

        function startRotation() {

            stopRotation();

            if (
                slides.length < 2 ||
                manuallyPaused ||
                hovering ||
                focused ||
                document.hidden ||
                reducedMotion.matches
            ) {
                return;
            }

            timer = window.setInterval(
                function () {

                    showSlide(activeIndex + 1);

                },
                rotationInterval
            );

        }


        /* Update the pause/play button */

        function updatePauseButton() {

            if (!pauseButton) return;

            const label = reducedMotion.matches
                ? "Automatic rotation disabled"
                : manuallyPaused
                    ? "Play automatic rotation"
                    : "Pause automatic rotation";

            pauseButton.replaceChildren(
                createIcon(
                    manuallyPaused ||
                    reducedMotion.matches
                        ? "play"
                        : "pause"
                )
            );

            pauseButton.setAttribute(
                "aria-label",
                label
            );

            pauseButton.title = label;

            pauseButton.disabled =
                reducedMotion.matches;

        }


        /* Manual navigation stops rotation */

        function navigateManually(index) {

            manuallyPaused = true;

            stopRotation();

            showSlide(index, true);

            updatePauseButton();

        }


        /* Single article: no controls needed */

        if (articles.length === 1) {

            showSlide(0);

            return;

        }


        /* Create navigation controls */

        const controls = createElement(
            "div",
            "news-carousel-controls"
        );

        const previousButton = createCarouselButton(
            "news-carousel-arrow",
            "Previous news article",
            "previous"
        );

        previousButton.addEventListener(
            "click",
            () => navigateManually(activeIndex - 1)
        );

        controls.appendChild(previousButton);

        const dotContainer = createElement(
            "div",
            "news-carousel-dots"
        );

        articles.forEach((article, index) => {

            const dot = createElement(
                "button",
                "news-carousel-dot"
            );

            dot.type = "button";

            dot.setAttribute(
                "aria-label",
                `Show article ${index + 1}: ${article.title}`
            );

            dot.addEventListener(
                "click",
                () => navigateManually(index)
            );

            dots.push(dot);

            dotContainer.appendChild(dot);

        });

        controls.appendChild(dotContainer);

        const nextButton = createCarouselButton(
            "news-carousel-arrow",
            "Next news article",
            "next"
        );

        nextButton.addEventListener(
            "click",
            () => navigateManually(activeIndex + 1)
        );

        controls.appendChild(nextButton);

        pauseButton = createCarouselButton(
            "news-carousel-pause",
            "Pause automatic rotation",
            "pause"
        );

        pauseButton.addEventListener(
            "click",
            function () {

                if (reducedMotion.matches) return;

                manuallyPaused = !manuallyPaused;

                updatePauseButton();

                startRotation();

            }
        );

        controls.appendChild(pauseButton);

        container.appendChild(controls);


        /* Pause when hovering */

        container.addEventListener(
            "mouseenter",
            function () {

                hovering = true;

                stopRotation();

            }
        );

        container.addEventListener(
            "mouseleave",
            function () {

                hovering = false;

                startRotation();

            }
        );


        /* Pause during keyboard interaction */

        container.addEventListener(
            "focusin",
            function () {

                focused = true;

                stopRotation();

            }
        );

        container.addEventListener(
            "focusout",
            function (event) {

                if (
                    !container.contains(
                        event.relatedTarget
                    )
                ) {

                    focused = false;

                    startRotation();

                }

            }
        );


        /* Keyboard navigation */

        container.addEventListener(
            "keydown",
            function (event) {

                if (event.key === "ArrowLeft") {

                    event.preventDefault();

                    navigateManually(activeIndex - 1);

                }

                if (event.key === "ArrowRight") {

                    event.preventDefault();

                    navigateManually(activeIndex + 1);

                }

            }
        );


        /* Mobile swipe navigation */

        let touchStartX = 0;
        let touchStartY = 0;

        viewport.addEventListener(
            "touchstart",
            function (event) {

                touchStartX =
                    event.changedTouches[0].clientX;

                touchStartY =
                    event.changedTouches[0].clientY;

                stopRotation();

            },
            { passive: true }
        );

        viewport.addEventListener(
            "touchend",
            function (event) {

                const differenceX =
                    event.changedTouches[0].clientX -
                    touchStartX;

                const differenceY =
                    event.changedTouches[0].clientY -
                    touchStartY;

                if (
                    Math.abs(differenceX) > 60 &&
                    Math.abs(differenceX) >
                    Math.abs(differenceY)
                ) {

                    navigateManually(
                        activeIndex +
                        (differenceX < 0 ? 1 : -1)
                    );

                } else {

                    startRotation();

                }

            },
            { passive: true }
        );

        viewport.addEventListener(
            "touchcancel",
            startRotation
        );


        /* Pause when opening an article */

        viewport.addEventListener(
            "click",
            function (event) {

                if (event.target.closest("a")) {

                    manuallyPaused = true;

                    stopRotation();

                    updatePauseButton();

                }

            }
        );


        /* Pause when browser tab is inactive */

        document.addEventListener(
            "visibilitychange",
            startRotation
        );


        /* Respect reduced-motion preferences */

        reducedMotion.addEventListener(
            "change",
            function () {

                if (reducedMotion.matches) {

                    manuallyPaused = true;

                }

                updatePauseButton();

                startRotation();

            }
        );


        /* Initialise carousel */

        showSlide(0);

        updatePauseButton();

        startRotation();

    }


    /* ==========================================
       8. NEWS ARTICLE CARDS
       ========================================== */

    function createNewsCard(article) {

        const card = createElement(
            "article",
            "news-card"
        );

        card.appendChild(
            createArticleMedia(article, false)
        );

        const content = createElement(
            "div",
            "news-card-content"
        );

        content.appendChild(
            createMetadata(article)
        );

        content.appendChild(
            createElement(
                "h3",
                "",
                article.title
            )
        );

        if (article.summary) {

            content.appendChild(
                createElement(
                    "p",
                    "",
                    article.summary
                )
            );

        }

        const link = createLink(
            "Read more",
            getArticleURL(article),
            "news-card-link"
        );

        link.setAttribute(
            "aria-label",
            `Read more: ${article.title}`
        );

        link.appendChild(
            createIcon("arrow")
        );

        content.appendChild(link);

        card.appendChild(content);

        return card;

    }


    /* ==========================================
       9. CATEGORY FILTERS
       ========================================== */

    function renderFilters() {

        const container = document.getElementById(
            "news-filters"
        );

        if (!container) return;

        container.replaceChildren();

        const articles = getPublishedNews();

        container.hidden = !articles.length;

        if (!articles.length) return;

        const filterCategories = [
            "All news",
            ...categories
        ];

        filterCategories.forEach(category => {

            const button = createElement(
                "button",
                "news-filter",
                category
            );

            button.type = "button";

            const active =
                category === selectedCategory;

            button.classList.toggle(
                "is-active",
                active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

            button.addEventListener(
                "click",
                function () {

                    selectedCategory = category;

                    container
                        .querySelectorAll(".news-filter")
                        .forEach(filter => {

                            const isSelected =
                                filter === button;

                            filter.classList.toggle(
                                "is-active",
                                isSelected
                            );

                            filter.setAttribute(
                                "aria-pressed",
                                String(isSelected)
                            );

                        });

                    renderNewsGrid();

                }
            );

            container.appendChild(button);

        });

    }


    /* ==========================================
       10. ALL NEWS GRID
       ========================================== */

    function renderNewsGrid() {

        const container = document.getElementById(
            "news-grid"
        );

        const count = document.getElementById(
            "news-results-count"
        );

        if (!container) return;

        container.replaceChildren();

        const articles = getPublishedNews();

        const filtered = selectedCategory === "All news"
            ? articles
            : articles.filter(article =>
                article.category === selectedCategory
            );

        if (count) {

            count.hidden = !articles.length;

            count.textContent =
                `${filtered.length} ` +
                `${filtered.length === 1
                    ? "article"
                    : "articles"}`;

        }

        if (!articles.length) {

            container.appendChild(
                createEmptyState(
                    "News coming soon",
                    "The latest SALT news and announcements will be published here."
                )
            );

            return;

        }

        if (!filtered.length) {

            container.appendChild(
                createEmptyState(
                    "No articles in this category",
                    "Select another category to explore more SALT news."
                )
            );

            return;

        }

        filtered.forEach(article => {

            container.appendChild(
                createNewsCard(article)
            );

        });

    }


    /* ==========================================
       11. INDIVIDUAL ARTICLE IMAGE
       ========================================== */

    function createArticleFigure(article) {

        const imagePath = resolvePath(article.image);

        if (!imagePath) return null;

        const figure = createElement(
            "figure",
            "news-article-figure"
        );

        const image = createElement(
            "img",
            "news-article-image"
        );

        image.alt = article.imageAlt || "";

        image.addEventListener(
            "error",
            () => figure.remove(),
            { once: true }
        );

        image.src = imagePath;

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

        return figure;

    }


    /* ==========================================
       12. INDIVIDUAL ARTICLE PAGE
       ========================================== */

    function renderArticlePage() {

        const header = document.getElementById(
            "news-article-header"
        );

        const content = document.getElementById(
            "news-article-content"
        );

        if (!header || !content) return;

        const params = new URLSearchParams(
            window.location.search
        );

        const id = params.get("id");

        const article = getPublishedNews().find(
            item => item.id === id
        );

        header.replaceChildren();

        content.replaceChildren();


        /* Missing or unpublished article */

        if (!article) {

            document.title =
                "Article not found | SALT";

            header.appendChild(
                createElement(
                    "h1",
                    "",
                    "Article not found"
                )
            );

            const empty = createEmptyState(
                "This article is unavailable",
                "It may have been removed or has not yet been published."
            );

            empty.appendChild(
                createLink(
                    "Return to SALT News",
                    resolvePath("pages/news.html"),
                    "btn btn-primary"
                )
            );

            content.appendChild(empty);

            return;

        }


        /* Page title and description */

        document.title = `${article.title} | SALT`;

        const description = document.querySelector(
            'meta[name="description"]'
        );

        if (description && article.summary) {

            description.content = article.summary;

        }


        /* Back to news link */

        const back = createLink(
            "",
            resolvePath("pages/news.html"),
            "news-back-link"
        );

        back.appendChild(createIcon("back"));

        back.appendChild(
            document.createTextNode("Back to SALT News")
        );

        header.appendChild(back);


        /* Article header */

        header.appendChild(
            createMetadata(article)
        );

        header.appendChild(
            createElement(
                "h1",
                "",
                article.title
            )
        );

        if (article.summary) {

            header.appendChild(
                createElement(
                    "p",
                    "news-article-intro",
                    article.summary
                )
            );

        }


        /* Article image */

        const figure = createArticleFigure(article);

        if (figure) content.appendChild(figure);


        /* Article paragraphs */

        const paragraphs = Array.isArray(article.content)
            ? article.content
            : [];

        paragraphs.forEach(paragraph => {

            if (typeof paragraph === "string") {

                content.appendChild(
                    createElement(
                        "p",
                        "",
                        paragraph
                    )
                );

            }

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


        /* Related articles */

        renderRelatedArticles(article);

    }


    /* ==========================================
       13. RELATED ARTICLES
       ========================================== */

    function renderRelatedArticles(currentArticle) {

        const section = document.getElementById(
            "news-related"
        );

        const container = document.getElementById(
            "news-related-grid"
        );

        if (!section || !container) return;

        container.replaceChildren();

        const otherArticles = getPublishedNews()
            .filter(article =>
                article.id !== currentArticle.id
            );

        const sameCategory = otherArticles.filter(
            article =>
                article.category === currentArticle.category
        );

        const otherCategories = otherArticles.filter(
            article =>
                article.category !== currentArticle.category
        );

        const related = [
            ...sameCategory,
            ...otherCategories
        ].slice(0, 3);

        section.hidden = !related.length;

        related.forEach(article => {

            container.appendChild(
                createNewsCard(article)
            );

        });

    }


    /* ==========================================
       14. INITIALISE NEWS PAGES
       ========================================== */

    function initialiseNews() {

        renderFeaturedNews();

        renderFilters();

        renderNewsGrid();

        renderArticlePage();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseNews
        );

    } else {

        initialiseNews();

    }

})();
