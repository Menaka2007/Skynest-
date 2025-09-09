document.addEventListener("DOMContentLoaded", function () {
  var productContainer = document.querySelector(".products");
  var search = document.getElementById("search");
  var productList = productContainer.querySelectorAll(".product-box");

  search.addEventListener("keyup", function () {
    var enteredValue = search.value.toUpperCase();

    for (var i = 0; i < productList.length; i++) {
      var productName = productList[i].querySelector("p").textContent.toUpperCase();

      if (productName.indexOf(enteredValue) < 0) {
        productList[i].style.display = "none";
      } else {
        productList[i].style.display = "block";
      }
    }
  });
});
