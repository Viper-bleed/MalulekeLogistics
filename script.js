
/* =================================
   MALULEKE LOGISTICS
   WEBSITE JAVASCRIPT
================================= */

// GET THE QUOTE FORM

const quoteForm = document.getElementById("quoteForm");

const formMessage = document.getElementById("formMessage");


// HANDLE FORM SUBMISSION

quoteForm.addEventListener("submit", function(event) {

    // PREVENT NORMAL FORM SUBMISSION

    event.preventDefault();


    // GET CUSTOMER INFORMATION

    const name = document.getElementById("clientName").value.trim();

    const email = document.getElementById("clientEmail").value.trim();

    const freight = document.getElementById("freightType").value.trim();

    const route = document.getElementById("route").value.trim();

    const requirements = document.getElementById("requirements").value.trim();


    // CHECK REQUIRED INFORMATION

    if (name === "" || email === "") {

        formMessage.textContent =
            "Please enter your name and email address.";

        return;

    }


    // PREPARE EMAIL SUBJECT

    const subject = encodeURIComponent(
        "Freight Quote Request - Maluleke Logistics"
    );


    // PREPARE EMAIL MESSAGE

    const body = encodeURIComponent(

        "FREIGHT QUOTATION ENQUIRY\n\n" +

        "Customer Name: " + name + "\n" +

        "Customer Email: " + email + "\n" +

        "Type of Goods: " + freight + "\n" +

        "Collection and Delivery: " + route + "\n" +

        "Additional Requirements: " + requirements + "\n\n" +

        "Sent through the Maluleke Logistics website."

    );


    // BUSINESS EMAIL ADDRESS

    const businessEmail = "malulekea972@gmail.com";


    // OPEN CUSTOMER EMAIL APPLICATION

    window.location.href =
        "mailto:" + businessEmail +
        "?subject=" + subject +
        "&body=" + body;


    // DISPLAY CONFIRMATION MESSAGE

    formMessage.textContent =
        "Your enquiry has been prepared. Please send it using your email application.";

});


// WHATSAPP CONTACT DETAILS

const businessWhatsApp = "27699498084";

console.log("Maluleke Logistics website loaded successfully.");

console.log("Business WhatsApp:", businessWhatsApp);

const appSteps = [
    {
        title: "Request a Quote",
        description: "Enter your pickup and delivery details to get started.",
        icon: "📦",
        visual: ["New Transport Request", "Pickup: Johannesburg", "Delivery: Pretoria"],
        status: "Ready to book your delivery"
    },
    {
        title: "Booking Confirmed",
        description: "Your transport request has been received and confirmed.",
        icon: "✅",
        visual: ["Booking Confirmed", "Reference: ML-2026", "Your delivery is scheduled"],
        status: "Your booking is confirmed"
    },
    {
        title: "In Transit",
        description: "Your goods are on their way to the destination.",
        icon: "🚚",
        visual: ["Shipment in Transit", "Route: Johannesburg → Pretoria", "Status: On the way"],
        status: "Your delivery is in transit"
    },
    {
        title: "Successfully Delivered",
        description: "Your delivery journey is complete.",
        icon: "🎉",
        visual: ["Delivery Completed", "Destination: Pretoria", "Status: Delivered"],
        status: "Thank you for choosing us!"
    }
];

let currentStep = 0;

function showAppStep() {
    const step = appSteps[currentStep];

    document.getElementById("step-number").textContent =
        `STEP 0${currentStep + 1} / 04`;

    document.getElementById("app-title").textContent = step.title;
    document.getElementById("app-description").textContent = step.description;

    document.getElementById("app-visual").innerHTML = `
        <div class="app-icon">${step.icon}</div>
        <strong>${step.visual[0]}</strong>
        <span>${step.visual[1]}</span>
        <span>${step.visual[2]}</span>
    `;

    document.getElementById("app-status").textContent = step.status;

    document.getElementById("progress-fill").style.width =
        `${(currentStep + 1) * 25}%`;

    currentStep = (currentStep + 1) % appSteps.length;
}

showAppStep();
setInterval(showAppStep, 3000);
