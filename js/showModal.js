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