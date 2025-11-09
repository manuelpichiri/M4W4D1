const navbarSearchInput = document.querySelector(".input-navbar");
const buttonImputNavbar = document.querySelector(".button-navbar");
const cardContainer = document.querySelector(".card-container");
const modalDialog = document.querySelector(".my-modal-dialog");
const divModal = document.querySelector(".div-modal-dialog");
const buttonModal = document.querySelector(".close-dialog-modal");
const adminLink = document.querySelector(".admin-link");
const adminUser = document.querySelector(".user-admin");
const adminPassword = document.querySelector(".password-admin");
const formAdmin = document.querySelector(".from-admin");
const dialogCart = document.querySelector(".my-modal-dialog-cart");
const cartButtonNav = document.querySelector(".cart-button-nav");
const cartDiv = document.querySelector(".cart-content");
const cartButtonClose = document.querySelector(".close-cart");

let cart = [];

const token =
  "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGViYjc4ZWY0ZWVkNTAwMTVhOWNhYjIiLCJpYXQiOjE3NjIxODk0NDUsImV4cCI6MTc2MzM5OTA0NX0.YgYHEs-6QIJlAkD80dcQhlQaYB-U2FBme3UzByg4WDY";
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

const createCardProduct = (product) => {
  const cardBase = document.createElement("div");
  const divImgProduct = document.createElement("div");
  const imgProduct = document.createElement("img");
  const divDescription = document.createElement("div");
  const titleProduct = document.createElement("a");
  const detailProduct = document.createElement("p");
  const priceProduct = document.createElement("p");
  const buttonCart = document.createElement("button");
  const divButtonCart = document.createElement("div");

  divButtonCart.classList.add("bg-dark", "d-flex", "justify-content-center");
  buttonCart.classList.add("btn", "text-light", "w-100");
  cardBase.classList.add("card-base");
  imgProduct.classList.add("image-card", "w-100");
  divImgProduct.classList.add("image-card-div", "w-100");
  divDescription.classList.add("text-card-div");
  titleProduct.classList.add("title-product");
  imgProduct.classList.add("card-img-background");
  detailProduct.classList.add("detail-product");

  imgProduct.src = product.imageUrl;
  titleProduct.innerText = product.name;
  detailProduct.innerText = product.description;
  priceProduct.innerText = "Price: " + product.price + " €";
  buttonCart.innerText = "Add";

  console.log("sono qui", product._id);

  buttonCart.addEventListener("click", () => {
    cart.push(product);
    console.log("Aggiunto al carrello:", product.name);
  });

  titleProduct.addEventListener("click", () => {
    window.location.href = `./productpage.html?id=${product._id}`;
  });

  divButtonCart.appendChild(buttonCart);
  divImgProduct.appendChild(imgProduct);
  divDescription.append(
    titleProduct,
    detailProduct,
    priceProduct,
    divButtonCart
  );
  cardBase.append(divImgProduct, divDescription);
  cardContainer.appendChild(cardBase);
};

buttonImputNavbar.addEventListener("click", async (event) => {
  event.preventDefault();
  clearProduct();
  const products = await getParams();
  products.forEach((product) => {
    createCardProduct(product);
  });
});

const clearProduct = () => {
  cardContainer.innerHTML = "";
};

const showLogin = () => {
  modalDialog.showModal();
};

const hideLogin = () => {
  modalDialog.close();
};
const hideCart = () => {
  dialogCart.close();
};
const showCart = () => {
  dialogCart.showModal();
};

adminLink.addEventListener("click", () => {
  showLogin();
});

buttonModal.addEventListener("click", () => {
  hideLogin();
});

formAdmin.addEventListener("submit", (event) => {
  event.preventDefault();
  if (adminUser.value === "admin" && adminPassword.value === "admin") {
    window.location.href = "./admin.html";
  } else {
    alert("Credenziali sbagliate riprova");
  }
});

const generateCartItem = (product) => {
  const divCart = document.createElement("div");
  const productTitle = document.createElement("p");
  const productPrice = document.createElement("p");

  const buttonDelete = document.createElement("button");

  divCart.classList.add(
    "d-flex",
    "justify-content-between",
    "align-items-center"
  );
  buttonDelete.classList.add("btn", "btn-danger");
  productPrice.classList.add("m-2");
  productTitle.classList.add("m-2");

  productPrice.innerText = product.price + " €";
  productTitle.innerText = product.name;
  buttonDelete.innerHTML = "❌";

  productPrice.classList.add("m-3");
  buttonDelete.addEventListener("click", () => {
    deleteProductFromCart(product.name);
  });
  divCart.append(productTitle, productPrice, buttonDelete);
  cartDiv.appendChild(divCart);
};

const deleteProductFromCart = (product) => {
  const arrayFilter = cart.filter(
    (singleProduct) =>
      singleProduct.name.toLowerCase() !== product.toLowerCase()
  );
  cart = arrayFilter;
};

cartButtonClose.addEventListener("click", () => {
  hideCart();
});

cartButtonNav.addEventListener("click", () => {
  showCart();
  cartDiv.innerHTML = "";
  cart.forEach((product) => {
    generateCartItem(product);
  });
});
console.log(cart);
