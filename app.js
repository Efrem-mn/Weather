let id = '9505fd1df737e20152fbd78cdb289b6a'; // your API key

let city = document.querySelector('.name');
let form = document.querySelector("form");
let temperature = document.querySelector('.temperature');
let description = document.querySelector('.description');
let valueSearch = document.getElementById('name');
let clouds = document.getElementById('clouds');
let humidity = document.getElementById('humidity');
let pressure = document.getElementById('pressure');
let main = document.querySelector('main');

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (valueSearch.value.trim() !== '') {
        searchWeather(valueSearch.value.trim());
    }
});

function searchWeather(searchTerm) {
    // Step 1: Geocode to get lat/lon for ANY city
    fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchTerm)}&limit=1&appid=${id}`)
        .then(res => res.json())
        .then(locations => {
            if (!locations.length) {
                showError();
                return;
            }

            let { lat, lon, name, country } = locations[0];

            // Step 2: Fetch weather with lat/lon
            fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${id}`)
                .then(res => res.json())
                .then(data => {
                    updateUI(data, name, country);
                })
                .catch(showError);
        })
        .catch(showError);
}

function updateUI(data, cityName, countryCode) {
    city.querySelector('figcaption').textContent = cityName;
    city.querySelector('img').src = `https://flagsapi.com/${countryCode}/shiny/32.png`;

    temperature.querySelector('img').src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
    temperature.querySelector('span').textContent = Math.round(data.main.temp);

    description.textContent = data.weather[0].description;
    clouds.textContent = data.clouds.all;
    humidity.textContent = data.main.humidity;
    pressure.textContent = data.main.pressure;

    valueSearch.value = '';
}

function showError() {
    main.classList.add('error');
    setTimeout(() => main.classList.remove('error'), 1000);
}

// Load default city
searchWeather('Addis Ababa');
