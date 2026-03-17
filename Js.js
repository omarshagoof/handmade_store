 const products = [
      {
        name: "Nile Blue Vase",
        price: 250,
        image: "https://images.pexels.com/photos/461428/pexels-photo-461428.jpeg?auto=compress&w=400&h=300&fit=crop",
        badge: "New",
        oldPrice: null
      },
      {
        name: "Terracotta Bowl",
        price: 150,
        image: "img/TS-BOWL_60c8dcf593d65.jpg",
        badge: "",
        oldPrice: null
      },
      {
        name: "Desert Sun Plate",
        price: 180,
        image: "img/images.jpeg",
        badge: "Discount",
        oldPrice: 300
      }
    ];


  if (sessionStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}


    function renderProducts(list) {
      const container = document.getElementById('product-list');
      container.innerHTML = '';
      if (list.length === 0) {
        container.innerHTML = '<p style="color:#a07a5a;font-size:1.1em;">No products found.</p>';
        return;
      }
      list.forEach((p, idx) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', p.name);
        card.onclick = () => openModal(p, idx);
        if (p.badge === "New") {
          card.innerHTML += `<span class="badge new">New</span>`;
        } else if (p.badge === "Discount") {
          let discount = p.oldPrice ? Math.round(100 - (p.price / p.oldPrice) * 100) : 0;
          card.innerHTML += `<span class="badge discount">-${discount}%</span>`;
        }
        card.innerHTML += `
          <img src="${p.image}" alt="${p.name}">
          <div class="title">${p.name}</div>
          <div>
            ${p.oldPrice ? `<span class="old-price">EGP${p.oldPrice.toFixed(2)}</span>` : ''}
            <span class="${p.oldPrice ? 'new-price' : 'price'}">EGP${p.price.toFixed(2)}</span>
          </div>
        `;
        container.appendChild(card);
      });
    }

    let modalProduct = null;
    function openModal(p, idx) {
      modalProduct = p;
      document.getElementById('modal').classList.add('active');
      document.getElementById('mImg').src = p.image;
      document.getElementById('mName').textContent = p.name;
      document.getElementById('mPrice').textContent = 'EGP' + p.price.toFixed(2);
      document.getElementById('mQty').value = 1;
      document.getElementById('mQty').setAttribute('data-price', p.price);
      document.getElementById('mTotal').textContent = 'EGP' + p.price.toFixed(2);
    }
    function closeModal() {
      document.getElementById('modal').classList.remove('active');
    }
    document.getElementById('modal-close').onclick = closeModal;
    document.getElementById('mQty').oninput = function() {
      let qty = parseInt(this.value) || 1;
      let price = parseFloat(this.getAttribute('data-price'));
      document.getElementById('mTotal').textContent = 'EGP' + (qty * price).toFixed(2);
    };

    document.getElementById('addToCartBtn').onclick = function() {
      closeModal();
      showToast('Added to cart!');
    };
    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.add('active');
      setTimeout(() => toast.classList.remove('active'), 1800);
    }
    // --- SEARCH LOGIC ---
    document.getElementById('main-search').oninput = function() {
      let search = this.value.trim().toLowerCase();
      let filtered = products.filter(p => p.name.toLowerCase().includes(search));
      renderProducts(filtered);
    };

    document.querySelectorAll('.sub-nav a[data-scroll]').forEach(a => {
      a.onclick = function(e) {
        e.preventDefault();
        document.querySelectorAll('.sub-nav a').forEach(x=>x.classList.remove('active'));
        this.classList.add('active');
        let id = this.getAttribute('data-scroll');
        let el = document.getElementById(id);
        if (el) el.scrollIntoView({behavior:'smooth'});
      };
    });

    document.querySelectorAll('.hero .right img').forEach((img, idx) => {
      img.onclick = () => {

        let p = products.find(p => p.image.split('?')[0] === img.src.split('?')[0]) || products[0];
        openModal(p, idx);
      };
    });

    window.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeModal();
    });
    document.getElementById('modal').addEventListener('click', function(e) {
      if (e.target === this) closeModal();
    });
    // --- LOGIN LOGIC ---
                document.getElementById('login-btn').onclick = function() {
            if (sessionStorage.getItem("loggedIn") === "true") {
              sessionStorage.removeItem('user');
              alert('You have logged out');
              sessionStorage.removeItem("loggedIn");
              window.location.href = "login.html";
            } else {
              window.location.href = "login.html";
            }
            };

          if (sessionStorage.getItem("loggedIn") === "true") {
            document.getElementById("login-btn").innerHTML = '<i class="fa-solid fa-user-lock"></i> Logout';
          }

    // Initial render
    renderProducts(products);