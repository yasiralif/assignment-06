
// aita diye ami spinar load korbo
const mngSpiner = (status) => {
  const spinner = document.getElementById('spiner');
  const card = document.getElementById('card');
  if (status==true) {
    spinner.classList.remove("hidden");
    card.classList.add("hidden");
  } else {
    spinner.classList.add("hidden");
    card.classList.remove("hidden");
  }
};

const catgory = () => {
  
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((response) => response.json())
    .then((data) => dsiplayCatagory(data.categories));
};
// aita diye all ctagory ection ta dekha jai
const dsiplayCatagory = (lesson) => {
  const catagory = document.getElementById("category-list");

  catagory.innerHTML = "";
  for (const lessons of lesson) {
    const catagoryDiv = document.createElement("div");
    // catagoryDiv.innerText=lessons.category_name;
    catagoryDiv.innerHTML = `  
               <button onclick="idCall(${lessons.id})"  id="" class="catagory-btn w-full text-left px-4 py-2 mt-2 text-xl mx-1 text-gray-700 focus:bg-green-600 focus:text-white rounded-lg">
${lessons.category_name}
</button>
`;

    catagory.append(catagoryDiv);
  }
};
catgory();
// ai khan theke tree data load hoi 
const tree = () => {
  mngSpiner(true);
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((tresData) => {
      mngSpiner(false);
      treesDisplay(tresData.plants)});
};

// aita diye all tress section ta dekha jai
const treesDisplay = (alif) => {
  
  const cardContainer = document.getElementById("card");
  cardContainer.innerHTML = "";
  for (const aliff of alif) {
    const newDiv = document.createElement("div");
    newDiv.innerHTML = `     <div class="max-w-[343px] w-full min-h-[430px] h-full ">
        <div
          class="bg-white rounded-3xl shadow border border-gray-200 p-4 sm:p-6 hover:shadow-2xl" 
        >
          <!-- image  -->
          <div class="w-full h-48 sm:h-56 bg-gray-200 rounded-2xl mb-5">
             <img src="${
               aliff.image
             }" class='w-full h-48 sm:h-56 rounded-2xl ' alt="" srcset="">
          
          </div>

          <!-- title -->
          <h2 class="text-xl font-semibold text-gray-900" onclick="loadNameModle(${
            aliff.id
          })" >${aliff.name}</h2>

          <!-- description -->
          <p class="mt-2 text-gray-600 text-sm leading-relaxed min-h-[115px] ">
          ${aliff.description}
          </p>

          <!-- tag + price -->
          <div class="mt-4 flex items-center justify-between">
            <span
              class="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium"
            >
             ${aliff.category}
            </span>
            <span class="text-gray-900 font-semibold">৳${aliff.price}</span>
          </div>

          <!-- button -->
          <button
            class="mt-5 w-full rounded-2xl bg-green-600 text-white font-semibold cursor-pointer py-3 shadow-sm hover:bg-green-700 focus:ring-green-500"  onclick='cartCall(${JSON.stringify(
              aliff
            )})'
          >
            Add to Cart
          </button>
        </div>
      </div>
`;
    cardContainer.appendChild(newDiv);
  }
};
tree();

// this is all sectio show card
const idCall = (id) => {
  mngSpiner(true);
  fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then((res) => res.json())
    .then((data) => {
      mngSpiner(false);
      lif(data.plants)
    });
};
// aita diye card gula dekha jai add to cart ya
const lif = (d) => {
  const cardContainer = document.getElementById("card");
  cardContainer.innerHTML = "";
  for (const aaa of d) {
    const newDiv = document.createElement("div");
    newDiv.innerHTML = `     <div class="max-w-[343px] w-full min-h-[430px] h-full ">
        <div
          class="bg-white rounded-3xl shadow border border-gray-200 p-4 sm:p-6 hover:shadow-2xl" 
        >
          <!-- image  -->
          <div class="w-full h-48 sm:h-56 bg-gray-200 rounded-2xl mb-5">
             <img src="${
               aaa.image
             }" class='w-full h-48 sm:h-56 rounded-2xl ' alt="" srcset="">
          
          </div>

          <!-- title -->
          <h2 class="text-xl font-semibold text-gray-900" onclick="loadNameModle(${
            aaa.id
          })">${aaa.name}</h2>

          <!-- description -->
          <p class="mt-2 text-gray-600 text-sm leading-relaxed min-h-[115px] ">
          ${aaa.description}
          </p>

          <!-- tag + price -->
          <div class="mt-4 flex items-center justify-between">
            <span
              class="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium"
            >
             ${aaa.category}
            </span>
            <span class="text-gray-900 font-semibold">৳${aaa.price}</span>
          </div>

          <!-- button -->
          <button
            class="mt-5 w-full rounded-2xl bg-green-600 text-white font-semibold cursor-pointer py-3 shadow-sm hover:bg-green-700 focus:ring-green-500"  onclick='cartCall(${JSON.stringify(
              aaa
            )})'
          >
            Add to Cart
          </button>
        </div>
      </div>
`;

    cardContainer.appendChild(newDiv);
  }
};

// thsi is add to cart section
// aita diye card yar price  gula dekha jai
const cartCall = (data) => {
  const totalElement = document.getElementById("your-total");
  let currentTotal = parseInt(totalElement.innerText);

  const cartContainer = document.getElementById("add-to-cart-container");

  const neDiv = document.createElement("div");
  neDiv.innerHTML = `
    <div class="bg-green-50 rounded-xl p-4 flex justify-between items-center mt-3">
      <div>
        <p class="font-semibold text-gray-700" >${data.name}</p>
        <p class="text-gray-500 text-sm">৳${data.price} × 1</p>
      </div>
      <button class="text-gray-400 hover:text-red-500">
        <i class="fa-solid fa-x"></i>
      </button>
    </div>
  `;

  cartContainer.append(neDiv);

  currentTotal += data.price;
  totalElement.innerText = currentTotal;
  const buttons = neDiv.querySelectorAll("button");
  // console.log(buttons);

  buttons.forEach((b) => {
    b.addEventListener("click", () => {
      const Negtotal = parseInt(totalElement.innerText) - data.price;
      totalElement.innerText = Negtotal;
      // console.log(Negtotal);
      neDiv.remove();
    });
    // console.log(totalElement.innerText);
  });
};
// aita theke modal ta id nei
const loadNameModle = (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => loadNameDisplay(data.plants));
};

// aita theke modal yar data load hoi
const loadNameDisplay = (id) => {
  console.log(id.name);
  const h3 = document.getElementById("h3");
  const img = document.getElementById("img");
  img.innerHTML = "";
  const newImg = document.createElement("div");
  newImg.innerHTML = `<div class="w-full h-48 sm:h-56 bg-gray-200 rounded-2xl mb-5">
             <img src="${id.image}" class='w-full h-48 sm:h-56 rounded-2xl ' alt="" srcset=""></img>`;
  img.append(newImg);
  const p = document.getElementById("p");
  const price = document.getElementById("price");
  const catagoryShow = document.getElementById("catagoryShow");
  catagoryShow.innerText=`${id.category}`
  price.innerText = `${id.price}`;
  p.innerText = `${id.description}`;
  h3.innerText = `${id.name}`;
  document.getElementById("my_modal_5").showModal();
};

// ai khan theke button gula activr and remove hoi
const buttons = document.querySelectorAll(".catagory-btn");
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.remove("bg-white", "text-green-600", "border");
    btn.classList.add("bg-green-600", "text-white");
  });
});

