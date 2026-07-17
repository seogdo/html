import { fetchLiveNewsGrid } from './newsAPI.js';

document.addEventListener('DOMContentLoaded', () => {
    const newsTitleArea = document.getElementById('news-title-date');
    if (newsTitleArea) {
        const now = new Date();
        const yy = String(now.getFullYear()).slice(-2);
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        newsTitleArea.textContent = ` (${yy}-${mm}-${dd})`;
    }

    const newsData = fetchLiveNewsGrid();

    if (newsData) {
        updateCard('card-biz', newsData.business);
        updateCard('card-soc', newsData.domestic);
        updateCard('card-pol', newsData.politics);
        updateCard('card-cul', newsData.entertainment);
        updateCard('card-tech', newsData.technology);
        updateCard('card-spo', newsData.sports);
    }
});

function updateCard(cardId, data) {
    const card = document.getElementById(cardId);
    if (!card) return;

    const titleEl = card.querySelector('h4');
    const descEl = card.querySelector('p');

    if (titleEl && data.title) titleEl.textContent = data.title;
    if (descEl && data.desc) descEl.textContent = data.desc;
}