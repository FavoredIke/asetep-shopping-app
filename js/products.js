const PRODUCTS = [

//Dell Laptops
  { id: 1, name: "Dell Latitude 5300", category: "Dell Laptops", price: 3850, hue: 210, featured: true, description: "Dell Latitude 5300 x360(Touchscreen) with Intel Core i7 processor, 8GB RAM and 256GB SSD", image:"images/dell/dell-latitude-5300.jpg" },
  { id: 2, name: "Dell Latitude 7290", category: "Dell Laptops", price: 2800, hue: 210, featured: false, description: "Dell Latitude 7290 with Intel Core i7 processor 8th Gen, 8GB DDR4 RAM and 256GB SSD M.2", image:"images/dell/dell-latitude-7290.jpg" },
  { id: 3, name: "Dell Latitude 7330", category: "Dell Laptops", price: 5000, hue: 210, featured: false, description: "Dell Latitude 7330 with Intel Core i7 processor 12th Gen, 16GB RAM and 512GB SSD", image:"images/dell/dell-latitude-7330.jpg" },
  { id: 4, name: "Dell Latitude 7410", category: "Dell Laptops", price: 4100, hue: 210, featured: false, description: "Dell Latitude 7410 with Intel Core Vpro i7 processor, 16GB RAM and 256GB SSD M.2", image:"images/dell/dell-latitude-7410.jpg" },

//HP Laptops
  { id: 5, name: "HP 255 G7 Notebook PC", category: "HP Laptops", price: 1750, hue: 220, featured: true, description: "Semi Gaming Laptop, 10th Gen, 4GB RAM, 128GB SSD, 512MB Dedicated Graphics", image:"images/hp/hp-255-g7-notebook-pc.jpg" },
  { id: 6, name: "HP Desktop", category: "HP Laptops", price: 3550, hue: 220, featured: false, description: "All-in-one desktop, 8th Gen, 8GB RAM, 1TB HDD, Intel HD Graphics, 4K Screen Display", image:"images/hp/hp-all-in-one.jpg" },
  { id: 7, name: "HP EliteBook 840 G3", category: "HP Laptops", price: 2350, hue: 220, featured: false, description: "HP EliteBook 840 G3, with Intel Core i5 processor 6th Gen, 8GB RAM, 128GB SSD, Sim slot for Browsing", image:"images/hp/hp-elitebook-840-g3.jpg" },
  { id: 8, name: "HP EliteBook 850 G7", category: "HP Laptops", price: 3800, hue: 220, featured: false, description: "HP EliteBook 850 G7, with Intel Core i5 10th Gen, 8GB RAM, 256GB SSD", image:"images/hp/hp-elitebook-850-g7.jpg" },
  { id: 9, name: "HP ProBook 430 G8", category: "HP Laptops", price: 3650, hue: 220, featured: false, description: "HP ProBook 430 G8, with Intel Core i5, 11th Gen, 8GB DDR4 RAM. 256 SSD M.2", image:"images/hp/hp-probook-430-g8.jpg" },
  
//Lenovo Laptops
  { id: 10, name: "Lenovo Thinkpad L390", category: "Lenovo Laptops", price: 3650, hue: 230, featured: false, description: "Lenovo Thinkpad L390 X360(Touchscreen) Stylus Pen, with Intel Core i5, 8th Gen, 8GB RAM, 256GB SSD", image:"images/lenovo/lenovo-thinkpad-L390.jpg" },
  { id: 11, name: "Lenovo Thinkpad E15", category: "Lenovo Laptops", price: 4050, hue: 230, featured: false, description: "Lenovo Thinkpad E15, with Intel Core i5, 11th Gen, 16GB RAM, 256GB SSD, Intel Iris Xe Graphics", image:"images/lenovo/thinkpad-e15.jpg" },
  { id: 12, name: "Lenovo Thinkpad T14", category: "Lenovo Laptops", price: 5550, hue: 230, featured: true, description: "Gaming Lenovo Thinkpad T14, AMD RYZEN 7 PRO(AMD Radeon Graphics), Touchscreen, 16GB RAM, 512GB SSD, 8GB Dedicated Graphics", image:"images/lenovo/thinkpad-t14.jpg" },
  { id: 13, name: "Lenovo Thinkpad T480s", category: "Lenovo Laptops", price: 3700, hue: 230, featured: false, description: "Lenovo Thinkpad T480s(Touchscreen), with Intel Core i5, 8th Gen, 16GB RAM, 256GB SSD", image:"images/lenovo/thinkpad-t480s.jpg" },
  { id: 14, name: "Lenovo Thinkpad T495", category: "Lenovo Laptops", price: 3850, hue: 230, featured: false, description: "Gaming Lenovo Thinkpad T495, AMD RYZEN 5 PRO, 8GB RAM, 256GB SSD, 2GB Dedicated Graphics", image:"images/lenovo/thinkpad-t495.jpg" },

//Apple Laptops
  { id: 15, name: "MacBook 2016", category: "Apple Laptops", price: 4100, hue: 240, featured: false, description: "MacOS Monterey, Version 12.7.6, with Intel Core m5, 8GB RAM, 500GB Storage, Intel HD Graphics 515 1536 MB", image:"images/macbook/macbook-2016.jpg" },
  { id: 16, name: "MacBook Air 2020", category: "Apple Laptops", price: 5990, hue: 240, featured: false, description: "MacOS Tahoe, Version 26.6.2, Apple m1 chip, 8GB RAM, 256GB SSD", image:"images/macbook/macbook-air-2020.jpg" },
  { id: 17, name: "MacBook M3 Pro", category: "Apple Laptops", price: 14990, hue: 240, featured: true, description: "MacBook M3 Pro(Nov 2023), Touch ID, 18GB RAM, 1TB SSD, Cycle Count: 229", image:"images/macbook/macbook-m3-pro.jpg" },
  { id: 18, name: "2019 MacBook Pro", category: "Apple Laptops", price: 6990, hue: 240, featured: false, description: "2019 MacBook Pro, with Intel Core i7, 16GB RAM, 512GB SSD, 4GB Dedicated Graphics", image:"images/macbook/macbook-pro.jpg" },
  
//Microsoft Laptops
  { id: 19, name: "Microsoft Surface Book", category: "Microsoft Laptops", price: 3899, hue: 235, featured: false, description: "Microsoft Surface Book, with Intel Core i7, 6th Gen, 8GB RAM, 256GB SSD, Intel(R) HD Graphics 520, 4GB Shared GPU Graphics, 1GB Dedicated Graphics", image:"images/microsoft/microsoft-surface-book2.jpg" },
  { id: 20, name: "Microsoft Surface G0 3", category: "Microsoft Laptops", price: 2050, hue: 235, featured: false, description: "Microsoft Surface Go 3, with Intel Pentium Processor, 4GB RAM, 128GB SSD, Detachable Keyboard", image:"images/microsoft/microsoft-surface-go-3.jpg" },
  { id: 21, name: "Microsoft Surface Laptop 3", category: "Microsoft Laptops", price: 4400, hue: 235, featured: false, description: "Microsoft Surface Laptop 3, with Intel Core i5, 10th Gen, 8GB RAM, 128GB SSD", image:"images/microsoft/microsoft-surface-lap3.jpg" },
  { id: 22, name: "Microsoft Surface Laptop 4", category: "Microsoft Laptops", price: 4700, hue: 235, featured: true, description: "Microsoft Surface Laptop 4, with AMD Ryzen 5(12 CPUs), 8GB RAM, 256GB SSD, 512MB Dedicated Graphics", image:"images/microsoft/microsoft-surface-lap4.jpg" },
  { id: 23, name: "Microsoft Surface Pro 7", category: "Microsoft Laptops", price: 2150, hue: 235, featured: false, description: "Microsoft Surface Pro 7(Touchscreen), with Intel Core i3, 10th Gen, 4GB RAM, 128GB SSD, 2 in 1 Detachable", image:"images/microsoft/microsoft-surface-pro7.jpg" },

//Laptop Bags
  { id: 24, name: "Laptop Bag Ash", category: "Laptop Bags", price: 150, hue: 235, featured: false, description: "Durable and stylish laptop bag designed to provide everyday protection and easy portability for your laptop", image:"images/bags/ash-bag.jpg" },
  { id: 25, name: "Laptop Bag Black", category: "Laptop Bags", price: 150, hue: 235, featured: false, description: "Durable and stylish laptop bag designed to provide everyday protection and easy portability for your laptop", image:"images/bags/black-bag.jpg" },
  { id: 26, name: "Laptop Bag Blue", category: "Laptop Bags", price: 150, hue: 235, featured: true, description: "Durable and stylish laptop bag designed to provide everyday protection and easy portability for your laptop", image:"images/bags/blue-bag.jpg" },

//Laptop Batteries
  { id: 27, name: "HP EliteBook Battery 840 850", category: "Laptop Batteries", price: 350, hue: 220, featured: true, description: "Quality replacement battery designed for reliable laptop performance and convenient everyday use", image:"images/batteries/hp-elitebook.jpg" },
  { id: 28, name: "HP Envy X360 Battery", category: "Laptop Batteries", price: 400, hue: 220, featured: false, description: "Quality replacement battery designed for reliable laptop performance and convenient everyday use", image:"images/batteries/hp-envy.jpg" },
  { id: 29, name: "Lenovo K2450 Battery", category: "Laptop Batteries", price: 600, hue: 220, featured: false, description: "Quality replacement battery designed for reliable laptop performance and convenient everyday use", image:"images/batteries/lenovo-k2450.jpg" },

//Laptop Chargers
  { id: 30, name: "Dell Latitude 3570 Laptop Charger", category: "Laptop Chargers", price: 200, hue: 230, featured: true, description: "Reliable replacement power adapter designed to provide consistent charging for compatible Dell Latitude laptops", image:"images/chargers/dell-latitude-3570-65w.jpg" },
  { id: 31, name: "HP 65W Laptop Charger", category: "Laptop Chargers", price: 250, hue: 230, featured: false, description: "65W HP laptop power adapter designed to deliver dependable power and keep compatible HP laptops charged and ready for use", image:"images/chargers/hp-65w.jpg" },
  { id: 32, name: "Lenovo 60W 20V Laptop Charger", category: "Laptop Chargers", price: 200, hue: 230, featured: false, description: "Lenovo 60W power adapter delivering 20V output for reliable charging of compatible Lenovo laptops", image:"images/chargers/lenovo-60w-20v.jpg" },
  { id: 33, name: "Acer 65W Laptop Charger", category: "Laptop Chargers", price: 200, hue: 230, featured: false, description: "65W Acer laptop power adapter designed to provide consistent power and dependable charging for compatible Acer laptops", image:"images/chargers/original-acer-65w.jpg" },

//Laptop Stands
  { id: 34, name: "Black 10-Level Adjustable Laptop Stand", category: "Laptop Stands", price: 100, hue: 240, featured: false, description: "Lightweight and adjustable laptop stand featuring 10 height settings for comfortable viewing and improved working posture. Its foldable design makes it convenient to carry and store", image:"images/stands/black-stand.jpg" },
  { id: 35, name: "White 10-Level Adjustable Laptop Stand", category: "Laptop Stands", price: 100, hue: 240, featured: false, description: "Lightweight and adjustable laptop stand featuring 10 height settings for comfortable viewing and improved working posture. Its foldable design makes it convenient to carry and store", image:"images/stands/white-stand.jpg" },
  { id: 36, name: "Universal Laptop Cooling Pad", category: "Laptop Stands", price: 350, hue: 240, featured: true, description: "Laptop cooling pad designed to improve airflow around your device while providing a comfortable working angle. Ideal for everyday computing and extended laptop use", image:"images/stands/cooling-pad.jpg" },
  { id: 37, name: "360° Rotatable Adjustable Laptop Stand", category: "Laptop Stands", price: 200, hue: 240, featured: false, description: "Adjustable laptop stand with a rotating base that allows flexible positioning and convenient screen sharing. Designed to provide a comfortable viewing angle and a more organised workspace", image:"images/stands/rotatable-stand.jpg" },

//Kids Tablets
  { id: 38, name: "TinyTechies B708 Kids Tablet", category: "Kids Tablets", price: 999, hue: 235, featured: true, description: "A feature-packed kids' tablet powered by Android 13.0 and an Octa-Core processor. It comes with 6GB RAM, 256GB storage, dual cameras, and a 5000mAh battery for everyday learning, entertainment and play. Wi-Fi connectivity keeps children connected, while the included extra accessories add convenience. Available in different colours", image:"images/tablets/tiny-techies-B708.jpg" },
  
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GH₵ " + n.toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}