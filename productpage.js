const params = new URLSearchParams(window.location.search);
const card = document.querySelector(".card");
const img = document.querySelector(".img-details");
const title = document.querySelector(".details-title");
const brand = document.querySelector(".details-brand");
const price = document.querySelector(".details-price");

const token =
  "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGViYjc4ZWY0ZWVkNTAwMTVhOWNhYjIiLCJpYXQiOjE3NjIxODk0NDUsImV4cCI6MTc2MzM5OTA0NX0.YgYHEs-6QIJlAkD80dcQhlQaYB-U2FBme3UzByg4WDY";
const productId = params.get("id");

const getProduct = async () => {
  try {
    const response = await fetch(
      `https://striveschool-api.herokuapp.com/api/product/${productId}`,
      {
        headers: {
          "Content-type": "application/json",
          Authorization: token,
        },
      }
    );
    return await response.json();
  } catch (error) {
    console.log(error.message);
  }
};

getProduct().then((data) => {
  img.src = data.imageUrl;
  title.innerText = data.name;
  brand.innerText = data.brand;
  price.innerText = data.price + " €";
});
