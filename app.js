
/* =====================================
   BRIDGEWORKS AI
   JavaScript Functionality
===================================== */

// 1. Get the Skills Passport form
const passportForm = document.getElementById("passport-form");
const formMessage = document.getElementById("form-message");

// 2. Get the opportunity section
const opportunityList = document.getElementById("opportunity-list");

// 3. Define demonstration opportunities
const opportunities = [
    {
        title: "Project Assistant",
        skills: ["communication", "organisation", "teamwork", "management"]
    },
    {
        title: "Junior Data Analyst",
        skills: ["excel", "data analysis", "problem-solving", "programming"]
    },
    {
        title: "Education Support Officer",
        skills: ["teaching", "communication", "mentoring", "training"]
    }
];

// 4. Save the profile in the browser
function saveProfile(profile) {
    try {
        localStorage.setItem(
            "bridgeworksProfile",
            JSON.stringify(profile)
        );

        return true;
    } catch (error) {
        console.error("Could not save the profile:", error);
        return false;
    }
}

// 5. Load a previously saved profile
function loadProfile() {
    try {
        const savedProfile = localStorage.getItem("bridgeworksProfile");

        return savedProfile ? JSON.parse(savedProfile) : null;
    } catch (error) {
        console.error("Could not load the saved profile:", error);
        return null;
    }
}

// 6. Display a profile summary
function displayProfile(profile) {
    let summary = document.getElementById("saved-profile");

    if (!summary) {
        summary = document.createElement("div");
        summary.id = "saved-profile";
        summary.className = "info-card";

        passportForm.insertAdjacentElement("afterend", summary);
    }

    // Use textContent to safely display user-provided information.
    summary.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "Your Saved Skills Passport";

    const name = document.createElement("p");
    name.textContent = "Name: " + profile.name;

    const profession = document.createElement("p");
    profession.textContent = "Professional field: " + profile.profession;

    const skills = document.createElement("p");
    skills.textContent = "Skills: " + profile.skills;

    summary.append(heading, name, profession, skills);
}

// 7. Calculate a simple demonstration match score
function calculateMatch(userSkills, requiredSkills) {
    const matchedSkills = requiredSkills.filter(skill =>
        userSkills.includes(skill)
    );

    const score = Math.round(
        (matchedSkills.length / requiredSkills.length) * 100
    );

    return {
        score,
        matchedSkills
    };

function analyzeSkills(userSkills) {
    const skillGroups = [
        {
            role: "Project Management",
            skills: ["communication", "teamwork", "management", "planning", "organisation"]
        },
        {
            role: "Data Analysis",
            skills: ["excel", "data analysis", "problem-solving", "programming", "statistics"]
        },
        {
            role: "Education Support",
            skills: ["teaching", "communication", "mentoring", "training", "organisation"]
        }
    ];

    const cleanedSkills = userSkills.map(skill =>
        skill.trim().toLowerCase()
    ).filter(skill => skill !== "");

    const results = skillGroups.map(group => {
        const matched = group.skills.filter(skill =>
            cleanedSkills.some(userSkill =>
                userSkill.includes(skill) || skill.includes(userSkill)
            )
        );

        const missing = group.skills.filter(skill =>
            !matched.includes(skill)
        );

        return {
            role: group.role,
            matched: matched,
            missing: missing
        };
    });

    return results;
}

}
function displaySkillAnalysis(userSkills) {
    const results = analyzeSkills(userSkills);

    let section = document.getElementById("skill-analysis");

    if (!section) {
        section = document.createElement("section");
        section.id = "skill-analysis";
        section.className = "info-card";

        const form = document.getElementById("passport-form");
        form.insertAdjacentElement("afterend", section);
    }

    section.innerHTML = "<h3>Your Career Skills Analysis</h3>";

    results.forEach(result => {
        const roleCard = document.createElement("div");
        roleCard.className = "pathway-item";

        const heading = document.createElement("h4");
        heading.textContent = result.role;

        const matched = document.createElement("p");
        matched.textContent = "Matching skills: " +
            (result.matched.length ? result.matched.join(", ") : "None identified yet");

        const missing = document.createElement("p");
        missing.textContent = "Skills to develop: " +
            (result.missing.length ? result.missing.join(", ") : "No gaps identified in this demo");

        roleCard.append(heading, matched, missing);
        section.appendChild(roleCard);
    });
}
// 8. Show matching opportunities
function showMatches(userSkills) {
    displaySkillAnalysis(userSkills);
    opportunityList.replaceChildren();

    opportunities.forEach(opportunity => {
        const result = calculateMatch(
            userSkills,
            opportunity.skills
        );

        const card = document.createElement("article");
        card.className = "opportunity-card";

        const label = document.createElement("p");
        label.className = "eyebrow";
        label.textContent = "DEMO MATCH";

        const heading = document.createElement("h3");
        heading.textContent = opportunity.title;

        const score = document.createElement("p");
        score.textContent = "Skills match: " + result.score + "%";

        const matched = document.createElement("p");
        matched.textContent = result.matchedSkills.length
            ? "Matching skills: " + result.matchedSkills.join(", ")
            : "No matching skills found yet.";

        const note = document.createElement("p");
        note.textContent =
            "Demonstration score only. This is not a hiring decision.";

        card.append(label, heading, score, matched, note);
        opportunityList.appendChild(card);
    });
}

// 9. Handle Skills Passport submission
passportForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const profile = {
        name: document.getElementById("full-name").value.trim(),
        profession: document.getElementById("profession").value.trim(),
        education: document.getElementById("education").value.trim(),
        skills: document.getElementById("skills").value.trim(),
        experience: document.getElementById("experience").value.trim()
    };

    if (!profile.name || !profile.profession || !profile.skills) {
        formMessage.textContent =
            "Please complete your name, professional field and skills.";

        return;
    }

    const saved = saveProfile(profile);

    if (!saved) {
        formMessage.textContent =
            "Your profile could not be saved. Check your browser settings.";

        return;
    }

    formMessage.textContent =
        "Success! Your Skills Passport has been saved in this browser.";

    displayProfile(profile);

    // Convert the user's skills into searchable keywords.
    const userSkills = profile.skills
        .toLowerCase()
        .split(",")
        .map(skill => skill.trim())
        .filter(Boolean);

    showMatches(userSkills);
});

// 10. Restore the saved profile when the page opens
document.addEventListener("DOMContentLoaded", function() {
    const savedProfile = loadProfile();

    if (savedProfile) {
        document.getElementById("full-name").value =
            savedProfile.name || "";

        document.getElementById("profession").value =
            savedProfile.profession || "";

        document.getElementById("education").value =
            savedProfile.education || "";

        document.getElementById("skills").value =
            savedProfile.skills || "";

        document.getElementById("experience").value =
            savedProfile.experience || "";

        displayProfile(savedProfile);

        const userSkills = (savedProfile.skills || "")
            .toLowerCase()
            .split(",")
            .map(skill => skill.trim())
            .filter(Boolean);

        if (userSkills.length > 0) {
            showMatches(userSkills);
        }

        formMessage.textContent =
            "Your previously saved Skills Passport has been restored.";
    }
});
const credentialForm = document.getElementById("credential-form");
const credentialResults = document.getElementById("credential-results");

if (credentialForm) {
    credentialForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const qualification =
            document.getElementById("qualification").value.trim();

        const issuingCountry =
            document.getElementById("qualification-country").value.trim();

        const targetCountry =
            document.getElementById("target-country").value.trim();

        const evidence =
            document.getElementById("credential-evidence").value.trim();

        if (!qualification || !issuingCountry || !targetCountry) {
            credentialResults.textContent =
                "Please complete all required fields.";
            return;
        }

        credentialResults.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent = "Your Credential Action Plan";

        const details = document.createElement("p");
        details.textContent =
            "Qualification: " + qualification +
            ". Issued in: " + issuingCountry +
            ". Target country: " + targetCountry + ".";

        const evidenceHeading = document.createElement("h4");
        evidenceHeading.textContent = "Suggested next steps";

        const steps = [
            "Collect your certificates and academic transcripts.",
            "Prepare certified translations if required.",
            "Gather employment references and examples of your work.",
            "Research the official qualification recognition authority in " +
                targetCountry + ".",
            "Check whether additional training or professional registration is required."
        ];

        const list = document.createElement("ul");

        steps.forEach(function(step) {
            const item = document.createElement("li");
            item.textContent = step;
            list.appendChild(item);
        });

        const evidenceNote = document.createElement("p");
        evidenceNote.textContent = evidence
            ? "Evidence you listed: " + evidence
            : "You have not listed supporting evidence yet.";

        const disclaimer = document.createElement("p");
        disclaimer.textContent =
            "Important: This is general guidance, not official qualification " +
            "recognition or legal advice. Confirm requirements with the relevant " +
            "authority in your target country.";

        credentialResults.append(
            heading,
            details,
            evidenceHeading,
            list,
            evidenceNote,
            disclaimer
        );
    });
}


const workreadyForm = document.getElementById("workready-form");
const workreadyResults = document.getElementById("workready-results");

if (workreadyForm) {
    workreadyForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const country = document.getElementById("work-country").value.trim();
        const profession = document.getElementById("work-profession").value.trim();
        const status = document.getElementById("work-status").value;

        if (!country || !profession || !status) {
            workreadyResults.textContent =
                "Please complete all required fields.";
            return;
        }

        workreadyResults.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent = "Your Work-Readiness Plan";

        const details = document.createElement("p");
        details.textContent =
            "Target country: " + country +
            ". Profession: " + profession +
            ". Work authorisation status: " + status + ".";

        const tasks = [
            "Check your work authorisation requirements with the official government immigration authority.",
            "Prepare your CV and professional references.",
            "Collect your education certificates and relevant work evidence.",
            "Research employers and job opportunities in your profession.",
            "Check whether your profession requires registration or a licence.",
            "Prepare a basic budget for transport, accommodation and job applications.",
            "Connect with professional networks and mentors."
        ];

        const taskHeading = document.createElement("h4");
        taskHeading.textContent = "Your preparation checklist";

        const list = document.createElement("ul");

        tasks.forEach(function(task) {
            const item = document.createElement("li");
            item.textContent = task;
            list.appendChild(item);
        });

        const disclaimer = document.createElement("p");
        disclaimer.textContent =
            "Important: This checklist provides general preparation guidance. " +
            "It does not determine your legal right to work. Verify requirements " +
            "with official authorities in your target country.";

        workreadyResults.append(
            heading,
            details,
            taskHeading,
            list,
            disclaimer
        );
    });
}

const mentorForm = document.getElementById("mentor-form");
const mentorResults = document.getElementById("mentor-results");

if (mentorForm) {
    mentorForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const profession =
            document.getElementById("mentor-profession").value.trim();

        const goal =
            document.getElementById("mentor-goal").value;

        const mentors = [
            {
                name: "Sarah",
                field: "Technology",
                support: "Technical skills development"
            },
            {
                name: "David",
                field: "Career Development",
                support: "Career guidance"
            },
            {
                name: "Grace",
                field: "Business",
                support: "Business and entrepreneurship"
            }
        ];

        const matches = mentors.filter(function(mentor) {
            return mentor.support === goal;
        });

        mentorResults.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent = "Your Mentor Suggestions";

        const introduction = document.createElement("p");
        introduction.textContent =
            "Your professional field: " + profession +
            ". Your support goal: " + goal + ".";

        mentorResults.append(heading, introduction);

        if (matches.length > 0) {
            matches.forEach(function(mentor) {
                const card = document.createElement("div");
                card.className = "info-card";

                const name = document.createElement("h4");
                name.textContent = mentor.name + " — " + mentor.field;

                const support = document.createElement("p");
                support.textContent =
                    "Specialisation: " + mentor.support;

                const note = document.createElement("p");
                note.textContent =
                    "Sample mentor profile. A real mentorship connection " +
                    "is not yet available.";

                card.append(name, support, note);
                mentorResults.appendChild(card);
            });
        } else {
            const message = document.createElement("p");
            message.textContent =
                "No exact sample mentor match was found. Try another support goal.";
            mentorResults.appendChild(message);
        }
    });
}
