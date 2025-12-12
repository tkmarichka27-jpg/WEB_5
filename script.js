// Отримуємо посилання на елементи DOM
const loadBtn = document.getElementById('loadBtn');
const galleryContainer = document.getElementById('gallery-container');

// Функція для відображення стану завантаження
function showLoading() {
    galleryContainer.innerHTML = '<p class="loading">Завантаження фотографій...</p>';
    loadBtn.disabled = true;
}

// Функція для відображення помилки
function showError(message) {
    galleryContainer.innerHTML = `<p class="error">Помилка: ${message}</p>`;
}

// Функція для відображення галереї
function renderGallery(imageUrls) {
    let html = '';
    imageUrls.forEach(url => {
        html += `<img src="${url}" alt="Випадкове фото собаки" class="dog-image">`;
    });
    galleryContainer.innerHTML = html;
}

// Асинхронна функція для завантаження даних
async function loadDogImages() {
    showLoading(); 
    
    try {
        const API_URL = 'https://dog.ceo/api/breeds/image/random/6';
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Помилка мережі: ${response.status} ${response.statusText}`); 
        }

        const data = await response.json();
        
        if (data.status !== 'success' || !Array.isArray(data.message)) {
             throw new Error('Неочікуваний формат даних від API. Не вдалося отримати масив зображень.');
        }

        renderGallery(data.message);

    } catch (error) {
        console.error("Помилка завантаження фото собак:", error);
        showError(error.message);
    } finally {
        loadBtn.disabled = false;
    }
}

// Додаємо обробник події на кнопку
loadBtn.addEventListener('click', loadDogImages);

// Завантаження при першому відкритті сторінки
loadDogImages();
