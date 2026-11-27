// ==========================================
// BRIDGEWORKS AI
// Main JavaScript Application
// ==========================================


// ==========================================
// 1. SKILLS PASSPORT AND OPPORTUNITY DATA
// ==========================================

const passportForm = document.getElementById("passport-form");
const formMessage = document.getElementById("form-message");
const opportunityList = document.getElementById("opportunity-list");

const opportunities = [
    {
        title: "Project Assistant",
        skills: [
            "communication",
            "organisation",
            "teamwork",
            "management"
        ]
    },
    {
        title: "Junior Data Analyst",
        skills: [
            "excel",
            "data analysis",
            "problem-solving",
            "programming"
        ]
    },
    {
        title: "Education Support Officer",
        skills: [
            "teaching",
            "communication",
            "mentoring",
            "training"
        ]
    }
];


// ==========================================
// 2. SAVE AND LOAD USER PROFILE
// ==========================================

function saveProfile(profile) {
    try {
        localStorage.setItem(
            "bridgeworksProfile",
            JSON.stringify(profile)
        );
        return true;
    } catch (error) {
        console.error("Could not save profile:", error);
        return false;
    }
}


function loadProfile() {
    try {
        const savedProfile = localStorage.getItem(
            "bridgeworksProfile"
        );

        return savedProfile ? JSON.parse(savedProfile) : null;
    } catch (error) {
        console.error("Could not load profile:", error);
        return null;
    }
}


// ==========================================
// 3. DISPLAY SAVED SKILLS PASSPORT
// ==========================================

function displayProfile(profile) {
    if (!passportForm) return;

    let profileCard = document.getElementById("saved-profile");

    if (!profileCard) {
        profileCard = document.createElement("div");
        profileCard.id = "saved-profile";
        profileCard.className = "info-card";

        passportForm.insertAdjacentElement(
            "afterend",
            profileCard
        );
    }

    profileCard.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "Your Saved Skills Passport";

    const name = document.createElement("p");
    name.textContent = "Name: " + (profile.name || "");

    const email = document.createElement("p");
    email.textContent = "Email: " + (profile.email || "Not provided");

    const phone = document.createElement("p");
    phone.textContent = "Phone: " + (profile.phone || "Not provided");

    const profession = document.createElement("p");
    profession.textContent = "Profession: " + (profile.profession || "");

    const education = document.createElement("p");
    education.textContent = "Education: " + (profile.education || "");

    const skills = document.createElement("p");
    skills.textContent = "Skills: " + (profile.skills || "");

    const experience = document.createElement("p");
    experience.textContent = "Experience: " + (profile.experience || "");

    profileCard.append(
        heading,
        name,
        email,
        phone,
        profession,
        education,
        skills,
        experience
    );
}

// ==========================================
// 4. IMPROVED OPPORTUNITY MATCHING ENGINE
// ==========================================

function calculateMatch(userSkills, requiredSkills) {

    const userSkillList = userSkills.map(skill =>
        skill.trim().toLowerCase()
    );

    const requiredSkillList = requiredSkills.map(skill =>
        skill.trim().toLowerCase()
    );

    const matchedSkills = requiredSkillList.filter(skill =>
        userSkillList.includes(skill)
    );

    const missingSkills = requiredSkillList.filter(skill =>
        !userSkillList.includes(skill)
    );

    const score = requiredSkillList.length === 0
        ? 0
        : Math.round(
            (matchedSkills.length / requiredSkillList.length) * 100
        );

    return {
        score,
        matchedSkills,
        missingSkills
    };
}


// ==========================================
// 5. DISPLAY OPPORTUNITY MATCHES
// ==========================================

function showMatches(userSkills) {

    if (!opportunityList) return;

    opportunityList.innerHTML = "";

    opportunities.forEach(opportunity => {

        const result = calculateMatch(
            userSkills,
            opportunity.skills
        );

        const card = document.createElement("div");
        card.className = "opportunity-card";

        const title = document.createElement("h3");
        title.textContent = opportunity.title;

        const score = document.createElement("h4");
        score.textContent = result.score + "% Skills Match";

        const matched = document.createElement("p");
        matched.textContent =
            "Matching skills: " +
            (result.matchedSkills.length
                ? result.matchedSkills.join(", ")
                : "No matching skills yet");

        const missing = document.createElement("p");
        missing.textContent =
            "Skills to develop: " +
            (result.missingSkills.length
                ? result.missingSkills.join(", ")
                : "You have all the listed required skills!");

        const advice = document.createElement("p");

        if (result.score >= 75) {
            advice.textContent =
                "Recommendation: Strong match. Consider applying!";
        } else if (result.score >= 40) {
            advice.textContent =
                "Recommendation: Good potential. Develop the missing skills.";
        } else {
            advice.textContent =
                "Recommendation: Build more relevant skills for this role.";
        }

        card.append(
            title,
            score,
            matched,
            missing,
            advice
        );

        opportunityList.appendChild(card);
    });

    const disclaimer = document.createElement("p");
    disclaimer.textContent =
        "These are prototype matching estimates, not hiring decisions.";

    opportunityList.appendChild(disclaimer);
}


// ==========================================
// 6. CAREER SKILLS ANALYSIS
// ==========================================

function analyzeSkills(userSkills) {

    const skillGroups = [
        {
            role: "Project Management",
            required: [
                "communication",
                "teamwork",
                "management",
                "organisation"
            ]
        },
        {
            role: "Data Analysis",
            required: [
                "excel",
                "data analysis",
                "problem-solving",
                "programming"
            ]
        },
        {
            role: "Education Support",
            required: [
                "teaching",
                "communication",
                "mentoring",
                "training"
            ]
        }
    ];

    const normalizedSkills = userSkills.map(skill =>
        skill.trim().toLowerCase()
    );

    return skillGroups.map(group => {

        const matched = group.required.filter(skill =>
            normalizedSkills.includes(skill)
        );

        const missing = group.required.filter(skill =>
            !normalizedSkills.includes(skill)
        );

        return {
            role: group.role,
            matched,
            missing
        };
    });
}


function displaySkillAnalysis(userSkills) {

    const analysis = analyzeSkills(userSkills);

    let analysisSection = document.getElementById(
        "skill-analysis"
    );

    if (!analysisSection) {
        analysisSection = document.createElement("section");
        analysisSection.id = "skill-analysis";
        analysisSection.className = "section";

        passportForm.insertAdjacentElement(
            "afterend",
            analysisSection
        );
    }

    analysisSection.replaceChildren();

    const heading = document.createElement("h2");
    heading.textContent = "Your Career Skills Analysis";

    const introduction = document.createElement("p");
    introduction.textContent =
        "Explore your strengths and skills you could develop.";

    analysisSection.append(heading, introduction);

    analysis.forEach(item => {

        const card = document.createElement("div");
        card.className = "info-card";

        const role = document.createElement("h3");
        role.textContent = item.role;

        const matched = document.createElement("p");
        matched.textContent =
            "Your matching skills: " +
            (item.matched.length
                ? item.matched.join(", ")
                : "No matches yet");

        const missing = document.createElement("p");
        missing.textContent =
            "Skills to develop: " +
            (item.missing.length
                ? item.missing.join(", ")
                : "No missing skills in this sample!");

        card.append(role, matched, missing);
        analysisSection.appendChild(card);
    });
}


// ==========================================
// 7. SKILLS PASSPORT FORM SUBMISSION
// ==========================================

if (passportForm) {

    passportForm.addEventListener("submit", function(event) {

        event.preventDefault();

        
const profile = {
    name: document.getElementById("full-name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    profession: document.getElementById("profession").value.trim(),
    education: document.getElementById("education").value.trim(),
    skills: document.getElementById("skills").value.trim(),
    experience: document.getElementById("experience").value.trim()
};


        if (
            !profile.name ||
            !profile.profession ||
            !profile.skills
        ) {
            formMessage.textContent =
                "Please enter your name, profession and skills.";

            return;
        }

        const saved = saveProfile(profile);

        if (!saved) {
            formMessage.textContent =
                "Your profile could not be saved. Please try again.";

            return;
        }

        formMessage.textContent =
            "Your Skills Passport has been saved successfully!";

        displayProfile(profile);

        const userSkills = profile.skills
            .split(",")
            .map(skill => skill.trim())
            .filter(Boolean);

        showMatches(userSkills);

        displaySkillAnalysis(userSkills);
    });
}


// ==========================================
// 8. RESTORE SAVED PROFILE WHEN PAGE OPENS
// ==========================================

document.addEventListener("DOMContentLoaded", function() {

    const profile = loadProfile();

    if (profile) {

       const nameField = document.getElementById("full-name");
const emailField = document.getElementById("email");
const phoneField = document.getElementById("phone");
const professionField = document.getElementById("profession");
const educationField = document.getElementById("education");
const skillsField = document.getElementById("skills");
const experienceField = document.getElementById("experience");

if (nameField) nameField.value = profile.name || "";
if (emailField) emailField.value = profile.email || "";
if (phoneField) phoneField.value = profile.phone || "";
if (professionField) professionField.value = profile.profession || "";
if (educationField) educationField.value = profile.education || "";
if (skillsField) skillsField.value = profile.skills || "";
if (experienceField) experienceField.value = profile.experience || "";
        displayProfile(profile);

        const userSkills = (profile.skills || "")
            .split(",")
            .map(skill => skill.trim())
            .filter(Boolean);

        showMatches(userSkills);

        displaySkillAnalysis(userSkills);
    }
});


// ==========================================
// 9. CREDENTIAL AND SKILLS NAVIGATOR
// ==========================================

const credentialForm = document.getElementById(
    "credential-form"
);

if (credentialForm) {

    credentialForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const qualification = document.getElementById(
            "qualification"
        ).value.trim();

        const qualificationCountry = document.getElementById(
            "qualification-country"
        ).value.trim();

        const targetCountry = document.getElementById(
            "target-country"
        ).value.trim();

        const evidence = document.getElementById(
            "credential-evidence"
        ).value.trim();

        const results = document.getElementById(
            "credential-results"
        );

        results.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent = "Your Credential Action Plan";

        const summary = document.createElement("p");
        summary.textContent =
            "Qualification: " + qualification +
            ". Issuing country: " + qualificationCountry +
            ". Target country: " + targetCountry + ".";

        const steps = [
            "Collect your certificates and academic transcripts.",
            "Check whether certified translations are required.",
            "Prepare references, work samples and other supporting evidence.",
            "Research the official qualification recognition authority in your target country.",
            "Check whether additional training or professional registration is required."
        ];

        const list = document.createElement("ol");

        steps.forEach(step => {
            const item = document.createElement("li");
            item.textContent = step;
            list.appendChild(item);
        });

        const evidenceNote = document.createElement("p");
        evidenceNote.textContent =
            "Evidence you listed: " +
            (evidence || "No evidence details supplied.");

        const disclaimer = document.createElement("p");
        disclaimer.textContent =
            "This is general preparation guidance, not official qualification recognition or legal advice. Confirm requirements with the relevant authority.";

        results.append(
            heading,
            summary,
            list,
            evidenceNote,
            disclaimer
        );
    });
}


// ==========================================
// 10. WORKREADY NAVIGATOR
// ==========================================

const workreadyForm = document.getElementById(
    "workready-form"
);

if (workreadyForm) {

    workreadyForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const country = document.getElementById(
            "work-country"
        ).value.trim();

        const profession = document.getElementById(
            "work-profession"
        ).value.trim();

        const status = document.getElementById(
            "work-status"
        ).value;

        const results = document.getElementById(
            "workready-results"
        );

        results.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent = "Your WorkReady Preparation Plan";

        const summary = document.createElement("p");
        summary.textContent =
            "Target country: " + country +
            ". Profession: " + profession +
            ". Work authorisation status: " + status + ".";

        const steps = [
            "Check official government immigration and work authorisation requirements.",
            "Prepare your professional CV and work references.",
            "Collect certificates and evidence of your professional experience.",
            "Research employers and relevant job opportunities.",
            "Check whether your profession requires licensing or registration.",
            "Prepare a realistic job-search and relocation budget.",
            "Explore professional networks, mentors and career support organisations."
        ];

        const list = document.createElement("ol");

        steps.forEach(step => {
            const item = document.createElement("li");
            item.textContent = step;
            list.appendChild(item);
        });

        const disclaimer = document.createElement("p");
        disclaimer.textContent =
            "This checklist does not determine your legal right to work. Always verify requirements with official authorities.";

        results.append(
            heading,
            summary,
            list,
            disclaimer
        );
    });
}


// ==========================================
// 11. MENTORCONNECT
// ==========================================

const mentorForm = document.getElementById(
    "mentor-form"
);

const mentors = [
    {
        name: "Sarah",
        profession: "Technology Mentor",
        goal: "Technical skills development",
        description:
            "Sarah is a sample technology mentor who can demonstrate technical career guidance."
    },
    {
        name: "David",
        profession: "Career Mentor",
        goal: "Career guidance",
        description:
            "David is a sample career mentor who demonstrates professional career guidance."
    },
    {
        name: "Grace",
        profession: "Business Mentor",
        goal: "Business and entrepreneurship",
        description:
            "Grace is a sample business mentor who demonstrates entrepreneurship support."
    }
];

if (mentorForm) {

    mentorForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const profession = document.getElementById(
            "mentor-profession"
        ).value.trim();

        const goal = document.getElementById(
            "mentor-goal"
        ).value;

        const results = document.getElementById(
            "mentor-results"
        );

        results.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent = "Your MentorConnect Results";

        const summary = document.createElement("p");
        summary.textContent =
            "Your profession: " + profession +
            ". Your support goal: " + goal + ".";

        results.append(heading, summary);

        const matchingMentors = mentors.filter(mentor =>
            mentor.goal === goal
        );

        if (matchingMentors.length > 0) {

            matchingMentors.forEach(mentor => {

                const card = document.createElement("div");
                card.className = "info-card";

                const name = document.createElement("h3");
                name.textContent = mentor.name;

                const mentorProfession = document.createElement("p");
                mentorProfession.textContent = mentor.profession;

                const description = document.createElement("p");
                description.textContent = mentor.description;

                card.append(
                    name,
                    mentorProfession,
                    description
                );

                results.appendChild(card);
            });

        } else {

            const message = document.createElement("p");
            message.textContent =
                "No sample mentor currently matches this support goal. Try another goal.";

            results.appendChild(message);
        }

        const note = document.createElement("p");
        note.textContent =
            "These are demonstration mentor profiles. Real mentor registration and connections are not yet available.";

        results.appendChild(note);
    });
}


// ==========================================
// 12. PROFESSIONAL CV GENERATOR
// ==========================================

const generateCVButton = document.getElementById("generate-cv");
const cvOutput = document.getElementById("cv-output");
const cvMessage = document.getElementById("cv-message");
const printCVButton = document.getElementById("print-cv");

if (generateCVButton) {

    generateCVButton.addEventListener("click", function() {

        const profile = loadProfile();

        if (!profile) {
            cvMessage.textContent =
                "Please create and save your Skills Passport first.";
            return;
        }

        cvOutput.innerHTML = "";

        const cv = document.createElement("div");
        cv.className = "professional-cv";
        cv.id = "professional-cv";

        const name = document.createElement("h1");
        name.textContent = profile.name;

        const profession = document.createElement("h2");
        profession.textContent = profile.profession;

        const contactNote = document.createElement("p");

const contactDetails = [
    profile.email,
    profile.phone
].filter(Boolean).join(" | ");

contactNote.textContent =
    contactDetails || "Contact details not provided.";
        const summaryHeading = document.createElement("h3");
        summaryHeading.textContent = "Professional Summary";

        const summary = document.createElement("p");
        summary.textContent =
            profile.name + " is a professional in " +
            profile.profession +
            " with educational qualifications and experience. " +
            "Their background includes " +
            profile.experience + ".";

        const educationHeading = document.createElement("h3");
        educationHeading.textContent = "Education";

        const education = document.createElement("p");
        education.textContent = profile.education ||
            "Education details not provided.";

        const skillsHeading = document.createElement("h3");
        skillsHeading.textContent = "Professional Skills";

        const skillsList = document.createElement("ul");

        const skills = profile.skills
            .split(",")
            .map(skill => skill.trim())
            .filter(Boolean);

        skills.forEach(skill => {
            const item = document.createElement("li");
            item.textContent = skill;
            skillsList.appendChild(item);
        });

        const experienceHeading = document.createElement("h3");
        experienceHeading.textContent = "Work Experience";

        const experience = document.createElement("p");
        experience.textContent = profile.experience ||
            "Experience details not provided.";

        const footer = document.createElement("p");
        footer.textContent =
            "Created using BridgeWorks AI Professional CV Generator.";

        cv.append(
            name,
            profession,
            contactNote,
            summaryHeading,
            summary,
            educationHeading,
            education,
            skillsHeading,
            skillsList,
            experienceHeading,
            experience,
            footer
        );

        cvOutput.appendChild(cv);

        cvMessage.textContent =
            "Your professional CV has been generated successfully!";

        printCVButton.style.display = "inline-block";
    });
}


// ==========================================
// 13. PRINT OR SAVE CV AS PDF
// ==========================================

if (printCVButton) {

    printCVButton.addEventListener("click", function() {

        const cv = document.getElementById("professional-cv");

        if (!cv) {
            cvMessage.textContent =
                "Please generate your CV first.";
            return;
        }

        const printWindow = window.open("", "_blank");

        if (!printWindow) {
            cvMessage.textContent =
                "Please allow pop-ups in your browser to print your CV.";
            return;
        }

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Professional CV</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        margin: 40px;
                        color: #222;
                        line-height: 1.6;
                    }

                    h1 {
                        color: #12304a;
                        font-size: 30px;
                    }

                    h2 {
                        color: #168b82;
                    }

                    h3 {
                        color: #12304a;
                        border-bottom: 1px solid #ccc;
                        padding-bottom: 5px;
                    }

                    @media print {
                        body {
                            margin: 20px;
                        }
                    }
                </style>
            </head>
            <body>
                ${cv.outerHTML}
                <script>
                    window.onload = function() {
                        window.print();
                    };
                <\/script>
            </body>
            </html>
        `);

        printWindow.document.close();
    });
}

// ==========================================
// END OF BRIDGEWORKS AI APPLICATION
// ==========================================
