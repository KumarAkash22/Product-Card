export async function GET(request) {
  const products = [
    { id: 1, title: 'Wide-Angle Prime Camera Lens', price: 29.99, rating: 4, description: "Sharp, fast lens for stunning landscape and creative close-ups.", image: '/product1.jpg', isSale: true, outOfStock: false },
    { id: 2, title: '50mm Standard Lens Kit with Caps', price: 49.99, rating: 5, description: "Versatile prime lens and complete set of protective caps included.", image: '/product2.jpg', isSale: false, outOfStock: false },
    { id: 3, title: 'Compact Mirrorless Digital Camera Body', price: 19.99, rating: 3, description: "Lightweight, high-resolution camera perfect for travel and street photograph", image: '/product3.jpg', isSale: false, outOfStock: true },
    { id: 4, title: 'Vintage Nikon FM2 SLR Film Camera', price: 99.99, rating: 5, description: "Classic, fully manual 35mm camera for timeless analog photography.", image: '/product4.jpg', isSale: true, outOfStock: false },
  ];
  return new Response(JSON.stringify(products), { status: 200 });
}
