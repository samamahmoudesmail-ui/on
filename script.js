window.addEventListener('load',()=>{

  const loader = document.getElementById('loader');

  if(loader){
    loader.style.display='none';
  }

});



// =========================
// DARK MODE
// =========================

const darkBtn =
document.getElementById('darkModeBtn');

if(darkBtn){

  darkBtn.addEventListener('click',()=>{

    document.body.classList.toggle('dark');

  });

}



// =========================
// CURSOR GLOW EFFECT
// =========================

const glow =
document.querySelector('.cursor-glow');

if(glow){

  document.addEventListener('mousemove',(e)=>{

    glow.style.left = e.pageX + 'px';

    glow.style.top = e.pageY + 'px';

  });

}



// =========================
// CURRENCY SYSTEM
// =========================

const currencySelect =
document.getElementById('currencySelect');

if(currencySelect){

  currencySelect.addEventListener('change',()=>{

    const value = currencySelect.value;

    const prices =
    document.querySelectorAll('.price');

    prices.forEach(price=>{

      const usd =
      Number(price.dataset.usd);

      if(value === 'EGP'){

        price.innerText =
        (usd * 50) + ' EGP';

      }

      else if(value === 'SAR'){

        price.innerText =
        (usd * 3.75) + ' SAR';

      }

      else{

        price.innerText =
        usd + ' USD';

      }

    });

  });

}



// =========================
// BUY NOW FUNCTION
// =========================

function goToProduct(){

  const token =
  localStorage.getItem('token');

  if(!token){

    alert('You Need To Login First');

    window.location.href='c:\\velore\\velore\\login.html';

    return;

  }


}



// =========================
// COMPLETE PURCHASE
// =========================

function completePurchase(){

  const paymentMethod =
  document.getElementById('paymentMethod');

  if(paymentMethod){

    alert(
      'Payment Method: ' +
      paymentMethod.value
    );

  }

  alert(
    'Order Submitted Successfully'
  );

  window.location.href='c:\\velore\\velore\\login.html';

}
