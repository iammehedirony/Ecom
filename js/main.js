


// local storage
let allProduct = JSON.parse(localStorage.getItem('products')) || []

// image slider

const slides = document.querySelectorAll(".slides img");
let slideIndex = 0;
let intervalId = null;

document.addEventListener("DOMContentLoaded", initializeSlider);

function initializeSlider() {
  if (slides.length > 0) {
    slides[slideIndex].classList.add("displaySlide");
    intervalId = setInterval(nextSlide, 5000);
  }
}

function showSlide(index) {
  if (index >= slides.length) {
    slideIndex = 0;
  }
  else if (index < 0) {
    slideIndex = slides.length - 1;
  }

  slides.forEach(slide => {
    slide.classList.remove("displaySlide");
  });
  slides[slideIndex].classList.add("displaySlide");
}

function prevSlide() {
  clearInterval(intervalId);
  slideIndex--;
  showSlide(slideIndex);
}

function nextSlide() {
  slideIndex++;
  showSlide(slideIndex);
}









// create category btns
const categoryBtn = async() => {
  const res = await fetch('/api/category.json')
  const data = await res.json()
  createBtn(data)
}

const createBtn = (category) => {
  const categoryContainer = document.getElementById('category_container')
  category.forEach(btn => {
    const div = document.createElement('div')

    div.innerHTML = `
   
    <button onclick='loadByCategory("${btn.category}")' id='${btn.category}' class="w-full bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-700 text-center p-3 sm:p-4 flex flex-col justify-center items-center gap-y-2 cursor-pointer transition-all duration-200 ease-in-out transform hover:scale-105 category_btn">
        <i class="${btn.category_icon} text-3xl sm:text-4xl mb-2 sm:mb-3"></i>
        <span class="text-xs sm:text-sm font-medium  leading-tight">${btn.category}</span>
    </button>

    `
    categoryContainer.append(div)
  })
 }



// create all cards

const fetchAllProduct = async () => {
  const res = await fetch('/api/allProduct.json')
  const data = await res.json()
  createCards(data)
}

const createCards = (card) => {
  const card_container = document.getElementById('card_container')
  card_container.innerHTML = ''
  card.forEach(card => {
    const div = document.createElement('div')
    div.className = 'bg-white max-w-sm rounded-lg shadow-xl overflow-hidden flex flex-col w-full category_btn'
    div.innerHTML = `
         <div class="relative h-56 sm:h-64 w-full flex items-center justify-center p-4">
            <img src=${card.image} alt="Laptop"
              class="max-h-full max-w-full object-contain rounded-md">
          </div>
          <div class="p-6 flex-grow">
            <div class="flex items-center justify-between">
            <h3 class="text-xl font-semibold text-gray-800 mb-1">${card.productName}</h3>
            <div class="flex items-center mb-2 text-yellow-400 text-xs">
              <i class="fas fa-star"></i>
              <i class="fas fa-star"></i>
              <i class="fas fa-star"></i>
              <i class="fas fa-star"></i>
              <i class="fas fa-star-half-alt"></i>
            </div>
          </div>
            <div class="mb-3">
              <span class="text-2xl font-bold text-gray-900">$${card.price}</span>
              <span class="text-sm text-gray-500 line-through ml-2">$${card.price * 4}</span>
            </div>
            <p class="text-sm text-gray-500 mb-4">Total Stocks Available: <span
                class="font-semibold text-green-600">${card.quantity}</span></p>
            <div class="flex items-center mb-4">
              <span  class="text-sm font-medium text-gray-700 mr-2">Quantity (Pieces):</span>
              <div class="flex items-center border border-gray-300 rounded-md">
                <button onClick="updateMinas('${card.productId}')" type="button"
                  class="px-3 py-1.5 text-gray-700  rounded-l-md cursor-pointer">
                  <i class="fas fa-minus"></i>
                </button>
                <p class='w-12 text-center border-none py-1.5' id="quantity-${card.productId}">1</p>
            <button onClick="updatePlus('${card.productId}','${card.quantity}')" type="button"
                  class="px-3 py-1.5 text-gray-700  rounded-r-md cursor-pointer">
                  <i class="fas fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
          <div class="p-6 pt-0 flex items-center justify-center gap-4">
            <button onclick="openModal('${card.productId}')"                  
              class="w-[50%] cursor-pointer bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md transition duration-150 ease-in-out flex items-center justify-center">
              Details
            </button>
            <button
            onClick="addToCart('${card.productId}', '${card.price}')"
              class="w-[50%] cursor-pointer bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md transition duration-150 ease-in-out flex items-center justify-center">
              <i class="fas fa-shopping-cart mr-2"></i> Add To Cart
            </button>
          </div>
    `

    card_container.append(div)
  })
}


// loadByCategory

const loadByCategory = async(category) => {
  const res = await fetch('/api/allProduct.json')
  const data = await res.json()
  
  const categoryData = data.filter(product => product.category === category)
  createCards(categoryData)

  resetBtn()
  const activeBtn = document.getElementById(`${category}`)

  activeBtn.classList.remove('bg-slate-50', 'hover:bg-slate-100' ,'text-slate-700' )
  activeBtn.classList.add('bg-black', 'text-white')
  
  
}

const resetBtn = () => {
  const allBtn = document.getElementsByClassName('category_btn')

  for (btn of allBtn) {
    btn.classList.remove('bg-black', 'text-white')
    btn.classList.add('bg-slate-50', 'hover:bg-slate-100' ,'text-slate-700')
  }
}



// show modal

async function openModal(id) { 

  const res = await fetch('/api/allProduct.json')
  const data = await res.json()

  const card = data.find(item=> item.productId === id)
  showModalContent(card)

  document.getElementById('modalContainer').classList.add('show')

}

function closeModal() {
  document.getElementById('modalContainer').classList.remove('show')
}


function showModalContent(card) {
  const content = document.getElementById('modalContentBox')
  content.innerHTML = ""
  const div = document.createElement('div')
  div.className = 'text-center space-y-2'
  div.innerHTML = `
   <h4 class="text-xl font-medium">${card.productName}</h4>
    <p class="text-slate-500">$${card.price}</p>
    <p class="text-slate-500">${card.description}</p>
  `
  content.append(div)
}

const  updateMinas = (id) => {
  const quantityEle = document.getElementById(`quantity-${id}`)
  const value = parseFloat(quantityEle.innerText)

  let count = value
  if (value > 1) {
    count--
    quantityEle.innerText = count
  }
}

const updatePlus = (id, quantity) => {
  const quantityEle = document.getElementById(`quantity-${id}`)
  const value = parseFloat(quantityEle.innerText)

  let count = value
  if (value < parseInt(quantity)) {
    count++
    quantityEle.innerText = count
  }

}



// add to cart
const addToCart = (id, price) => {
  const quantityEle = document.getElementById(`quantity-${id}`);
  const quantity = parseInt(quantityEle.innerText);
  const productPrice = parseFloat(price);

  const existingProduct = allProduct.find(product => product.productId === id);

  if (existingProduct) {
    existingProduct.quantity += quantity;
    existingProduct.totalPrice =  existingProduct.quantity * productPrice
  } else {
    const cartItem = { productId: id, totalPrice:quantity * productPrice , initialPrice: productPrice, quantity };
    allProduct.push(cartItem);
  }

  localStorage.setItem('products', JSON.stringify(allProduct));
  updateCart();
  showToast('add',id)
}

const updateCart = () => {
  const cart_length = document.getElementById('cart_length')
  cart_length.innerText = `(${allProduct.length})`
}

//  inicial render
categoryBtn()
fetchAllProduct()
updateCart()