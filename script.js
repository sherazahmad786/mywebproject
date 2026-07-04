function getWeather(){

    let city = document.getElementById("city").value;

    let apiKey = "a4ce94cb8b0c989ec27040b90d55fa34";

    let url ="https://api.openweathermap.org/data/2.5/weather?q="+ city +"&appid="+ apiKey +"&units=metric";

    fetch(url)

    .then(function(response){

        return response.json();

    })

    .then(function(data){
        console.log(data);

        if(data.cod == "404"){

            document.getElementById("result").innerHTML =
            "❌ City Not Found";

        }

        else{

            document.getElementById("result").innerHTML =

            "<h2>" + data.name + "</h2>" +

            "<p>🌡 Temperature : " + data.main.temp + " °C</p>" +

            "<p>☁ Weather : " + data.weather[0].description + "</p>" +

            "<p>💧 Humidity : " + data.main.humidity + "%</p>" +

            "<p>🌬 Wind : " + data.wind.speed + " m/s</p>";

        }

    });

}