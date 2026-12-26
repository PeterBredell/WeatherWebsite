# Weather Website

A small web page that shows the current weather for a city, using [WeatherAPI](https://www.weatherapi.com/). Built with plain HTML, CSS and JavaScript.

It shows the conditions, the temperature and the "feels like" temperature.

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/PeterBredell/WeatherWebsite.git
   cd WeatherWebsite
   ```

2. Get a free API key from [WeatherAPI](https://www.weatherapi.com/) and set it as `key` in `script.js`. Do not commit the key.
3. Start a local server and open <http://localhost:8000>:

   ```bash
   python -m http.server 8000
   ```

The [hosted page](https://peterbredell.github.io/WeatherWebsite/) shows the layout only. It cannot fetch weather because the API key is not published.
