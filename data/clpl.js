
/* ==============================================
   SALT – CLPL DATA
   ============================================== */


/* ==============================================
   1. UPCOMING CLPL EVENTS
   ============================================== */

/*
Event structure:

{
    id: "",
    title: "",
    type: "",
    date: "",
    startTime: "",
    endTime: "",
    format: "",
    venue: "",
    description: "",
    speaker: "",
    organisation: "",
    cost: "",
    image: "",
    imageAlt: "",
    bookingStatus: "coming-soon",
    bookingLink: ""
}

Suggested event types:
- Webinar
- Workshop
- Networking event
- Professional learning session

Suggested formats:
- Online
- In person
- Hybrid

Booking statuses:
- coming-soon
- open
- sold-out
- closed
*/

window.SALT_UPCOMING_CLPL = [

];


/* ==============================================
   2. PREVIOUS CLPL EVENTS
   ============================================== */

/*
Event structure:

{
    id: "",
    title: "",
    type: "",
    date: "",
    format: "",
    venue: "",
    description: "",
    speaker: "",
    organisation: "",
    image: "",
    imageAlt: "",
    materials: [
        {
            title: "",
            description: "",
            file: "",
            fileType: ""
        }
    ],
    recordingLink: "",
    photos: [
        {
            src: "",
            alt: "",
            caption: ""
        }
    ]
}
*/

window.SALT_PREVIOUS_CLPL = [

];


/* ==============================================
   3. EXTERNAL CLPL OPPORTUNITIES
   ============================================== */

/*
Opportunity structure:

{
    id: "",
    title: "",
    organisation: "",
    type: "",
    date: "",
    format: "",
    description: "",
    cost: "",
    website: "",
    logo: "",
    logoAlt: ""
}
*/

window.SALT_EXTERNAL_CLPL = [

];


/* ==============================================
   4. STANDALONE CLPL MATERIALS
   ============================================== */

/*
Use this section for professional learning
materials that are not linked to a specific
SALT event.

Material structure:

{
    id: "",
    title: "",
    author: "",
    category: "",
    description: "",
    file: "",
    fileType: "",
    externalLink: ""
}
*/

window.SALT_CLPL_MATERIALS = [

];
