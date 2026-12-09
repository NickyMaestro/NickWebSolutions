// NICK WEB SOLUTIONS - script.js - All logic here
let selectedPkg = 12000;
let selectedPkgName = "Business Package";
let testimonials = [];
let testiIndex = 0;

// Load testimonials from data.json (4th language)
fetch('data.json')
  .then(res => res.json())
  .then(data => {
    testimonials = data.testimonials;
    if(testimonials.length > 0) showTesti(0);
  })
  .catch(() => {
    // Fallback if data.json fails
    testimonials = [
      {t:'"Nick made our boutique website in 2 days. Now customers order on WhatsApp every day. Best KES 12,000 I ever spent!"', n:'— Mary, Boutique Owner, Nyahururu Town'},
      {t:'"My Agrovet now has an online shop. Farmers order and pay with M-Pesa."', n:'— Kamau, Agrovet Owner, Mwariki'},
      {t:'"Professional, fast, and cheap. He explained everything on WhatsApp."', n:'— Pastor John, Church, Nyahururu'}
    ];
    showTesti(0);
  });

function toggleMenu(){
  document.getElementById('mobileMenu').classList.toggle('show');
}

function selectPackage(name, price, el){
  selectedPkg = price;
  selectedPkgName = name.charAt(0).toUpperCase() + name.slice(1) + " Package";
  document.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  document.getElementById('pkg').value = price;
  calc();
  document.getElementById('calculator').scrollIntoView({behavior:'smooth'});
}

function calc(){
  let base = parseInt(document.getElementById('pkg').value);
  let pkgName = document.getElementById('pkg').options[document.getElementById('pkg').selectedIndex].text.split(' - ')[0];
  selectedPkgName = pkgName + " Package";
  let extras = 0;
  let extrasList = [];
  document.querySelectorAll('input[type=checkbox]:checked').forEach(cb => {
    extras += parseInt(cb.value);
    extrasList.push(cb.dataset.name);
  });
  let total = base + extras;
  document.getElementById('total').innerText = "KES " + total.toLocaleString();
  document.getElementById('deposit').innerText = "Deposit: KES " + Math.round(total/2).toLocaleString();
  let sum = "You get: " + selectedPkgName;
  if(extrasList.length) sum += " + " + extrasList.join(", ");
  sum += ". Ready in " + (base===5000?"1 day":base===12000?"2-3 days":"4-5 days") + ".";
  document.getElementById('summary').innerText = sum;
  return total;
}

function orderWhatsApp(){
  let total = calc();
  let msg = "Hi Nick Web Solutions! I want to order: " + document.getElementById('summary').innerText + " Total is KES " + total.toLocaleString() + " (Deposit KES " + Math.round(total/2).toLocaleString() + "). Please start my project.";
  window.open("https://wa.me/254740263610?text=" + encodeURIComponent(msg), "_blank");
}

function sendForm(){
  let name = document.getElementById('bizName').value.trim();
  let type = document.getElementById('bizType').value;
  let msg = document.getElementById('bizMsg').value.trim();
  if(!name){ alert("Please enter your Business Name"); return; }
  if(!type){ alert("Please choose what you sell"); return; }
  let text = "Hi Nick! My business is " + name + " (" + type + "). " + (msg || "I want a website.") + " What is the price?";
  window.open("https://wa.me/254740263610?text=" + encodeURIComponent(text), "_blank");
}

function showTesti(i){
  if(!testimonials.length) return;
  testiIndex = i;
  document.getElementById('testiText').innerText = testimonials[i].t;
  document.getElementById('testiName').innerText = testimonials[i].n;
  document.querySelectorAll('.dot').forEach((d,idx) => d.classList.toggle('active', idx===i));
}

setInterval(() => {
  if(testimonials.length) showTesti((testiIndex+1) % testimonials.length);
}, 5000);

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('show'); });
});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

window.addEventListener('load', () => {
  let h = location.hash.replace('#','');
  if(['packages','calculator','work','faq','contact'].includes(h)){
    document.getElementById(h).scrollIntoView({behavior:'smooth'});
  }
});
calc();