// =====================================================================
//  stations.js  -  THE ONLY FILE YOU EDIT for the green side panel
//  (the dark green panel that opens when you click a point from your
//  "Arsitektur" layer: churches, offices, plantations, stations, etc.)
//
//  The automatic OpenStreetMap railway stations are NOT affected.
//  They keep their normal small popup.
// =====================================================================
//
//  HOW IT WORKS
//  Every place is one block that looks like this:
//
//      "Place name": {
//          title:      "Big title shown on the panel",
//          photo:      "foto-stasiun/file-name.jpg",
//          text:       `Your description...`,
//          buttonText: "Words on the button",
//          buttonLink: "https://the-other-website.com",
//      },
//
//  RULES (very important, they are easy):
//  1. To add a new place: copy a whole block (from its first line to the
//     "}," line) and paste it under the last block. Then change the words.
//  2. The name in quotes at the start ("GKJW rejoagung") must be the same
//     as the value in the "name" column of your Arsitektur layer in QGIS
//     (open the attribute table with F6 and copy it from there).
//     Capital letters do not matter. For stations you may leave out the
//     word "Stasiun". If clicking a point does nothing new, this name is
//     the first thing to check.
//  3. Never delete the quote marks " ", the commas at the end of each line,
//     or the curly brackets { }. Every block ends with "},"
//  4. Your description goes between the two backtick marks `like this`.
//     - Press Enter twice (a blank line) to start a new paragraph.
//     - To make a clickable link:  [the words](https://the-link.com)
//     - Do not type a backtick mark ` inside your description.
//  5. PHOTO: put the picture inside the folder called  foto-stasiun
//     (next to index.html), then write its exact file name here.
//     Tips: use .jpg, no spaces in the name, small file (under 1 MB).
//     No photo yet? Write  photo: "",
//  6. BUTTON: buttonLink must start with https://
//     No button wanted for this place? Write  buttonLink: "",
// =====================================================================


// Which QGIS layer(s) open the green panel when you click their points.
// Only change this if you rename the layer in QGIS, or split it into
// several layers (then list every layer name, like ["Gereja", "Kantor"]).
var panelLayerNames = ["Arsitektur"];


// Words on the button when a place has no buttonText of its own
var stationButtonDefaultText = "Baca lebih Lanjut";


var stationContent = {

    // ---------- PLACE 1 (a station) ----------
    "Rambipuji": {
        title: "Stasiun Rambipuji",
        photo: "foto-stasiun/rambipuji.jpg",
        text: `Replace this with your own description of the station: when it was built, what kind of station it is, and which railway lines served it.

Press Enter twice to start a second paragraph. You can add a link like this: [Wikipedia](https://id.wikipedia.org/wiki/Stasiun_Rambipuji)`,
        buttonText: "Baca lebih Lanjut",
        buttonLink: "https://id.wikipedia.org/wiki/Stasiun_Rambipuji",
    },


    // ---------- PLACE 2 (copy this block for every new place) ----------
    // Remove the two slashes // at the start of each line below to switch it on.
    // The name here is a church that exists in your table.
    //
    // "GKJW rejoagung": {
    //     title: "GKJW Rejoagung",
    //     photo: "foto-stasiun/gkjw-rejoagung.jpg",
    //     text: `Write about the church here.`,
    //     buttonText: "Baca lebih Lanjut",
    //     buttonLink: "https://your-link-here.com",
    // },

};
