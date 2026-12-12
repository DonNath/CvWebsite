
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// CERTIFICATE UPLOAD SYSTEM

const certificateInput =
    document.getElementById("certificateInput");

const certificateGrid =
    document.getElementById("certificateGrid");

const dropZone =
    document.getElementById("dropZone");

const certificateSearch =
    document.getElementById("certificateSearch");

let certificates = [];


// ADD CERTIFICATES

function addCertificates(fileList) {

    const allowedTypes = [
        "application/pdf",
        "image/png",
        "image/jpeg",
        "image/webp"
    ];

    [...fileList].forEach(file => {

        if (!allowedTypes.includes(file.type)) {
            alert("Unsupported file format: " + file.name);
            return;
        }

        const fileURL = URL.createObjectURL(file);

        certificates.push({
            name: file.name,
            type: file.type,
            url: fileURL,
            file: file
        });

    });

    displayCertificates();

}


// DISPLAY CERTIFICATES

function displayCertificates() {

    certificateGrid.innerHTML = "";

    const searchValue =
        certificateSearch.value.toLowerCase();

    const filteredCertificates = certificates.filter(cert =>
        cert.name.toLowerCase().includes(searchValue)
    );

    if (filteredCertificates.length === 0) {

        certificateGrid.innerHTML = `
            <div class="empty-state">
                No certificates found.
            </div>
        `;

        return;
    }


    filteredCertificates.forEach(cert => {

        const card = document.createElement("div");

        card.className = "certificate-card";


        const preview = document.createElement("div");

        preview.className = "certificate-preview";


        if (cert.type.startsWith("image/")) {

            const image = document.createElement("img");

            image.src = cert.url;

            image.alt = "Certificate preview";

            preview.appendChild(image);

        } else {

            preview.textContent = "PDF";

        }


        const info = document.createElement("div");

        info.className = "certificate-info";


        const title = document.createElement("h3");

        title.textContent = cert.name;


        const description = document.createElement("p");

        description.textContent =
            cert.type === "application/pdf"
                ? "PDF Certificate"
                : "Image Certificate";


        const openLink = document.createElement("a");

        openLink.href = cert.url;

        openLink.target = "_blank";

        openLink.rel = "noopener";

        openLink.textContent = "View Certificate ↗";


        info.appendChild(title);

        info.appendChild(description);

        info.appendChild(openLink);


        card.appendChild(preview);

        card.appendChild(info);


        certificateGrid.appendChild(card);

    });

}


// FILE INPUT EVENT

certificateInput.addEventListener("change", event => {

    addCertificates(event.target.files);

    certificateInput.value = "";

});


// SEARCH CERTIFICATES

certificateSearch.addEventListener("input", () => {

    displayCertificates();

});


// DRAG AND DROP

dropZone.addEventListener("dragover", event => {

    event.preventDefault();

    dropZone.classList.add("dragover");

});


dropZone.addEventListener("dragleave", () => {

    dropZone.classList.remove("dragover");

});


dropZone.addEventListener("drop", event => {

    event.preventDefault();

    dropZone.classList.remove("dragover");

    addCertificates(event.dataTransfer.files);

});
