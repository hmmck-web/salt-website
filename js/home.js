
/* ==================================================
   SALT WEBSITE
   Homepage JavaScript
   ================================================== */

(function () {

    "use strict";


    /* ==================================================
       1. NEWS CATEGORY ICONS
       ================================================== */

    const categoryStyles = {

        "Association updates": {
            colour: "news-image-purple",
            icon: `
                <path d="M4 10 H9 L20 4 V20 L9 14 H4 Z"/>
                <path d="M9 14 L12 22 H7 L5 14"/>
                <path d="M23 8 L27 5
                         M24 12 H29
                         M23 16 L27 19"/>
            `
        },

        "Conference news": {
            colour: "news-image-yellow",
            icon: `
                <rect x="4" y="6"
                      width="24" height="23" rx="3"/>
                <path d="M10 2 V10
                         M22 2 V10
                         M4 13 H28"/>
                <path d="M10 19 H13
                         M19 19 H22
                         M10 24 H13
                         M19 24 H22"/>
            `
        },

        "Professional learning": {
            colour: "news-image-blue",
            icon: `
                <path d="M2 8
                         Q9 4 16 9
                         Q23 4 30 8
                         V26
                         Q23 22 16 27
                         Q9 22 2 26 Z"/>
                <path d="M16 9 V27"/>
            `
        },

        "Languages in Scotland": {
            colour: "news-image-yellow",
            icon: `
                <circle cx="16" cy="16" r="13"/>
                <ellipse cx="16" cy="16"
                         rx="6" ry="13"/>
                <path d="M3 16 H29
                         M6 9 Q16 14 26 9
                         M6 23 Q16 18 26 23"/>
            `
        },

        "Partner news": {
            colour: "news-image-purple",
            icon: `
                <circle cx="10" cy="9" r="5"/>
                <circle cx="23" cy="9" r="5"/>
                <path d="M2 27 V22
                         Q2 16 10 16
                         Q18 16 18 22 V27"/>
                <path d="M20 16
                         Q30 15 30 22 V27"/>
            `
        }

    };


    /* ==================================================
       2. FORMAT PUBLICATION DATE
       ================================================== */

    function formatDate(dateString) {

        const date = new Date(dateString + "T00:00:00");

        if (Number.isNaN(date.getTime())) {
            return "";
        }

        return date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    }


    /* ==================================================
       3. CREATE NEWS CARD IMAGE
       ================================================== */

    function createNewsImage(article) {

        const imageContainer =
            document.createElement("div");

        const category =
            categoryStyles[article.category] ||
            categoryStyles["Association updates"];

        imageContainer.className =
            "news-card-image " + category.colour;


        // Use an article image if one is provided.

        if (article.image) {

            const image = document.createElement("img");

            image.src = article.image;
            image.alt = article.imageAlt || "";
            image.loading = "lazy";

            image.addEventListener("error", function () {

                imageContainer.innerHTML =
                    createCategoryIcon(category);

            });

            imageContainer.appendChild(image);

        } else {

            // Otherwise, display a category icon.

            imageContainer.innerHTML =
                createCategoryIcon(category);

        }

        return imageContainer;

    }


    /* ==================================================
       4. CREATE CATEGORY ICON
       ================================================== */

    function createCategoryIcon(category) {

        return `
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                focusable="false"
            >
                ${category.icon}
            </svg>
        `;

    }


    /* ==================================================
       5. CREATE INDIVIDUAL NEWS CARD
       ================================================== */

    function createNewsCard(article) {

        const card = document.createElement("article");

        card.className = "news-card";

        card.appendChild(createNewsImage(article));


        // Card content

        const content = document.createElement("div");

        content.className = "news-card-content";


        // Publication date

        const date = document.createElement("time");

        date.className = "news-date";
        date.dateTime = article.date;
        date.textContent = formatDate(article.date);

        content.appendChild(date);


        // Article title

        const title = document.createElement("h3");

        title.textContent = article.title;

        content.appendChild(title);


        // Article summary

        const summary = document.createElement("p");

        summary.textContent = article.summary;

        content.appendChild(summary);


        // Read more link

        const link = document.createElement("a");

        link.className = "news-read-more";

        link.href =
            "pages/news.html#" +
            encodeURIComponent(article.id);

        link.textContent = "Read more →";

        link.setAttribute(
            "aria-label",
            "Read more: " + article.title
        );

        content.appendChild(link);

        card.appendChild(content);

        return card;

    }


    /* ==================================================
       6. DISPLAY LATEST NEWS
       ================================================== */

    function renderLatestNews() {

        const newsContainer =
            document.getElementById("latest-news");

        if (!newsContainer) {
            return;
        }

        newsContainer.replaceChildren();


        // Retrieve the central news data.

        const articles = Array.isArray(window.SALT_NEWS)
            ? window.SALT_NEWS
            : [];


        // Select the three most recent published articles.

        const latestArticles = articles

            .filter(function (article) {

                return article.published === true;

            })

            .sort(function (a, b) {

                return new Date(b.date) - new Date(a.date);

            })

            .slice(0, 3);


        // Display a message if no news is published.

        if (latestArticles.length === 0) {

            const emptyMessage =
                document.createElement("div");

            emptyMessage.className = "news-empty";
            emptyMessage.style.gridColumn = "1 / -1";

            const heading = document.createElement("h3");

            heading.textContent = "News coming soon";

            const message = document.createElement("p");

            message.textContent =
                "Check back for the latest updates from SALT.";

            emptyMessage.appendChild(heading);
            emptyMessage.appendChild(message);

            newsContainer.appendChild(emptyMessage);

            return;

        }


        // Display the latest news cards.

        latestArticles.forEach(function (article) {

            newsContainer.appendChild(
                createNewsCard(article)
            );

        });

    }


    /* ==================================================
       7. INITIALISE HOMEPAGE
       ================================================== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            renderLatestNews
        );

    } else {

        renderLatestNews();

    }

})();
