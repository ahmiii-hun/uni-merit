"use strict";

/* =========================================
   1. UNIVERSITY DATABASE
========================================= */

const universities = [
    {
        id: "lums",
        name: "LUMS",
        fullName: "Lahore University of Management Sciences",
        city: "Lahore",
        categories: ["computing", "engineering", "business"],
        symbol: "L"
    },
    {
        id: "nust",
        name: "NUST",
        fullName: "National University of Sciences and Technology",
        city: "Islamabad",
        categories: ["computing", "engineering"],
        symbol: "N"
    },
    {
        id: "fast",
        name: "FAST-NUCES",
        fullName: "National University of Computer and Emerging Sciences",
        city: "Multiple campuses",
        categories: ["computing", "engineering"],
        symbol: "F"
    },
    {
        id: "pucit",
        name: "PUCIT",
        fullName: "Punjab University College of Information Technology",
        city: "Lahore",
        categories: ["computing"],
        symbol: "P"
    },
    {
        id: "uet",
        name: "UET Lahore",
        fullName: "University of Engineering and Technology",
        city: "Lahore",
        categories: ["computing", "engineering"],
        symbol: "U"
    },
    {
        id: "comsats",
        name: "COMSATS",
        fullName: "COMSATS University Islamabad",
        city: "Multiple campuses",
        categories: ["computing", "engineering"],
        symbol: "C"
    },
    {
        id: "itu",
        name: "ITU Lahore",
        fullName: "Information Technology University",
        city: "Lahore",
        categories: ["computing"],
        symbol: "I"
    },
    {
        id: "air",
        name: "Air University",
        fullName: "Air University",
        city: "Islamabad",
        categories: ["computing", "engineering"],
        symbol: "A"
    },
    {
        id: "iba",
        name: "IBA Karachi",
        fullName: "Institute of Business Administration",
        city: "Karachi",
        categories: ["computing", "business"],
        symbol: "IBA"
    },
    {
        id: "qau",
        name: "Quaid-i-Azam University",
        fullName: "Quaid-i-Azam University",
        city: "Islamabad",
        categories: ["computing"],
        symbol: "Q"
    },
    {
        id: "bahria",
        name: "Bahria University",
        fullName: "Bahria University",
        city: "Multiple campuses",
        categories: ["computing", "engineering"],
        symbol: "B"
    },
    {
        id: "ned",
        name: "NED University",
        fullName: "NED University of Engineering and Technology",
        city: "Karachi",
        categories: ["computing", "engineering"],
        symbol: "NED"
    },
    {
        id: "mehran",
        name: "Mehran University",
        fullName: "Mehran University of Engineering and Technology",
        city: "Jamshoro",
        categories: ["computing", "engineering"],
        symbol: "MU"
    },
    {
        id: "pieas",
        name: "PIEAS",
        fullName: "Pakistan Institute of Engineering and Applied Sciences",
        city: "Islamabad",
        categories: ["computing", "engineering"],
        symbol: "PIEAS"
    },
    {
        id: "giki",
        name: "GIKI",
        fullName: "Ghulam Ishaq Khan Institute of Engineering Sciences and Technology",
        city: "Topi",
        categories: ["computing", "engineering"],
        symbol: "G"
    }
];

const categoryNames = {
    computing: "Computing",
    engineering: "Engineering",
    business: "Business"
};

const featuredUniversityIds = [
    "nust",
    "lums",
    "fast",
    "uet",
    "pucit",
    "comsats"
];


/* =========================================
   2. ADMISSION FORMULA DATABASE
========================================= */

/*
   These are the formula weights previously entered
   for the project. They have not all been independently
   verified against official admission notices.

   "verified" is shown in the UI as a data-status label.
   It does not claim that the formula is officially verified.
*/


const formulas = {
    nust: {
        "2026": {
            computing: {
                verified: true,
                components: [
                    { key: "matric", label: "Matric / SSC", weight: 10 },
                    { key: "intermediate", label: "Intermediate / HSSC", weight: 15 },
                    { key: "net", label: "NET Score", weight: 75 }
                ]
            },
            engineering: {
                verified: true,
                components: [
                    { key: "matric", label: "Matric / SSC", weight: 10 },
                    { key: "intermediate", label: "Intermediate / HSSC", weight: 15 },
                    { key: "net", label: "NET Score", weight: 75 }
                ]
            }
        }
    },

    fast: {
        "2026": {
            computing: {
                verified: true,
                components: [
                    { key: "matric", label: "Matric / SSC", weight: 10 },
                    { key: "intermediate", label: "Intermediate / HSSC", weight: 40 },
                    { key: "test", label: "Admission Test", weight: 50 }
                ]
            },
            engineering: {
                verified: true,
                components: [
                    { key: "matric", label: "Matric / SSC", weight: 17 },
                    { key: "intermediate", label: "Intermediate / HSSC", weight: 50 },
                    { key: "test", label: "Admission Test", weight: 33 }
                ]
            }
        }
    },

    pucit: {
        "2026": {
            computing: {
                verified: true,
                components: [
                    { key: "matric", label: "Matric / SSC", weight: 25 },
                    { key: "intermediate", label: "Intermediate / HSSC", weight: 50 },
                    { key: "puTest", label: "PU Admission Test", weight: 25 }
                ]
            }
        }
    },

    uet: {
        "2026": {
            computing: {
                verified: true,
                components: [
                    { key: "matric", label: "Matric / SSC", weight: 17 },
                    { key: "intermediate", label: "Intermediate Part-I", weight: 50 },
                    { key: "ecat", label: "ECAT Score", weight: 33 }
                ]
            },
            engineering: {
                verified: true,
                components: [
                    { key: "matric", label: "Matric / SSC", weight: 17 },
                    { key: "intermediate", label: "Intermediate Part-I", weight: 50 },
                    { key: "ecat", label: "ECAT Score", weight: 33 }
                ]
            }
        }
    },

    pieas: {
        "2026": {
            computing: {
                verified: true,
                components: [
                    { key: "matric", label: "SSC Marks", weight: 15 },
                    { key: "intermediate", label: "HSSC Part-I Marks", weight: 25 },
                    { key: "test", label: "Written Test Percentile", weight: 60 }
                ]
            },
            engineering: {
                verified: true,
                components: [
                    { key: "matric", label: "SSC Marks", weight: 15 },
                    { key: "intermediate", label: "HSSC Part-I Marks", weight: 25 },
                    { key: "test", label: "Written Test Percentile", weight: 60 }
                ]
            }
        }
    },

    ned: {
        "2026": {
            computing: {
                verified: true,
                components: [
                    { key: "intermediate", label: "HSC Part-I Marks", weight: 40 },
                    { key: "test", label: "NED Admission Test", weight: 60 }
                ]
            },
            engineering: {
                verified: true,
                components: [
                    { key: "intermediate", label: "HSC Part-I Marks", weight: 40 },
                    { key: "test", label: "NED Admission Test", weight: 60 }
                ]
            }
        }
    },

    itu: {
        "2026": {
            computing: {
                verified: true,
                components: [
                    { key: "matric", label: "Matric Marks", weight: 15 },
                    { key: "intermediate", label: "Intermediate Marks", weight: 35 },
                    { key: "test", label: "Admission Test", weight: 50 }
                ]
            },
            engineering: {
                verified: true,
                components: [
                    { key: "academic", label: "Academic Record Percentage", weight: 50 },
                    { key: "test", label: "Admission Test", weight: 50 }
                ]
            }
        }
    },

    air: {
        "2026": {
            computing: {
                verified: true,
                components: [
                    { key: "matric", label: "Matric Marks", weight: 15 },
                    { key: "intermediate", label: "Intermediate Marks", weight: 35 },
                    { key: "test", label: "Admission Test", weight: 50 }
                ]
            },
            engineering: {
                verified: true,
                components: [
                    { key: "matric", label: "Matric Marks", weight: 10 },
                    { key: "intermediate", label: "Intermediate Marks", weight: 50 },
                    { key: "test", label: "Admission Test", weight: 40 }
                ]
            }
        }
    },

    comsats: {
        "2026": {
            computing: {
                verified: true,
                components: [
                    { key: "matric", label: "Matric Marks", weight: 10 },
                    { key: "intermediate", label: "Intermediate Marks", weight: 40 },
                    { key: "test", label: "NTS NAT Score", weight: 50 }
                ]
            },
            engineering: {
                verified: true,
                components: [
                    { key: "matric", label: "Matric Marks", weight: 10 },
                    { key: "intermediate", label: "Intermediate Marks", weight: 40 },
                    { key: "test", label: "NTS NAT Score", weight: 50 }
                ]
            }
        }
    }
};


/* =========================================
   3. COMMON HELPER FUNCTIONS
========================================= */

function getUniversity(id) {
    return universities.find(university => university.id === id);
}

function getFormula(universityId, session, category) {
    return formulas[universityId]?.[session]?.[category] || null;
}

function getCategoryLabel(category) {
    return categoryNames[category] || category;
}

function getFormulaText(formula) {
    if (!formula || !formula.components) {
        return "No numerical formula added";
    }

    return formula.components
        .map(component => `${component.label}: ${component.weight}%`)
        .join(" + ");
}

function getTotalWeight(formula) {
    return formula.components.reduce((sum, component) => {
        return sum + Number(component.weight);
    }, 0);
}


/* =========================================
   4. SINGLE-PAGE NAVIGATION
========================================= */

const sections = [...document.querySelectorAll(".page-section")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const mainNav = document.getElementById("main-nav");
const menuToggle = document.getElementById("menu-toggle");

function showPage(pageId) {
    const validIds = sections.map(section => section.id);

    if (!validIds.includes(pageId)) {
        pageId = "home";
    }

    sections.forEach(section => {
        section.classList.toggle("is-active", section.id === pageId);
    });

    navLinks.forEach(link => {
        const linkId = link.getAttribute("href").slice(1);
        link.classList.toggle("active", linkId === pageId);
    });

    mainNav.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleHashChange() {
    const pageId = window.location.hash.slice(1) || "home";
    showPage(pageId);
}

window.addEventListener("hashchange", handleHashChange);

menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
        const targetId = link.getAttribute("href").slice(1);

        if (targetId && document.getElementById(targetId)) {
            showPage(targetId);
        }
    });
});

handleHashChange();


/* =========================================
   5. UNIVERSITY CARDS AND FILTERS
========================================= */

const universityGrid = document.getElementById("university-grid");
const featuredGrid = document.getElementById("featured-grid");
const universitySearch = document.getElementById("university-search");
const universityEmpty = document.getElementById("university-empty");

let activeFilter = "all";

function createUniversityCard(university) {
    const card = document.createElement("article");
    card.className = "university-card";

    const symbol = document.createElement("div");
    symbol.className = "university-symbol";
    symbol.textContent = university.symbol;

    const title = document.createElement("h3");
    title.textContent = university.name;

    const description = document.createElement("p");
    description.textContent = `${university.fullName} · ${university.city}`;

    const tags = document.createElement("div");
    tags.className = "category-tags";

    university.categories.forEach(category => {
        const tag = document.createElement("span");
        tag.className = "category-tag";
        tag.textContent = getCategoryLabel(category);
        tags.appendChild(tag);
    });

    const action = document.createElement("a");
    action.className = "card-action";
    action.href = "#calculator";
    action.innerHTML = "<span>Calculate Aggregate</span><span>→</span>";

    action.addEventListener("click", () => {
        document.getElementById("calc-university").value = university.id;
        updateCalculatorCategories();
    });

    card.append(symbol, title, description, tags, action);

    return card;
}

function renderUniversities() {
    const query = universitySearch.value.trim().toLowerCase();

    const filtered = universities.filter(university => {
        const matchesSearch =
            university.name.toLowerCase().includes(query) ||
            university.fullName.toLowerCase().includes(query) ||
            university.city.toLowerCase().includes(query);

        const matchesCategory =
            activeFilter === "all" ||
            university.categories.includes(activeFilter);

        return matchesSearch && matchesCategory;
    });

    universityGrid.replaceChildren();

    filtered.forEach(university => {
        universityGrid.appendChild(createUniversityCard(university));
    });

    universityEmpty.hidden = filtered.length !== 0;
}

function renderFeaturedUniversities() {
    featuredGrid.replaceChildren();

    featuredUniversityIds.forEach(id => {
        const university = getUniversity(id);

        if (!university) return;

        const link = document.createElement("a");
        link.className = "featured-university";
        link.href = "#universities";
        link.textContent = university.name;

        link.addEventListener("click", () => {
            universitySearch.value = university.name;
            activeFilter = "all";
            updateFilterButtons();
            renderUniversities();
        });

        featuredGrid.appendChild(link);
    });
}

function updateFilterButtons() {
    document.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter === activeFilter
        );
    });
}

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        updateFilterButtons();
        renderUniversities();
    });
});

universitySearch.addEventListener("input", renderUniversities);

renderUniversities();
renderFeaturedUniversities();


/* =========================================
   6. CALCULATOR SETUP
========================================= */

const calcUniversity = document.getElementById("calc-university");
const calcCategory = document.getElementById("calc-category");
const calcSession = document.getElementById("calc-session");
const marksFields = document.getElementById("marks-fields");
const calculatorForm = document.getElementById("aggregate-form");
const calculatorMessage = document.getElementById("calculator-message");

const aggregateResult = document.getElementById("aggregate-result");
const aggregateStatus = document.getElementById("aggregate-status");
const aggregateDescription = document.getElementById("aggregate-description");

function populateUniversitySelect() {
    universities.forEach(university => {
        const option = document.createElement("option");
        option.value = university.id;
        option.textContent = university.name;
        calcUniversity.appendChild(option);
    });
}

function updateCalculatorCategories() {
    const university = getUniversity(calcUniversity.value);

    calcCategory.innerHTML = '<option value="">Choose a category</option>';

    if (!university) {
        updateMarksFields();
        return;
    }

    university.categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = getCategoryLabel(category);
        calcCategory.appendChild(option);
    });

    updateMarksFields();
}

function resetResult() {
    aggregateResult.textContent = "—";
    aggregateStatus.textContent = "Enter your marks to calculate";
    aggregateDescription.textContent =
        "Your result will appear here after calculation.";
}

function setCalculatorMessage(message, type = "") {
    calculatorMessage.textContent = message;
    calculatorMessage.className = "form-message";

    if (type) {
        calculatorMessage.classList.add(type);
    }
}

function updateMarksFields() {
    marksFields.replaceChildren();
    resetResult();
    setCalculatorMessage("");

    const universityId = calcUniversity.value;
    const category = calcCategory.value;
    const session = calcSession.value;

    if (!universityId || !category || !session) {
        const help = document.createElement("p");
        help.className = "helper-text";
        help.textContent =
            "Select a university, category, and session to show the required marks fields.";
        marksFields.appendChild(help);
        return;
    }

    const formula = getFormula(universityId, session, category);

    if (!formula || !formula.components || formula.components.length === 0) {
        const help = document.createElement("p");
        help.className = "helper-text";
        help.textContent =
            "A numerical formula has not been added for this selection yet.";
        marksFields.appendChild(help);
        return;
    }

    if (getTotalWeight(formula) !== 100) {
        const warning = document.createElement("p");
        warning.className = "helper-text";
        warning.textContent =
            "This formula's weights do not total 100%. It needs to be checked before calculation.";
        marksFields.appendChild(warning);
        return;
    }

    formula.components.forEach(component => {
        const field = document.createElement("div");
        field.className = "form-field";

        const label = document.createElement("label");
        label.htmlFor = `mark-${component.key}`;
        label.textContent = `${component.label} (${component.weight}%)`;

        const input = document.createElement("input");
        input.type = "number";
        input.id = `mark-${component.key}`;
        input.name = component.key;
        input.min = "0";
        input.max = "100";
        input.step = "any";
        input.required = true;
        input.placeholder = "Percentage from 0 to 100";
        input.dataset.weight = component.weight;
        input.setAttribute("aria-label", component.label);

        field.append(label, input);
        marksFields.appendChild(field);
    });

    const note = document.createElement("p");
    note.className = "helper-text";
    note.textContent =
        "Enter each component as a percentage from 0 to 100. For example, enter 90 for 90%.";
    marksFields.appendChild(note);
}

function calculateAggregate(event) {
    event.preventDefault();

    const university = getUniversity(calcUniversity.value);
    const category = calcCategory.value;
    const session = calcSession.value;

    if (!university || !category || !session) {
        setCalculatorMessage(
            "Please select a university, category, and admission session.",
            "error"
        );
        return;
    }

    const formula = getFormula(university.id, session, category);

    if (!formula || !formula.components || formula.components.length === 0) {
        setCalculatorMessage(
            "A numerical formula is not available for this selection yet.",
            "error"
        );
        return;
    }

    if (getTotalWeight(formula) !== 100) {
        setCalculatorMessage(
            "The formula weights do not total 100%. Please check the formula data.",
            "error"
        );
        return;
    }

    let aggregate = 0;

    for (const component of formula.components) {
        const input = document.getElementById(`mark-${component.key}`);

        if (!input) {
            setCalculatorMessage("Please fill in all required marks fields.", "error");
            return;
        }

        const value = Number(input.value);

        if (
            input.value.trim() === "" ||
            !Number.isFinite(value) ||
            value < 0 ||
            value > 100
        ) {
            setCalculatorMessage(
                `Enter a percentage from 0 to 100 for ${component.label}.`,
                "error"
            );
            input.focus();
            return;
        }

        aggregate += value * (component.weight / 100);
    }

    aggregateResult.textContent = `${aggregate.toFixed(2)}%`;
    aggregateStatus.textContent = "Calculation complete";
    aggregateDescription.textContent =
        `${university.name} · ${getCategoryLabel(category)} · ${session} admission session`;

    setCalculatorMessage(
        "Calculation completed. Check the official admission notice before relying on this estimate.",
        "success"
    );
}

function resetCalculator() {
    calculatorForm.reset();
    marksFields.replaceChildren();

    const help = document.createElement("p");
    help.className = "helper-text";
    help.textContent =
        "Select a university, category, and session to show the required marks fields.";
    marksFields.appendChild(help);

    setCalculatorMessage("");
    resetResult();
}

calcUniversity.addEventListener("change", updateCalculatorCategories);
calcCategory.addEventListener("change", updateMarksFields);
calcSession.addEventListener("change", updateMarksFields);

calculatorForm.addEventListener("submit", calculateAggregate);

document.getElementById("reset-calculator").addEventListener("click", resetCalculator);

populateUniversitySelect();


/* =========================================
   7. FORMULA DATABASE TABLE
========================================= */

const formulaTableBody = document.getElementById("formula-table-body");
const formulaSearch = document.getElementById("formula-search");
const formulaEmpty = document.getElementById("formula-empty");

function getFormulaRows() {
    const rows = [];

    Object.entries(formulas).forEach(([universityId, sessions]) => {
        Object.entries(sessions).forEach(([session, categories]) => {
            Object.entries(categories).forEach(([category, formula]) => {
                const university = getUniversity(universityId);

                if (!university) return;

                rows.push({
                    university: university.name,
                    category: getCategoryLabel(category),
                    session,
                    formula: getFormulaText(formula),
                    verified: formula.verified === true
                });
            });
        });
    });

    return rows;
}

function renderFormulaTable() {
    const query = formulaSearch.value.trim().toLowerCase();

    const rows = getFormulaRows().filter(row => {
        return (
            row.university.toLowerCase().includes(query) ||
            row.category.toLowerCase().includes(query) ||
            row.session.includes(query) ||
            row.formula.toLowerCase().includes(query)
        );
    });

    formulaTableBody.replaceChildren();

    rows.forEach(row => {
        const tr = document.createElement("tr");

        const values = [
            row.university,
            row.category,
            row.session,
            row.formula
        ];

        values.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            tr.appendChild(td);
        });

        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = "formula-status";
        status.textContent = row.verified
            ? "Verified"
            : "Needs verification";

        statusCell.appendChild(status);
        tr.appendChild(statusCell);

        formulaTableBody.appendChild(tr);
    });

    formulaEmpty.hidden = rows.length !== 0;
}

formulaSearch.addEventListener("input", renderFormulaTable);
renderFormulaTable();


/* =========================================
   8. DEMO SIGN-IN AND SIGN-UP FORMS
========================================= */

/*
   These forms do not create real accounts.
   They do not store passwords or send data anywhere.
   Firebase can be connected later if desired.
*/

const signinForm = document.getElementById("signin-form");
const signupForm = document.getElementById("signup-form");

signinForm.addEventListener("submit", event => {
    event.preventDefault();

    const message = document.getElementById("signin-message");
    message.textContent =
        "This is a front-end demo. Real account sign-in has not been connected.";
    message.className = "form-message";
});

signupForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("signup-name").value.trim();
    const password = document.getElementById("signup-password").value;
    const confirm = document.getElementById("signup-confirm").value;
    const message = document.getElementById("signup-message");

    if (name.length < 3) {
        message.textContent = "Please enter your full name.";
        message.className = "form-message error";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must be at least 8 characters.";
        message.className = "form-message error";
        return;
    }

    if (password !== confirm) {
        message.textContent = "Passwords do not match.";
        message.className = "form-message error";
        return;
    }

    message.textContent =
        "The form is working, but account creation is not connected yet. No account or password was saved.";
    message.className = "form-message success";
});

const universityGuidance = {
    lums: {
        title: "Your LUMS Journey Starts Here!",
        intro:
            "LUMS is a competitive university. Build a strong academic profile, prepare consistently, and give your application your best effort.",

        sections: [
            {
                title: "Preparing for LCAT",
                points: [
                    "Strengthen your Mathematics and English skills.",
                    "Practise quantitative and verbal reasoning.",
                    "Develop your reading comprehension skills.",
                    "Follow a consistent preparation schedule.",
                    "Review your mistakes and work on weak areas."
                ]
            },
            {
                title: "Applying Through SAT",
                points: [
                    "Aim for a strong SAT score.",
                    "A score of 1400+ can be a personal preparation target, not an official admission cutoff or guarantee.",
                    "Practise both SAT Mathematics and Reading and Writing.",
                    "Make a preparation plan and monitor your progress."
                ]
            },
            {
                title: "Build a Strong Application",
                points: [
                    "Explore activities related to your interests.",
                    "Take responsibility and contribute to your community.",
                    "Prepare thoughtful application essays.",
                    "Check the latest LUMS admission requirements.",
                    "Submit all required documents before the deadline."
                ]
            }
        ],

        endingTitle: "Your Future Starts With Preparation!",
        ending:
            "Work hard, stay consistent, and believe in your preparation. Your effort today can open doors to tomorrow's opportunities!",

        website: "https://lums.edu.pk",
        button: "Visit Official LUMS Website"
    },

    iba: {
        title: "Your IBA Journey Starts Here!",
        intro:
            "Getting into a competitive university requires preparation, confidence, and a strong application. Start preparing early and give yourself the best opportunity.",

        sections: [
            {
                title: "Prepare for the Admission Assessment",
                points: [
                    "Strengthen your Mathematics and English fundamentals.",
                    "Practise analytical and problem-solving questions.",
                    "Improve your reading and comprehension skills.",
                    "Manage your time while practising questions.",
                    "Check the official admission test format for your chosen program."
                ]
            },
            {
                title: "Build a Strong Application",
                points: [
                    "Maintain a strong academic record.",
                    "Check the eligibility criteria for your selected program.",
                    "Prepare all required documents carefully.",
                    "Keep track of application dates and deadlines.",
                    "Prepare for any interview or additional assessment, if required."
                ]
            },
            {
                title: "Stay Focused on Your Goal",
                points: [
                    "Set a realistic daily preparation target.",
                    "Practise regularly instead of studying only at the last moment.",
                    "Learn from your mistakes and improve your weak areas.",
                    "Keep checking the official IBA admission updates."
                ]
            }
        ],

        endingTitle: "Believe in Yourself and Keep Moving!",
        ending:
            "Every successful journey begins with a decision to try. Stay focused, prepare well, and take the next step toward your future!",

        website: "https://www.iba.edu.pk",
        button: "Visit Official IBA Website"
    }
};


function showUniversityGuidance(university) {
    const data = universityGuidance[university];

    if (!data) return;

    const content = document.getElementById("guidanceContent");

    content.innerHTML = `
        <h2 class="guidance-heading">${data.title}</h2>

        <p class="guidance-intro">${data.intro}</p>

        ${data.sections.map(section => `
            <div class="guidance-box">
                <h3>${section.title}</h3>
                <ul>
                    ${section.points.map(point => `
                        <li>${point}</li>
                    `).join("")}
                </ul>
            </div>
        `).join("")}

        <div class="guidance-ending">
            <h3>${data.endingTitle}</h3>
            <p>${data.ending}</p>

            <a
                href="${data.website}"
                target="_blank"
                rel="noopener noreferrer"
                class="guidance-website-btn"
            >
                ${data.button}
            </a>
        </div>

        <p class="guidance-note">
            Admission requirements and selection criteria may change.
            Always confirm the latest details on the official university website.
        </p>
    `;

    const modal = document.getElementById("guidanceModal");
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
}


function closeGuidance() {
    const modal = document.getElementById("guidanceModal");

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
}


// Close popup using the Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeGuidance();
    }
});
