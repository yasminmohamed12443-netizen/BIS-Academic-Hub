// ==========================================
// BIS ACADEMIC HUB
// MAIN JAVASCRIPT
// ==========================================


// ==========================================
// SUBJECTS DATA
// ==========================================

const subjects = [

    {
        id: 1,

        name: "Principles of Marketing",

        arabic: "مبادئ التسويق",

        icon: '<i class="fa-solid fa-bullhorn"></i>',

        description: "Marketing lectures and study resources.",

        lectures: [],

        sections: []
    },


    {
        id: 2,

        name: "Internet & Multimedia Applications",

        arabic: "تطبيقات الإنترنت والوسائط المتعددة",

        icon: '<i class="fa-solid fa-globe"></i>',

        description: "Internet and multimedia study materials.",

        lectures: [],

        sections: []
    },


    {
        id: 3,

        name: "Statistics",

        arabic: "الإحصاء",

        icon: '<i class="fa-solid fa-chart-pie"></i>',

        description: "Statistics lectures and practical sections.",

        lectures: [],

        sections: []
    },


    {
        id: 4,

        name: "Management Information Systems",

        arabic: "نظم المعلومات الإدارية",

        icon: '<i class="fa-solid fa-microchip"></i>',

        description: "MIS lectures and educational resources.",

        lectures: [],

        sections: []
    },


    {
        id: 5,

        name: "Financial Mathematics",

        arabic: "رياضيات التمويل",

        icon: '<i class="fa-solid fa-calculator"></i>',

        description: "Financial Mathematics lectures and sections.",

        lectures: [],

        sections: []
    }

];


// ==========================================
// ELEMENTS
// ==========================================

const homePage = document.getElementById("homePage");

const subjectPage = document.getElementById("subjectPage");

const aboutPage = document.getElementById("aboutPage");


const subjectsGrid = document.getElementById("subjectsGrid");

const subjectListView = document.getElementById("subjectListView");

const subjectDetails = document.getElementById("subjectDetails");


const resourcesList = document.getElementById("resourcesList");

const uploadArea = document.getElementById("uploadArea");


const searchInput = document.getElementById("searchInput");


const sidebar = document.getElementById("sidebar");

const menuToggle = document.getElementById("menuToggle");

const sidebarOverlay = document.getElementById("sidebarOverlay");


let currentSubject = null;

let currentTab = "lectures";


// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(page) {

    const pages = [

        homePage,

        subjectPage,

        aboutPage

    ];

    pages.forEach(section => {

        section.classList.remove("active");

    });

    page.classList.add("active");

}


// ==========================================
// SIDEBAR ACTIVE STATE
// ==========================================

function setActiveNavigation(pageName) {

    document.querySelectorAll(".nav-link").forEach(link => {

        link.classList.toggle(

            "active",

            link.dataset.page === pageName

        );

    });

}


// ==========================================
// DISPLAY SUBJECTS
// ==========================================

function displaySubjects(list = subjects) {

    subjectsGrid.innerHTML = "";

    if (list.length === 0) {

        subjectsGrid.innerHTML = `

            <div class="empty-resource">

                <i class="fa-solid fa-magnifying-glass"></i>

                <p>No subjects found.</p>

            </div>

        `;

        return;

    }


    list.forEach(subject => {

        const card = document.createElement("div");

        card.className = "subject-card";


        card.innerHTML = `

            <div class="subject-icon">

                ${subject.icon}

            </div>


            <h3>${escapeHTML(subject.name)}</h3>


            <p>${escapeHTML(subject.arabic)}</p>


            <button class="subject-btn" data-id="${subject.id}">

                Explore Subject

                <i class="fa-solid fa-arrow-right"></i>

            </button>

        `;


        subjectsGrid.appendChild(card);

    });

}


// ==========================================
// SAFE TEXT
// ==========================================

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


// ==========================================
// SHOW SUBJECTS PAGE
// ==========================================

function showSubjectsPage() {

    showPage(subjectPage);

    setActiveNavigation("subjects");

    subjectListView.classList.remove("hidden");

    subjectDetails.classList.add("hidden");

    searchInput.value = "";

    displaySubjects();

    closeSidebar();

}


// ==========================================
// OPEN SUBJECT
// ==========================================

function openSubject(id) {

    currentSubject = subjects.find(subject => subject.id === id);

    if (!currentSubject) return;


    subjectListView.classList.add("hidden");

    subjectDetails.classList.remove("hidden");


    document.getElementById("detailTitle").textContent =

        currentSubject.name;


    document.getElementById("detailDescription").textContent =

        currentSubject.arabic + " — " + currentSubject.description;


    document.getElementById("detailIcon").innerHTML =

        currentSubject.icon;


    currentTab = "lectures";

    updateTabs();

    displayResources();

}


// ==========================================
// BACK TO SUBJECTS
// ==========================================

document.getElementById("backBtn").addEventListener("click", () => {

    subjectListView.classList.remove("hidden");

    subjectDetails.classList.add("hidden");

    searchInput.value = "";

    displaySubjects();

    currentSubject = null;

});


// ==========================================
// SUBJECT CARD CLICK
// ==========================================

subjectsGrid.addEventListener("click", event => {

    const button = event.target.closest(".subject-btn");

    if (!button) return;

    openSubject(Number(button.dataset.id));

});


// ==========================================
// SUBJECT TABS
// ==========================================

function updateTabs() {

    document.querySelectorAll(".tab").forEach(tab => {

        tab.classList.toggle(

            "active",

            tab.dataset.tab === currentTab

        );

    });

}


document.querySelectorAll(".tab").forEach(tab => {

    tab.addEventListener("click", () => {

        currentTab = tab.dataset.tab;

        updateTabs();

        displayResources();

    });

});


// ==========================================
// DISPLAY MATERIALS
// ==========================================

function displayResources() {

    resourcesList.innerHTML = "";


    uploadArea.classList.toggle(

        "hidden",

        currentTab !== "upload"

    );


    resourcesList.classList.toggle(

        "hidden",

        currentTab === "upload"

    );


    if (currentTab === "upload") return;


    if (!currentSubject) return;


    const files = currentSubject[currentTab];


    if (files.length === 0) {

        resourcesList.innerHTML = `

            <div class="resource-item empty-resource">

                <i class="fa-solid fa-folder-open"></i>

                <p>No materials uploaded yet.</p>

            </div>

        `;

        return;

    }


    files.forEach(file => {

        const item = document.createElement("div");

        item.className = "resource-item";


        const title = document.createElement("h3");


        const icon = document.createElement("i");

        icon.className = "fa-solid fa-file-pdf resource-file-icon";


        title.appendChild(icon);


        const titleText = document.createTextNode(file.title);

        title.appendChild(titleText);


        const link = document.createElement("a");

        link.href = file.url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.className = "download-btn";


        link.innerHTML = `

            <i class="fa-solid fa-cloud-arrow-down"></i>

            Open / Download

        `;


        item.appendChild(title);

        item.appendChild(link);


        resourcesList.appendChild(item);

    });

}


// ==========================================
// UPLOAD MATERIALS
// DEMO VERSION
// ==========================================

document.getElementById("uploadBtn").addEventListener("click", () => {


    if (!currentSubject) {

        alert("Please select a subject first.");

        return;

    }


    const title = document.getElementById("fileTitle").value.trim();

    const fileInput = document.getElementById("fileInput");

    const fileType = document.getElementById("fileType").value;

    const file = fileInput.files[0];


    if (!title || !file) {

        alert("Please enter a title and choose a file.");

        return;

    }


    const allowedExtensions = [

        ".pdf",

        ".ppt",

        ".pptx",

        ".doc",

        ".docx"

    ];


    const extension = file.name.substring(

        file.name.lastIndexOf(".")

    ).toLowerCase();


    if (!allowedExtensions.includes(extension)) {

        alert("Unsupported file type.");

        return;

    }


    const fileURL = URL.createObjectURL(file);


    currentSubject[fileType].push({

        title: title,

        url: fileURL

    });


    document.getElementById("fileTitle").value = "";

    fileInput.value = "";


    alert("Material added successfully in this browser session.");


    currentTab = fileType;

    updateTabs();

    displayResources();

});


// ==========================================
// SEARCH SUBJECTS
// ==========================================

searchInput.addEventListener("input", event => {

    const value = event.target.value.toLowerCase().trim();


    const filteredSubjects = subjects.filter(subject => {

        return (

            subject.name.toLowerCase().includes(value) ||

            subject.arabic.includes(value)

        );

    });


    displaySubjects(filteredSubjects);

});


// ==========================================
// SIDEBAR NAVIGATION
// ==========================================

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();


        const page = link.dataset.page;


        setActiveNavigation(page);


        if (page === "home") {

            showPage(homePage);

            closeSidebar();

        }


        else if (page === "subjects") {

            showSubjectsPage();

        }


        else if (page === "about") {

            showPage(aboutPage);

            closeSidebar();

        }

    });

});


// ==========================================
// EXPLORE SUBJECTS BUTTON
// ==========================================

document.getElementById("exploreBtn").addEventListener("click", () => {

    showSubjectsPage();

});


// ==========================================
// HOME CARDS
// ==========================================

document.querySelectorAll("[data-go-subjects]").forEach(button => {

    button.addEventListener("click", () => {

        showSubjectsPage();

    });

});


// ==========================================
// MOBILE SIDEBAR
// ==========================================

function openSidebar() {

    sidebar.classList.add("open");

    sidebarOverlay.classList.add("show");

}


function closeSidebar() {

    sidebar.classList.remove("open");

    sidebarOverlay.classList.remove("show");

}


menuToggle.addEventListener("click", () => {

    if (sidebar.classList.contains("open")) {

        closeSidebar();

    } else {

        openSidebar();

    }

});


sidebarOverlay.addEventListener("click", closeSidebar);


// ==========================================
// START WEBSITE
// ==========================================

displaySubjects();

showPage(homePage);

setActiveNavigation("home");
