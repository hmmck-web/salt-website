
/* ==============================================
   SALT WEBSITE
   Contact Data
   ============================================== */

/*
    CONTACT INFORMATION

    Enter the official SALT email address in
    the email field below.

    All enquiry categories will automatically
    use this central email address.


    SOCIAL MEDIA

    Enter the full URL for each official
    SALT social media account.

    Social media links will only be displayed
    when a URL has been provided.


    ENQUIRY CATEGORIES

    Each category contains:

    id          Unique identifier
    title       Display heading
    description Short explanation
    subject     Automatically populated email subject
    icon        Icon identifier
    colour      Card colour identifier

    Categories can be added, removed or reordered.
*/


window.SALT_CONTACT = {

    /* ==========================================
       1. GENERAL CONTACT DETAILS
       ========================================== */

    email: "",

    emailSubject: "SALT – General Enquiry",


    /* ==========================================
       2. SOCIAL MEDIA
       ========================================== */

    socialMedia: [

        {
            platform: "Facebook",
            url: "",
            icon: "facebook"
        },

        {
            platform: "Instagram",
            url: "",
            icon: "instagram"
        }

    ],


    /* ==========================================
       3. ENQUIRY CATEGORIES
       ========================================== */

    enquiries: [

        {
            id: "general",

            title: "General enquiries",

            description:
                "Have a question about SALT, our work or the support we provide to language educators?",

            subject:
                "SALT – General Enquiry",

            icon: "message",

            colour: "lavender"
        },

        {
            id: "conferences",

            title: "Conferences",

            description:
                "Get in touch about our annual conference, speaking opportunities, exhibitors or conference information.",

            subject:
                "SALT – Conference Enquiry",

            icon: "conference",

            colour: "yellow"
        },

        {
            id: "professional-learning",

            title: "Professional learning",

            description:
                "Suggest a CLPL topic, offer to deliver a session or enquire about professional learning opportunities.",

            subject:
                "SALT – Professional Learning Enquiry",

            icon: "learning",

            colour: "blue"
        },

        {
            id: "share-news",

            title: "Share your news",

            description:
                "Tell us about inspiring projects, exciting developments or opportunities within the language teaching community.",

            subject:
                "SALT – News Submission",

            icon: "news",

            colour: "green"
        },

        {
            id: "committee",

            title: "Join the committee",

            description:
                "Interested in getting involved with SALT and contributing to our work across Scotland?",

            subject:
                "SALT – Committee Enquiry",

            icon: "people",

            colour: "blue"
        },

        {
            id: "partnerships",

            title: "Partnerships",

            description:
                "Explore opportunities to collaborate with SALT and support language education in Scotland.",

            subject:
                "SALT – Partnership Enquiry",

            icon: "partnership",

            colour: "lavender"
        }

    ]

};
