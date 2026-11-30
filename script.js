// Product favorites and contact form validation.
const products = ["Signature Loaf", "Sourdough Bread", "Croissants", "Celebration Cakes"];
let favorites = [];
const storageKey = "northStarFavorites";

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    favorites = Array.isArray(saved) ? products.filter(item => saved.includes(item)) : [];
  } catch (error) { favorites = []; }
}

function toggleFavorite(item) {
  favorites = favorites.includes(item) ? favorites.filter(value => value !== item) : [...favorites, item];
  try { localStorage.setItem(storageKey, JSON.stringify(favorites)); }
  catch (error) { document.getElementById("favorite-count").textContent = "Storage unavailable."; }
  renderFavorites();
}

function renderFavorites() {
  const list = document.getElementById("favorite-list");
  list.replaceChildren();
  favorites.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  document.getElementById("favorite-count").textContent = favorites.length + " saved favorite(s)";
  document.querySelectorAll("#product-options button").forEach(button => {
    const selected = favorites.includes(button.dataset.product);
    button.setAttribute("aria-pressed", String(selected));
    button.textContent = (selected ? "Remove " : "Save ") + button.dataset.product;
  });
}

function setupFavorites() {
  const options = document.getElementById("product-options");
  if (!options) return;
  loadFavorites();
  products.forEach(item => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.product = item;
    button.addEventListener("click", () => toggleFavorite(item));
    options.appendChild(button);
  });
  renderFavorites();
}

const fieldIds = ["name", "email", "request", "pickup", "details"];
function showError(field, message) {
  document.getElementById(field.id + "-error").textContent = message;
  field.setAttribute("aria-invalid", String(Boolean(message)));
}

function validateForm() {
  const value = id => document.getElementById(id).value.trim();
  const errors = {
    name: value("name") ? "" : "Please enter your name.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email")) ? "" : "Please enter a valid email address.",
    request: value("request") ? "" : "Please choose a request type.",
    pickup: value("request") === "preorder" && !value("pickup") ? "Please select a pickup date." : "",
    details: value("details").length >= 5 ? "" : "Please enter at least 5 characters."
  };
  fieldIds.forEach(id => showError(document.getElementById(id), errors[id]));
  return fieldIds.filter(id => errors[id]);
}

function setupForm() {
  const form = document.getElementById("request-form");
  if (!form) return;
  form.noValidate = true;
  fieldIds.forEach(id => {
    const field = document.getElementById(id);
    const error = document.createElement("span");
    error.id = id + "-error";
    error.className = "field-error";
    error.setAttribute("aria-live", "polite");
    field.after(error);
    field.setAttribute("aria-describedby", error.id);
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const invalid = validateForm();
    document.getElementById("form-status").textContent = invalid.length ? "Please correct the highlighted fields." : "Your request is valid. Demo only: no request was sent.";
    if (invalid.length) document.getElementById(invalid[0]).focus();
  });
}
setupFavorites();
setupForm();
