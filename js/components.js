
/* ==================================================
   SALT WEBSITE
   Shared Website Components
   ================================================== */

(function () {

    "use strict";


    /* ==============================================
       1. WEBSITE PATHS
       ============================================== */

    const componentScript = document.currentScript;

    const siteRoot = new URL(
        "../",
        componentScript.src
    );

    function siteUrl(path) {
        return new URL(path, siteRoot).href;
    }

    const currentPage =
        document.body.dataset.page || "home";

    const currentSection =
        document.body.dataset.section || currentPage;


    /* ==============================================
       2. WEBSITE NAVIGATION
       ============================================== */

    const navigation = [

        {
            label: "Home",
            page: "home",
            url: "index.html"
        },

        {
            label: "About SALT",
            page: "about",
            children: [

                {
                    label: "Who we are",
                    page: "about",
                    url: "pages/about.html"
                },

                {
                    label: "Our aims",
                    page: "aims",
                    url: "pages/about.html#our-aims"
                },

                {
                    label: "Meet the committee",
                    page: "committee",
                    url: "pages/committee.html"
                },

                {
                    label: "Constitution",
                    page: "constitution",
                    url: "pages/constitution.html"
                }

            ]
        },

        {
            label: "Conferences",
            page: "conferences",
            children: [

                {
                    label: "Annual conference",
                    page: "conference",
                    url: "pages/conference.html"
                },

                {
                    label: "Conference archive",
                    page: "conference-archive",
                    url: "pages/conference-archive.html"
                },

                {
                    label: "Conference materials",
                    page: "conference-materials",
                    url: "pages/conference-archive.html#materials"
                }

            ]
        },

        {
            label: "CLPL",
            page: "clpl",
            url: "pages/clpl.html"
        },

        {
            label: "News",
            page: "news",
            url: "pages/news.html"
        },

        {
            label: "Contact",
            page: "contact",
            url: "pages/contact.html"
        }

    ];


    /* ==============================================
       3. NAVIGATION GENERATOR
       ============================================== */

    function createNavigation() {

        return navigation.map(item => {

            if (item.children) {

                const isActive =
                    currentSection === item.page;

                const menuId =
                    `dropdown-${item.page}`;

                const children = item.children.map(child => {

                    const childActive =
                        currentPage === child.page;

                    return `
                        <li>
                            <a
                                href="${siteUrl(child.url)}"
                                class="${childActive ? "active" : ""}"
                                ${childActive ? 'aria-current="page"' : ""}
                            >
                                ${child.label}
                            </a>
                        </li>
                    `;

                }).join("");

                return `
                    <li class="nav-item has-dropdown">

                        <button
                            type="button"
                            class="dropdown-toggle ${isActive ? "active" : ""}"
                            aria-expanded="false"
                            aria-controls="${menuId}"
                        >
                            ${item.label}

                            <span
                                class="dropdown-arrow"
                                aria-hidden="true"
                            ></span>

                        </button>

                        <ul
                            class="dropdown-menu"
                            id="${menuId}"
                            hidden
                        >
                            ${children}
                        </ul>

                    </li>
                `;

            }

            const isActive =
                currentPage === item.page;

            return `
                <li class="nav-item">

                    <a
                        href="${siteUrl(item.url)}"
                        class="nav-link ${isActive ? "active" : ""}"
                        ${isActive ? 'aria-current="page"' : ""}
                    >
                        ${item.label}
                    </a>

                </li>
            `;

        }).join("");

    }


    /* ==============================================
       4. SHARED HEADER
       ============================================== */

    function createHeader() {

        return `

            <header class="site-header">

                <div class="container header-inner">

                    <a
                        class="brand"
                        href="${siteUrl("index.html")}"
                        aria-label="SALT homepage"
                    >

                        <img
                            class="brand-logo"
                            src="${siteUrl("assets/branding/salt-logo.png")}"
                            alt=""
                            width="100"
                            height="100"
                        >

                        <div class="brand-text">

                            <span class="brand-name">
                                Scottish Association
                                for Language Teachers
                            </span>

                            <span class="brand-tagline">
                                Connecting teachers.
                                Championing languages.
                            </span>

                        </div>

                    </a>

                    <button
                        type="button"
                        class="menu-toggle"
                        id="menu-toggle"
                        aria-label="Open navigation menu"
                        aria-expanded="false"
                        aria-controls="site-navigation"
                    >

                        <span
                            class="menu-icon"
                            aria-hidden="true"
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </span>

                        <span class="menu-label">
                            Menu
                        </span>

                    </button>

                </div>

                <nav
                    class="site-nav"
                    id="site-navigation"
                    aria-label="Main navigation"
                >

                    <div class="container">

                        <ul class="nav-list">

                            ${createNavigation()}

                        </ul>

                    </div>

                </nav>

                <div
                    class="tartan-strip"
                    aria-hidden="true"
                ></div>

            </header>

        `;

    }


    /* ==============================================
       5. SHARED FOOTER
       ============================================== */

    function createFooter() {

        const year = new Date().getFullYear();

        return `

            <footer class="site-footer">

                <div
                    class="tartan-strip tartan-strip-thick"
                    aria-hidden="true"
                ></div>

                <div class="container footer-inner">

                    <div>

                        <a
                            class="footer-brand"
                            href="${siteUrl("index.html")}"
                        >

                            <img
                                class="footer-logo"
                                src="${siteUrl("assets/branding/salt-logo.png")}"
                                alt=""
                                width="80"
                                height="80"
                            >

                            <span class="footer-brand-name">
                                Scottish Association
                                for Language Teachers
                            </span>

                        </a>

                        <p class="footer-description">
                            Connecting teachers.
                            Championing languages.
                        </p>

                    </div>


                    <div>

                        <h2 class="footer-heading">
                            Quick links
                        </h2>

                        <ul class="footer-links">

                            <li>
                                <a href="${siteUrl("pages/about.html")}">
                                    About SALT
                                </a>
                            </li>

                            <li>
                                <a href="${siteUrl("pages/conference.html")}">
                                    Annual conference
                                </a>
                            </li>

                            <li>
                                <a href="${siteUrl("pages/clpl.html")}">
                                    CLPL
                                </a>
                            </li>

                            <li>
                                <a href="${siteUrl("pages/news.html")}">
                                    Latest news
                                </a>
                            </li>

                        </ul>

                    </div>


                    <div>

                        <h2 class="footer-heading">
                            Get in touch
                        </h2>

                        <ul class="footer-links">

                            <li>
                                <a href="${siteUrl("pages/contact.html")}">
                                    Contact SALT
                                </a>
                            </li>

                        </ul>

                        <p>
                            @SALTLANGS
                        </p>

                    </div>

                </div>


                <div class="footer-bottom">

                    <div class="container footer-bottom-inner">

                        <p>
                            &copy; ${year}
                            Scottish Association for Language Teachers
                        </p>

                        <a href="#top">
                            Back to top &uarr;
                        </a>

                    </div>

                </div>

            </footer>

        `;

    }


    /* ==============================================
       6. INSERT SHARED COMPONENTS
       ============================================== */

    const headerPlaceholder =
        document.getElementById("site-header");

    const footerPlaceholder =
        document.getElementById("site-footer");

    if (headerPlaceholder) {
        headerPlaceholder.innerHTML = createHeader();
    }

    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = createFooter();
    }

})();
