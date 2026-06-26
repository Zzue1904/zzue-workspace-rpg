// =========================
// PLAYER DATA
// =========================

let player = {

    name: "Megan",

    level: 1,

    currentXP: 250,

    nextLevelXP: 1000

};

const savedPlayer =
localStorage.getItem(
    "player"
);

if(savedPlayer){

    player =
    JSON.parse(
        savedPlayer
    );

}

// =========================
// QUESTS DATA
// =========================

let quests = [
    {
        title: "Finish Portfolio Website",
        xp: 1000,
        status: "In Progress"
    },

    {
        title: "Upload Projects to GitHub",
        xp: 500,
        status: "In Progress"
    },

    {
        title: "Create LinkedIn Profile",
        xp: 300,
        status: "Completed"
    },

    {
        title: "Complete JavaScript Course",
        xp: 750,
        status: "In Progress"
    }
];

const savedQuests =
localStorage.getItem(
    "quests"
);

if(savedQuests){

    quests =
    JSON.parse(
        savedQuests
    );

}



// =========================
// ACHIEVEMENTS DATA
// =========================

let achievements = [
    {
        icon: "🌎",
        title: "Living in Japan",
        description: "Built a life abroad and adapted to a new culture."
    },

    {
        icon: "🗾",
        title: "Tokyo Tour Guide",
        description: "Guided international visitors across Tokyo."
    },

    {
        icon: "🌐",
        title: "Trilingual Communicator",
        description: "Spanish, English and Japanese."
    },

    {
        icon: "💻",
        title: "First Interactive Website",
        description: "Created and deployed personal web projects."
    },

    {
        icon: "📚",
        title: "Continuous Learner",
        description: "Completed online courses and certifications."
    },

    {
        icon: "👑",
        title: "Team Leader",
        description: "Leading daily operations in a fast-paced environment."
    }
];

const savedAchievements =
localStorage.getItem(
    "achievements"
);

if(savedAchievements){

    achievements =
    JSON.parse(
        savedAchievements
    );

}


let projects = [

    {
        title: "Interactive Finance Tracker",
    
        description:
        "Personal finance tracker with interactive tools and budgeting features.",
    
        technologies:
        ["HTML", "CSS", "JavaScript"],
    
        status:
        "Completed",
    
        xp:
        500
    },
    
    {
        title:
        "Interactive Question Website",
    
        description:
        "Personal interactive experience with branching questions and answers.",
    
        technologies:
        ["HTML", "CSS", "JavaScript"],
    
        status:
        "Completed",
    
        xp:
        300
    },
    
    {
        title:
        "Zzue Workspace",
    
        description:
        "RPG-inspired personal dashboard for projects, goals and achievements.",
    
        technologies:
        ["HTML", "CSS", "JavaScript"],
    
        status:
        "In Progress",
    
        xp:
        1000
    }
    
    ];
    const savedProjects =
    localStorage.getItem(
        "projects"
    );
    if(savedProjects){
    
        projects =
        JSON.parse(
            savedProjects
        );
    
    }
    let goals = [

        {
            title:
            "Finish Portfolio Website",
        
            progress:
            80
        },
        
        {
            title:
            "Complete JavaScript Learning Path",
        
            progress:
            60
        },
        
        {
            title:
            "Upload All Projects to GitHub",
        
            progress:
            40
        },
        
        {
            title:
            "Build Professional LinkedIn Profile",
        
            progress:
            100
        }
        
        ];

        const savedGoals =
        localStorage.getItem(
            "goals"
        );
        
        if(savedGoals){
        
            goals =
            JSON.parse(
                savedGoals
            );
        
        }

        let library = [

            {
                category: "Book",
            
                title:
                "Wattpad Novel",
            
                description:
                "Original story published online."
            },
            
            {
                category: "Translation",
            
                title:
                "YouTube Translation Project",
            
                description:
                "Translation and adaptation of online video content."
            },
            
            {
                category: "Course",
            
                title:
                "LinkedIn Learning",
            
                description:
                "Completed professional online learning modules."
            },
            
            {
                category: "Writing",
            
                title:
                "Creative Writing Projects",
            
                description:
                "Personal stories and experimental writing."
            }
            
            ];

            const savedLibrary =
localStorage.getItem(
    "library"
);

if(savedLibrary){

    library =
    JSON.parse(
        savedLibrary
    );

}

            let certificates = [

                {
                    title: "English Certification",
                    issuer: "Official English Exam",
                    year: "2025",
                    status: "Verified"
                },
                
                {
                    title: "LinkedIn Learning Course",
                    issuer: "LinkedIn Learning",
                    year: "2025",
                    status: "Completed"
                }
                
                ];

                const savedCertificates =
localStorage.getItem(
    "certificates"
);

if(savedCertificates){

    certificates =
    JSON.parse(
        savedCertificates
    );

}

// =========================
// DOM ELEMENTS
// =========================

const levelTitle = document.getElementById("level-title");
const xpText = document.getElementById("xp-text");
const xpFill = document.getElementById("xp-fill");
const xpRemaining =
document.getElementById(
    "xp-remaining"
);


const dashboardQuests =
document.getElementById(
    "dashboard-quests"
);

const dashboardAchievements =
document.getElementById(
    "dashboard-achievements"
);

const questsContainer =
document.getElementById("quests-container");

const achievementsContainer =
document.getElementById("achievements-container");

const projectsContainer =
document.getElementById(
    "projects-container"
);
const projectsCount =
document.getElementById(
    "projects-count"
);

const questsCount =
document.getElementById(
    "quests-count"
);

const achievementsCount =
document.getElementById(
    "achievements-count"
);

const levelCount =
document.getElementById(
    "level-count"
);
const goalsContainer =
document.getElementById(
    "goals-container"
);
const libraryContainer =
document.getElementById(
    "library-container"
);

const certificatesContainer =
document.getElementById(
    "certificates-container"
);

const addProjectBtn =
document.getElementById(
    "add-project-btn"
);

const projectForm =
document.getElementById(
    "project-form"
);

const saveProjectBtn =
document.getElementById(
    "save-project-btn"
);
addProjectBtn.addEventListener(
    "click",
    () => {

        projectForm.classList.toggle(
            "hidden"
        );

    }
);
saveProjectBtn.addEventListener(
    "click",
    () => {

        const title =
        document.getElementById(
            "project-title"
        ).value;

        const description =
        document.getElementById(
            "project-description"
        ).value;

        const tech =
        document.getElementById(
            "project-tech"
        ).value;

        projects.push({

            title,

            description,

            technologies:
            tech.split(","),

            status:
            "In Progress",

            xp:
            100

        });
        saveProjects();

        projectsContainer.innerHTML =
        "";

        renderProjects();

        renderStats();

    }
);

const themeSelector =
document.getElementById(
    "theme-selector"
);

const exportProjectsBtn =
document.getElementById(
    "export-projects-btn"
);

exportProjectsBtn.addEventListener(
    "click",
    () => {

        const dataStr =
        JSON.stringify(
            projects,
            null,
            2
        );

        const blob =
        new Blob(
            [dataStr],
            {
                type:
                "application/json"
            }
        );

        const url =
        URL.createObjectURL(
            blob
        );

        const a =
        document.createElement(
            "a"
        );

        a.href = url;

        a.download =
        "projects.json";

        a.click();

        URL.revokeObjectURL(
            url
        );

    }
);

const addGoalBtn =
document.getElementById(
    "add-goal-btn"
);

const goalForm =
document.getElementById(
    "goal-form"
);

const saveGoalBtn =
document.getElementById(
    "save-goal-btn"
);

addGoalBtn.addEventListener(

    "click",

    () => {

        goalForm.classList.toggle(
            "hidden"
        );

    }

);

saveGoalBtn.addEventListener(

    "click",

    () => {

        const title =
        document.getElementById(
            "goal-title"
        ).value;

        const progress =
        document.getElementById(
            "goal-progress"
        ).value;

        goals.push({

            title,

            progress

        });

        saveGoals();

        goalsContainer.innerHTML =
        "";

        renderGoals();

        renderStats();

    }

);

const addCertificateBtn =
document.getElementById(
    "add-certificate-btn"
);

const certificateForm =
document.getElementById(
    "certificate-form"
);

const saveCertificateBtn =
document.getElementById(
    "save-certificate-btn"
);

addCertificateBtn.addEventListener(

    "click",

    () => {

        certificateForm.classList.toggle(
            "hidden"
        );

    }

);

saveCertificateBtn.addEventListener(

    "click",

    () => {

        const title =
        document.getElementById(
            "certificate-title"
        ).value;

        const issuer =
        document.getElementById(
            "certificate-issuer"
        ).value;

        const year =
        document.getElementById(
            "certificate-year"
        ).value;

        const status =
        document.getElementById(
            "certificate-status"
        ).value;

        certificates.push({

            title,
            issuer,
            year,
            status

        });

        saveCertificates();

        certificatesContainer.innerHTML =
        "";

        renderCertificates();

    }

);

const addLibraryBtn =
document.getElementById(
    "add-library-btn"
);

const libraryForm =
document.getElementById(
    "library-form"
);

const saveLibraryBtn =
document.getElementById(
    "save-library-btn"
);

addLibraryBtn.addEventListener(

    "click",

    () => {

        libraryForm.classList.toggle(
            "hidden"
        );

    }

);

saveLibraryBtn.addEventListener(

    "click",

    () => {

        const title =
        document.getElementById(
            "library-title"
        ).value;

        const type =
        document.getElementById(
            "library-type"
        ).value;

        const status =
        document.getElementById(
            "library-status"
        ).value;

        const rating =
        document.getElementById(
            "library-rating"
        ).value;

        library.push({

            title,
            type,
            status,
            rating

        });

        saveLibrary();

        libraryContainer.innerHTML =
        "";

        renderLibrary();

    }

);

const addAchievementBtn =
document.getElementById(
    "add-achievement-btn"
);

const achievementForm =
document.getElementById(
    "achievement-form"
);

const saveAchievementBtn =
document.getElementById(
    "save-achievement-btn"
);

// TOGGLE FORM

addAchievementBtn.addEventListener(

    "click",

    () => {

        achievementForm.classList.toggle(
            "hidden"
        );

    }

);

const addQuestBtn =
document.getElementById(
    "add-quest-btn"
);

const questForm =
document.getElementById(
    "quest-form"
);

const saveQuestBtn =
document.getElementById(
    "save-quest-btn"
);

addQuestBtn.addEventListener(

    "click",

    () => {

        questForm.classList.toggle(
            "hidden"
        );

    }

);

saveQuestBtn.addEventListener(

    "click",

    () => {

        const title =
        document.getElementById(
            "quest-title"
        ).value;

        const xp =
        Number(
            document.getElementById(
                "quest-xp"
            ).value
        );

        const status =
        document.getElementById(
            "quest-status"
        ).value;

        quests.push({

            title,
            xp,
            status

        });


        saveQuests();

        renderQuests();

        renderStats();

    }

);

renderQuests();

// SAVE ACHIEVEMENT

saveAchievementBtn.addEventListener(

    "click",

    () => {

        const icon =
        document.getElementById(
            "achievement-icon"
        ).value;

        const title =
        document.getElementById(
            "achievement-title"
        ).value;

        const description =
        document.getElementById(
            "achievement-description"
        ).value;

        achievements.push({

            icon,
            title,
            description

        });

        saveAchievements();

        renderAchievements();

        // CLEAR INPUTS

        document.getElementById(
            "achievement-icon"
        ).value = "";

        document.getElementById(
            "achievement-title"
        ).value = "";

        document.getElementById(
            "achievement-description"
        ).value = "";

    }

);

renderAchievements();

// =========================
// PLAYER FUNCTIONS
// =========================

function renderPlayer() {

    levelTitle.textContent =
    `Level ${player.level} Creator`;

    xpText.textContent =
    `${player.currentXP} / ${player.nextLevelXP} XP`;
    
    xpRemaining.textContent =

`${player.nextLevelXP - player.currentXP}
 XP Remaining`;

    const percentage =
    (player.currentXP / player.nextLevelXP) * 100;

    xpFill.style.width =
    percentage + "%";
}

function gainXP(amount) {

    player.currentXP += amount;

    while (
        player.currentXP >= player.nextLevelXP
    ) {

        player.currentXP -= player.nextLevelXP;

        player.level++;

        player.nextLevelXP += 500;
    }

    renderPlayer();

savePlayer();
}

function savePlayer(){

    localStorage.setItem(

        "player",

        JSON.stringify(
            player
        )

    );

}
function renderStats(){

    projectsCount.textContent =
    projects.length;

    questsCount.textContent =
    quests.length;

    achievementsCount.textContent =
    achievements.length;

    levelCount.textContent =
    player.level;

}
// =========================
// QUESTS RENDER
// =========================

function renderDashboardQuests(){

    dashboardQuests.innerHTML = "";

    quests
    .slice(0,3)
    .forEach(quest => {

        const card =
        document.createElement("div");

        card.classList.add(
            "quest-card"
        );

        card.innerHTML = `

            <div class="quest-title">

                ⚔️ ${quest.title}

            </div>

            <div class="quest-info">

                XP Reward:
                ${quest.xp}

            </div>

        `;

        dashboardQuests.appendChild(
            card
        );

    });

}

function renderDashboardAchievements(){

    dashboardAchievements.innerHTML = "";

    achievements
    .slice(0,3)
    .forEach(achievement => {

        const card =
        document.createElement("div");

        card.classList.add(
            "achievement-card"
        );

        card.innerHTML = `

            <div class="achievement-info">

                <h3>

                    ${achievement.title}

                </h3>

                <p>

                    ${achievement.description}

                </p>

            </div>

            <div class="achievement-icon">

                ${achievement.icon}

            </div>

        `;

        dashboardAchievements.appendChild(
            card
        );

    });

}

renderDashboardQuests();
renderDashboardAchievements();

function renderQuests() {

    questsContainer.innerHTML = "";

    quests.forEach(
        (quest,index) => {

            const card =
            document.createElement("div");

            card.classList.add(
                "quest-card",
                "searchable"
            );

            card.innerHTML = `

                <div class="quest-title">
                    ⚔️ ${quest.title}
                </div>

                <div class="quest-info">
                    XP Reward: ${quest.xp}
                </div>

                <div class="quest-info">
                    Status: ${quest.status}
                </div>
<button
    class="complete-quest"
>
    Complete
</button>
                <button
                    class="edit-quest"
                >
                
                    Edit
                </button>

                <button
                    class="delete-quest"
                >
                    Delete
                </button>

            `;

            questsContainer.appendChild(
                card
            );

            const deleteBtn =
            card.querySelector(
                ".delete-quest"
            );
const completeBtn =
card.querySelector(
    ".complete-quest"
);
completeBtn.addEventListener(

    "click",

    () => {

        if(
            quest.status ===
            "Completed"
        ){
            return;
        }

        quest.status =
        "Completed";

        gainXP(
            quest.xp
        );

        saveQuests();

        renderQuests();

        renderStats();

    }

);
            deleteBtn.addEventListener(

                "click",

                () => {

                    quests.splice(
                        index,
                        1
                    );

                    saveQuests();

                    renderQuests();

                }

            );

            const editBtn =
            card.querySelector(
                ".edit-quest"
            );

            editBtn.addEventListener(

                "click",

                () => {

                    const newTitle =
                    prompt(
                        "Quest title:",
                        quest.title
                    );

                    const newXP =
                    prompt(
                        "XP Reward:",
                        quest.xp
                    );

                    const newStatus =
                    prompt(
                        "Status:",
                        quest.status
                    );

                    if(newTitle){

                        quest.title =
                        newTitle;

                    }

                    if(newXP){

                        quest.xp =
                        Number(newXP);

                    }

                    if(newStatus){

                        quest.status =
                        newStatus;

                    }

                    saveQuests();

                    renderQuests();

                }

            );

        }

    );

}


function saveQuests(){

    localStorage.setItem(

        "quests",

        JSON.stringify(
            quests
        )

    );

}

// =========================
// ACHIEVEMENTS RENDER
// =========================

function renderAchievements() {

    achievementsContainer.innerHTML = "";

    achievements.forEach(
        (achievement, index) => {

            const card =
            document.createElement("div");

            card.classList.add(
                "achievement-card",
                "searchable"
            );

            card.innerHTML = `

                <div class="achievement-info">

                    <h3>
                        ${achievement.title}
                    </h3>

                    <p>
                        ${achievement.description}
                    </p>

                </div>

                <div class="achievement-icon">
                    ${achievement.icon}
                </div>

                <button class="edit-achievement">
                    Edit
                </button>

                <button class="delete-achievement">
                    Delete
                </button>

            `;

            achievementsContainer.appendChild(
                card
            );

            // DELETE

            const deleteBtn =
            card.querySelector(
                ".delete-achievement"
            );

            deleteBtn.addEventListener(

                "click",

                () => {

                    achievements.splice(
                        index,
                        1
                    );

                    saveAchievements();

                    renderAchievements();

                }

            );

            // EDIT

            const editBtn =
            card.querySelector(
                ".edit-achievement"
            );

            editBtn.addEventListener(

                "click",

                () => {

                    const newIcon =
                    prompt(
                        "Edit icon:",
                        achievement.icon
                    );

                    const newTitle =
                    prompt(
                        "Edit title:",
                        achievement.title
                    );

                    const newDescription =
                    prompt(
                        "Edit description:",
                        achievement.description
                    );

                    if(newIcon){

                        achievement.icon =
                        newIcon;

                    }

                    if(newTitle){

                        achievement.title =
                        newTitle;

                    }

                    if(newDescription){

                        achievement.description =
                        newDescription;

                    }

                    saveAchievements();

                    renderAchievements();

                }

            );

        }

    );

}

function saveAchievements(){

    localStorage.setItem(

        "achievements",

        JSON.stringify(
            achievements
        )

    );

}



function renderProjects(){

    projects.forEach(
        (project,index) => {
        const card =
        document.createElement("div");

        card.classList.add(
            "project-card",
            "searchable"
        );

        card.innerHTML = `

            <h3>
                🌐 ${project.title}
            </h3>

            <p>
                ${project.description}
            </p>
<button
        class="delete-project"
        data-index="${index}"
    >
        Delete
    </button>
    <button
    class="edit-project"
    data-index="${index}"
>
    Edit
</button>

            <div class="project-tech">
                ${project.technologies.join(
                    " • "
                )}
            </div>

            <div class="project-status">
                Status:
                ${project.status}
            </div>

            <div class="project-xp">
                Reward:
                ${project.xp} XP
            </div>

        `;

        projectsContainer.appendChild(
            card
        );
        const deleteBtn =
card.querySelector(
    ".delete-project"
);

deleteBtn.addEventListener(
    "click",
    () => {

        projects.splice(
            index,
            1
        );

        saveProjects();

        projectsContainer.innerHTML =
        "";

        renderProjects();

        renderStats();

    }
);
const editBtn =
card.querySelector(
    ".edit-project"
);

editBtn.addEventListener(
    "click",
    () => {

        const newTitle =
        prompt(
            "New project title:",
            project.title
        );

        if(newTitle){

            project.title =
            newTitle;

            saveProjects();

            projectsContainer.innerHTML =
            "";

            renderProjects();

        }

    }
);

    });


}

function saveProjects(){

    localStorage.setItem(

        "projects",

        JSON.stringify(
            projects
        )

    );

}

function renderGoals(){

    goals.forEach(
        (goal,index) => {

        const card =
        document.createElement("div");

        card.classList.add(
            "goal-card",
            "searchable"
        );

        card.innerHTML = `

            <h3>
                🎯 ${goal.title}
            </h3>

            <div class="goal-bar">

                <div
                    class="goal-fill"
                    style="width:${goal.progress}%"
                ></div>

            </div>

            <p>
                ${goal.progress}%
            </p>

            <button
    class="edit-goal"
>
    Edit
</button>

<button
    class="delete-goal"
>
    Delete
</button>

        `;

        goalsContainer.appendChild(
            card
        );
        const deleteBtn =
card.querySelector(
    ".delete-goal"
);

deleteBtn.addEventListener(

    "click",

    () => {

        goals.splice(
            index,
            1
        );

        saveGoals();

        goalsContainer.innerHTML =
        "";

        renderGoals();

        renderStats();

    }

);

const editBtn =
card.querySelector(
    ".edit-goal"
);

editBtn.addEventListener(

    "click",

    () => {

        const newTitle =
        prompt(
            "Edit title:",
            goal.title
        );

        const newProgress =
        prompt(
            "Edit progress:",
            goal.progress
        );

        if(newTitle){

            goal.title =
            newTitle;

        }

        if(newProgress){

            goal.progress =
            newProgress;

        }

        saveGoals();

        goalsContainer.innerHTML =
        "";

        renderGoals();

    }

);

    });

}

function saveGoals(){

    localStorage.setItem(

        "goals",

        JSON.stringify(
            goals
        )

    );

}

function renderLibrary(){

    library.forEach(
        (item,index) => {

        const card =
        document.createElement("div");

        card.classList.add(
            "library-card",
            "searchable"
        );

        card.innerHTML = `

            <div class="library-category">
                ${item.category}
            </div>

            <h3>
                ${item.title}
            </h3>

            <p>
                ${item.description}
            </p>
<button
    class="edit-library"
>
    Edit
</button>

<button
    class="delete-library"
>
    Delete
</button>
        `;

        libraryContainer.appendChild(
            card
        );
        const deleteBtn =
        card.querySelector(
            ".delete-library"
        );
        
        deleteBtn.addEventListener(
        
            "click",
        
            () => {
        
                library.splice(
                    index,
                    1
                );
        
                saveLibrary();
        
                libraryContainer.innerHTML =
                "";
        
                renderLibrary();
        
            }
        
        );
        
        const editBtn =
        card.querySelector(
            ".edit-library"
        );
        
        editBtn.addEventListener(
        
            "click",
        
            () => {
        
                const newTitle =
                prompt(
                    "Edit title:",
                    item.title
                );
        
                const newType =
                prompt(
                    "Edit type:",
                    item.type
                );
        
                const newStatus =
                prompt(
                    "Edit status:",
                    item.status
                );
        
                const newRating =
                prompt(
                    "Edit rating:",
                    item.rating
                );
        
                if(newTitle){
        
                    item.title =
                    newTitle;
        
                }
        
                if(newType){
        
                    item.type =
                    newType;
        
                }
        
                if(newStatus){
        
                    item.status =
                    newStatus;
        
                }
        
                if(newRating){
        
                    item.rating =
                    newRating;
        
                }
        
                saveLibrary();
        
                libraryContainer.innerHTML =
                "";
        
                renderLibrary();
        
            }
        
        );
    });

}

function saveLibrary(){

    localStorage.setItem(

        "library",

        JSON.stringify(
            library
        )

    );

}
function renderCertificates(){

    certificates.forEach(
        (cert,index) => {

        const card =
        document.createElement("div");

        card.classList.add(
            "certificate-card",
            "searchable"
        );

        card.innerHTML = `

            <h3>
                🏅 ${cert.title}
            </h3>

            <p>
                Issuer:
                ${cert.issuer}
            </p>

            <p>
                Year:
                ${cert.year}
            </p>

            <p>
                Status:
                ${cert.status}
            </p>
            <button
    class="edit-certificate"
>
    Edit
</button>

<button
    class="delete-certificate"
>
    Delete
</button>

        `;

        certificatesContainer.appendChild(
            card
        );

        const deleteBtn =
card.querySelector(
    ".delete-certificate"
);

deleteBtn.addEventListener(

    "click",

    () => {

        certificates.splice(
            index,
            1
        );

        saveCertificates();

        certificatesContainer.innerHTML =
        "";

        renderCertificates();

    }

);

const editBtn =
card.querySelector(
    ".edit-certificate"
);

editBtn.addEventListener(

    "click",

    () => {

        const newTitle =
        prompt(
            "Edit title:",
            cert.title
        );

        const newIssuer =
        prompt(
            "Edit issuer:",
            cert.issuer
        );

        const newYear =
        prompt(
            "Edit year:",
            cert.year
        );

        const newStatus =
        prompt(
            "Edit status:",
            cert.status
        );

        if(newTitle){

            cert.title =
            newTitle;

        }

        if(newIssuer){

            cert.issuer =
            newIssuer;

        }

        if(newYear){

            cert.year =
            newYear;

        }

        if(newStatus){

            cert.status =
            newStatus;

        }

        saveCertificates();

        certificatesContainer.innerHTML =
        "";

        renderCertificates();

    }

);
    });

}

function saveCertificates(){

    localStorage.setItem(

        "certificates",

        JSON.stringify(
            certificates
        )

    );

}



// =========================
// INITIALIZE APP
// =========================

renderPlayer();
renderStats();

renderQuests();
renderAchievements();

renderProjects();
renderGoals();

renderLibrary();
renderCertificates();
// TEST LEVEL UP

//gainXP(900);

const navItems =
document.querySelectorAll(".nav-item");

const sections = {


    dashboard:
    document.getElementById(
        "dashboard-section"
    ),

    quests:
    document.getElementById(
        "quests-section"
    ),

    projects:
    document.getElementById(
        "projects-section"
    ),

    library:
    document.getElementById(
        "library-section"
    ),

    goals:
    document.getElementById(
        "goals-section"
    ),

    achievements:
    document.getElementById(
        "achievements-section"
    ),
    certificates:
    document.getElementById(
        "certificates-section"
    )

};

navItems.forEach(item => {

    item.addEventListener(
        "click",
        () => {

            navItems.forEach(nav => {

                nav.classList.remove(
                    "active"
                );

            });

            item.classList.add(
                "active"
            );

            Object.values(
                sections
            ).forEach(section => {

                section.style.display =
                "none";

            });

            const target =
            item.dataset.section;

            sections[target]
            .style.display =
            "block";

        }
    );

});


function applyTheme(theme){

    const root =
    document.documentElement;

    if(theme === "light"){

        root.style.setProperty(
            "--bg-color",
            "#f5f5f5"
        );

        root.style.setProperty(
            "--card-color",
            "#ffffff"
        );

        root.style.setProperty(
            "--text-color",
            "#111111"
        );

        root.style.setProperty(
            "--secondary-text",
            "#666666"
        );

        root.style.setProperty(
            "--accent-color",
            "#111111"
        );

    }

    if(theme === "dark"){

        root.style.setProperty(
            "--bg-color",
            "#111111"
        );

        root.style.setProperty(
            "--card-color",
            "#1c1c1c"
        );

        root.style.setProperty(
            "--text-color",
            "#f5f5f5"
        );

        root.style.setProperty(
            "--secondary-text",
            "#aaaaaa"
        );

        root.style.setProperty(
            "--accent-color",
            "#ffffff"
        );

    }

    if(theme === "neon"){

        root.style.setProperty(
            "--bg-color",
            "#050505"
        );

        root.style.setProperty(
            "--card-color",
            "#101010"
        );

        root.style.setProperty(
            "--text-color",
            "#00ffee"
        );

        root.style.setProperty(
            "--secondary-text",
            "#00c8aa"
        );

        root.style.setProperty(
            "--accent-color",
            "#00ffee"
        );

    }

    if(theme === "rpg"){

        root.style.setProperty(
            "--bg-color",
            "#1a1a1a"
        );

        root.style.setProperty(
            "--card-color",
            "#2b2b2b"
        );

        root.style.setProperty(
            "--text-color",
            "#f5d76e"
        );

        root.style.setProperty(
            "--secondary-text",
            "#c9b458"
        );

        root.style.setProperty(
            "--accent-color",
            "#f5d76e"
        );

    }

}

themeSelector.addEventListener(
    "change",
    () => {

        const selectedTheme =
        themeSelector.value;

        applyTheme(
            selectedTheme
        );

        localStorage.setItem(
            "theme",
            selectedTheme
        );

    }
);

const savedTheme =
localStorage.getItem(
    "theme"
);

if(savedTheme){

    themeSelector.value =
    savedTheme;

    applyTheme(
        savedTheme
    );

}else{

    applyTheme(
        "light"
    );

}