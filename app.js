const DOMAIN = "setura.live";

function slugify(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");
}

function createRestaurant() {
    const input = document.getElementById("restaurantName");

    if (!input.value.trim()) {
        alert("Enter restaurant name");
        return;
    }

    const slug = slugify(input.value);
    const subdomain = `${slug}.${DOMAIN}`;

    let restaurants =
        JSON.parse(localStorage.getItem("restaurants")) || [];

    if (restaurants.some(r => r.slug === slug)) {
        alert("Restaurant already exists");
        return;
    }

    restaurants.push({
        id: Date.now(),
        name: input.value,
        slug,
        subdomain,
        createdAt: new Date().toISOString()
    });

    localStorage.setItem(
        "restaurants",
        JSON.stringify(restaurants)
    );

    input.value = "";

    displayRestaurants();
}

function displayRestaurants() {
    const restaurants =
        JSON.parse(localStorage.getItem("restaurants")) || [];

    document.getElementById("restaurants").innerHTML =
        restaurants.map(r => `
            <div style="margin:10px 0;padding:10px;border:1px solid #ccc">
                <b>${r.name}</b><br>
                Domain: ${r.subdomain}
            </div>
        `).join("");
}

displayRestaurants();