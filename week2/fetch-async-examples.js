const getUserData = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/1",
    );
    const user = await response.json();
    console.log(user);

    // Day 8: Template Literals aur Destructuring use karein
    const { name, email, company } = user;
    console.log(`User Name: ${name}`);
    console.log(`Working at: ${company.name}`);
  } catch (error) {
    console.error("Internet nahi chal raha!", error);
  }
};

getUserData();

const checkWeather = async (cityName) => {
  const apiKey = "7ebaaa9582f4bb9cb605afd0c03971b3";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`;

  const response = await fetch(url);
  const data = await response.json();
  console.log(data.weather);

  console.log(`${cityName} weather condition: ${data.weather[0].description}`);
};

// Button click par isay call karein
checkWeather("Karachi");

navigator.geolocation.getCurrentPosition(showPosition);

function showPosition(position) {
  console.log(
    "Latitude: " +
      position.coords.latitude +
      "<br>Longitude: " +
      position.coords.longitude,
  );

  //   x.innerHTML = "Latitude: " + position.coords.latitude +
  //   "<br>Longitude: " + position.coords.longitude;
}
