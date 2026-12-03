const API_URL = "https://api.lipas.fi/v2/lois";
export async function fetchLipasData() {
    const response = await fetch(
   API_URL + "?types=fire-pit&page=1&page-size=100"
);

if (!response.ok) {
    throw new Error("Haku epäonnistui");
}

const data = await response.json();
console.log(data);
return data.items;
}