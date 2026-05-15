let data = [
  [
    "./img/card1.jpg",
    "Mini Pizza",
    "FD-001",
    87,
  ],
  [
    "./img/card2.jpg",
    "Burger Classique",
    "FD-002",
    13,
  ],
  [
    "./img/card3.jpg",
    "Café Latte",
    "FD-003",
    25,
  ],
  [
    "./img/card4.jpg",
    "Jus de Fruits",
    "FD-004",
    28,
  ],
  [
    "./img/card5.jpg",
    "Pâtisseries Orientales",
    "FD-005",
    19,
  ],  [
    "./img/card6.jpg",
    "Gâteau au Chocolat",
    "FD-006",
    67,
  ],  [
    "./img/card7.jpg",
    "Sandwich Poulet",
    "FD-007",
    44,
  ],  [
    "./img/card8.jpg",
    "Salade Mixte",
    "FD-008",
    12,
  ],  [
    "./img/card9.jpg",
    "Tacos Viande",
    "FD-009",
    64,
  ],  [
    "./img/card10.jpg",
    "Frites Épicées",
    "FD-0010",
    73,
  ],  [
    "./img/card11.jpg",
    "Chicken Burger",
    "FD-0011",
    45,
  ],
  [
    "./img/carD12.jpg",
    "Nuggets de Poulet",
    "FD-0012",
    70,
  ]
];

let editIndex = -1;

function afficher(list = data) {
  let box = document.getElementById("Cards");
  let empty = document.getElementById("emptyMsg");

  if (list.length === 0) {
    box.innerHTML = "";
    empty.style.display = "block";
    return;
  }

  empty.style.display = "none";

  let html = "";

  for (let i = 0; i < list.length; i++) {
    html += `
      <div class="col-lg-3 col-md-4 col-sm-6" >
        <div class="card food-card p-2 text-center">
          <img src="${list[i][0]}"  class="prod-img">
          <h6 class="fw-bold mb-1">${list[i][1]}</h6>
          <p>${list[i][2]}</p>
          <span class="price-tag">${list[i][3]} DH</span>
 

          <button onclick="editItem(${i})" class="btn btn-success btn-sm w-100 mt-2">
            modifier
          </button>

          <button onclick="deleteItem(${i})" class="btn btn-danger btn-sm w-100 mt-2">
            delete
          </button>
        </div>
      </div>
    `
;

  }

  box.innerHTML = html;
}


function deleteItem(i) {
  data.splice(i, 1);
  afficher();
}


function editItem(i) {
  let item = data[i];

  document.getElementById("productName").value = item[1];
  document.getElementById("prod").value = item[3];
  document.getElementById("Descri").value = item[4];

  editIndex = i;
}


function ajouter() {
  let name = document.getElementById("productName").value;
  let price = document.getElementById("prod").value;
  let desc = document.getElementById("Descri").value;
  let file = document.getElementById("image").files[0];

  if (!name || !price || !desc) {
    alert("fill all inputs");
    return;
  }


  if (editIndex !== -1) {
    data[editIndex][1] = name;
    data[editIndex][3] = price;
    data[editIndex][4] = desc;

    if (file) {
      let reader = new FileReader();
      reader.onload = function (e) {
        data[editIndex][0] = e.target.result;
        afficher();
      };
      reader.readAsDataURL(file);
    }

    editIndex = -1;
    document.getElementById("productForm").reset();
    afficher();
    return;
  }

 
  if (!file) {
    alert("choose image");
    return;
  }

  let reader = new FileReader();

  reader.onload = function (e) {
    data.push([e.target.result, name, "FD-NEW", price, desc]);
    afficher();
    document.getElementById("productForm").reset();
  };

  reader.readAsDataURL(file);
}


document.getElementById("searchInput").addEventListener("input", function () {
  let text = this.value.toLowerCase();

  let result = data.filter(p =>
    p[1].toLowerCase().includes(text) ||
    p[2].toLowerCase().includes(text)
  );

  afficher(result);
});

afficher();