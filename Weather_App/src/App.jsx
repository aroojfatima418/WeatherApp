import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("Lahore");
  const [weather, setWeather] = useState(null);

  const Api_call = "eebcdd3e34af4362848171406252308";
  const FetchData = async () => {
    try {
      let data = await fetch(
        `https://api.weatherapi.com/v1/current.json/forecast.json?key=${Api_call}&q=${city}&days=8&aqi=no`
      );
      let result = await data.json();
      console.log(result);
      setWeather(result);
    } catch (error) {
      console.error("Error catching", error);
    }
  };

  useEffect(() => {
    FetchData();
  }, []);

  return (
    <>
      <div className="container shadow-2xl rounded-4xl p-7 my-3">
        <div className="flex gap-5">
          <input
            className="bg-transparent shadow-2xl border-1 cursor-pointer rounded-xl px-4 py-1"
            onChange={(e) => {
              setCity(e.target.value);
            }}
            placeholder="Enter City"
            type="search"
            value={city}
          />
          <button
            className="border-1 bg-transparent rounded-xl cursor-pointer px-3 py-0.5"
            onClick={FetchData}
          >
            Get Weather
          </button>
        </div>
        {weather && (
          <div className="flex flex-col justify-items-start">
            <div className="flex justify-between items-center">
              <h3 className="text-4xl font-bold my-3">
                {weather.location.name}
              </h3>
              <div>
                <p className="text-xl font-bold">
                  {weather.location.localtime}
                </p>
                <div className="flex gap-2">
                  <p>
                    <img
                      src="/sunny_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg"
                      alt=""
                    />
                  </p>
                  <p className="text-lg">
                    {weather.forecast.forecastday[0].astro.sunrise}
                  </p>
                </div>
                <div className="flex gap-2">
                  <p>
                    <img
                      src="/brightness_2_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg"
                      alt=""
                    />
                  </p>
                  <p className="text-lg">
                    {weather.forecast.forecastday[0].astro.moonrise}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-around">
              <div className=" flex flex-col items-center w-1/2">
                <p className="text-xl">{weather.current.condition.text}</p>
                <p>
                  <img
                    src="/weather_mix_200dp_B7B7B7_FILL0_wght400_GRAD0_opsz48.svg"
                    width={153}
                  />
                </p>
                <p className="text-4xl">{weather.current.temp_c}°C</p>
              </div>
              <div className="flex flex-col gap-5 justify-center">
                <div className="flex gap-2">
                  <p>
                    <img
                      src="/cloud_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg"
                      alt=""
                    />
                  </p>
                  <p>{weather.current.cloud}%</p>
                </div>
                <div className="flex gap-2">
                  <p>
                    <img
                      src="/rainy_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg"
                      alt=""
                    />
                  </p>
                  <p>
                    {weather.forecast.forecastday[0].day.daily_chance_of_rain}%
                  </p>
                </div>
                <div className="flex gap-2">
                  <p>
                    <img
                      src="/device_thermostat_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg"
                      alt=""
                    />
                  </p>
                  <p>{weather.current.feelslike_c}°C</p>
                </div>
                <div className="flex gap-2">
                  <p>
                    <img
                      src="/humidity_mid_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg"
                      alt=""
                    />
                  </p>
                  <p>{weather.current.humidity}</p>
                </div>
                <div className="flex gap-2">
                  <p>
                    <img
                      src="/air_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg"
                      alt=""
                    />
                  </p>
                  <p>{weather.current.wind_kph}</p>
                </div>
                <div className="flex gap-2">
                  <p>
                    <img
                      src="/compress_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg"
                      alt=""
                    />
                  </p>
                  <p>{weather.current.pressure_in}</p>
                </div>
              </div>
            </div>
            <h3 className="font-bold text-xl">Today</h3>
            <div className="flex my-2 big_capsule overflow-x-scroll gap-2 w-100">
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>12:00AM</p>
                <p>{weather.forecast.forecastday[0].hour[0].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>01:00AM</p>
                <p>{weather.forecast.forecastday[0].hour[1].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>02:00AM</p>
                <p>{weather.forecast.forecastday[0].hour[2].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>03:00AM</p>
                <p>{weather.forecast.forecastday[0].hour[3].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>04:00AM</p>
                <p>{weather.forecast.forecastday[0].hour[4].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>05:00AM</p>
                <p>{weather.forecast.forecastday[0].hour[5].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>06:00AM</p>
                <p>{weather.forecast.forecastday[0].hour[6].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>07:00AM</p>
                <p>{weather.forecast.forecastday[0].hour[7].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>08:00AM</p>
                <p>{weather.forecast.forecastday[0].hour[8].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>09:00AM</p>
                <p>{weather.forecast.forecastday[0].hour[9].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>10:00AM</p>
                <p>{weather.forecast.forecastday[0].hour[10].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>11:00AM</p>
                <p>{weather.forecast.forecastday[0].hour[11].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>12:00PM</p>
                <p>{weather.forecast.forecastday[0].hour[12].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>01:00PM</p>
                <p>{weather.forecast.forecastday[0].hour[13].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>02:00PM</p>
                <p>{weather.forecast.forecastday[0].hour[14].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>03:00PM</p>
                <p>{weather.forecast.forecastday[0].hour[15].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>04:00PM</p>
                <p>{weather.forecast.forecastday[0].hour[16].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>05:00PM</p>
                <p>{weather.forecast.forecastday[0].hour[17].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>06:00PM</p>
                <p>{weather.forecast.forecastday[0].hour[18].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>07:00PM</p>
                <p>{weather.forecast.forecastday[0].hour[19].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>08:00PM</p>
                <p>{weather.forecast.forecastday[0].hour[20].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>09:00PM</p>
                <p>{weather.forecast.forecastday[0].hour[21].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>10:00PM</p>
                <p>{weather.forecast.forecastday[0].hour[22].temp_c}°C</p>
              </div>
              <div className="flex capsule gap-3 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p>11:00PM</p>
                <p>{weather.forecast.forecastday[0].hour[23].temp_c}°C</p>
              </div>
            </div>
            <h3 className="font-bold text-xl">Weekly Forecast</h3>
            <div className="flex my-2 big_capsule overflow-x-scroll gap-2 w-100">
              <div className="flex capsule gap-1 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p className="text-lg">Tue</p>
                <div className="flex gap-0 w-18">
                  <p><img src="/device_thermostat_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[1].day.avgtemp_c}°C</p>
                </div>
                <div className="flex gap-1">
                  <p><img src="/rainy_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[1].day.daily_chance_of_rain}%</p>
                </div>
              </div>
               <div className="flex w-32 capsule gap-1 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p className="text-lg">Wed</p>
                <div className="flex gap-0 w-18">
                  <p><img src="/device_thermostat_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[2].day.avgtemp_c}°C</p>
                </div>
                <div className="flex gap-1">
                  <p><img src="/rainy_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[2].day.daily_chance_of_rain}%</p>
                </div>
              </div>
               <div className="flex w-32 capsule gap-1 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p className="text-lg">Thu</p>
                <div className="flex gap-0 w-18">
                  <p><img src="/device_thermostat_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[3].day.avgtemp_c}°C</p>
                </div>
                <div className="flex gap-1">
                  <p><img src="/rainy_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[3].day.daily_chance_of_rain}%</p>
                </div>
              </div>
               <div className="flex w-32 capsule gap-1 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p className="text-lg">Fri</p>
                <div className="flex gap-0 w-18">
                  <p><img src="/device_thermostat_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[4].day.avgtemp_c}°C</p>
                </div>
                <div className="flex gap-1">
                  <p><img src="/rainy_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[4].day.daily_chance_of_rain}%</p>
                </div>
              </div>
               <div className="flex w-32 capsule gap-1 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p className="text-lg">Sat</p>
                <div className="flex gap-0 w-18">
                  <p><img src="/device_thermostat_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[5].day.avgtemp_c}°C</p>
                </div>
                <div className="flex gap-1">
                  <p><img src="/rainy_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[5].day.daily_chance_of_rain}%</p>
                </div>
              </div>
               <div className="flex w-32 capsule gap-1 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p className="text-lg">Sun</p>
                <div className="flex gap-0 w-18">
                  <p><img src="/device_thermostat_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[6].day.avgtemp_c}°C</p>
                </div>
                <div className="flex gap-1">
                  <p><img src="/rainy_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[6].day.daily_chance_of_rain}%</p>
                </div>
              </div>
               <div className="flex w-32 capsule gap-1 flex-col rounded-3xl justify-center items-center shadow-2xl p-1.5">
                <p className="text-lg">Mon</p>
                <div className="flex gap-0 w-18">
                  <p><img src="/device_thermostat_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[7].day.avgtemp_c}°C</p>
                </div>
                <div className="flex gap-1">
                  <p><img src="/rainy_24dp_B7B7B7_FILL0_wght400_GRAD0_opsz24.svg" alt="" /></p>
                  <p>{weather.forecast.forecastday[7].day.daily_chance_of_rain}%</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
