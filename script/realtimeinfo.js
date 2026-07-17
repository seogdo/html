import { getLiveWeather } from './weatherAPI.js';

const citySelect = document.querySelector('#city-select');
const weatherBox = document.querySelector('#weather-box');

citySelect.addEventListener('change', async function(event) {

    console.log("선택된 옵션의 값:", event.target.value);

    const selectedValue = event.target.value;
    if (selectedValue === "none") {
        weatherBox.innerHTML = "<p>도시를 선택하세요.</p>";
        return;
    }

    const coords = selectedValue.split(',');
    const cityName = citySelect.options[citySelect.selectedIndex].text;

    weatherBox.innerHTML = "<p>모듈을 통해 실시간 수신 중... 📡</p>";

    const weatherInfo = await getLiveWeather(coords[0], coords[1]);

    if (weatherInfo) {
        weatherBox.innerHTML = `
            <div class="weather-widget">
                <h4 class="weather-widget-title">⛅ 실시간 피드 : ${cityName}</h4>
                
                <div class="weather-grid-box">
                    <div class="weather-item temp-item">
                        <span class="icon">🌡️</span>
                        <div class="info-text">
                            <span class="label">현재 기온</span>
                            <strong class="value">${weatherInfo.temp}°C</strong>
                        </div>
                    </div>
                    
                    <div class="weather-item humidity-item">
                        <span class="icon">💧</span>
                        <div class="info-text">
                            <span class="label">현재 습도</span>
                            <strong class="value">${weatherInfo.humidity}%</strong>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
        weatherBox.innerHTML = "<p>데이터를 불러오지 못했습니다.</p>";
    }
});