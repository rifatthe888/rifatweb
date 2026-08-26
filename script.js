/* ============================
   LANDING PAGE
============================ */

if (document.body.classList.contains("landing-page")) {

    setTimeout(() => {

        window.location.href = "home.html";

    }, 2000);

}

/* =================================
   OPEN PAGE
================================= */

function openPage(page) {

    window.location.href = page;

}


/* =================================
   BACK BUTTON
================================= */

function goBack() {

    window.history.back();

}

function showWhatsAppPopup(){

    document
        .getElementById("whatsappPopup")
        .classList
        .add("show");

}


function closeWhatsAppPopup(){

    document
        .getElementById("whatsappPopup")
        .classList
        .remove("show");

}

