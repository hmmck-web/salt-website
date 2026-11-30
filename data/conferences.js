
/* ==================================================
   SALT WEBSITE
   Conference Data
   ================================================== */


/* ==============================================
   1. UPCOMING CONFERENCE
   ============================================== */

window.SALT_UPCOMING_CONFERENCE = {

    title: "SALT Annual Conference",

    year: null,

    theme: "",

    date: "",

    startTime: "",

    endTime: "",

    venue: "",

    address: "",

    description: "",

    poster: "",

    posterAlt: "",

    bookingStatus: "coming-soon",

    bookingLink: "",

    ticketPrices: [],

    programme: "",

    programmeAvailable: false,

    speakers: [],

    sponsors: [],

    exhibitors: []

};


/* ==============================================
   2. PREVIOUS CONFERENCES
   ============================================== */

window.SALT_CONFERENCE_ARCHIVE = [

    /* ==========================================
       2025 CONFERENCE
       ========================================== */

    {
        id: "conference-2025",

        year: 2025,

        title: "SALT Annual Conference 2025",

        theme: "",

        date: "2025-11-08",

        venue: "University of Strathclyde, Glasgow",

        description: "",

        poster: "",

        posterAlt: "",

        programme: "",

        programmeAvailable: false,

        photos: [],

        materials: []

    }

];


/* ==============================================
   3. MAINTENANCE GUIDE
   ============================================== */


/*

UPCOMING CONFERENCE
-------------------

Update the information in:

window.SALT_UPCOMING_CONFERENCE


BOOKING STATUS
--------------

Available options:

"coming-soon"
"open"
"sold-out"
"closed"


TICKET PRICES
-------------

Example:

ticketPrices: [
    {
        label: "Standard ticket",
        price: "£XX"
    },
    {
        label: "Student ticket",
        price: "£XX"
    }
],


CONFERENCE PROGRAMME
--------------------

Save the programme PDF in:

assets/documents/conferences/YEAR/programme.pdf

Then update:

programme: "assets/documents/conferences/YEAR/programme.pdf",

programmeAvailable: true,


CONFERENCE POSTER
-----------------

Example:

poster: "assets/images/conferences/YEAR/poster.png",

posterAlt: "SALT Annual Conference poster",


CONFERENCE PHOTOGRAPHS
---------------------

Example:

photos: [

    {
        src: "assets/images/conferences/YEAR/photo-01.jpg",
        alt: "Description of the photograph",
        caption: "Optional photograph caption"
    },

    {
        src: "assets/images/conferences/YEAR/photo-02.jpg",
        alt: "Description of the photograph",
        caption: ""
    }

],


CONFERENCE MATERIALS
--------------------

Example:

materials: [

    {
        title: "Presentation title",

        speaker: "Speaker name",

        description: "Optional presentation description",

        file: "assets/documents/conferences/YEAR/presentations/presentation.pdf",

        fileType: "PDF"
    }

],


KEYNOTE SPEAKERS
----------------

Example:

speakers: [

    {
        name: "Speaker name",

        role: "Professional role",

        organisation: "Organisation name",

        sessionTitle: "Presentation title",

        description: "Speaker biography",

        image: "",

        imageAlt: ""
    }

],


SPONSORS AND EXHIBITORS
----------------------

Example:

sponsors: [

    {
        name: "Organisation name",

        logo: "",

        website: ""
    }

],


ADDING A PREVIOUS CONFERENCE
----------------------------

Copy the following structure into:

window.SALT_CONFERENCE_ARCHIVE


{
    id: "conference-YEAR",

    year: YEAR,

    title: "SALT Annual Conference YEAR",

    theme: "",

    date: "",

    venue: "",

    description: "",

    poster: "",

    posterAlt: "",

    programme: "",

    programmeAvailable: false,

    photos: [],

    materials: []
}


IMPORTANT
---------

- Dates should use YYYY-MM-DD format.
- Times should use HH:MM format.
- Leave unconfirmed information blank.
- Only upload approved photographs and materials.
- File paths are relative to the website root.
- File names are case-sensitive on GitHub Pages.
- Do not store confidential information in this file.

*/
