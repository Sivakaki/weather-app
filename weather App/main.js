console.log("welcome to Weather App...");

const country = document.getElementById('country');
const search = document.getElementById('search');
const name = document.getElementById('name');
const time = document.getElementById('time');
const temp = document.getElementById("temp");
const windspeed = document.getElementById("windspeed");

// function to get location lattitude and longitude 
async function getlocation() {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${country.value}&count=1&language=en&format=json`;
  
  const response = await fetch(url);
  const result = await response.json();
  if(!result.results || result.results.length === 0){
    throw new Error("City not Found");
  }
  return{
    latitude : result.results[0].latitude,
    longitude :result.results[0].longitude
  };
}

//funtion to get weather data from lattitude and longitude
async function getweather() {
  const location = await getlocation();

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m`;
  
  const response = await fetch(url);
  const result = await response.json();
  
  return result;
}

//main logic
const weather = async (e) =>{
  try{
    const data = await getweather();
    name.innerHTML = country.value.toUpperCase();
    time.innerHTML = data.current.time;
    temp.innerHTML = data.current.temperature_2m +" "+ data.current_units.temperature_2m;
    windspeed.innerHTML = data.current.wind_speed_10m +" "+ data.current_units.wind_speed_10m;
  } catch(err){
    console.log(err.message);
  }
  country.value = "";
}

search.addEventListener('click',weather);
country.addEventListener('keypress',(e)=>{
  if(e.key === "Enter"){
    weather();
  }
});