
/* ==============================================
   SALT – CONTACT PAGE FUNCTIONALITY
   ============================================== */

(function () {

    "use strict";

    const contact = window.SALT_CONTACT || {};

    const email = typeof contact.email === "string"
        ? contact.email.trim()
        : "";

    const enquiries = Array.isArray(contact.enquiries)
        ? contact.enquiries
        : [];

    const socialMedia = Array.isArray(contact.socialMedia)
        ? contact.socialMedia
        : [];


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

    function validEmail(address) {

        return /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
            .test(address);

    }

    function createEmailURL(subject) {

        if (!validEmail(email)) return "";

        return "mailto:" +
            email +
            "?subject=" +
            encodeURIComponent(
                subject ||
                contact.emailSubject ||
                "SALT – General Enquiry"
            );

    }

    function validExternalURL(value) {

        if (!value) return "";

        try {

            const url = new URL(value);

            if (
                url.protocol === "https:" ||
                url.protocol === "http:"
            ) {

                return url.href;

            }

        } catch (error) {

            console.warn(
                "Invalid social media URL:",
                value
            );

        }

        return "";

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

            email: `
                <rect x="3" y="5" width="18"
                      height="14" rx="2"/>
                <path d="m3 7 9 6 9-6"/>
            `,

            message: `
                <path d="M21 11.5a8.5 8.5 0 0 1
                         -8.5 8.5H4l2-4a8.5 8.5
                         0 1 1 15-4.5z"/>
                <path d="M8 10h8M8 14h5"/>
            `,

            conference: `
                <rect x="3" y="3" width="18"
                      height="13" rx="2"/>
                <path d="M12 16v5M8 21h8
                         M7 12l4-4 3 3 3-5"/>
            `,

            learning: `
                <path d="m2 9 10-5 10 5-10 5z
                         M6 11v6c4 3 8 3 12 0v-6
                         M22 9v7"/>
            `,

            news: `
                <rect x="4" y="3" width="16"
                      height="18" rx="2"/>
                <path d="M8 7h8M8 11h8
                         M8 15h3M8 18h3
                         M14 15h2v3h-2z"/>
            `,

            people: `
                <circle cx="9" cy="7" r="3"/>
                <circle cx="17" cy="8" r="2.5"/>
                <path d="M3 20v-3a6 6 0 0 1 12 0v3
                         M15 13a5 5 0 0 1 6 5v2"/>
            `,

            partnership: `
                <path d="m3 12 5-5 4 3 4-3 5 5
                         -7 7-2-2-2 2z"/>
                <path d="m8 7 4 4 3-2"/>
            `,

            facebook: `
                <path d="M14 21v-8h3l.5-4H14V7
                         c0-1 .5-2 2-2h2V2h-3
                         c-4 0-6 2-6 5v2H6v4h3v8z"
                      fill="currentColor"
                      stroke="none"/>
            `,

            instagram: `
                <rect x="3" y="3" width="18"
                      height="18" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5"
                        r="1" fill="currentColor"
                        stroke="none"/>
            `,

            arrow: `
                <path d="M4 12h16m-6-6 6 6-6 6"/>
            `,

            external: `
                <path d="M13 5h6v6
                         M19 5l-9 9
                         M19 13v6H5V5h6"/>
            `

        };

        const wrapper = createElement("span");

        wrapper.setAttribute(
            "aria-hidden",
            "true"
        );

        wrapper.style.display = "inline-flex";

        wrapper.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.8"
                 stroke-linecap="round"
                 stroke-linejoin="round">

                ${icons[type] || icons.message}

            </svg>
        `;

        return wrapper;

    }


    /* ==========================================
       3. MAIN EMAIL CONTACT CARD
       ========================================== */

    function renderEmailContact() {

        const container = document.getElementById(
            "contact-email"
        );

        if (!container) return;

        container.replaceChildren();

        const card = createElement(
            "div",
            "contact-email-card"
        );

        const icon = createElement(
            "div",
            "contact-email-icon"
        );

        icon.appendChild(
            createIcon("email")
        );

        card.appendChild(icon);

        card.appendChild(
            createElement(
                "h3",
                "",
                "Email us"
            )
        );

        card.appendChild(
            createElement(
                "p",
                "",
                "For general enquiries, conference information, professional learning opportunities or anything else relating to SALT."
            )
        );


        /* Display email details when available */

        const emailURL = createEmailURL(
            contact.emailSubject
        );

        if (emailURL) {

            const address = createLink(
                email,
                emailURL,
                "contact-email-address"
            );

            card.appendChild(address);

            const button = createLink(
                "",
                emailURL,
                "contact-email-button"
            );

            button.appendChild(
                createIcon("email")
            );

            button.appendChild(
                document.createTextNode(
                    "Email SALT"
                )
            );

            card.appendChild(button);

            card.appendChild(
                createElement(
                    "p",
                    "contact-email-note",
                    "This will open your preferred email application."
                )
            );

        } else {

            const placeholder = createElement(
                "div",
                "contact-unavailable",
                "Our contact details will be available here soon."
            );

            card.appendChild(placeholder);

        }

        container.appendChild(card);

    }


    /* ==========================================
       4. ENQUIRY CATEGORY CARDS
       ========================================== */

    function createEnquiryCard(enquiry) {

        const allowedColours = [
            "lavender",
            "yellow",
            "blue",
            "green"
        ];

        const colour = allowedColours.includes(
            enquiry.colour
        )
            ? enquiry.colour
            : "lavender";

        const card = createElement(
            "article",
            "contact-enquiry-card " +
            "contact-colour-" + colour
        );

        const icon = createElement(
            "div",
            "contact-enquiry-icon"
        );

        icon.appendChild(
            createIcon(
                enquiry.icon || "message"
            )
        );

        card.appendChild(icon);

        card.appendChild(
            createElement(
                "h3",
                "",
                enquiry.title || "Enquiry"
            )
        );

        if (enquiry.description) {

            card.appendChild(
                createElement(
                    "p",
                    "",
                    enquiry.description
                )
            );

        }


        /* Category-specific email subject */

        const emailURL = createEmailURL(
            enquiry.subject
        );

        if (emailURL) {

            const link = createLink(
                "Get in touch",
                emailURL,
                "contact-enquiry-link"
            );

            link.setAttribute(
                "aria-label",
                "Contact SALT about " +
                (enquiry.title || "this enquiry")
            );

            link.appendChild(
                createIcon("arrow")
            );

            card.appendChild(link);

        }

        return card;

    }


    /* ==========================================
       5. RENDER ENQUIRY CATEGORIES
       ========================================== */

    function renderEnquiries() {

        const section = document.getElementById(
            "contact-enquiries"
        );

        const container = document.getElementById(
            "contact-enquiries-grid"
        );

        if (!section || !container) return;

        container.replaceChildren();

        const validEnquiries = enquiries.filter(
            enquiry =>
                enquiry &&
                enquiry.title
        );

        section.hidden = !validEnquiries.length;

        if (!validEnquiries.length) return;

        validEnquiries.forEach(enquiry => {

            container.appendChild(
                createEnquiryCard(enquiry)
            );

        });

    }


    /* ==========================================
       6. SOCIAL MEDIA CARDS
       ========================================== */

    function createSocialCard(platform, url) {

        const card = createLink(
            "",
            url,
            "contact-social-card"
        );

        card.target = "_blank";

        card.rel = "noopener noreferrer";

        card.setAttribute(
            "aria-label",
            "Follow SALT on " +
            platform.platform +
            " (opens in a new tab)"
        );

        const icon = createElement(
            "div",
            "contact-social-icon"
        );

        icon.appendChild(
            createIcon(platform.icon)
        );

        card.appendChild(icon);

        card.appendChild(
            createElement(
                "h3",
                "",
                platform.platform
            )
        );

        card.appendChild(
            createElement(
                "p",
                "",
                "Stay connected with SALT."
            )
        );

        const label = createElement(
            "span",
            "contact-social-link-label",
            "Follow us"
        );

        label.appendChild(
            createIcon("external")
        );

        card.appendChild(label);

        return card;

    }


    /* ==========================================
       7. RENDER SOCIAL MEDIA
       ========================================== */

    function renderSocialMedia() {

        const section = document.getElementById(
            "contact-social"
        );

        const container = document.getElementById(
            "contact-social-grid"
        );

        if (!section || !container) return;

        container.replaceChildren();

        const platforms = socialMedia
            .filter(platform =>
                platform &&
                platform.platform
            )
            .map(platform => ({
                platform: platform,
                url: validExternalURL(platform.url)
            }))
            .filter(item => item.url);


        /* Hide section when no links are available */

        section.hidden = !platforms.length;

        if (!platforms.length) return;

        platforms.forEach(item => {

            container.appendChild(
                createSocialCard(
                    item.platform,
                    item.url
                )
            );

        });

    }


    /* ==========================================
       8. INITIALISE CONTACT PAGE
       ========================================== */

    function initialiseContact() {

        renderEmailContact();

        renderEnquiries();

        renderSocialMedia();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseContact
        );

    } else {

        initialiseContact();

    }

})();
