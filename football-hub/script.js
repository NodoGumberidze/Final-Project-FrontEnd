
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
    menu.classList.toggle('active');
});


window.addEventListener('scroll', () => {
    document.getElementById('header')
        .classList.toggle('scrolled', window.scrollY > 50);
});


const leaguesContainer = document.getElementById('leaguesContainer');

async function getLeagues() {
    try {
        const response = await fetch(
            'https://api.football-data.org/v4/competitions',
            {
                method: 'GET',
                headers: {
                    'X-Auth-Token': 'YOUR_API_KEY_HERE'
                }
            }
        );

        if (!response.ok) {
            throw new Error('API blocked');
        }

        const data = await response.json();
        renderLeagues(data.competitions);

    } catch (error) {
        console.warn('Using fallback data');

       
        const fallbackData = [
            { name: 'Premier League', area: { name: 'England' } },
            { name: 'La Liga', area: { name: 'Spain' } },
            { name: 'Serie A', area: { name: 'Italy' } },
            { name: 'Bundesliga', area: { name: 'Germany' } }
        ];

        renderLeagues(fallbackData);
    }
}

function renderLeagues(leagues) {
    leaguesContainer.innerHTML = '';

    leagues.forEach(league => {
        let image = 'images/premier-league.png';

        if (league.name.includes('La Liga')) image = 'images/laliga.png';
        if (league.name.includes('Serie A')) image = 'images/serie-a.png';
        if (league.name.includes('Bundesliga')) image = 'images/bundesliga.png';

        leaguesContainer.innerHTML += `
            <article class="league-card">
                <img src="${image}" alt="${league.name}">
                <h3>${league.name}</h3>
                <p>${league.area.name}</p>
            </article>
        `;
    });
}


getLeagues();



document.getElementById('registerForm').addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email) || password.length < 6) {
        alert('Invalid data');
    } else {
        alert('Registered successfully');
    }
});


document.getElementById('togglePassword').addEventListener('click', () => {
    const pass = document.getElementById('password');
    pass.type = pass.type === 'password' ? 'text' : 'password';
});


const cookies = document.getElementById('cookies');

if (localStorage.getItem('cookiesAccepted')) {
    cookies.style.display = 'none';
}

document.getElementById('acceptCookies').addEventListener('click', () => {
    localStorage.setItem('cookiesAccepted', true);
    cookies.style.display = 'none';
});


document.getElementById('scrollTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

ScrollReveal().reveal('section', { distance: '50px', duration: 800 });
