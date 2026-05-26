
// ============================================
// BIBLIOTHEQUE NUMERIQUE - LOGIQUE COMPLETE
// ============================================

// Donnees de demonstration
const demoData = {
    users: [
        { id: 1, name: "Admin Principal", email: "admin@bibliotheque.local", role: "superadmin", password: "admin123", avatar: "A" },
        { id: 2, name: "Prof. Marie Dupont", email: "prof@bibliotheque.local", role: "professeur", password: "prof123", avatar: "M" },
        { id: 3, name: "Jean Martin", email: "jean@bibliotheque.local", role: "eleve", password: "eleve123", avatar: "J" },
        { id: 4, name: "Sophie Bernard", email: "sophie@bibliotheque.local", role: "eleve", password: "eleve123", avatar: "S" }
    ],
    categories: {
        scolaire: {
            name: "Scolaire",
            icon: "fa-graduation-cap",
            subcategories: [
                { name: "Remediation", icon: "fa-book-open", items: [
                    { name: "Francais", icon: "fa-font" },
                    { name: "Mathematiques", icon: "fa-calculator" },
                    { name: "Anglais", icon: "fa-language" }
                ]},
                { name: "Bureautique", icon: "fa-laptop", items: [
                    { name: "Word & Traitement de texte", icon: "fa-file-word" },
                    { name: "Excel & Tableurs", icon: "fa-file-excel" },
                    { name: "PowerPoint & Presentations", icon: "fa-file-powerpoint" }
                ]},
                { name: "Formation des jeunes", icon: "fa-users", items: [
                    { name: "Developpement personnel", icon: "fa-user" },
                    { name: "Competences numeriques", icon: "fa-computer" },
                    { name: "Orientation professionnelle", icon: "fa-briefcase" }
                ]}
            ]
        },
        culturelle: {
            name: "Culturelle",
            icon: "fa-globe",
            subcategories: [
                { name: "Science", icon: "fa-flask", items: [
                    { name: "Physique", icon: "fa-atom" },
                    { name: "Biologie", icon: "fa-dna" },
                    { name: "Chimie", icon: "fa-vial" },
                    { name: "Astronomie", icon: "fa-star" }
                ]},
                { name: "Droit", icon: "fa-scale-balanced", items: [
                    { name: "Droit civil", icon: "fa-gavel" },
                    { name: "Droit penal", icon: "fa-handcuffs" },
                    { name: "Droit du travail", icon: "fa-briefcase" }
                ]},
                { name: "Romans", icon: "fa-book", items: [
                    { name: "Classiques", icon: "fa-feather" },
                    { name: "Contemporains", icon: "fa-pen" },
                    { name: "Science-fiction", icon: "fa-rocket" },
                    { name: "Policiers", icon: "fa-magnifying-glass" }
                ]},
                { name: "Magazines", icon: "fa-newspaper", items: [
                    { name: "Actualites", icon: "fa-globe" },
                    { name: "Culture", icon: "fa-palette" },
                    { name: "Science & Tech", icon: "fa-microchip" }
                ]},
                { name: "Arts", icon: "fa-palette", items: [
                    { name: "Musique", icon: "fa-music" },
                    { name: "Photo", icon: "fa-camera" },
                    { name: "Peinture", icon: "fa-paint-brush" },
                    { name: "Cinema", icon: "fa-film" }
                ]},
                { name: "Sante", icon: "fa-heart-pulse", items: [
                    { name: "Medecine generale", icon: "fa-user-doctor" },
                    { name: "Nutrition", icon: "fa-apple-whole" },
                    { name: "Sport & Fitness", icon: "fa-dumbbell" }
                ]},
                { name: "Croissance personnelle", icon: "fa-seedling", items: [
                    { name: "Developpement personnel", icon: "fa-brain" },
                    { name: "Leadership", icon: "fa-chess-king" },
                    { name: "Communication", icon: "fa-comments" }
                ]}
            ]
        }
    },
    resources: {
        mathematiques: [
            { id: 1, title: "Algebre de Base", type: "pdf", author: "Prof. Martin", date: "2026-01-15", rating: 4.5, reviews: 12, cover: "fa-square-root-variable" },
            { id: 2, title: "Geometrie Plane", type: "pdf", author: "Prof. Bernard", date: "2026-02-20", rating: 4.2, reviews: 8, cover: "fa-shapes" },
            { id: 3, title: "Cours: Fonctions", type: "video", author: "Prof. Dupont", date: "2026-03-10", rating: 4.8, reviews: 25, cover: "fa-chart-line" },
            { id: 4, title: "Exercices: Probabilites", type: "pdf", author: "Prof. Martin", date: "2026-03-25", rating: 3.9, reviews: 6, cover: "fa-dice" },
            { id: 5, title: "Annales BAC Maths 2025", type: "pdf", author: "Academie", date: "2026-04-01", rating: 4.7, reviews: 45, cover: "fa-file-lines" },
            { id: 6, title: "Podcast: Histoire des Maths", type: "audio", author: "Radio Edu", date: "2026-04-10", rating: 4.3, reviews: 15, cover: "fa-headphones" },
            { id: 7, title: "Calcul differentiel", type: "epub", author: "Prof. Bernard", date: "2026-04-15", rating: 4.1, reviews: 9, cover: "fa-infinity" },
            { id: 8, title: "Statistiques avancees", type: "pdf", author: "Prof. Martin", date: "2026-05-01", rating: 4.4, reviews: 11, cover: "fa-chart-bar" },
            { id: 9, title: "Cours: Nombres complexes", type: "video", author: "Prof. Dupont", date: "2026-05-10", rating: 4.6, reviews: 18, cover: "fa-i-cursor" },
            { id: 10, title: "QCM: Revision generale", type: "quiz", author: "Prof. Martin", date: "2026-05-15", rating: 4.0, reviews: 30, cover: "fa-clipboard-question" }
        ],
        francais: [
            { id: 11, title: "Grammaire francaise", type: "pdf", author: "Prof. Lefebvre", date: "2026-01-20", rating: 4.3, reviews: 20, cover: "fa-spell-check" },
            { id: 12, title: "Analyse litteraire", type: "epub", author: "Prof. Moreau", date: "2026-02-15", rating: 4.6, reviews: 14, cover: "fa-book-open" },
            { id: 13, title: "Cours: Poesie", type: "video", author: "Prof. Lefebvre", date: "2026-03-05", rating: 4.4, reviews: 16, cover: "fa-feather-pointed" }
        ],
        anglais: [
            { id: 14, title: "English Grammar", type: "pdf", author: "Prof. Smith", date: "2026-01-10", rating: 4.5, reviews: 22, cover: "fa-language" },
            { id: 15, title: "Business English", type: "video", author: "Prof. Johnson", date: "2026-02-28", rating: 4.7, reviews: 19, cover: "fa-briefcase" }
        ],
        science: [
            { id: 16, title: "Introduction a la physique", type: "pdf", author: "Dr. Curie", date: "2026-01-05", rating: 4.8, reviews: 35, cover: "fa-atom" },
            { id: 17, title: "Biologie cellulaire", type: "epub", author: "Dr. Pasteur", date: "2026-02-10", rating: 4.5, reviews: 28, cover: "fa-dna" },
            { id: 18, title: "Documentaire: L'univers", type: "video", author: "CNRS", date: "2026-03-20", rating: 4.9, reviews: 50, cover: "fa-globe" }
        ],
        romans: [
            { id: 19, title: "Les Miserables", type: "epub", author: "Victor Hugo", date: "2026-01-01", rating: 4.9, reviews: 120, cover: "fa-book" },
            { id: 20, title: "Le Petit Prince", type: "epub", author: "Saint-Exupery", date: "2026-01-01", rating: 4.8, reviews: 95, cover: "fa-child" },
            { id: 21, title: "1984", type: "epub", author: "George Orwell", date: "2026-01-01", rating: 4.7, reviews: 88, cover: "fa-eye" }
        ]
    },
    evaluations: {
        1: [
            { user: "Jean Martin", rating: 5, comment: "Excellent cours, tres clair !", date: "2026-02-01" },
            { user: "Sophie Bernard", rating: 4, comment: "Tres bien explique, merci.", date: "2026-02-15" }
        ],
        2: [
            { user: "Jean Martin", rating: 4, comment: "Bon contenu mais manque d'exemples.", date: "2026-03-01" }
        ]
    },
    quizzes: {
        10: {
            title: "QCM: Revision generale - Mathematiques",
            questions: [
                {
                    question: "Quelle est la derivee de f(x) = x carre ?",
                    options: ["f'(x) = x", "f'(x) = 2x", "f'(x) = x carre", "f'(x) = 2"],
                    correct: 1
                },
                {
                    question: "Quel est le resultat de 2 carre + 3 carre ?",
                    options: ["10", "12", "13", "25"],
                    correct: 2
                },
                {
                    question: "Dans un triangle rectangle, quel theoreme s'applique ?",
                    options: ["Theoreme de Thales", "Theoreme de Pythagore", "Theoreme de Pascal", "Theoreme de Fermat"],
                    correct: 1
                },
                {
                    question: "Quelle est la valeur de pi arrondie a 2 decimales ?",
                    options: ["3,14", "3,16", "3,12", "3,18"],
                    correct: 0
                },
                {
                    question: "Si x + 5 = 12, que vaut x ?",
                    options: ["5", "6", "7", "8"],
                    correct: 2
                }
            ]
        }
    },
    students: [
        { id: 1, name: "Jean Martin", email: "jean@bibliotheque.local", progress: 75, lastActive: "2026-05-25", completed: 12, total: 16 },
        { id: 2, name: "Sophie Bernard", email: "sophie@bibliotheque.local", progress: 92, lastActive: "2026-05-26", completed: 15, total: 16 },
        { id: 3, name: "Lucas Petit", email: "lucas@bibliotheque.local", progress: 45, lastActive: "2026-05-20", completed: 7, total: 16 },
        { id: 4, name: "Emma Richard", email: "emma@bibliotheque.local", progress: 60, lastActive: "2026-05-24", completed: 10, total: 16 }
    ]
};

// Etat de l'application
let appState = {
    currentUser: null,
    currentPage: 'home',
    currentSubject: null,
    currentTab: 'cours',
    currentPageNum: 1,
    itemsPerPage: 6,
    expandedTrees: new Set(),
    quizAnswers: {},
    quizSubmitted: false,
    userRating: 0
};

// ============================================
// FONCTIONS UTILITAIRES
// ============================================

function $(selector) {
    return document.querySelector(selector);
}

function $$(selector) {
    return document.querySelectorAll(selector);
}

function showNotification(message, type) {
    type = type || 'success';
    const notif = document.createElement('div');
    notif.className = 'notification ' + type;
    notif.textContent = message;
    document.body.appendChild(notif);

    setTimeout(function() { notif.classList.add('show'); }, 10);
    setTimeout(function() {
        notif.classList.remove('show');
        setTimeout(function() { notif.remove(); }, 400);
    }, 3000);
}

function generateStars(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            html += '<i class="fas fa-star filled"></i>';
        } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
            html += '<i class="fas fa-star-half-alt filled"></i>';
        } else {
            html += '<i class="far fa-star"></i>';
        }
    }
    return html;
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ============================================
// NAVIGATION
// ============================================

function navigateTo(page) {
    appState.currentPage = page;

    // Cacher toutes les sections
    $$('.page-section').forEach(function(section) {
        section.style.display = 'none';
    });

    // Afficher la section demandee
    const targetSection = $('#page-' + page);
    if (targetSection) {
        targetSection.style.display = 'block';
    }

    // Mettre a jour la navigation active
    $$('.nav-links a').forEach(function(link) {
        link.classList.remove('active');
        if (link.dataset.page === page) {
            link.classList.add('active');
        }
    });

    // Actions specifiques par page
    switch(page) {
        case 'home':
            renderHome();
            break;
        case 'catalogue':
            renderCatalogue();
            break;
        case 'admin':
            renderAdmin();
            break;
        case 'professeur':
            renderProfesseur();
            break;
        case 'profil':
            renderProfil();
            break;
    }

    window.scrollTo(0, 0);
}

// ============================================
// PAGE D'ACCUEIL
// ============================================

function renderHome() {
    const searchInput = $('#home-search');
    if (searchInput) {
        searchInput.value = '';
    }
}

function handleSearch() {
    const query = $('#home-search').value.toLowerCase().trim();
    if (!query) {
        showNotification('Veuillez entrer un terme de recherche', 'warning');
        return;
    }

    showNotification('Recherche de "' + query + '"...', 'info');
    openResourceModal('search', query);
}

// ============================================
// CATALOGUE & ARBORESCENCE
// ============================================

function renderCatalogue() {
    const container = $('#catalogue-tree');
    if (!container) return;

    container.innerHTML = '';

    Object.entries(demoData.categories).forEach(function(entry) {
        const key = entry[0];
        const category = entry[1];

        const branch = document.createElement('div');
        branch.className = 'tree-branch';

        const isExpanded = appState.expandedTrees.has(key);

        let childrenHtml = '';
        category.subcategories.forEach(function(sub) {
            childrenHtml += '<div class="tree-item" onclick="openSubjectModal(\'' + sub.name.toLowerCase().replace(/\s+/g, '') + '\')">' +
                '<i class="fas ' + sub.icon + '"></i>' +
                '<span>' + sub.name + '</span>' +
                '<span style="margin-left: auto; color: var(--text-muted); font-size: 0.8rem;">' + sub.items.length + ' ressources</span>' +
            '</div>';
        });

        branch.innerHTML = 
            '<div class="tree-header ' + (isExpanded ? 'expanded' : '') + '" onclick="toggleTree(\'' + key + '\')">' +
                '<i class="fas ' + category.icon + '"></i>' +
                '<h3>' + category.name + '</h3>' +
                '<i class="fas fa-chevron-right" style="margin-left: auto; transition: transform 0.3s; ' + (isExpanded ? 'transform: rotate(90deg);' : '') + '"></i>' +
            '</div>' +
            '<div class="tree-children ' + (isExpanded ? 'show' : '') + '" id="tree-' + key + '">' +
                childrenHtml +
            '</div>';

        container.appendChild(branch);
    });
}

function toggleTree(key) {
    if (appState.expandedTrees.has(key)) {
        appState.expandedTrees.delete(key);
    } else {
        appState.expandedTrees.add(key);
    }
    renderCatalogue();
}

// ============================================
// MODAL DE RESSOURCES (FENETRES)
// ============================================

function openResourceModal(subject, query) {
    appState.currentSubject = subject;
    appState.currentPageNum = 1;
    appState.currentTab = 'cours';

    const modal = $('#resource-modal');
    const title = $('#modal-title');

    let resources = [];
    let modalTitle = '';

    if (query) {
        modalTitle = 'Resultats pour "' + query + '"';
        Object.values(demoData.resources).forEach(function(list) {
            list.forEach(function(r) {
                if (r.title.toLowerCase().includes(query) || r.author.toLowerCase().includes(query)) {
                    resources.push(r);
                }
            });
        });
    } else {
        modalTitle = subject.charAt(0).toUpperCase() + subject.slice(1);
        resources = demoData.resources[subject] || [];
    }

    title.textContent = modalTitle;
    modal.dataset.resources = JSON.stringify(resources);

    renderModalTab('cours');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function openSubjectModal(subject) {
    openResourceModal(subject);
}

function closeResourceModal() {
    const modal = $('#resource-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    appState.currentSubject = null;
}

function switchModalTab(tab) {
    appState.currentTab = tab;
    appState.currentPageNum = 1;

    $$('.modal-tab').forEach(function(t) { t.classList.remove('active'); });
    const activeTab = $('.modal-tab[data-tab="' + tab + '"]');
    if (activeTab) activeTab.classList.add('active');

    renderModalTab(tab);
}

function renderModalTab(tab) {
    const content = $('#modal-content');
    const modal = $('#resource-modal');
    const resources = JSON.parse(modal.dataset.resources || '[]');

    let filtered = resources;

    switch(tab) {
        case 'cours':
            filtered = resources.filter(function(r) { return ['pdf', 'epub'].indexOf(r.type) !== -1; });
            break;
        case 'videos':
            filtered = resources.filter(function(r) { return ['video', 'audio'].indexOf(r.type) !== -1; });
            break;
        case 'evaluations':
            filtered = resources.filter(function(r) { return r.type === 'quiz' || r.type === 'pdf'; });
            break;
    }

    const start = (appState.currentPageNum - 1) * appState.itemsPerPage;
    const end = start + appState.itemsPerPage;
    const paginated = filtered.slice(start, end);
    const totalPages = Math.ceil(filtered.length / appState.itemsPerPage);

    if (paginated.length === 0) {
        content.innerHTML = 
            '<div style="text-align: center; padding: 60px 20px;">' +
                '<i class="fas fa-folder-open" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 20px;"></i>' +
                '<p style="color: var(--text-muted);">Aucune ressource disponible dans cette categorie.</p>' +
            '</div>';
        return;
    }

    let html = '<div class="resources-grid">';

    const typeLabels = { pdf: 'PDF', epub: 'ePub', video: 'Video', audio: 'Audio', quiz: 'Quiz' };

    paginated.forEach(function(resource) {
        const typeBadgeClass = 'badge-' + resource.type;

        html += 
            '<div class="resource-card" onclick="openResourceDetail(' + resource.id + ')">' +
                '<div class="resource-cover">' +
                    '<i class="fas ' + resource.cover + '"></i>' +
                    '<span class="type-badge ' + typeBadgeClass + '">' + typeLabels[resource.type] + '</span>' +
                '</div>' +
                '<div class="resource-info">' +
                    '<h4>' + resource.title + '</h4>' +
                    '<p>' + resource.author + '</p>' +
                    '<div class="resource-meta">' +
                        '<span><i class="fas fa-calendar"></i> ' + formatDate(resource.date) + '</span>' +
                        '<span><i class="fas fa-star" style="color: var(--accent-gold);"></i> ' + resource.rating + '</span>' +
                    '</div>' +
                    '<div class="rating-stars" style="pointer-events: none;">' +
                        generateStars(resource.rating) +
                        '<span style="margin-left: 8px; color: var(--text-muted); font-size: 0.8rem;">(' + resource.reviews + ')</span>' +
                    '</div>' +
                '</div>' +
            '</div>';
    });

    html += '</div>';

    if (totalPages > 1) {
        html += '<div class="pagination">';
        html += '<button onclick="changePage(' + (appState.currentPageNum - 1) + ')" ' + (appState.currentPageNum === 1 ? 'disabled' : '') + '><i class="fas fa-chevron-left"></i></button>';

        for (let i = 1; i <= totalPages; i++) {
            html += '<button class="' + (i === appState.currentPageNum ? 'active' : '') + '" onclick="changePage(' + i + ')">' + i + '</button>';
        }

        html += '<button onclick="changePage(' + (appState.currentPageNum + 1) + ')" ' + (appState.currentPageNum === totalPages ? 'disabled' : '') + '><i class="fas fa-chevron-right"></i></button>';
        html += '</div>';
    }

    content.innerHTML = html;
}

function changePage(page) {
    appState.currentPageNum = page;
    renderModalTab(appState.currentTab);
}

// ============================================
// DETAIL D'UNE RESSOURCE (AVEC EVALUATION)
// ============================================

function openResourceDetail(resourceId) {
    let resource = null;
    Object.values(demoData.resources).forEach(function(list) {
        const found = list.find(function(r) { return r.id === resourceId; });
        if (found) resource = found;
    });

    if (!resource) return;

    const modal = $('#resource-modal');
    const content = $('#modal-content');
    const tabs = $('.modal-tabs');

    if (tabs) tabs.style.display = 'none';

    const evaluations = demoData.evaluations[resourceId] || [];

    let commentsHtml = '';
    if (evaluations.length > 0) {
        evaluations.forEach(function(e) {
            commentsHtml += 
                '<div class="comment-item">' +
                    '<div class="comment-header">' +
                        '<span class="comment-author">' + e.user + '</span>' +
                        '<span class="comment-date">' + formatDate(e.date) + '</span>' +
                    '</div>' +
                    '<div class="rating-stars" style="margin-bottom: 8px; font-size: 0.9rem;">' +
                        generateStars(e.rating) +
                    '</div>' +
                    '<p class="comment-text">' + e.comment + '</p>' +
                '</div>';
        });
    } else {
        commentsHtml = '<p style="color: var(--text-muted); text-align: center; padding: 20px;">Soyez le premier a donner votre avis !</p>';
    }

    let actionButtons = '';
    if (resource.type === 'quiz') {
        actionButtons = '<button onclick="startQuiz(' + resource.id + ')" class="btn-primary" style="width: auto; padding: 12px 30px;"><i class="fas fa-play"></i> Commencer le quiz</button>';
    } else {
        actionButtons = 
            '<button onclick="openReader(' + resource.id + ')" class="btn-primary" style="width: auto; padding: 12px 30px;"><i class="fas fa-book-open"></i> Lire</button>' +
            '<button onclick="downloadResource(' + resource.id + ')" style="padding: 12px 30px; background: rgba(201,162,39,0.15); border: 1px solid var(--border-color); border-radius: 10px; color: var(--accent-gold); cursor: pointer; font-weight: 500;"><i class="fas fa-download"></i> Telecharger</button>';
    }

    content.innerHTML = 
        '<div style="max-width: 800px; margin: 0 auto;">' +
            '<button onclick="backToList()" style="margin-bottom: 20px; padding: 8px 16px; background: rgba(201,162,39,0.15); border: 1px solid var(--border-color); border-radius: 8px; color: var(--accent-gold); cursor: pointer;">' +
                '<i class="fas fa-arrow-left"></i> Retour a la liste' +
            '</button>' +

            '<div style="background: rgba(22,33,62,0.9); border: 1px solid var(--border-color); border-radius: 16px; padding: 30px; margin-bottom: 25px;">' +
                '<div style="display: flex; align-items: flex-start; gap: 25px; margin-bottom: 25px;">' +
                    '<div style="width: 120px; height: 150px; background: var(--bg-card); border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">' +
                        '<i class="fas ' + resource.cover + '" style="font-size: 3rem; color: var(--accent-gold);"></i>' +
                    '</div>' +
                    '<div style="flex: 1;">' +
                        '<h2 style="color: var(--accent-gold); margin-bottom: 10px; font-size: 1.8rem;">' + resource.title + '</h2>' +
                        '<p style="color: var(--text-secondary); margin-bottom: 8px;"><i class="fas fa-user"></i> ' + resource.author + '</p>' +
                        '<p style="color: var(--text-muted); margin-bottom: 15px;"><i class="fas fa-calendar"></i> ' + formatDate(resource.date) + '</p>' +
                        '<div style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px;">' +
                            '<div class="rating-stars" style="font-size: 1.3rem;">' +
                                generateStars(resource.rating) +
                            '</div>' +
                            '<span style="color: var(--accent-gold); font-weight: 600; font-size: 1.2rem;">' + resource.rating + '</span>' +
                            '<span style="color: var(--text-muted);">(' + resource.reviews + ' avis)</span>' +
                        '</div>' +
                        '<div style="display: flex; gap: 10px;">' + actionButtons + '</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +

            '<div class="evaluation-panel">' +
                '<div class="evaluation-header">' +
                    '<h4><i class="fas fa-star"></i> Evaluations et commentaires</h4>' +
                    '<div class="rating-display">' +
                        '<span class="rating-value">' + resource.rating + '</span>' +
                        '<div class="rating-stars">' + generateStars(resource.rating) + '</div>' +
                    '</div>' +
                '</div>' +

                '<div class="eval-form">' +
                    '<p style="color: var(--text-secondary); margin-bottom: 10px; font-size: 0.9rem;">Donnez votre avis :</p>' +
                    '<div class="rating-stars" style="margin-bottom: 10px; font-size: 1.4rem;" id="user-rating-stars">' +
                        '<i class="far fa-star" onclick="setUserRating(1)" onmouseover="hoverRating(1)" onmouseout="resetRating()"></i>' +
                        '<i class="far fa-star" onclick="setUserRating(2)" onmouseover="hoverRating(2)" onmouseout="resetRating()"></i>' +
                        '<i class="far fa-star" onclick="setUserRating(3)" onmouseover="hoverRating(3)" onmouseout="resetRating()"></i>' +
                        '<i class="far fa-star" onclick="setUserRating(4)" onmouseover="hoverRating(4)" onmouseout="resetRating()"></i>' +
                        '<i class="far fa-star" onclick="setUserRating(5)" onmouseover="hoverRating(5)" onmouseout="resetRating()"></i>' +
                    '</div>' +
                    '<textarea id="eval-comment" placeholder="Partagez votre experience avec cette ressource..."></textarea>' +
                    '<button onclick="submitEvaluation(' + resource.id + ')"><i class="fas fa-paper-plane"></i> Publier mon avis</button>' +
                '</div>' +

                '<div class="comments-list">' + commentsHtml + '</div>' +
            '</div>' +
        '</div>';
}

function backToList() {
    const tabs = $('.modal-tabs');
    if (tabs) tabs.style.display = 'flex';
    renderModalTab(appState.currentTab);
}

function setUserRating(rating) {
    appState.userRating = rating;
    updateRatingDisplay(rating);
}

function hoverRating(rating) {
    updateRatingDisplay(rating);
}

function resetRating() {
    updateRatingDisplay(appState.userRating);
}

function updateRatingDisplay(rating) {
    const stars = $$('#user-rating-stars i');
    stars.forEach(function(star, index) {
        if (index < rating) {
            star.classList.remove('far');
            star.classList.add('fas', 'filled');
        } else {
            star.classList.remove('fas', 'filled');
            star.classList.add('far');
        }
    });
}

function submitEvaluation(resourceId) {
    const comment = $('#eval-comment').value.trim();

    if (appState.userRating === 0) {
        showNotification('Veuillez attribuer une note', 'warning');
        return;
    }

    if (!comment) {
        showNotification('Veuillez ecrire un commentaire', 'warning');
        return;
    }

    if (!demoData.evaluations[resourceId]) {
        demoData.evaluations[resourceId] = [];
    }

    demoData.evaluations[resourceId].push({
        user: appState.currentUser ? appState.currentUser.name : "Utilisateur anonyme",
        rating: appState.userRating,
        comment: comment,
        date: new Date().toISOString().split('T')[0]
    });

    let resource = null;
    Object.values(demoData.resources).forEach(function(list) {
        const found = list.find(function(r) { return r.id === resourceId; });
        if (found) resource = found;
    });

    if (resource) {
        resource.reviews++;
        const evals = demoData.evaluations[resourceId];
        resource.rating = (evals.reduce(function(sum, e) { return sum + e.rating; }, 0) / evals.length).toFixed(1);
    }

    showNotification('Votre evaluation a ete publiee !', 'success');
    appState.userRating = 0;
    openResourceDetail(resourceId);
}

// ============================================
// LECTEUR DE DOCUMENTS
// ============================================

function openReader(resourceId) {
    let resource = null;
    Object.values(demoData.resources).forEach(function(list) {
        const found = list.find(function(r) { return r.id === resourceId; });
        if (found) resource = found;
    });

    if (!resource) return;

    const reader = document.createElement('div');
    reader.className = 'reader-container';
    reader.id = 'reader-container';

    reader.innerHTML = 
        '<div class="reader-toolbar">' +
            '<div class="reader-title"><i class="fas ' + resource.cover + '"></i> ' + resource.title + '</div>' +
            '<div class="reader-actions">' +
                '<button class="reader-btn" onclick="changeReaderFontSize(-1)"><i class="fas fa-font" style="font-size: 0.8rem;"></i></button>' +
                '<button class="reader-btn" onclick="changeReaderFontSize(1)"><i class="fas fa-font" style="font-size: 1.2rem;"></i></button>' +
                '<button class="reader-btn" onclick="toggleReaderTheme()"><i class="fas fa-moon"></i></button>' +
                '<button class="reader-btn" onclick="closeReader()"><i class="fas fa-times"></i> Fermer</button>' +
            '</div>' +
        '</div>' +
        '<div class="reader-content">' +
            '<div class="reader-page" id="reader-page">' +
                '<h1 style="font-family: \'Playfair Display\', serif; color: #2c2c2c; margin-bottom: 30px; font-size: 2rem;">' + resource.title + '</h1>' +
                '<p style="color: #666; margin-bottom: 20px; font-style: italic;">Par ' + resource.author + ' &mdash; ' + formatDate(resource.date) + '</p>' +
                '<hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">' +
                '<p style="margin-bottom: 15px; text-align: justify;">' +
                    'Ceci est une demonstration du lecteur de documents de la bibliotheque numerique. ' +
                    'Dans une version complete, le contenu du fichier ' + resource.type.toUpperCase() + ' serait affiche ici.' +
                '</p>' +
                '<p style="margin-bottom: 15px; text-align: justify;">' +
                    'La bibliotheque supporte les formats PDF, ePub, video et audio. ' +
                    'Les documents peuvent etre lus en ligne ou telecharges pour une consultation hors-ligne.' +
                '</p>' +
                '<p style="margin-bottom: 15px; text-align: justify;">' +
                    'Cette ressource fait partie de la collection de la bibliotheque numerique. ' +
                    'Elle a ete evaluee ' + resource.rating + '/5 par ' + resource.reviews + ' utilisateurs.' +
                '</p>' +
                '<div style="margin-top: 40px; padding: 20px; background: #f0ebe0; border-radius: 8px;">' +
                    '<p style="font-weight: 600; margin-bottom: 10px;">&#128202; Votre progression</p>' +
                    '<div class="progress-bar" style="background: #ddd;">' +
                        '<div class="progress-fill" style="width: 0%; background: var(--accent-gold);" id="reading-progress"></div>' +
                    '</div>' +
                    '<p style="font-size: 0.85rem; color: #666; margin-top: 8px;">Page 1 sur 24</p>' +
                '</div>' +
            '</div>' +
        '</div>';

    document.body.appendChild(reader);
    document.body.style.overflow = 'hidden';

    setTimeout(function() {
        const progress = $('#reading-progress');
        if (progress) progress.style.width = '15%';
    }, 1000);
}

function closeReader() {
    const reader = $('#reader-container');
    if (reader) {
        reader.remove();
        document.body.style.overflow = '';
    }
}

function changeReaderFontSize(delta) {
    const page = $('#reader-page');
    if (page) {
        const currentSize = parseInt(window.getComputedStyle(page).fontSize);
        page.style.fontSize = (currentSize + delta) + 'px';
    }
}

function toggleReaderTheme() {
    const page = $('#reader-page');
    if (page) {
        const isDark = page.style.background === 'rgb(30, 30, 50)';
        if (isDark) {
            page.style.background = '#f5f0e6';
            page.style.color = '#2c2c2c';
        } else {
            page.style.background = '#1e1e32';
            page.style.color = '#e8e8e8';
        }
    }
}

function downloadResource(resourceId) {
    showNotification('Telechargement demarre...', 'info');
    setTimeout(function() {
        showNotification('Telechargement termine !', 'success');
    }, 1500);
}

// ============================================
// QUIZ / EVALUATIONS INTERACTIVES
// ============================================

function startQuiz(resourceId) {
    const quiz = demoData.quizzes[resourceId];
    if (!quiz) {
        showNotification('Quiz non disponible', 'error');
        return;
    }

    appState.quizAnswers = {};
    appState.quizSubmitted = false;

    renderQuizQuestion(quiz, 0);
}

function renderQuizQuestion(quiz, questionIndex) {
    const content = $('#modal-content');
    const question = quiz.questions[questionIndex];
    const total = quiz.questions.length;

    let optionsHtml = '';
    question.options.forEach(function(opt, idx) {
        optionsHtml += 
            '<div class="quiz-option ' + (appState.quizAnswers[questionIndex] === idx ? 'selected' : '') + '" onclick="selectAnswer(' + questionIndex + ', ' + idx + ')">' +
                '<span class="option-letter">' + String.fromCharCode(65 + idx) + '</span>' +
                '<span>' + opt + '</span>' +
            '</div>';
    });

    const prevDisabled = questionIndex === 0 ? 'disabled style="opacity: 0.4;"' : '';
    const nextButton = questionIndex < total - 1 
        ? '<button onclick="nextQuestion(' + questionIndex + ')" style="padding: 12px 25px; background: var(--accent-gold); border: none; border-radius: 10px; color: var(--bg-primary); cursor: pointer; font-weight: 600;">Suivant <i class="fas fa-chevron-right"></i></button>'
        : '<button onclick="submitQuiz()" style="padding: 12px 25px; background: var(--success); border: none; border-radius: 10px; color: white; cursor: pointer; font-weight: 600;"><i class="fas fa-check"></i> Terminer</button>';

    content.innerHTML = 
        '<div class="quiz-container">' +
            '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px;">' +
                '<button onclick="backToList()" style="padding: 8px 16px; background: rgba(201,162,39,0.15); border: 1px solid var(--border-color); border-radius: 8px; color: var(--accent-gold); cursor: pointer;">' +
                    '<i class="fas fa-arrow-left"></i> Quitter' +
                '</button>' +
                '<span style="color: var(--text-muted);">Question ' + (questionIndex + 1) + ' / ' + total + '</span>' +
            '</div>' +

            '<div class="progress-bar" style="margin-bottom: 30px;">' +
                '<div class="progress-fill" style="width: ' + (((questionIndex + 1) / total) * 100) + '%"></div>' +
            '</div>' +

            '<div class="quiz-question">' +
                '<h4>' + question.question + '</h4>' +
                '<div class="quiz-options">' + optionsHtml + '</div>' +
            '</div>' +

            '<div style="display: flex; justify-content: space-between; margin-top: 30px;">' +
                '<button onclick="prevQuestion(' + questionIndex + ')" ' + prevDisabled + ' style="padding: 12px 25px; background: rgba(201,162,39,0.15); border: 1px solid var(--border-color); border-radius: 10px; color: var(--accent-gold); cursor: pointer; font-weight: 500;">' +
                    '<i class="fas fa-chevron-left"></i> Precedent' +
                '</button>' +
                nextButton +
            '</div>' +
        '</div>';
}

function selectAnswer(questionIndex, answerIndex) {
    appState.quizAnswers[questionIndex] = answerIndex;
    renderQuizQuestion(demoData.quizzes[10], questionIndex);
}

function nextQuestion(currentIndex) {
    renderQuizQuestion(demoData.quizzes[10], currentIndex + 1);
}

function prevQuestion(currentIndex) {
    renderQuizQuestion(demoData.quizzes[10], currentIndex - 1);
}

function submitQuiz() {
    const quiz = demoData.quizzes[10];
    let correct = 0;

    quiz.questions.forEach(function(q, idx) {
        if (appState.quizAnswers[idx] === q.correct) correct++;
    });

    const score = Math.round((correct / quiz.questions.length) * 100);

    const content = $('#modal-content');

    let detailHtml = '';
    quiz.questions.forEach(function(q, idx) {
        const isCorrect = appState.quizAnswers[idx] === q.correct;
        const bgColor = isCorrect ? 'rgba(76,175,80,0.1)' : 'rgba(244,67,54,0.1)';
        const borderColor = isCorrect ? 'var(--success)' : 'var(--danger)';
        const userAnswer = appState.quizAnswers[idx] !== undefined ? q.options[appState.quizAnswers[idx]] : 'Non repondu';
        const correctAnswer = !isCorrect ? '<p style="font-size: 0.9rem; color: var(--success);">Bonne reponse : ' + q.options[q.correct] + '</p>' : '';

        detailHtml += 
            '<div style="padding: 15px; background: ' + bgColor + '; border: 1px solid ' + borderColor + '; border-radius: 10px; margin-bottom: 10px;">' +
                '<p style="font-weight: 600; margin-bottom: 8px;">' + (idx + 1) + '. ' + q.question + '</p>' +
                '<p style="font-size: 0.9rem;">Votre reponse : <span style="color: ' + (isCorrect ? 'var(--success)' : 'var(--danger)') + '; font-weight: 500;">' + userAnswer + '</span></p>' +
                correctAnswer +
            '</div>';
    });

    content.innerHTML = 
        '<div class="quiz-result">' +
            '<h3><i class="fas fa-trophy"></i> Quiz termine !</h3>' +
            '<div class="score-circle">' +
                '<span class="score-value">' + correct + '/' + quiz.questions.length + '</span>' +
                '<span class="score-total">' + score + '%</span>' +
            '</div>' +
            '<p style="color: var(--text-secondary); margin-bottom: 20px; font-size: 1.1rem;">' +
                (score >= 80 ? '&#127881; Excellent travail !' : score >= 60 ? '&#128077; Bon resultat !' : '&#128170; Continuez vos efforts !') +
            '</p>' +
            '<div style="display: flex; gap: 15px; justify-content: center;">' +
                '<button onclick="startQuiz(10)" class="btn-primary" style="width: auto; padding: 12px 30px;">' +
                    '<i class="fas fa-redo"></i> Recommencer' +
                '</button>' +
                '<button onclick="backToList()" style="padding: 12px 30px; background: rgba(201,162,39,0.15); border: 1px solid var(--border-color); border-radius: 10px; color: var(--accent-gold); cursor: pointer; font-weight: 500;">' +
                    '<i class="fas fa-list"></i> Retour' +
                '</button>' +
            '</div>' +

            '<div style="margin-top: 30px; text-align: left; max-width: 600px; margin-left: auto; margin-right: auto;">' +
                '<h4 style="color: var(--accent-gold); margin-bottom: 15px;">Detail des reponses :</h4>' +
                detailHtml +
            '</div>' +
        '</div>';

    showNotification('Quiz termine ! Score: ' + score + '%', score >= 60 ? 'success' : 'warning');
}

// ============================================
// TABLEAU DE BORD ADMIN
// ============================================

function renderAdmin() {
    if (!appState.currentUser || appState.currentUser.role !== 'superadmin') {
        showNotification('Acces reserve aux administrateurs', 'error');
        navigateTo('home');
        return;
    }

    const totalResources = Object.values(demoData.resources).reduce(function(sum, list) { return sum + list.length; }, 0);
    const totalUsers = demoData.users.length;
    const totalEvaluations = Object.values(demoData.evaluations).reduce(function(sum, list) { return sum + list.length; }, 0);

    $('#stat-resources').textContent = totalResources;
    $('#stat-users').textContent = totalUsers;
    $('#stat-evaluations').textContent = totalEvaluations;
    $('#stat-connections').textContent = '156';

    renderAdminResources();
    renderAdminUsers();
}

function renderAdminResources() {
    const tbody = $('#admin-resources-body');
    if (!tbody) return;

    const allResources = [];
    Object.entries(demoData.resources).forEach(function(entry) {
        const cat = entry[0];
        const list = entry[1];
        list.forEach(function(r) { allResources.push({ id: r.id, title: r.title, type: r.type, author: r.author, category: cat, date: r.date }); });
    });

    tbody.innerHTML = allResources.map(function(r) {
        return '<tr>' +
            '<td>' + r.title + '</td>' +
            '<td><span class="type-badge badge-' + r.type + '">' + r.type.toUpperCase() + '</span></td>' +
            '<td>' + r.author + '</td>' +
            '<td>' + r.category + '</td>' +
            '<td>' + formatDate(r.date) + '</td>' +
            '<td>' +
                '<button class="btn-action btn-edit" onclick="editResource(' + r.id + ')"><i class="fas fa-edit"></i></button>' +
                '<button class="btn-action btn-delete" onclick="deleteResource(' + r.id + ')"><i class="fas fa-trash"></i></button>' +
            '</td>' +
        '</tr>';
    }).join('');
}

function renderAdminUsers() {
    const tbody = $('#admin-users-body');
    if (!tbody) return;

    tbody.innerHTML = demoData.users.map(function(u) {
        return '<tr>' +
            '<td>' + u.name + '</td>' +
            '<td>' + u.email + '</td>' +
            '<td><span style="text-transform: capitalize; color: var(--accent-gold);">' + u.role + '</span></td>' +
            '<td>' +
                '<button class="btn-action btn-edit" onclick="editUser(' + u.id + ')"><i class="fas fa-edit"></i></button>' +
                '<button class="btn-action btn-delete" onclick="deleteUser(' + u.id + ')"><i class="fas fa-trash"></i></button>' +
            '</td>' +
        '</tr>';
    }).join('');
}

function editResource(id) {
    showNotification('Fonction d\'edition a implementer', 'info');
}

function deleteResource(id) {
    if (confirm('Etes-vous sur de vouloir supprimer cette ressource ?')) {
        showNotification('Ressource supprimee', 'success');
    }
}

function editUser(id) {
    showNotification('Fonction d\'edition a implementer', 'info');
}

function deleteUser(id) {
    if (confirm('Etes-vous sur de vouloir supprimer cet utilisateur ?')) {
        showNotification('Utilisateur supprime', 'success');
    }
}

function showAddResourceForm() {
    showNotification('Formulaire d\'ajout de ressource', 'info');
}

function showAddUserForm() {
    showNotification('Formulaire d\'ajout d\'utilisateur', 'info');
}

// ============================================
// ESPACE PROFESSEUR
// ============================================

function renderProfesseur() {
    if (!appState.currentUser || (appState.currentUser.role !== 'professeur' && appState.currentUser.role !== 'superadmin')) {
        showNotification('Acces reserve aux enseignants', 'error');
        navigateTo('home');
        return;
    }

    const resourcesContainer = $('#prof-resources');
    if (resourcesContainer) {
        resourcesContainer.innerHTML = 
            '<div class="resources-grid">' +
                '<div class="resource-card" onclick="openResourceDetail(1)">' +
                    '<div class="resource-cover">' +
                        '<i class="fas fa-chalkboard-user" style="font-size: 3rem; color: var(--accent-gold);"></i>' +
                        '<span class="type-badge badge-pdf">PDF</span>' +
                    '</div>' +
                    '<div class="resource-info">' +
                        '<h4>Guide pedagogique: Mathematiques</h4>' +
                        '<p>Prof. Dupont</p>' +
                        '<div class="resource-meta">' +
                            '<span><i class="fas fa-lock" style="color: var(--accent-gold);"></i> Reserve profs</span>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="resource-card" onclick="openResourceDetail(2)">' +
                    '<div class="resource-cover">' +
                        '<i class="fas fa-clipboard-list" style="font-size: 3rem; color: var(--accent-gold);"></i>' +
                        '<span class="type-badge badge-pdf">PDF</span>' +
                    '</div>' +
                    '<div class="resource-info">' +
                        '<h4>Grille d\'evaluation standard</h4>' +
                        '<p>Academie</p>' +
                        '<div class="resource-meta">' +
                            '<span><i class="fas fa-lock" style="color: var(--accent-gold);"></i> Reserve profs</span>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>';
    }

    const studentsContainer = $('#prof-students');
    if (studentsContainer) {
        studentsContainer.innerHTML = 
            '<div class="student-list">' +
                demoData.students.map(function(s) {
                    return '<div class="student-card">' +
                        '<div class="student-avatar">' + s.name.charAt(0) + '</div>' +
                        '<div class="student-info" style="flex: 1;">' +
                            '<h4>' + s.name + '</h4>' +
                            '<p>' + s.email + '</p>' +
                            '<div class="progress-bar">' +
                                '<div class="progress-fill" style="width: ' + s.progress + '%"></div>' +
                            '</div>' +
                            '<p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 5px;">' +
                                s.completed + '/' + s.total + ' ressources completees &mdash; Derniere activite: ' + formatDate(s.lastActive) +
                            '</p>' +
                        '</div>' +
                        '<div style="text-align: right;">' +
                            '<span style="font-size: 1.5rem; font-weight: 700; color: var(--accent-gold);">' + s.progress + '%</span>' +
                        '</div>' +
                    '</div>';
                }).join('') +
            '</div>';
    }
}

// ============================================
// PROFIL UTILISATEUR
// ============================================

function renderProfil() {
    if (!appState.currentUser) {
        showNotification('Veuillez vous connecter', 'warning');
        navigateTo('login');
        return;
    }

    $('#profil-name').textContent = appState.currentUser.name;
    $('#profil-email').textContent = appState.currentUser.email;
    $('#profil-role').textContent = appState.currentUser.role;
    $('#profil-avatar').textContent = appState.currentUser.avatar;
}

// ============================================
// CONNEXION / AUTHENTIFICATION
// ============================================

function selectRole(role) {
    $$('.role-option').forEach(function(opt) { opt.classList.remove('active'); });
    const activeOpt = $('.role-option[data-role="' + role + '"]');
    if (activeOpt) activeOpt.classList.add('active');
    $('#login-role').value = role;
}

function handleLogin(e) {
    e.preventDefault();

    const email = $('#login-email').value;
    const password = $('#login-password').value;
    const role = $('#login-role').value;

    const user = demoData.users.find(function(u) { return u.email === email && u.password === password; });

    if (!user) {
        showNotification('Email ou mot de passe incorrect', 'error');
        return;
    }

    if (user.role !== role) {
        showNotification('Ce compte n\'est pas un compte ' + role, 'error');
        return;
    }

    appState.currentUser = user;

    $('#nav-user-name').textContent = user.name;
    $('#nav-user-avatar').textContent = user.avatar;
    $('#nav-user-menu').style.display = 'flex';
    $('#nav-login-btn').style.display = 'none';

    showNotification('Bienvenue, ' + user.name + ' !', 'success');

    if (user.role === 'superadmin') {
        navigateTo('admin');
    } else if (user.role === 'professeur') {
        navigateTo('professeur');
    } else {
        navigateTo('home');
    }
}

function handleLogout() {
    appState.currentUser = null;

    $('#nav-user-menu').style.display = 'none';
    $('#nav-login-btn').style.display = 'flex';

    showNotification('Deconnexion reussie', 'info');
    navigateTo('home');
}

function toggleUserMenu() {
    const menu = $('#user-dropdown');
    if (menu) menu.classList.toggle('show');
}

// ============================================
// INITIALISATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Navigation
    $$('.nav-links a').forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navigateTo(link.dataset.page);
        });
    });

    // Fermer le modal
    const modalClose = $('.modal-close');
    if (modalClose) {
        modalClose.addEventListener('click', closeResourceModal);
    }

    const resourceModal = $('#resource-modal');
    if (resourceModal) {
        resourceModal.addEventListener('click', function(e) {
            if (e.target === resourceModal) closeResourceModal();
        });
    }

    // Onglets du modal
    $$('.modal-tab').forEach(function(tab) {
        tab.addEventListener('click', function() { switchModalTab(tab.dataset.tab); });
    });

    // Formulaire de connexion
    const loginForm = $('#login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Selection du role
    $$('.role-option').forEach(function(opt) {
        opt.addEventListener('click', function() { selectRole(opt.dataset.role); });
    });

    // Recherche
    const searchInput = $('#home-search');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') handleSearch();
        });
    }

    // Categories rapides
    $$('.category-card').forEach(function(card) {
        card.addEventListener('click', function() {
            const category = card.dataset.category;
            if (category === 'scolaire' || category === 'culturelle') {
                navigateTo('catalogue');
                appState.expandedTrees.add(category);
                renderCatalogue();
            }
        });
    });

    // Fermer le dropdown au clic externe
    document.addEventListener('click', function(e) {
        const dropdown = $('#user-dropdown');
        const avatar = $('#nav-user-avatar');
        if (dropdown && !dropdown.contains(e.target) && e.target !== avatar) {
            dropdown.classList.remove('show');
        }
    });

    // Initialiser la page d'accueil
    navigateTo('home');
});
