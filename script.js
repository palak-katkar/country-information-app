const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");
const countryInfo = document.getElementById("countryInfo");

searchBtn.addEventListener("click", searchCountry);

countryInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchCountry();
    }
});

async function searchCountry() {

    const countryName = countryInput.value.trim();

    if (!countryName) {
        countryInfo.innerHTML = "<p>Please enter a country name.</p>";
        return;
    }

    countryInfo.innerHTML = "<p>Searching...</p>";

    try {
        const response = await fetch(
            `https://countries.dev/name/${encodeURIComponent(countryName)}`
        );

        if (!response.ok) {
            throw new Error("Country not found");
        }

        const data = await response.json();

        // Find exact country name first
        const country = Array.isArray(data)
            ? data.find(c => c.name.toLowerCase() === countryName.toLowerCase()) || data[0]
            : data;

        if (!country) {
            throw new Error("Country not found");
        }

        const currency = country.currencies?.[0];

        countryInfo.innerHTML = `
            <div class="country-card">

                <img src="${country.flags.png}" alt="Flag of ${country.name}">

                <h2>${country.name}</h2>

                <div class="country-details">

                    <p><strong>Capital:</strong> ${country.capital || "N/A"}</p>

                    <p><strong>Population:</strong> ${country.population?.toLocaleString("en-IN") || "N/A"}</p>

                    <p><strong>Region:</strong> ${country.region || "N/A"}</p>

                    <p><strong>Currency:</strong>
                    ${currency ? currency.name + " (" + currency.symbol + ")" : "N/A"}</p>

                </div>

            </div>
        `;

    } catch (error) {

        countryInfo.innerHTML =
            "<p>Country not found. Please try again.</p>";

    }
}