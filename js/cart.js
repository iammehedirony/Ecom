


// local storage
let allProduct = JSON.parse(localStorage.getItem('products')) || []

const cart_length = document.getElementById('cart_length')
cart_length.innerText = `(${allProduct.length})`

const getApiData = async() =>{
  const res = await fetch('/api/allProduct.json')
  const data = await res.json()
  return data
}

// all cart data
const getAllData = async () => {
  const tbody = document.getElementById('body_content')
  const sm = document.getElementById('cart-content')
  tbody.innerHTML = ""
  sm.innerHTML = ""

  if (allProduct.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center py-10 text-xl font-medium text-gray-500">Data Not Found</td>
      </tr>
    `
    return
  }

  const fetchData = await getApiData()
  allProduct.forEach(cart => {
    const productData = fetchData.find(item => item.productId === cart.productId)
    showCart(productData, cart)
  
  });
}

const showCart = (product, cart) => {
  const tbody = document.getElementById('body_content')
  const sm = document.getElementById('cart-content')
    const tr = document.createElement('tr')
    tr.className = 'border-b-gray-400 border-b'
    tr.innerHTML = `
    <td class="px-4 py-3">
          <img src=${product.image} alt="Galaxy A56" class="w-12 h-12 object-cover rounded">
      </td>
      <td class="px-4 py-3 font-medium text-gray-900">
          ${product.productName}
      </td>
      <td class="px-4 py-3 text-center">
          <span class=" text-gray-500 block">${product.quantity}</span>
      </td>
      <td class="py-3 text-center">
        <div class="flex items-center justify-center border border-gray-300 rounded-md">
          <button onClick="updateMinas('${cart.productId}')" type="button"
            class="px-3 cursor-pointer py-1.5 text-gray-700 hover:bg-gray-100 rounded-l-md w-full">
            <i class="fas fa-minus"></i>
          </button>
          <p  class='w-20 quantity-${cart.productId} text-center border-none py-1.5'>${cart.quantity}</p>
          <button  onClick="updatePlus('${cart.productId}','${product.quantity}')" type="button"
            class="px-3 w-full cursor-pointer py-1.5 text-gray-700 hover:bg-gray-100 rounded-r-md ">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </td>
      <td  class="px-4 price-${cart.productId} py-3 text-right text-xl font-semibold">$${cart.totalPrice}</td>
      <td class="px-4 py-3 text-center">
          <button onClick="handleDelete('${cart.productId}')" class="bg-black text-white px-4 py-3 rounded-lg cursor-pointer">
              <i class="fas fa-trash-alt icon-valign text-xl"></i>
          </button>
      </td>`
  
  
  const div = document.createElement('div')
  div.className = 'flex items-center border-b border-gray-200 pb-6 mb-6'
  div.innerHTML = `
        <div class="w-1/4">
            <img src=${product.image} alt="Apple 20W USB C Power Adapter 3 Pin"
                class="rounded-md w-full h-auto object-cover border border-gray-200">
        </div>

        <div class="w-3/4 ml-4 flex flex-col justify-between">
            <div class="flex items-center justify-between">
                <h2 class="text-lg font-medium text-gray-700">${product.productName}</h2>

                <div class="flex justify-end items-center mb-4">
                    <button onClick="handleDelete('${cart.productId}')" class="text-red-500 hover:text-red-700 focus:outline-none">
                        <i class="fas fa-trash-alt text-xl"></i>
                    </button>
                    </div>
            </div>
            <div class="flex items-center justify-between mt-2">
                <div class="flex items-center border border-gray-300 rounded">
                      <div class="flex items-center justify-center border border-gray-300 rounded-md">
          <button onClick="updateMinas('${cart.productId}')" type="button"
            class="px-3 cursor-pointer py-1.5 text-gray-700 hover:bg-gray-100 rounded-l-md w-full">
            <i class="fas fa-minus"></i>
          </button>
          <p class='w-20 quantity-${cart.productId} text-center border-none py-1.5'>${cart.quantity}</p>
          <button  onClick="updatePlus('${cart.productId}','${product.quantity}')" type="button"
            class="px-3 w-full cursor-pointer py-1.5 text-gray-700 hover:bg-gray-100 rounded-r-md ">
            <i class="fas fa-plus"></i>
          </button>
        </div>
                </div>
                <div class="text-right">
                    <p class="text-lg price-${cart.productId} font-semibold text-orange-500">$${cart.totalPrice}</p>
                </div>
            </div>
        </div>

  `
   
   tbody.append(tr)
   sm.append(div)
    
}


const  updateMinas = (id) => {
  const quantityEle = document.querySelectorAll(`.quantity-${id}`)
  const priceEle = document.querySelectorAll(`.price-${id}`)
  const quantity = parseFloat(quantityEle[0].innerText)


  let count = quantity
  if (quantity > 1) {
    count--
    quantityEle.forEach(item => {
      item.innerText = count
    })

    // update localStoragae
    const findProduct = allProduct.find(item => item.productId === id)
    findProduct.quantity = count
    findProduct.totalPrice = count * findProduct.initialPrice

    priceEle.forEach(ele => {
      ele.innerText = `$${count * findProduct.initialPrice}`
    })
    localStorage.setItem('products', JSON.stringify(allProduct))

    updateSubTotal()
    showToast('decrease')
  }
}

const updatePlus = (id, quantity) => {
  const quantityEle = document.querySelectorAll(`.quantity-${id}`)
  const priceEle = document.querySelectorAll(`.price-${id}`)
  const increaseQn = parseFloat(quantityEle[0].innerText)


  let count = increaseQn
  if (increaseQn < parseInt(quantity)) {
    count++
    quantityEle.forEach(item => {
      item.innerText = count
    })

     // update localStoragae
     const findProduct = allProduct.find(item => item.productId === id)
    findProduct.quantity = count
    findProduct.totalPrice = count * findProduct.initialPrice
    priceEle.forEach(ele => {
      ele.innerText = `$${count * findProduct.initialPrice}`
    })
     
    localStorage.setItem('products', JSON.stringify(allProduct))
    updateSubTotal()
    showToast('increase')
  }

}


const handleDelete = (id) => {
  allProduct = allProduct.filter(item => item.productId !== id)
  localStorage.setItem('products', JSON.stringify(allProduct))
  getAllData()
  updateSubTotal()
  cart_length.innerText = `(${allProduct.length})`
  showToast('delete', id)
}


const updateSubTotal = () => {
  const subTotalEle = document.querySelectorAll('.sub_total')
  const totalEle = document.querySelectorAll('.total')

 const subTotal = allProduct.reduce((acc, product) => product.totalPrice + acc, 0)
  subTotalEle.forEach(ele => {
    ele.innerText = `$${subTotal}`
  })
  
  if (subTotal) {
    const totalPrice = subTotal - 5
    totalEle.forEach(total => {
      total.innerText = `$${totalPrice}`
    })
  } 
  else {
    totalEle.forEach(total => {
      total.innerText = `$0.0`
    })
  }
  
}

getAllData()
updateSubTotal()