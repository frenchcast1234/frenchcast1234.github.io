/* ================= Drawers ================= */

function openDrawer() {
    document.getElementById('drawer').classList.add('active');
    document.getElementById('drawer-overlay').classList.add('active');
}

function closeDrawer() {
    document.getElementById('drawer').classList.remove('active');
    document.getElementById('drawer-overlay').classList.remove('active');
}

function openEndDrawer(event, section) {
    event.preventDefault();

    const data = endDrawerContent[section];
    if (!data) {
        return;
    }

    document.getElementById('enddrawer-title').textContent = data.title;
    document.getElementById('enddrawer-content').innerHTML =
        typeof data.content === 'function'
            ? data.content()
            : data.content;

    document.getElementById('enddrawer').classList.add('active');
    document.getElementById('enddrawer-overlay').classList.add('active');
}

function closeEndDrawer() {
    document.getElementById('enddrawer').classList.remove('active');
    document.getElementById('enddrawer-overlay').classList.remove('active');
}

/* ================= Dark Mode ================= */

function toggleTheme() {
    document.body.classList.toggle('dark');
    localStorage.setItem(
        'theme',
        document.body.classList.contains('dark') ? 'dark' : 'light'
    );
}

(function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
    }
})();

/* ================= Content ================= */

let userRepos = [];

function renderCard(title, meta, url) {
    if (url) {
        return `
            <a href="${url}" target="_blank" class="card-link">
                <div class="card">
                    <div class="card-title">${title}</div>
                    <div class="card-meta">${meta}</div>
                </div>
            </a>
        `;
    } else {
        return `
            <div class="card">
                <div class="card-title">${title}</div>
                <div class="card-meta">${meta}</div>
            </div>
        `;
    }
}

const endDrawerContent = {
    about: {
        title: 'À propos',
        content: `
            <p>Développeur passionné par la création de jeux vidéo.</p>
        `
    },

    projects: {
        title: 'Projets GitHub',
        content: () =>
            userRepos.length === 0
                ? '<p>Aucun projet trouvé</p>'
                : userRepos
                    .slice(0, 10)
                    .map(repo =>
                        renderCard(
                            repo.name,
                            `${repo.language || 'Inconnu'} • ⭐ ${repo.stargazers_count}`
                        )
                    )
                    .join('')
    },
    other: {
        title: 'Autres',
        content: () =>
            [
                { title: 'Jeux indépendants', meta: 'Prototypes et concepts originaux', url: 'https://example.com/games' },
                { title: 'Site personnel', meta: 'En cours de développement', url: 'https://example.com' },
                { title: 'Expériences JavaScript', meta: 'Canvas, animations, UI', url: 'https://example.com/js' }
            ]
            .map(item => renderCard(item.title, item.meta, item.url))
            .join('')
    }
};

/* ================= GitHub ================= */

const username = 'frenchcast1234';

async function loadProfile() {
    try {
        const userResponse = await fetch(
            `https://api.github.com/users/${username}`
        );
        const user = await userResponse.json();

        const reposResponse = await fetch(
            `https://api.github.com/users/${username}/repos?sort=updated`
        );
        userRepos = await reposResponse.json();

        document.getElementById('name').textContent =
            user.name || user.login;

        document.getElementById('bio').textContent =
            user.bio || 'Développeur';

        document.getElementById('stats').innerHTML = `
            <div><span>Dépôts</span><span>${user.public_repos}</span></div>
            <div><span>Followers</span><span>${user.followers}</span></div>
            <div><span>Following</span><span>${user.following}</span></div>
        `;

        document.getElementById('github-link').href = user.html_url;
    } catch (error) {
        console.error(error);
    }
}

loadProfile();
