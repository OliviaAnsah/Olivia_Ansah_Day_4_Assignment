require("dotenv").config();
const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.static("public"));

const PORT = 3000;

app.get("/api/weather", async (req, res) => {
  const city = req.query.city;
  const apiKey = process.env.WEATHER_API_KEY;

  if (!city) return res.json({ error: "City name is required" });

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await axios.get(url);
    const data = response.data;

    res.json({
      name: data.name,
      temp: data.main.temp,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      icon: data.weather[0].icon,
      wind: data.wind.speed,
    });

  } catch (err) {
    res.json({ error: "City not found. Try another city." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running → http://localhost:${PORT}`);
});