// local storage
let allProduct = JSON.parse(localStorage.getItem('products')) || []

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


updateCart()