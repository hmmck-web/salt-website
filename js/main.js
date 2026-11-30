
/* ==================================================
   SALT WEBSITE
   Main Website Interactions
   ================================================== */

(function () {

    "use strict";


    /* ==============================================
       1. ELEMENTS
       ============================================== */

    const navigation =
        document.getElementById("site-navigation");

    const menuToggle =
        document.getElementById("menu-toggle");

    const dropdownToggles =
        document.querySelectorAll(".dropdown-toggle");

    const mobileBreakpoint =
        window.matchMedia("(max-width: 760px)");


    /* ==============================================
       2. DROPDOWN FUNCTIONS
       ============================================== */

    function getDropdown(toggle) {

        return document.getElementById(
            toggle.getAttribute("aria-controls")
        );

    }

    function closeDropdown(toggle) {

        const dropdown = getDropdown(toggle);

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

        if (dropdown) {
            dropdown.hidden = true;
        }

    }

    function openDropdown(toggle) {

        const dropdown = getDropdown(toggle);

        if (!dropdown) {
            return;
        }

        closeAllDropdowns();

        toggle.setAttribute(
            "aria-expanded",
            "true"
        );

        dropdown.hidden = false;

    }

    function closeAllDropdowns() {

        dropdownToggles.forEach(toggle => {
            closeDropdown(toggle);
        });

    }


    /* ==============================================
       3. DROPDOWN EVENTS
       ============================================== */

    dropdownToggles.forEach(toggle => {

        toggle.addEventListener("click", () => {

            const isOpen =
                toggle.getAttribute("aria-expanded") === "true";

            if (isOpen) {
                closeDropdown(toggle);
            } else {
                openDropdown(toggle);
            }

        });

        toggle.addEventListener("keydown", event => {

            if (event.key === "ArrowDown") {

                event.preventDefault();

                openDropdown(toggle);

                const dropdown = getDropdown(toggle);

                const firstLink =
                    dropdown?.querySelector("a");

                firstLink?.focus();

            }

        });

        const dropdown = getDropdown(toggle);

        dropdown?.addEventListener("keydown", event => {

            const links = Array.from(
                dropdown.querySelectorAll("a")
            );

            const currentIndex =
                links.indexOf(document.activeElement);

            if (event.key === "ArrowDown") {

                event.preventDefault();

                const nextIndex =
                    (currentIndex + 1) % links.length;

                links[nextIndex]?.focus();

            }

            if (event.key === "ArrowUp") {

                event.preventDefault();

                const previousIndex =
                    (currentIndex - 1 + links.length)
                    % links.length;

                links[previousIndex]?.focus();

            }

        });

        const parentItem =
            toggle.closest(".has-dropdown");

        parentItem?.addEventListener("focusout", event => {

            if (!parentItem.contains(event.relatedTarget)) {
                closeDropdown(toggle);
            }

        });

    });


    /* ==============================================
       4. MOBILE NAVIGATION
       ============================================== */

    function openMobileMenu() {

        if (!navigation || !menuToggle) {
            return;
        }

        navigation.classList.add("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

    }

    function closeMobileMenu() {

        if (!navigation || !menuToggle) {
            return;
        }

        navigation.classList.remove("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        closeAllDropdowns();

    }

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                menuToggle.getAttribute("aria-expanded") === "true";

            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }

        });

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                if (mobileBreakpoint.matches) {

                    closeMobileMenu();
                    menuToggle.focus();

                }

            });

        });

    }


    /* ==============================================
       5. CLICK OUTSIDE NAVIGATION
       ============================================== */

    document.addEventListener("click", event => {

        if (!event.target.closest(".has-dropdown")) {
            closeAllDropdowns();
        }

        if (
            mobileBreakpoint.matches &&
            !event.target.closest(".site-header")
        ) {
            closeMobileMenu();
        }

    });


    /* ==============================================
       6. ESCAPE KEY
       ============================================== */

    document.addEventListener("keydown", event => {

        if (event.key !== "Escape") {
            return;
        }

        const openDropdownToggle =
            document.querySelector(
                '.dropdown-toggle[aria-expanded="true"]'
            );

        if (openDropdownToggle) {

            closeDropdown(openDropdownToggle);

            openDropdownToggle.focus();

            return;

        }

        if (
            mobileBreakpoint.matches &&
            menuToggle?.getAttribute("aria-expanded") === "true"
        ) {

            closeMobileMenu();

            menuToggle.focus();

        }

    });


    /* ==============================================
       7. RESPONSIVE RESET
       ============================================== */

    mobileBreakpoint.addEventListener("change", () => {

        const focusWasInNavigation =
            navigation?.contains(document.activeElement);

        closeMobileMenu();

        if (
            mobileBreakpoint.matches &&
            focusWasInNavigation
        ) {
            menuToggle?.focus();
        }

    });

})();
