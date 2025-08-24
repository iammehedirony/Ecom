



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

