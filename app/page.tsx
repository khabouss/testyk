import ListGroup from "./components/ListGroup";

export default function Home() {
  const items = [
    { 
      id: 1, 
      title: "Mountain Adventure", 
      text: "Explore breathtaking mountain ranges and scenic trails. Perfect for hiking enthusiasts looking for their next challenge.", 
      image: "https://picsum.photos/seed/mountain/400/300",
      oldPrice: 299.99,
      newPrice: 199.99
    },
    { 
      id: 2, 
      title: "Ocean Sunset", 
      text: "Witness the beauty of nature as the sun sets over the horizon. A peaceful moment to reflect and unwind.", 
      image: "https://picsum.photos/seed/ocean/400/300",
      oldPrice: 249.99,
      newPrice: 179.99
    },
    { 
      id: 3, 
      title: "City Lights", 
      text: "Experience the vibrant energy of urban life. Discover hidden gems in the heart of the city.", 
      image: "https://picsum.photos/seed/city/400/300",
      oldPrice: 349.99,
      newPrice: 249.99
    },
    { 
      id: 4, 
      title: "Forest Path", 
      text: "Walk through serene forest trails surrounded by ancient trees. Connect with nature in its purest form.", 
      image: "https://picsum.photos/seed/forest/400/300",
      oldPrice: 199.99,
      newPrice: 149.99
    },
    { 
      id: 5, 
      title: "Desert Landscape", 
      text: "Discover the stark beauty of desert vistas. Endless horizons and dramatic landscapes await.", 
      image: "https://picsum.photos/seed/desert/400/300",
      oldPrice: 279.99,
      newPrice: 199.99
    },
    { 
      id: 6, 
      title: "Tropical Paradise", 
      text: "Escape to tropical beaches with crystal clear waters. Your perfect vacation destination is calling.", 
      image: "https://picsum.photos/seed/tropical/400/300",
      oldPrice: 399.99,
      newPrice: 299.99
    },
    { 
      id: 7, 
      title: "Winter Wonderland", 
      text: "Embrace the magic of winter with snow-covered landscapes. Cozy up and enjoy the serene beauty.", 
      image: "https://picsum.photos/seed/winter/400/300",
      oldPrice: 229.99,
      newPrice: 169.99
    },
    { 
      id: 8, 
      title: "Architecture Marvel", 
      text: "Admire stunning architectural designs from around the world. Modern and classical styles blend beautifully.", 
      image: "https://picsum.photos/seed/architecture/400/300",
      oldPrice: 319.99,
      newPrice: 239.99
    },
    { 
      id: 9, 
      title: "Garden Oasis", 
      text: "Find tranquility in beautifully designed gardens. A peaceful retreat from the hustle and bustle.", 
      image: "https://picsum.photos/seed/garden/400/300",
      oldPrice: 189.99,
      newPrice: 139.99
    },
    { 
      id: 10, 
      title: "Starry Night", 
      text: "Gaze at the infinite beauty of the night sky. Stars twinkling above create a magical atmosphere.", 
      image: "https://picsum.photos/seed/stars/400/300",
      oldPrice: 259.99,
      newPrice: 189.99
    }
  ];

  return (
    <html>
      <body>
        <div className="container">
          <ListGroup items={items} heading="List Group" />
        </div>
      </body>
    </html>
  );
}
