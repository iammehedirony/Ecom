// local storage
let allProduct = JSON.parse(localStorage.getItem('products')) || []

const updateCart = () => {
  const cart_length = document.getElementById('cart_length')
  cart_length.innerText = `(${allProduct.length})`
}

updateCart()