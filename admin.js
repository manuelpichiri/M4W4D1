const descriptionProduct = document.querySelector(".description");
const brandProduct = document.querySelector(".brand");
const imageUrlProduct = document.querySelector(".imageUrl");
const priceProduct = document.querySelector(".price");
const submitButton = document.querySelector(".button-submit");
const select = document.querySelector("select");
const navbarSearchInput = document.querySelector(".input-navbar");
const form = document.querySelector(".form-navbar");
const productForm = document.querySelector(".form-product");
const table = document.querySelector(".table-body");
const inputName = document.querySelector(".name-input");
const idInputField = document.querySelector(".id-input");

const verificationUrl = (product) => {
  const validateUrlImage =
    /^(https?:\/\/(?:www\.)?[\w-]+(?:\.[\w-]+)+(?:[\w\-./?%&=+#:@]*)?)$/;

  return validateUrlImage.test(product);
};
const token =
  "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGViYjc4ZWY0ZWVkNTAwMTVhOWNhYjIiLCJpYXQiOjE3NjIxODk0NDUsImV4cCI6MTc2MzM5OTA0NX0.YgYHEs-6QIJlAkD80dcQhlQaYB-U2FBme3UzByg4WDY";

const product = () => {
  return {
    name: inputName.value,
    description: descriptionProduct.value,
    brand: brandProduct.value,
    imageUrl: imageUrlProduct.value,
    price: priceProduct.value,
  };
};

const getParams = async () => {
  try {
    const response = await fetch(
      `https://striveschool-api.herokuapp.com/api/product/`,
      {
        headers: {
          "Content-type": "application/json",
          Authorization: token,
        },
      }
    );
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error.message);
  }
};

const addProduct = async (product) => {
  try {
    const response = await fetch(
      `https://striveschool-api.herokuapp.com/api/product/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(product),
      }
    );
    return await response.json();
  } catch (error) {
    console.log(error.message);
  }
};

const deleteProduct = async (id) => {
  try {
    const response = await fetch(
      `https://striveschool-api.herokuapp.com/api/product/${id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
      }
    );
    return await response.json();
  } catch (error) {
    console.log(error.message);
  }
};

const modifyProduct = async (id, product) => {
  try {
    const response = await fetch(
      `https://striveschool-api.herokuapp.com/api/product/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(product),
      }
    );
    return await response.json();
  } catch (error) {
    console.log(error.message);
  }
};

productForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const selectValue = select.value;
  const imageUrl = imageUrlProduct.value;
  const newProduct = product();
  if (!verificationUrl(imageUrl)) {
    alert("Inserici un URL valido");
    return;
  }

  if (selectValue === "POST") {
    if (idInputField.value.trim() !== "") {
      alert("NON inserire id per un nuovo prodotto");
      return;
    }
    await addProduct(newProduct);
    console.log("hai inserito un nuovo prodotto");
  } else if (selectValue === "DELETE") {
    const id = idInputField.value;
    if (idInputField.value === "") {
      alert("Inserisci un id per proseguire");
      return;
    }
    await deleteProduct(id);
    console.log("prodotto cancellato");
  } else if (selectValue === "PUT") {
    const id = idInputField.value;
    if (idInputField.value === "") {
      alert("Inserisci un id per proseguire");
      return;
    }
    await modifyProduct(id, newProduct);
    console.log("prodotto aggiornato");
  }
  tableClear();
  const response = await getParams();
  response.forEach((data) => {
    tablePopulation(data);
  });
});

const tablePopulation = (data) => {
  const line = document.createElement("tr");
  const idElement = document.createElement("td");
  const nameElement = document.createElement("td");
  const brandElement = document.createElement("td");
  const priceElement = document.createElement("td");
  idElement.innerText = data._id;
  nameElement.innerText = data.name;
  brandElement.innerText = data.brand;
  priceElement.innerText = data.price;
  line.append(idElement, nameElement, brandElement, priceElement);
  table.appendChild(line);
};

const tableClear = () => {
  table.innerHTML = "";
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  tableClear();
  const response = await getParams();
  response.forEach((data) => {
    tablePopulation(data);
  });
});
