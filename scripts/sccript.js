let bagItems;
let bagstr = localStorage.getItem("bagItems");
bagItems = bagstr ? JSON.parse(bagstr) : [];

function addToBack(itemId) {
  bagItems.push(itemId);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));

  displayBagIcon();
}

function displayBagIcon() {
  let bagItemsElement = document.querySelector(".bag-item-count");
  if (bagItems.length > 0) {
    bagItemsElement.style.visibility = "visible";
    bagItemsElement.innerText = bagItems.length;
  } else {
    bagItemsElement.style.visibility = "hidden";
  }
}

displayBagIcon();

function displayItems(fileredItems) {
  let itemContainerElement = document.querySelector(".itemes-container");
  if (!itemContainerElement) {
    return;
  }
  itemContainerElement.innerHTML = "";
  fileredItems.forEach((item) => {
    itemContainerElement.innerHTML += `
        <div class="item-container">
            <img class="item-image" src="${item.image}" alt="item-image" />
            <div class="rating">${item.rating.stars} || ${item.rating.count}</div>
            <div class="company-name">${item.company}</div>
            <div class="item-name">${item.item_name}</div>
            <div class="price">
                <span class="current-price">Rs ${item.current_price}</span>
                <span class="original-price">Rs ${item.original_price}</span>
                <span class="discount">(${item.discount_percentage}% off)</span>
            </div>
            <div>
                <button class="add-to-bag" onclick="addToBack(${item.id})">Add to Bag</button>
            </div>
        </div>`;
  });
}

displayItems(items);
let searchBox = document.querySelector(".search_input");
searchBox.addEventListener("input", function () {
  let searchText = searchBox.value.toLowerCase();
  let fileredItems = items.filter(
    (item) =>
      item.item_name.toLowerCase().includes(searchText) ||
      item.company.toLowerCase().includes(searchText)
  );
  displayItems(fileredItems);
});

