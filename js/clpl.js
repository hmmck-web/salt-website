
/* ==============================================
   SALT – CLPL PAGE FUNCTIONALITY
   ============================================== */

(function () {

    "use strict";

    const script = document.currentScript;
    const siteRoot = new URL("../", script.src);

    const upcoming = window.SALT_UPCOMING_CLPL || [];
    const previous = window.SALT_PREVIOUS_CLPL || [];
    const external = window.SALT_EXTERNAL_CLPL || [];
    const materials = window.SALT_CLPL_MATERIALS || [];


    /* ==========================================
       1. HELPER FUNCTIONS
       ========================================== */

    function asArray(value) {

        return Array.isArray(value) ? value : [];

    }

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
                url.protocol === "http:" ||
                url.protocol === "https:" ||
                url.protocol === "file:"
            ) {
                return url.href;
            }

        } catch (error) {

            console.warn("Invalid CLPL path:", path);

        }

        return "";

    }

    function formatDate(date) {

        if (!date) return "Date to be confirmed";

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

    function sortEvents(events, descending = false) {

        return [...asArray(events)].sort((a, b) => {

            if (!a.date && !b.date) return 0;
            if (!a.date) return 1;
            if (!b.date) return -1;

            return descending
                ? b.date.localeCompare(a.date)
                : a.date.localeCompare(b.date);

        });

    }

    function createLink(text, path, className, newTab = false) {

        const url = resolvePath(path);

        if (!url) return null;

        const link = createElement("a", className, text);

        link.href = url;

        if (newTab) {

            link.target = "_blank";
            link.rel = "noopener noreferrer";

        }

        return link;

    }

    function appendLink(parent, text, path, className, newTab) {

        const link = createLink(
            text,
            path,
            className,
            newTab
        );

        if (link) parent.appendChild(link);

        return link;

    }

    function createImage(path, alt, className) {

        const url = resolvePath(path);

        if (!url) return null;

        const image = createElement("img", className);

        image.src = url;
        image.alt = alt || "";
        image.loading = "lazy";
        image.decoding = "async";

        return image;

    }


    /* ==========================================
       2. ICONS
       ========================================== */

    function createIcon(type) {

        const icons = {

            calendar: `
                <rect x="3" y="5" width="18" height="16" rx="2"/>
                <path d="M16 3v4M8 3v4M3 10h18"/>
            `,

            clock: `
                <circle cx="12" cy="12" r="9"/>
                <path d="M12 7v5l3 2"/>
            `,

            location: `
                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/>
                <circle cx="12" cy="10" r="2.5"/>
            `,

            computer: `
                <rect x="3" y="4" width="18" height="13" rx="2"/>
                <path d="M8 21h8M12 17v4"/>
            `,

            document: `
                <path d="M6 3h8l4 4v14H6z"/>
                <path d="M14 3v5h5M9 12h6M9 16h6"/>
            `,

            chevron: `
                <path d="m6 9 6 6 6-6"/>
            `,

            ticket: `
                <path d="M3 7h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z"/>
                <path d="M14 7v2M14 11v2M14 15v2"/>
            `,

            folder: `
                <path d="M3 7h7l2 2h9v11H3z"/>
            `,

            video: `
                <rect x="3" y="5" width="18" height="14" rx="2"/>
                <path d="m10 9 5 3-5 3z"/>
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

                ${icons[type] || icons.document}

            </svg>
        `;

        return wrapper;

    }


    /* ==========================================
       3. EMPTY STATES
       ========================================== */

    function createEmptyState(title, message, iconType) {

        const container = createElement("div", "clpl-empty");

        const icon = createElement("div", "clpl-empty-icon");

        icon.appendChild(createIcon(iconType));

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
       4. EVENT DETAILS
       ========================================== */

    function createDetail(iconType, text) {

        const detail = createElement(
            "div",
            "clpl-event-detail"
        );

        detail.appendChild(createIcon(iconType));

        detail.appendChild(
            createElement("span", "", text)
        );

        return detail;

    }

    function createEventDetails(event) {

        const details = createElement(
            "div",
            "clpl-event-details"
        );

        details.appendChild(
            createDetail(
                "calendar",
                formatDate(event.date)
            )
        );

        if (event.startTime) {

            const time = event.endTime
                ? `${event.startTime} – ${event.endTime}`
                : event.startTime;

            details.appendChild(
                createDetail("clock", time)
            );

        }

        if (event.format) {

            details.appendChild(
                createDetail("computer", event.format)
            );

        }

        if (event.venue) {

            details.appendChild(
                createDetail("location", event.venue)
            );

        }

        if (event.cost) {

            details.appendChild(
                createDetail("ticket", event.cost)
            );

        }

        return details;

    }

    function createSpeaker(event) {

        if (!event.speaker && !event.organisation) {
            return null;
        }

        const speaker = createElement(
            "div",
            "clpl-event-speaker"
        );

        if (event.speaker) {

            speaker.appendChild(
                createElement("strong", "", "Speaker")
            );

            speaker.appendChild(
                createElement("p", "", event.speaker)
            );

        }

        if (event.organisation) {

            speaker.appendChild(
                createElement("p", "", event.organisation)
            );

        }

        return speaker;

    }


    /* ==========================================
       5. EVENT BOOKINGS
       ========================================== */

    function createBooking(event) {

        const booking = createElement(
            "div",
            "clpl-event-booking"
        );

        booking.appendChild(
            createElement("h4", "", "Registration")
        );

        const statuses = {

            "coming-soon": {
                label: "Coming soon",
                message: "Registration details will be announced soon."
            },

            "open": {
                label: "Registration open",
                message: "Register to take part in this event."
            },

            "sold-out": {
                label: "Fully booked",
                message: "All available places have been filled."
            },

            "closed": {
                label: "Registration closed",
                message: "Registration for this event has now closed."
            }

        };

        let status = Object.hasOwn(
            statuses,
            event.bookingStatus
        )
            ? event.bookingStatus
            : "coming-soon";

        if (
            status === "open" &&
            !resolvePath(event.bookingLink)
        ) {
            status = "coming-soon";
        }

        const information = statuses[status];

        booking.appendChild(
            createElement(
                "span",
                `clpl-booking-status clpl-status-${status}`,
                information.label
            )
        );

        booking.appendChild(
            createElement("p", "", information.message)
        );

        if (status === "open") {

            appendLink(
                booking,
                "Register for this event",
                event.bookingLink,
                "btn btn-primary",
                true
            );

        }

        return booking;

    }


    /* ==========================================
       6. UPCOMING CLPL EVENTS
       ========================================== */

    function createUpcomingCard(event) {

        const card = createElement(
            "article",
            "clpl-event-card"
        );

        const image = createImage(
            event.image,
            event.imageAlt,
            "clpl-event-image"
        );

        if (image) card.appendChild(image);

        const content = createElement(
            "div",
            "clpl-event-content"
        );

        if (event.type) {

            content.appendChild(
                createElement(
                    "span",
                    "clpl-event-type",
                    event.type
                )
            );

        }

        content.appendChild(
            createElement(
                "h3",
                "",
                event.title || "CLPL event"
            )
        );

        content.appendChild(createEventDetails(event));

        if (event.description) {

            content.appendChild(
                createElement(
                    "p",
                    "clpl-event-description",
                    event.description
                )
            );

        }

        const speaker = createSpeaker(event);

        if (speaker) content.appendChild(speaker);

        content.appendChild(createBooking(event));

        card.appendChild(content);

        return card;

    }

    function renderUpcoming() {

        const container = document.getElementById(
            "clpl-upcoming-list"
        );

        if (!container) return;

        container.replaceChildren();

        const events = sortEvents(upcoming);

        if (!events.length) {

            container.classList.remove("clpl-events-grid");

            container.appendChild(
                createEmptyState(
                    "New opportunities coming soon",
                    "Details of upcoming SALT professional learning events will be published here.",
                    "calendar"
                )
            );

            return;

        }

        container.classList.add("clpl-events-grid");

        events.forEach(event => {

            container.appendChild(
                createUpcomingCard(event)
            );

        });

    }


    /* ==========================================
       7. MATERIAL CARDS
       ========================================== */

    function createMaterialCard(material, archived = false) {

        const card = createElement(
            "article",
            "clpl-material-card"
        );

        const icon = createElement(
            "div",
            "clpl-material-icon"
        );

        icon.appendChild(createIcon("document"));

        card.appendChild(icon);

        const information = createElement(
            "div",
            "clpl-material-info"
        );

        if (material.category) {

            information.appendChild(
                createElement(
                    "span",
                    "clpl-material-category",
                    material.category
                )
            );

        }

        information.appendChild(
            createElement(
                archived ? "h5" : "h3",
                "",
                material.title || "Professional learning resource"
            )
        );

        if (material.author) {

            information.appendChild(
                createElement(
                    "p",
                    "",
                    `By ${material.author}`
                )
            );

        }

        if (material.description) {

            information.appendChild(
                createElement(
                    "p",
                    "",
                    material.description
                )
            );

        }

        if (material.fileType) {

            information.appendChild(
                createElement(
                    "p",
                    "",
                    material.fileType
                )
            );

        }

        card.appendChild(information);

        const actions = createElement(
            "div",
            "clpl-material-actions"
        );

        if (material.file) {

            appendLink(
                actions,
                "View resource",
                material.file,
                "btn btn-primary",
                true
            );

            const download = appendLink(
                actions,
                "Download",
                material.file,
                "btn btn-secondary",
                false
            );

            if (download) {
                download.setAttribute("download", "");
            }

        }

        if (material.externalLink) {

            appendLink(
                actions,
                "Visit website",
                material.externalLink,
                "btn btn-primary",
                true
            );

        }

        if (actions.children.length) {

            card.appendChild(actions);

        } else {

            information.appendChild(
                createElement(
                    "p",
                    "",
                    "Resource not yet available."
                )
            );

        }

        return card;

    }


    /* ==========================================
       8. PHOTOGRAPH GALLERIES
       ========================================== */

    function createGallery(photos) {

        const gallery = createElement(
            "div",
            "clpl-gallery"
        );

        asArray(photos).forEach(photo => {

            const image = createImage(
                photo.src,
                photo.alt,
                ""
            );

            if (!image) return;

            const figure = createElement(
                "figure",
                "clpl-gallery-item"
            );

            const link = createLink(
                "",
                photo.src,
                "",
                true
            );

            if (link) {

                link.setAttribute(
                    "aria-label",
                    photo.alt
                        ? `View photograph: ${photo.alt}`
                        : "View conference photograph"
                );

                link.appendChild(image);

                figure.appendChild(link);

            } else {

                figure.appendChild(image);

            }

            if (photo.caption) {

                figure.appendChild(
                    createElement(
                        "figcaption",
                        "",
                        photo.caption
                    )
                );

            }

            gallery.appendChild(figure);

        });

        return gallery;

    }


    /* ==========================================
       9. PREVIOUS CLPL EVENTS
       ========================================== */

    function createArchiveSection(title) {

        const section = createElement(
            "section",
            "clpl-archive-section"
        );

        section.appendChild(
            createElement("h4", "", title)
        );

        return section;

    }

    function createArchiveEvent(event, isFirst) {

        const entry = createElement(
            "details",
            "clpl-archive-event"
        );

        if (event.id) entry.id = event.id;

        entry.open = isFirst;

        const summary = createElement(
            "summary",
            "clpl-archive-summary"
        );

        const heading = createElement("div");

        if (event.type) {

            heading.appendChild(
                createElement("p", "", event.type)
            );

        }

        heading.appendChild(
            createElement(
                "h3",
                "",
                event.title || "Previous CLPL event"
            )
        );

        heading.appendChild(
            createElement(
                "p",
                "",
                formatDate(event.date)
            )
        );

        if (event.format) {

            heading.appendChild(
                createElement("p", "", event.format)
            );

        }

        summary.appendChild(heading);

        const toggle = createElement(
            "span",
            "clpl-archive-toggle"
        );

        toggle.appendChild(createIcon("chevron"));

        summary.appendChild(toggle);

        entry.appendChild(summary);

        const content = createElement(
            "div",
            "clpl-archive-content"
        );

        const image = createImage(
            event.image,
            event.imageAlt,
            "clpl-archive-image"
        );

        if (image) content.appendChild(image);

        if (event.description) {

            content.appendChild(
                createElement("p", "", event.description)
            );

        }

        if (event.venue) {

            content.appendChild(
                createDetail("location", event.venue)
            );

        }

        const speaker = createSpeaker(event);

        if (speaker) {

            speaker.style.marginTop = "20px";

            content.appendChild(speaker);

        }

        if (asArray(event.materials).length) {

            const section = createArchiveSection(
                "Session materials"
            );

            const list = createElement(
                "div",
                "clpl-materials-list"
            );

            event.materials.forEach(material => {

                list.appendChild(
                    createMaterialCard(material, true)
                );

            });

            section.appendChild(list);

            content.appendChild(section);

        }

        if (resolvePath(event.recordingLink)) {

            const section = createArchiveSection(
                "Session recording"
            );

            appendLink(
                section,
                "Watch recording",
                event.recordingLink,
                "btn btn-primary",
                true
            );

            content.appendChild(section);

        }

        if (asArray(event.photos).length) {

            const gallery = createGallery(event.photos);

            if (gallery.children.length) {

                const section = createArchiveSection(
                    "Photographs from the event"
                );

                section.appendChild(gallery);

                content.appendChild(section);

            }

        }

        if (!content.children.length) {

            content.appendChild(
                createElement(
                    "p",
                    "",
                    "Further information about this event will be added when available."
                )
            );

        }

        entry.appendChild(content);

        return entry;

    }

    function renderPrevious() {

        const section = document.getElementById(
            "clpl-previous"
        );

        const container = document.getElementById(
            "clpl-previous-list"
        );

        if (!container) return;

        container.replaceChildren();

        const events = sortEvents(previous, true);

        if (section) section.hidden = !events.length;

        events.forEach((event, index) => {

            container.appendChild(
                createArchiveEvent(event, index === 0)
            );

        });

    }


    /* ==========================================
       10. EXTERNAL OPPORTUNITIES
       ========================================== */

    function createExternalCard(event) {

        const card = createElement(
            "article",
            "clpl-external-card"
        );

        const logo = createImage(
            event.logo,
            event.logoAlt || event.organisation,
            "clpl-external-logo"
        );

        if (logo) card.appendChild(logo);

        if (event.organisation) {

            card.appendChild(
                createElement(
                    "p",
                    "clpl-external-organisation",
                    event.organisation
                )
            );

        }

        if (event.type) {

            card.appendChild(
                createElement(
                    "span",
                    "clpl-event-type",
                    event.type
                )
            );

        }

        card.appendChild(
            createElement(
                "h3",
                "",
                event.title || "Professional learning opportunity"
            )
        );

        if (event.date) {

            card.appendChild(
                createDetail(
                    "calendar",
                    formatDate(event.date)
                )
            );

        }

        if (event.format) {

            card.appendChild(
                createDetail("computer", event.format)
            );

        }

        if (event.cost) {

            card.appendChild(
                createDetail("ticket", event.cost)
            );

        }

        if (event.description) {

            card.appendChild(
                createElement("p", "", event.description)
            );

        }

        appendLink(
            card,
            "Find out more",
            event.website,
            "btn btn-primary",
            true
        );

        return card;

    }

    function renderExternal() {

        const section = document.getElementById(
            "clpl-external"
        );

        const container = document.getElementById(
            "clpl-external-list"
        );

        if (!container) return;

        container.replaceChildren();

        const events = sortEvents(external);

        if (section) section.hidden = !events.length;

        events.forEach(event => {

            container.appendChild(
                createExternalCard(event)
            );

        });

    }


    /* ==========================================
       11. STANDALONE CLPL MATERIALS
       ========================================== */

    function renderMaterials() {

        const section = document.getElementById(
            "clpl-materials"
        );

        const container = document.getElementById(
            "clpl-materials-list"
        );

        if (!container) return;

        container.replaceChildren();

        const resources = asArray(materials);

        if (section) section.hidden = !resources.length;

        resources.forEach(material => {

            container.appendChild(
                createMaterialCard(material)
            );

        });

    }


    /* ==========================================
       12. DIRECT LINKS TO ARCHIVED EVENTS
       ========================================== */

    function handleHash() {

        if (!window.location.hash) return;

        let id;

        try {

            id = decodeURIComponent(
                window.location.hash.slice(1)
            );

        } catch {

            return;

        }

        const target = document.getElementById(id);

        if (!target || target.closest("[hidden]")) return;

        const entry = target.closest("details");

        if (entry) {

            entry.open = true;

        }

        target.scrollIntoView({
            block: "start"
        });

    }


    /* ==========================================
       13. INITIALISE CLPL PAGE
       ========================================== */

    function initialiseCLPL() {

        renderUpcoming();
        renderPrevious();
        renderMaterials();
        renderExternal();

        handleHash();

        window.addEventListener(
            "hashchange",
            handleHash
        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseCLPL
        );

    } else {

        initialiseCLPL();

    }

})();
