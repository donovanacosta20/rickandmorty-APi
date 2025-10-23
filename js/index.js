const API = 'https://rickandmortyapi.com/api/character';
const cardContainer = document.getElementById('card-container');
const btnPrevious = document.getElementById('btn-previous');
const btnNext = document.getElementById('btn-next');
let previousPage, nextPage = null;

async function fetchingData(path) {
    const response = await fetch(path)
    const data = await response.json();

    return data;
}

btnPrevious.addEventListener('click', async () => {
    if (previousPage) {
        loadingInformation(previousPage)
        moveToTop();
    }
});

btnNext.addEventListener('click', async () => {
    if (nextPage) {
        loadingInformation(nextPage);
        moveToTop();
    }
    checkActiveButton();
});

cardContainer.innerHTML = `
    <div class="d-flex justify-content-center alert" >
        <div class="spinner-border" role="status">
        </div>
    </div>
`;

loadingInformation(API);

async function loadingInformation(path) {
    let { info, results } = await fetchingData(path);
    loadingCards(results);
    nextPage = info.next;
    previousPage = info.prev;

    checkActiveButton();
}

function loadingCards(results) {
    cardContainer.innerHTML = '';
    results.forEach(item => {
        cardContainer.innerHTML += createCard(item.name, item.image, item.gender, item.species, item.status, item.location)
    })
}

function createCard(name, image, gender, species, status, location) {
    return `
        <div class="col-12 col-md-5 col-xl-3">
            <div class="card mb-3 mx-auto">
                <div class="row g-0">
                    <div class="col-12 col-lg-6">
                    <img src="${image}" class="img-fluid rounded-start" alt="${name}-image.png" loading="lazy">
                    </div>
                    <div class="col-12 col-lg-6">
                        <div class="card-body">
                            <h5 class="card-title">${name}</h5>
                            <p class="card-text"><i class="fa-solid fa-venus-mars"></i>${gender}</p>
                            <p class="card-text"><i class="fa-solid fa-person"></i>${species}</p>
                            <p class="card-text"><i class="fa-solid fa-heart-pulse"></i>${status}</p>
                            <p class="card-text"><i class="fa-solid fa-earth-americas"></i>${location.name}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function moveToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function checkActiveButton() {
    if (previousPage && nextPage) {
        btnPrevious.classList.remove('disabled')
        btnNext.classList.remove('disabled')
    }

    if (!previousPage) {
        btnPrevious.classList.add('disabled')
    }

    if (!nextPage) {
        btnNext.classList.add('disabled');
    }
}