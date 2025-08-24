const navbar = `<nav class="container px-6 lg:px-0 mx-auto flex justify-between items-center py-6">
  <!-- logo -->
   <div>
     <a href="/index.html">
       <div class="text-xl font-black uppercase flex items-center gap-3 text-black">
        <span class=" bg-black text-white px-2 py-1">Nothing</span>
        <span class="hidden lg:block">store</span>
       </div>
     </a>
   </div>


   <!-- navigation -->
  <div  class="flex items-center gap-3">
  <div id="navContainer" class="bg-black lg:bg-transparent hidden lg:block text-white lg:text-black absolute lg:static right-0 lg:right-auto top-0 lg:top-auto pt-26 min-h-screen lg:min-h-0 lg:pt-0 w-80 lg:w-full z-50 lg:z-0">
    
    <ul class="flex items-center flex-col lg:flex-row  gap-3 font-medium text-xl">
    <button onClick="closeNav()" class="lg:hidden text-3xl font-bold bg-white text-black px-4 py-2 absolute left-6 top-5 rounded-xl">x</button>
      <li class="relative group w-35 text-center  flex items-center justify-center">
        <a class="hover:text-white hover:bg-black w-full py-3" href="index.html">Home</a>
        <span
        onClick="closeNav()"
          class="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
      </li>
      <li class="relative group w-35 text-center  flex items-center justify-center">
        <a class="hover:text-white hover:bg-black w-full py-3" href="product.html">Product</a>
        <span
          class="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
      </li>
      <li class="relative group w-35 text-center  flex items-center justify-center">
        <a class="hover:text-white hover:bg-black w-full py-3" href="contract.html">Contract</a>
        <span
          class="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
      </li>
    </ul>
    </div>

   
    <div>
      <a href="cart.html"><button class="text-xl w-26 cursor-pointer bg-black px-4 py-2 text-white font-bold flex items-center gap-2 rounded-xl"><img class="w-10" src="/assets/icons8-cart-90.png" alt=""><span id="cart_length">(0)</span></button></a>
    </div>

    <div class="text-3xl font-bold">
    <button class="lg:hidden" onClick="openNav()"><i class="fa-solid fa-bars"></i></button>
    </div>
  </div >
 </nav>`

 const navbarEle = document.querySelector('.navbar')
 navbarEle.insertAdjacentHTML('afterbegin', navbar)