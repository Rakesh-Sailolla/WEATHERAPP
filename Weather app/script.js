const APIkey = '06978d677f016bf4de2102d1461bc6fa';
let userinput = document.getElementById("userinput");


let button = document.getElementById("getweather");

button.addEventListener("click", () => {
    cityinput=userinput.value.trim();

    if (cityinput === "") {
        alert("Please enter city name");
        return;
    }

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityinput)}&appid=${APIkey}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        console.log(data);
        if (data.cod !== 200) {
          alert(data.message);
          return;
        }

        let tempC = (data.main.temp - 273.15).toFixed(1);
        let feelsC = (data.main.feels_like - 273.15).toFixed(1);

        let button=document.getElementById("getweather");
        let temp=document.getElementById("temp")
        let feelslike=document.getElementById("feelslike");
        let discription=document.getElementById("discription");
        let clouds=document.getElementById("clouds");
        let humidity=document.getElementById("humidity");
        let windspeed=document.getElementById("windspeed");
        let pressure=document.getElementById("pressure");
        let sunrise=document.getElementById("sunrise");
        let sunset=document.getElementById("sunset");


        temp.innerHTML=tempC
        cityname.innerHTML=data.name
        discription.innerHTML=data.weather[0].description
        clouds.innerHTML=data.clouds.all
        feelslike.innerHTML=feelsC
        humidity.innerHTML=data.main.humidity
        windspeed.innerHTML=data.wind.gust
        pressure.innerHTML=data.main.pressure

// Convert sunrise/sunset (UNIX → readable time)
        let sunriseTime = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
        let sunsetTime = new Date(data.sys.sunset * 1000).toLocaleTimeString();
        document.getElementById("sunrise").innerHTML = sunriseTime;
        document.getElementById("sunset").innerHTML = sunsetTime;
        document.querySelector(".card").style.opacity = "1";


      
      })
       .catch(err => {
        console.log(err);
        alert("City not found!");
      });

      userinput.value="";




    })