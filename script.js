// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
    });
});


// =====================================
// FOOTER YEAR
// =====================================

const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
}


// =====================================
// VIEWER ELEMENTS
// =====================================

const companyViewer = document.getElementById("companyViewer");
const projectViewer = document.getElementById("projectViewer");
const certificateViewer =
    document.getElementById("certificateModal") ||
    document.getElementById("certificateViewer");


// =====================================
// COMPANY INFORMATION
// =====================================

const companyInformation = {
    rivan: {
        image: "images/1.jpg",
        title: "Rivan IT Cebu",
        about: "Rivan IT is associated with information technology training and technical learning. Its training areas include networking, cybersecurity, programming, and other modern IT skills.",
        experience: "During our visit, we participated in a laboratory and networking session. We observed computer equipment and networking setups while gaining a better understanding of technical activities in an IT environment."
    },
    mariosoft: {
        image: "images/2.jpg",
        title: "Mariosoft Solutions, Inc.",
        about: "Mariosoft Solutions is a software company that develops business software products designed to help organizations manage their operations.",
        experience: "During our visit, we had the opportunity to visit the company facility and learn more about its work in software development. We also had a group photo to remember our visit."
    },
    sansan: {
        image: "images/3.jpg",
        title: "Sansan Information Technology Company",
        about: "Sansan is a Japanese technology company that develops cloud-based business solutions, including digital business card management and other business systems.",
        experience: "During our visit, we attended a company talk where we learned about the organization, its technology, and how its software solutions support businesses."
    },
    cubeworks: {
        image: "images/4-2.jpg",
        title: "Cubeworks Technology Consulting and Solutions, Inc.",
        about: "Cubeworks is a Cebu-based technology and engineering company providing software development, industrial automation, and data monitoring solutions.",
        experience: "During our visit, we attended a Digital Intelligence Seminar. We were introduced to different technologies and learned how digital systems can be applied to real-world industries."
    },
    mata: {
        image: "images/5.jpg",
        title: "MATA Technologies Inc.",
        about: "MATA Technologies is a Cebu-based technology company that creates digital experiences such as virtual tours, 360-degree photography, and virtual maps.",
        experience: "During our visit to Sandbox x MATA, we experienced how technology and creativity can be combined to create interactive digital experiences."
    },
    pagasa: {
        image: "images/7.jpg",
        title: "PAGASA Visayas Planetarium",
        about: "PAGASA is the Philippine government agency responsible for weather forecasting, climate monitoring, and astronomical services.",
        experience: "During our visit to the PAGASA Visayas Planetarium, we explored an educational facility focused on science and astronomy."
    }
};


// =====================================
// COMPANY VIEWER
// =====================================

const companyViewerImage = document.getElementById("companyViewerImage");
const companyViewerTitle = document.getElementById("companyViewerTitle");
const companyViewerAbout = document.getElementById("companyViewerAbout");
const companyViewerExperience = document.getElementById("companyViewerExperience");

document.querySelectorAll(".company-view-button").forEach(button => {
    button.addEventListener("click", function () {
        const company = companyInformation[this.dataset.company];
        if (!company || !companyViewer) return;

        companyViewerImage.src = company.image;
        companyViewerImage.alt = company.title;
        companyViewerTitle.textContent = company.title;
        companyViewerAbout.textContent = company.about;
        companyViewerExperience.textContent = company.experience;

        companyViewer.style.display = "block";
        document.body.style.overflow = "hidden";
    });
});

function closeCompanyViewer() {
    if (!companyViewer) return;
    companyViewer.style.display = "none";
    if (companyViewerImage) companyViewerImage.src = "";
    document.body.style.overflow = "";
}

document.getElementById("backToTour")?.addEventListener("click", closeCompanyViewer);

companyViewer?.addEventListener("click", event => {
    if (event.target === companyViewer) {
        closeCompanyViewer();
    }
});


// =====================================
// PROJECT VIEWER
// =====================================

let projectViewerContainer = projectViewer?.querySelector(".project-details-container");

if (projectViewer && !projectViewerContainer) {
    projectViewerContainer = document.createElement("div");
    projectViewerContainer.className = "project-details-container";
    projectViewerContainer.innerHTML = `
        <button id="backToProjects" class="button button-dark" type="button">
            ← Back to Projects
        </button>

        <div class="project-details-layout">
            <div>
                <img id="projectViewerImage" src="" alt="">
            </div>

            <div>
                <p class="eyebrow">FEATURED PROJECT</p>
                <h2 id="projectViewerTitle"></h2>
                <div class="company-divider"></div>
                <p id="projectViewerDescription"></p>
            </div>
        </div>
    `;
    projectViewer.appendChild(projectViewerContainer);
}

const projectImage = projectViewer?.querySelector("#projectViewerImage");
const projectTitle = projectViewer?.querySelector("#projectViewerTitle");
const projectDescription = projectViewer?.querySelector("#projectViewerDescription");

function openProjectDetails(element) {
    if (!projectViewer) return;

    const imagePath = element.dataset.image || element.getAttribute("src") || "";
    if (projectImage) {
        projectImage.src = imagePath;
        projectImage.alt = element.dataset.title || "Project image";
    }
    if (projectTitle) projectTitle.textContent = element.dataset.title || "Project";
    if (projectDescription) projectDescription.textContent = element.dataset.description || "";

    projectViewer.style.display = "block";
    document.body.style.overflow = "hidden";
}

document.querySelectorAll(".project-image-trigger, .project-view-button").forEach(element => {
    element.addEventListener("click", () => {
        openProjectDetails(element);
    });

    if (element.tagName === "IMG") {
        element.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openProjectDetails(element);
            }
        });
    }
});

function closeProjectDetails() {
    if (!projectViewer) return;
    projectViewer.style.display = "none";
    if (projectImage) projectImage.src = "";
    document.body.style.overflow = "";
}

projectViewer?.querySelector("#backToProjects")?.addEventListener("click", closeProjectDetails);

projectViewer?.addEventListener("click", event => {
    if (event.target === projectViewer) {
        closeProjectDetails();
    }
});


// =====================================
// CERTIFICATE VIEWER (SAME TAB + BACK)
// =====================================

const certificateThumb =
    document.getElementById("certificateThumb") ||
    document.querySelector(".certificate-image-trigger");

const certificateOpenButton = document.getElementById("openCertificateModal");

const certificateViewerImage =
    document.getElementById("certificateModalImg") ||
    document.getElementById("certificateViewerImage");

const backToCertificate =
    document.getElementById("closeCertificateModal") ||
    document.getElementById("backToCertificate");

function isCertificateOpen() {
    if (!certificateViewer) return false;
    return certificateViewer.classList.contains("open") ||
        certificateViewer.style.display === "block" ||
        certificateViewer.style.display === "flex";
}

function openCertificate(event) {
    event?.preventDefault();
    if (!certificateViewer || !certificateViewerImage || !certificateThumb) return;

    certificateViewerImage.src = certificateThumb.currentSrc || certificateThumb.src;
    certificateViewerImage.alt = certificateThumb.alt || "Certificate of Completion";

    if (certificateViewer.id === "certificateModal") {
        certificateViewer.classList.add("open");
    } else {
        certificateViewer.style.display = "block";
    }
    document.body.style.overflow = "hidden";
}

function closeCertificateViewer() {
    if (!certificateViewer) return;

    if (certificateViewer.id === "certificateModal") {
        certificateViewer.classList.remove("open");
    } else {
        certificateViewer.style.display = "none";
    }
    if (certificateViewerImage) certificateViewerImage.src = "";
    document.body.style.overflow = "";
}

certificateOpenButton?.addEventListener("click", openCertificate);
certificateThumb?.addEventListener("click", openCertificate);

certificateThumb?.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openCertificate(event);
    }
});

backToCertificate?.addEventListener("click", closeCertificateViewer);

certificateViewer?.addEventListener("click", event => {
    if (event.target === certificateViewer) {
        closeCertificateViewer();
    }
});


// =====================================
// ESCAPE KEY SUPPORT
// =====================================

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (companyViewer?.style.display === "block") {
            closeCompanyViewer();
        }
        if (projectViewer?.style.display === "block") {
            closeProjectDetails();
        }
        if (isCertificateOpen()) {
            closeCertificateViewer();
        }
    }
});