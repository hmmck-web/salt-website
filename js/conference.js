
/* ==================================================
   SALT WEBSITE
   Conference Page Generator
   ================================================== */

(function () {

    "use strict";


    /* ==============================================
       1. WEBSITE PATHS AND DATA
       ============================================== */

    const script = document.currentScript;

    const siteRoot = new URL("../", script.src);

    const upcoming = window.SALT_UPCOMING_CONFERENCE || {};

    const archive = Array.isArray(window.SALT_CONFERENCE_ARCHIVE)
        ? window.SALT_CONFERENCE_ARCHIVE
        : [];


    function resolvePath(path) {

        if (!path) return "";

        try {

            const url = new URL(path, siteRoot);

            if (!["http:", "https:", "file:"].includes(url.protocol)) {
                return "";
            }

            return url.href;

        } catch {

            return "";

        }

    }


    function asArray(value) {

        return Array.isArray(value) ? value : [];

    }


    /* ==============================================
       2. GENERAL HELPERS
       ============================================== */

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


    function createIcon(type) {

        const paths = {

            calendar: `
                <rect x="3" y="5" width="18" height="16" rx="2"/>
                <path d="M16 3v4M8 3v4M3 10h18"/>
            `,

            location: `
                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/>
                <circle cx="12" cy="10" r="2.5"/>
            `,

            clock: `
                <circle cx="12" cy="12" r="9"/>
                <path d="M12 7v5l3 2"/>
            `,

            document: `
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/>
                <path d="M14 2v6h6M8 13h8M8 17h8"/>
            `,

            image: `
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path d="m21 15-5-5L5 21"/>
            `,

            chevron: `
                <path d="m6 9 6 6 6-6"/>
            `,

            folder: `
                <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10H3Z"/>
            `

        };

        const wrapper = document.createElement("span");

        wrapper.setAttribute("aria-hidden", "true");
        wrapper.style.display = "inline-flex";

        wrapper.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.8"
                 stroke-linecap="round"
                 stroke-linejoin="round"
                 focusable="false">

                ${paths[type] || paths.document}

            </svg>
        `;

        return wrapper;

    }


    function formatDate(date) {

        if (!date) return "Date to be announced";

        const parsed = new Date(date + "T12:00:00");

        if (Number.isNaN(parsed.getTime())) {
            return "Date to be confirmed";
        }

        return new Intl.DateTimeFormat("en-GB", {

            day: "numeric",
            month: "long",
            year: "numeric"

        }).format(parsed);

    }


    function createLink(text, path, className, newTab) {

        const url = resolvePath(path);

        if (!url) return null;

        const link = createElement(
            "a",
            className || "btn btn-primary",
            text
        );

        link.href = url;

        if (newTab) {

            link.target = "_blank";
            link.rel = "noopener noreferrer";

        }

        return link;

    }


    function appendLink(parent, link) {

        if (link) {
            parent.appendChild(link);
        }

    }


    function createEmptyState(message) {

        const empty = createElement(
            "div",
            "conference-empty"
        );

        empty.appendChild(
            createElement("p", "", message)
        );

        return empty;

    }


    function createDetail(iconType, text) {

        const detail = createElement(
            "div",
            "conference-detail"
        );

        detail.appendChild(createIcon(iconType));

        detail.appendChild(
            createElement("span", "", text)
        );

        return detail;

    }


    /* ==============================================
       3. BOOKING INFORMATION
       ============================================== */

    function createBooking(conference) {

        const booking = createElement(
            "div",
            "conference-booking"
        );

        const statuses = {

            "coming-soon": {
                label: "Coming soon",
                message: "Booking information will be announced here."
            },

            "open": {
                label: "Bookings open",
                message: "Book your place at the SALT Annual Conference."
            },

            "sold-out": {
                label: "Sold out",
                message: "All available conference places have been booked."
            },

            "closed": {
                label: "Bookings closed",
                message: "Bookings for this conference have now closed."
            }

        };

        let status = conference.bookingStatus;

        if (!Object.prototype.hasOwnProperty.call(statuses, status)) {
            status = "coming-soon";
        }

        if (status === "open" && !resolvePath(conference.bookingLink)) {
            status = "coming-soon";
        }

        const information = statuses[status];

        booking.appendChild(
            createElement(
                "h4",
                "",
                "Conference bookings"
            )
        );

        booking.appendChild(
            createElement(
                "span",
                "booking-status booking-" + status,
                information.label
            )
        );

        booking.appendChild(
            createElement("p", "", information.message)
        );


        /* Ticket prices */

        const prices = asArray(conference.ticketPrices);

        if (prices.length > 0) {

            const priceList = createElement(
                "div",
                "ticket-prices"
            );

            prices.forEach(ticket => {

                const row = createElement(
                    "div",
                    "ticket-price-row"
                );

                row.appendChild(
                    createElement("span", "", ticket.label)
                );

                row.appendChild(
                    createElement("strong", "", ticket.price)
                );

                priceList.appendChild(row);

            });

            booking.appendChild(priceList);

        }


        /* External booking button */

        if (status === "open" && conference.bookingLink) {

            appendLink(

                booking,

                createLink(
                    "Book your place ↗",
                    conference.bookingLink,
                    "btn btn-primary",
                    true
                )

            );

        }

        return booking;

    }


    /* ==============================================
       4. UPCOMING CONFERENCE
       ============================================== */

    function renderUpcomingConference() {

        const container = document.getElementById(
            "upcoming-conference"
        );

        if (!container) return;

        container.replaceChildren();

        const card = createElement(
            "article",
            "conference-event-card"
        );

        const posterPath = resolvePath(upcoming.poster);

        const grid = createElement(

            "div",

            posterPath
                ? "conference-event-grid"
                : "conference-event-grid no-poster"

        );

        const information = createElement("div");

        information.appendChild(

            createElement(
                "h3",
                "",
                upcoming.title || "SALT Annual Conference"
            )

        );

        if (upcoming.theme) {

            information.appendChild(
                createElement(
                    "p",
                    "conference-theme",
                    upcoming.theme
                )
            );

        }

        const details = createElement(
            "div",
            "conference-details"
        );

        details.appendChild(

            createDetail(
                "calendar",
                formatDate(upcoming.date)
            )

        );

        details.appendChild(

            createDetail(
                "location",
                upcoming.venue || "Venue to be confirmed"
            )

        );

        if (upcoming.address) {

            details.appendChild(
                createDetail("location", upcoming.address)
            );

        }

        if (upcoming.startTime) {

            const time = upcoming.endTime

                ? upcoming.startTime + " – " + upcoming.endTime

                : upcoming.startTime;

            details.appendChild(
                createDetail("clock", time)
            );

        }

        information.appendChild(details);

        information.appendChild(

            createElement(
                "p",
                "conference-description",
                upcoming.description ||
                "Further details about our next annual conference will be published here."
            )

        );

        const programme = createProgrammeCard(upcoming, false);

        programme.id = "programme";
        programme.style.marginTop = "24px";

        information.appendChild(programme);

        information.appendChild(
            createBooking(upcoming)
        );

        grid.appendChild(information);


        /* Optional conference poster */

        if (posterPath) {

            const poster = createElement(
                "img",
                "conference-poster"
            );

            poster.src = posterPath;

            poster.alt = upcoming.posterAlt ||
                "SALT Annual Conference poster";

            grid.appendChild(poster);

        }

        card.appendChild(grid);

        container.appendChild(card);

    }


    /* ==============================================
       5. CONFERENCE PROGRAMMES
       ============================================== */

    function createProgrammeCard(conference, isArchive) {

        const card = createElement(
            "div",
            "programme-card"
        );

        const header = createElement(
            "div",
            "programme-card-header"
        );

        const icon = createElement(
            "div",
            "programme-icon"
        );

        icon.appendChild(createIcon("document"));

        const info = createElement(
            "div",
            "programme-info"
        );

        const title = conference.year

            ? conference.year + " Conference Programme"

            : "Conference Programme";

        info.appendChild(

            createElement(
                isArchive ? "h4" : "h3",
                "",
                title
            )

        );

        info.appendChild(

            createElement(
                "p",
                "",
                "Conference sessions, speakers and workshops."
            )

        );

        header.appendChild(icon);
        header.appendChild(info);

        card.appendChild(header);

        const programmePath = resolvePath(
            conference.programme
        );

        if (conference.programmeAvailable && programmePath) {

            const actions = createElement(
                "div",
                "programme-actions"
            );

            appendLink(

                actions,

                createLink(
                    "View programme ↗",
                    programmePath,
                    "btn btn-primary",
                    true
                )

            );

            const download = createLink(
                "Download programme",
                programmePath,
                "btn btn-secondary",
                false
            );

            if (download) {

                download.setAttribute("download", "");

                actions.appendChild(download);

            }

            card.appendChild(actions);

        } else {

            card.appendChild(

                createElement(
                    "div",
                    "programme-placeholder",
                    isArchive
                        ? "The conference programme will be available here soon."
                        : "Our conference programme will be published once it has been confirmed."
                )

            );

        }

        return card;

    }


    function renderUpcomingProgramme() {

        const container = document.getElementById(
            "upcoming-programme"
        );

        if (!container) return;

        container.replaceChildren(
            createProgrammeCard(upcoming, false)
        );

    }


    /* ==============================================
       6. OPTIONAL SPEAKERS
       ============================================== */

    function renderSpeakers() {

        const section = document.getElementById(
            "conference-speakers-section"
        );

        const container = document.getElementById(
            "conference-speakers"
        );

        if (!section || !container) return;

        const speakers = asArray(upcoming.speakers);

        section.hidden = speakers.length === 0;

        container.replaceChildren();

        speakers.forEach(speaker => {

            const card = createElement(
                "article",
                "conference-speaker-card"
            );

            const imagePath = resolvePath(speaker.image);

            if (imagePath) {

                const image = createElement(
                    "img",
                    "conference-speaker-image"
                );

                image.src = imagePath;

                image.alt = speaker.imageAlt || speaker.name || "";

                image.loading = "lazy";

                card.appendChild(image);

            }

            card.appendChild(
                createElement("h3", "", speaker.name)
            );

            const role = [

                speaker.role,
                speaker.organisation

            ].filter(Boolean).join(" · ");

            if (role) {

                card.appendChild(
                    createElement(
                        "p",
                        "conference-speaker-role",
                        role
                    )
                );

            }

            if (speaker.sessionTitle) {

                card.appendChild(
                    createElement(
                        "h4",
                        "",
                        speaker.sessionTitle
                    )
                );

            }

            if (speaker.description) {

                card.appendChild(
                    createElement("p", "", speaker.description)
                );

            }

            container.appendChild(card);

        });

    }


    /* ==============================================
       7. OPTIONAL SPONSORS AND EXHIBITORS
       ============================================== */

    function renderPartners(type) {

        const section = document.getElementById(
            "conference-" + type + "-section"
        );

        const container = document.getElementById(
            "conference-" + type
        );

        if (!section || !container) return;

        const partners = asArray(upcoming[type]);

        section.hidden = partners.length === 0;

        container.replaceChildren();

        partners.forEach(partner => {

            const card = createElement(
                "article",
                "conference-partner-card"
            );

            const logoPath = resolvePath(partner.logo);

            if (logoPath) {

                const logo = createElement("img");

                logo.src = logoPath;

                logo.alt = "";

                logo.loading = "lazy";

                card.appendChild(logo);

            }

            card.appendChild(
                createElement("h3", "", partner.name)
            );

            if (partner.website) {

                appendLink(

                    card,

                    createLink(
                        "Visit website ↗",
                        partner.website,
                        "conference-link-text",
                        true
                    )

                );

            }

            container.appendChild(card);

        });

    }


    /* ==============================================
       8. PHOTOGRAPH LIGHTBOX
       ============================================== */

    let lightbox = null;

    let activePhotos = [];

    let activePhotoIndex = 0;

    let previousFocus = null;

    let previousInertStates = [];


    function createLightbox() {

        if (lightbox) return lightbox;

        lightbox = createElement(
            "div",
            "gallery-lightbox"
        );

        lightbox.hidden = true;

        lightbox.setAttribute("role", "dialog");

        lightbox.setAttribute("aria-modal", "true");

        lightbox.setAttribute(
            "aria-label",
            "Conference photograph viewer"
        );

        lightbox.innerHTML = `

            <button type="button"
                    class="lightbox-control lightbox-close"
                    aria-label="Close photograph viewer">

                ×

            </button>

            <button type="button"
                    class="lightbox-control lightbox-previous"
                    aria-label="Previous photograph">

                ‹

            </button>

            <div class="lightbox-content">

                <img class="lightbox-image" alt="">

                <p class="lightbox-caption"></p>

                <p class="lightbox-counter"
                   aria-live="polite"></p>

            </div>

            <button type="button"
                    class="lightbox-control lightbox-next"
                    aria-label="Next photograph">

                ›

            </button>

        `;

        document.body.appendChild(lightbox);

        lightbox.querySelector(".lightbox-close")
            .addEventListener("click", closeLightbox);

        lightbox.querySelector(".lightbox-previous")
            .addEventListener("click", function () {

                changePhoto(-1);

            });

        lightbox.querySelector(".lightbox-next")
            .addEventListener("click", function () {

                changePhoto(1);

            });

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {

                closeLightbox();

            }

        });

        lightbox.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                event.preventDefault();

                closeLightbox();

            }

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                changePhoto(-1);

            }

            if (event.key === "ArrowRight") {

                event.preventDefault();

                changePhoto(1);

            }

            if (event.key === "Tab") {

                trapLightboxFocus(event);

            }

        });

        return lightbox;

    }


    function trapLightboxFocus(event) {

        const buttons = Array.from(

            lightbox.querySelectorAll("button")

        ).filter(button => !button.hidden);

        const first = buttons[0];

        const last = buttons[buttons.length - 1];

        if (event.shiftKey && document.activeElement === first) {

            event.preventDefault();

            last.focus();

        } else if (!event.shiftKey &&
                   document.activeElement === last) {

            event.preventDefault();

            first.focus();

        }

    }


    function openLightbox(photos, index) {

        if (!photos.length) return;

        activePhotos = photos;

        activePhotoIndex = index;

        previousFocus = document.activeElement;

        createLightbox();

        previousInertStates = [];

        Array.from(document.body.children).forEach(element => {

            if (element === lightbox ||
                element.tagName === "SCRIPT") return;

            previousInertStates.push({

                element: element,
                inert: element.inert

            });

            element.inert = true;

        });

        lightbox.hidden = false;

        document.body.classList.add("gallery-open");

        updateLightbox();

        lightbox.querySelector(".lightbox-close").focus();

    }


    function updateLightbox() {

        const photo = activePhotos[activePhotoIndex];

        if (!photo) return;

        const image = lightbox.querySelector(
            ".lightbox-image"
        );

        image.src = resolvePath(photo.src);

        image.alt = photo.alt || "Conference photograph";

        lightbox.querySelector(".lightbox-caption")
            .textContent = photo.caption || "";

        lightbox.querySelector(".lightbox-counter")
            .textContent =

                (activePhotoIndex + 1) +
                " of " +
                activePhotos.length;

        lightbox.querySelector(".lightbox-previous")
            .hidden = activePhotos.length <= 1;

        lightbox.querySelector(".lightbox-next")
            .hidden = activePhotos.length <= 1;

    }


    function changePhoto(direction) {

        if (!activePhotos.length) return;

        activePhotoIndex = (

            activePhotoIndex +
            direction +
            activePhotos.length

        ) % activePhotos.length;

        updateLightbox();

    }


    function closeLightbox() {

        if (!lightbox) return;

        lightbox.hidden = true;

        document.body.classList.remove("gallery-open");

        previousInertStates.forEach(state => {

            state.element.inert = state.inert;

        });

        previousInertStates = [];

        lightbox.querySelector(".lightbox-image")
            .removeAttribute("src");

        if (previousFocus && previousFocus.isConnected) {

            previousFocus.focus();

        }

    }


    /* ==============================================
       9. CONFERENCE PHOTO GALLERY
       ============================================== */

    function createGallery(conference) {

        const photos = asArray(conference.photos)

            .filter(photo => photo && resolvePath(photo.src));

        if (photos.length === 0) {

            const placeholder = createElement(
                "div",
                "gallery-placeholder"
            );

            placeholder.appendChild(createIcon("image"));

            placeholder.appendChild(

                createElement(
                    "p",
                    "",
                    "Conference photographs coming soon."
                )

            );

            return placeholder;

        }

        const gallery = createElement(
            "div",
            "conference-gallery"
        );

        photos.forEach((photo, index) => {

            const button = createElement(
                "button",
                "gallery-item"
            );

            button.type = "button";

            button.setAttribute(

                "aria-label",

                "Enlarge photograph " +
                (index + 1) +
                ": " +
                (photo.alt || "Conference photograph")

            );

            const image = createElement("img");

            image.src = resolvePath(photo.src);

            image.alt = photo.alt || "Conference photograph";

            image.loading = "lazy";

            button.appendChild(image);

            button.addEventListener("click", function () {

                openLightbox(photos, index);

            });

            gallery.appendChild(button);

        });

        return gallery;

    }


    /* ==============================================
       10. CONFERENCE ARCHIVE ENTRIES
       ============================================== */

    function createArchiveSection(title) {

        const section = createElement(
            "section",
            "archive-conference-section"
        );

        section.appendChild(
            createElement("h3", "", title)
        );

        return section;

    }


    function createArchiveEntry(conference, isFirst) {

        const entry = createElement(
            "details",
            "archive-conference"
        );

        entry.id = conference.id ||
            "conference-" + conference.year;

        entry.open = isFirst;

        const summary = createElement(
            "summary",
            "archive-conference-summary"
        );

        const heading = createElement("div");

        heading.appendChild(

            createElement(
                "p",
                "archive-conference-year",
                conference.year + " Annual Conference"
            )

        );

        heading.appendChild(

            createElement(
                "h2",
                "",
                conference.theme || "Conference theme to be added"
            )

        );

        if (conference.date) {

            heading.appendChild(

                createElement(
                    "p",
                    "",
                    formatDate(conference.date)
                )

            );

        }

        if (conference.venue) {

            heading.appendChild(
                createElement("p", "", conference.venue)
            );

        }

        const toggle = createIcon("chevron");

        toggle.className = "archive-toggle-icon";

        summary.appendChild(heading);

        summary.appendChild(toggle);

        entry.appendChild(summary);

        const content = createElement(
            "div",
            "archive-conference-content"
        );


        /* Conference overview */

        if (conference.description) {

            const overview = createArchiveSection(
                "About the conference"
            );

            overview.appendChild(

                createElement(
                    "p",
                    "",
                    conference.description
                )

            );

            content.appendChild(overview);

        }


        /* Conference programme */

        const programme = createArchiveSection(
            "Conference programme"
        );

        programme.appendChild(
            createProgrammeCard(conference, true)
        );

        content.appendChild(programme);


        /* Conference photographs */

        const photographs = createArchiveSection(
            "Highlights from the day"
        );

        photographs.appendChild(
            createGallery(conference)
        );

        content.appendChild(photographs);


        /* Conference materials */

        const materials = createArchiveSection(
            "Conference materials"
        );

        if (asArray(conference.materials).length > 0) {

            materials.appendChild(

                createElement(
                    "p",
                    "",
                    "Explore the presentation slides and materials shared by our conference speakers."
                )

            );

            const link = createElement(
                "a",
                "btn btn-primary",
                "Browse conference materials →"
            );

            link.href = "#materials-" + conference.year;

            materials.appendChild(link);

        } else {

            materials.appendChild(

                createEmptyState(
                    "Conference materials will be available here soon."
                )

            );

        }

        content.appendChild(materials);

        entry.appendChild(content);

        return entry;

    }


    function getSortedArchive() {

        return archive

            .filter(conference => conference && conference.year)

            .slice()

            .sort((a, b) => b.year - a.year);

    }


    function renderArchive() {

        const container = document.getElementById(
            "conference-archive-list"
        );

        if (!container) return;

        container.replaceChildren();

        const conferences = getSortedArchive();

        if (conferences.length === 0) {

            container.appendChild(

                createEmptyState(
                    "Previous conference information will be available soon."
                )

            );

            return;

        }

        conferences.forEach((conference, index) => {

            container.appendChild(

                createArchiveEntry(
                    conference,
                    index === 0
                )

            );

        });

    }


    /* ==============================================
       11. CONFERENCE MATERIALS
       ============================================== */

    function createMaterialCard(material) {

        const card = createElement(
            "article",
            "conference-material-card"
        );

        const icon = createElement(
            "div",
            "conference-material-icon"
        );

        icon.appendChild(createIcon("document"));

        const info = createElement(
            "div",
            "conference-material-info"
        );

        info.appendChild(

            createElement(
                "h4",
                "",
                material.title || "Conference presentation"
            )

        );

        if (material.speaker) {

            info.appendChild(

                createElement(
                    "p",
                    "",
                    material.speaker
                )

            );

        }

        if (material.description) {

            info.appendChild(

                createElement(
                    "p",
                    "",
                    material.description
                )

            );

        }

        if (material.fileType) {

            info.appendChild(

                createElement(
                    "p",
                    "",
                    "File type: " + material.fileType
                )

            );

        }

        const actions = createElement(
            "div",
            "conference-material-actions"
        );

        if (resolvePath(material.file)) {

            appendLink(

                actions,

                createLink(
                    "Open material ↗",
                    material.file,
                    "btn btn-primary",
                    true
                )

            );

            const download = createLink(
                "Download",
                material.file,
                "btn btn-secondary",
                false
            );

            if (download) {

                download.setAttribute("download", "");

                actions.appendChild(download);

            }

        } else {

            actions.appendChild(

                createElement(
                    "p",
                    "",
                    "Material coming soon."
                )

            );

        }

        info.appendChild(actions);

        card.appendChild(icon);

        card.appendChild(info);

        return card;

    }


    function renderMaterials() {

        const container = document.getElementById(
            "conference-materials-list"
        );

        if (!container) return;

        container.replaceChildren();

        const conferences = getSortedArchive();

        if (conferences.length === 0) {

            container.appendChild(

                createEmptyState(
                    "Conference materials will be available soon."
                )

            );

            return;

        }

        conferences.forEach(conference => {

            const group = createElement(
                "section",
                "archive-conference-section"
            );

            group.id = "materials-" + conference.year;

            group.appendChild(

                createElement(
                    "h3",
                    "",
                    conference.year + " Conference Materials"
                )

            );

            const materials = asArray(conference.materials);

            if (materials.length === 0) {

                group.appendChild(

                    createEmptyState(
                        "Materials from this conference will be available here soon."
                    )

                );

            } else {

                const list = createElement(
                    "div",
                    "conference-materials-list"
                );

                materials.forEach(material => {

                    list.appendChild(
                        createMaterialCard(material)
                    );

                });

                group.appendChild(list);

            }

            container.appendChild(group);

        });

    }


    /* ==============================================
       12. DIRECT LINKS TO ARCHIVE ENTRIES
       ============================================== */

    function handleArchiveHash() {

        if (!window.location.hash) return;

        let id;

        try {

            id = decodeURIComponent(
                window.location.hash.substring(1)
            );

        } catch {

            return;

        }

        const target = document.getElementById(id);

        if (!target) return;

        const details = target.closest("details");

        if (details) {

            details.open = true;

        }

        target.scrollIntoView({
            block: "start"
        });

    }


    /* ==============================================
       13. INITIALISE CONFERENCE PAGES
       ============================================== */

    function initialiseConferencePages() {

        renderUpcomingConference();

        renderUpcomingProgramme();

        renderSpeakers();

        renderPartners("sponsors");

        renderPartners("exhibitors");

        renderArchive();

        renderMaterials();

        handleArchiveHash();

        window.addEventListener(
            "hashchange",
            handleArchiveHash
        );

    }


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseConferencePages
        );

    } else {

        initialiseConferencePages();

    }

})();
