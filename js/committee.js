
/* ==================================================
   SALT WEBSITE
   Committee Page Generator
   ================================================== */

(function () {

    "use strict";


    /* ==============================================
       1. COMMITTEE DATA
       ============================================== */

    const committee = Array.isArray(window.SALT_COMMITTEE)
        ? window.SALT_COMMITTEE
        : [];


    /* ==============================================
       2. MEMBER ICON
       ============================================== */

    function createMemberIcon() {

        const icon = document.createElement("div");

        icon.className = "committee-icon";
        icon.setAttribute("aria-hidden", "true");

        icon.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 48 48"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="2.8"
                 stroke-linecap="round"
                 stroke-linejoin="round"
                 focusable="false">

                <circle cx="24" cy="15" r="9"/>

                <path d="M7 42 V36
                         C7 24 41 24 41 36
                         V42 Z"/>

            </svg>
        `;

        return icon;

    }


    /* ==============================================
       3. CREATE COMMITTEE CARD
       ============================================== */

    function createCommitteeCard(member, isChair) {

        const card = document.createElement("article");

        card.className = isChair
            ? "committee-card chair-card"
            : "committee-card member-card";

        const icon = createMemberIcon();

        const name = document.createElement("h3");

        name.textContent =
            member.name || "Name to be confirmed";

        const role = document.createElement("p");

        role.className = "committee-role";

        role.textContent =
            member.role || "Committee member";

        card.appendChild(icon);
        card.appendChild(name);
        card.appendChild(role);

        return card;

    }


    /* ==============================================
       4. EMPTY STATE
       ============================================== */

    function createEmptyState(message) {

        const empty = document.createElement("div");

        empty.className = "committee-empty";

        const paragraph = document.createElement("p");

        paragraph.textContent = message;

        empty.appendChild(paragraph);

        return empty;

    }


    /* ==============================================
       5. RENDER CO-CHAIRS
       ============================================== */

    function renderChairs() {

        const container =
            document.getElementById("committee-chairs");

        if (!container) {
            return;
        }

        const chairs = committee.filter(member =>
            member && member.group === "office-bearers"
        );

        container.innerHTML = "";

        if (chairs.length === 0) {

            container.appendChild(
                createEmptyState(
                    "Co-chair information will be available soon."
                )
            );

            return;

        }

        chairs.forEach(member => {

            container.appendChild(
                createCommitteeCard(member, true)
            );

        });

    }


    /* ==============================================
       6. RENDER COMMITTEE MEMBERS
       ============================================== */

    function renderMembers() {

        const container =
            document.getElementById("committee-members");

        if (!container) {
            return;
        }

        const members = committee.filter(member =>
            member && member.group === "committee-members"
        );

        container.innerHTML = "";

        if (members.length === 0) {

            container.appendChild(
                createEmptyState(
                    "Committee member information will be available soon."
                )
            );

            return;

        }

        members.forEach(member => {

            container.appendChild(
                createCommitteeCard(member, false)
            );

        });

    }


    /* ==============================================
       7. INITIALISE COMMITTEE PAGE
       ============================================== */

    function initialiseCommittee() {

        renderChairs();
        renderMembers();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseCommittee
        );

    } else {

        initialiseCommittee();

    }

})();
