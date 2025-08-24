

// create all cards

const fetchAllProduct = async () => {
  const res = await fetch('/api/allProduct.json')
  const data = await res.json()
  createCards(data)
}


fetchAllProduct()