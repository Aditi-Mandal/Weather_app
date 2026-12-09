async function getWeather() {
    const city = document.getElementById("city").value;

    const apiKey = "382df8858f804b8b09c5923b284aaedc";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            document.getElementById("result").innerHTML = "City not found";
            return;
        }

        document.getElementById("result").innerHTML =
            `Temperature: ${data.main.temp}°C <br>
             Weather: ${data.weather[0].description}`;
    } catch (error) {
        document.getElementById("result").innerHTML = "Error fetching data";
    }
}
