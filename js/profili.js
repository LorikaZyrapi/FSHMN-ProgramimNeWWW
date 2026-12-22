// Profili: të dhënat e përdoruesit dhe lista e të preferuarave.

const user = getUser();
const favList = document.getElementById("fav-list");

function showFavorites() {
  const favorites = getFavorites();
  document.getElementById("fav-empty").hidden = favorites.length > 0;
  favList.innerHTML = "";

  favorites.forEach(function (product) {
    const row = makeRow(product);

    row.append(
      makeButton("Shto në shportë", "Shto në shportë " + product.title, function () {
        addToCart(product);
      }),
      makeButton("Hiqe", "Hiqe " + product.title, function () {
        toggleFavorite(product);
        showFavorites();
      })
    );
    favList.append(row);
  });
}

if (user === null) {
  // Pa hyrje nuk ka profil.
  location.replace("hyrja.html");
} else {
  document.getElementById("greeting").textContent = "Mirë se erdhe, " + user.name;
  document.getElementById("user-email").textContent = user.email;
  showFavorites();
}

document.getElementById("logout").addEventListener("click", function () {
  saveData("verde-user", null);
  location.href = "index.html";
});
