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