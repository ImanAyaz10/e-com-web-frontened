
    function addToCart(productName) {
      const msg = document.getElementById('cart-message');
      msg.innerText = `${productName} added to cart!`;
      msg.style.display = 'block';
      setTimeout(() => {
        msg.style.display = 'none';
      }, 2000);
    }

    function scrollToProducts() {
      document.getElementById('product-section').scrollIntoView({ behavior: 'smooth' });
    }