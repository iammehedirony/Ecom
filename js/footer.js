const footer = `<footer class="bg-gray-900 text-white pt-12 pb-6">
  <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
    <!-- Logo + Info -->
    <div>
      <div class="text-xl font-black uppercase mb-4">
        <span class=" bg-blue-500 text-white px-2 py-1">Nothing</span>
        store
        </div>
      <p class="text-gray-300 text-sm mb-4">Welcome to Thapa EcomStore, your ultimate destination for cutting-edge
        gadgets!</p>

   <img src="/src/assets/cards.png" alt="">
    </div>

    <!-- Shopping Links -->
    <div>
      <h3 class="font-semibold mb-4">SHOPPING</h3>
      <ul class="space-y-2 text-gray-400 text-sm">
        <li><a href="#">Computer Store</a></li>
        <li><a href="#">Laptop Store</a></li>
        <li><a href="#">Accessories</a></li>
        <li><a href="#">Sales & Discount</a></li>
      </ul>
    </div>

    <!-- Experience Links -->
    <div>
      <h3 class="font-semibold mb-4">Experience</h3>
      <ul class="space-y-2 text-gray-400 text-sm">
        <li><a href="#">Contact Us</a></li>
        <li><a href="#">Payment Method</a></li>
        <li><a href="#">Delivery</a></li>
        <li><a href="#">Return and Exchange</a></li>
      </ul>
    </div>

    <!-- Newsletter -->
    <div>
      <h3 class="font-semibold mb-4">NEWSLETTER</h3>
      <p class="text-gray-400 text-sm mb-4">Be the first to know about new arrivals, sales & promos!</p>
      <input type="email" placeholder="Your Email"
        class="bg-gray-800 text-white placeholder-gray-400 text-sm px-4 py-2 w-full border-b border-gray-600 focus:outline-none focus:border-blue-500" />
    </div>
  </div>

  <!-- Bottom Copyright -->
  <div class="mt-10 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
    Design and Code by Rony
  </div>
</footer>`

const footerEle = document.querySelector('.footer')
footerEle.insertAdjacentHTML('afterbegin', footer)