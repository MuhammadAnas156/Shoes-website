import React, { useState, useEffect } from 'react';
import image1 from './image/image1.jpg';
import image2 from './image/image2.jpg';
import image3 from './image/image3.jpg';
import image4 from './image/image4.jpg';
import image5 from './image/image5.jpg';
import image6 from './image/image6.jpg';
import image7 from './image/image7.jpg';
import image8 from './image/image8.jpg';
import slipper1 from './image/slipper1.jpg';
import slipper2 from './image/slipper2.jpg';
import slipper3 from './image/slipper3.jpg';
import slipper4 from './image/slipper4.jpg';
import slipper5 from './image/slipper5.jpg';
import slipper6 from './image/slipper6.jpg';
import slipper7 from './image/slipper7.jpg';
import slipper8 from './image/slipper8.jpg';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView
} from 'react-native';


// import image1Hover from './images/image1 hover.jpg';

const announcements = [
    "🎉 FLAT 50% OFF - Limited Time Offer!",
    "❄️ Winter Sale Live Now - Check New Arrivals!",
    "☀️ Summer Collection Discounted Up to 40%",
    "🚚 Free Shipping on Orders Over $50!"
  ];

export default function App() {
   
  // 1. Top Announcement Bar (10 Seconds Auto-Switch)
 /* const announcements = [
    "🎉 FLAT 50% OFF - Limited Time Offer!",
    "❄️ Winter Sale Live Now - Check New Arrivals!",
    "☀️ Summer Collection Discounted Up to 40%",
    "🚚 Free Shipping on Orders Over $50!"
  ];*/
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % announcements.length);
    }, 10000); // 10,000 ms = 10 Seconds
    return () => clearInterval(interval);
  }, []);

  // 2. Cart & Hover States
  const [cartCount, setCartCount] = useState(0);
  const [hoveredId, setHoveredId] = useState(null);
  const [searchText, setSearchText] = useState('');

  // Products Data
  const products = [
    {
      id: 1,
      name: "Adidas comfort",
      category: "Shoes",
      price: "$129",
      oldPrice: "$169",
      badge: "30% OFF",
      image: image1,
      hoverImage: image2, // Yahan aap image1Hover variable replace kar sakte hain
    },
    {
      id: 2,
      name: "Black shine",
      category: "shoes",
      price: "$149",
      oldPrice: "$189",
      badge: "20% OFF",
      image: image3,
      hoverImage: image4,
    },
     {
    id: 3,
    name: "Street Runner",
    category: "Shoes",
    price: "$119",
    oldPrice: "$149",
    badge: "NEW",
    image: image5,
    hoverImage: image6,
  },
  {
  id: 4,
  name: "Classic Runner",
  category: "Shoes",
  price: "$99",
  oldPrice: "$129",
  badge: "25% OFF",
  image: image7,
  hoverImage: image8,
},
  ];
  const slippers = [
  {
    id: 1,
    name: "Comfort Slipper",
    category: "Slipper",
    price: "$49",
    oldPrice: "$69",
    badge: "20% OFF",
    image: slipper1,
    hoverImage: slipper2,
  },

  {
    id: 2,
    name: "Classic Slipper",
    category: "Slipper",
    price: "$55",
    oldPrice: "$75",
    badge: "NEW",
    image: slipper3,
    hoverImage: slipper4,
  },

  {
    id: 3,
    name: "Premium Slide",
    category: "Slipper",
    price: "$59",
    oldPrice: "$79",
    badge: "25% OFF",
    image: slipper5,
    hoverImage: slipper6,
  },

  {
    id: 4,
    name: "Daily Comfort",
    category: "Slipper",
    price: "$45",
    oldPrice: "$60",
    badge: "SALE",
    image: slipper7,
    hoverImage: slipper8,
  }
];
//const allProducts = [...products, ...slippers];


  return (
    <View style={styles.container}>
      {/* TOP ANNOUNCEMENT BAR */}
      <View style={styles.announcementBar}>
        <Text style={styles.announcementText}>
          {announcements[announcementIndex]}
        </Text>
      </View>

     {/* NAVBAR */}
<View style={styles.header}>

  {/* LOGO */}
  <Text style={styles.logo}>STRIDE</Text>

  {/* NAVIGATION LINKS */}
  <View style={styles.navLinks}>

    <TouchableOpacity>
      <Text style={styles.navText}>Home</Text>
    </TouchableOpacity>

    <TouchableOpacity>
      <Text style={styles.navText}>Shoes</Text>
    </TouchableOpacity>

    <TouchableOpacity>
      <Text style={styles.navText}>Slippers</Text>
    </TouchableOpacity>

    <TouchableOpacity>
      <Text style={styles.saleText}>Sale</Text>
    </TouchableOpacity>

  </View>

  {/* SEARCH */}
  <View style={styles.searchContainer}>
    <TextInput
      placeholder="Search products..."
      placeholderTextColor="#888"
      style={styles.searchInput}
      value={searchText}
      onChangeText={setSearchText}
    />
    <Text style={styles.searchIcon}>⌕</Text>
  </View>

  {/* CART */}
  <TouchableOpacity style={styles.cartBtn}>
    <Text style={styles.cartIconText}>🛒</Text>

    {cartCount > 0 && (
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{cartCount}</Text>
      </View>
    )}
  </TouchableOpacity>

</View>
      

      {/* MAIN CONTENT AREA */}
      <ScrollView contentContainerStyle={styles.mainContent}>
        <Text style={styles.sectionTitle}>Featured Products</Text>
        <Text style={styles.subtitle}>Hover on any image to view alternate angle</Text>
        {/* HERO SECTION */}
<View style={styles.heroSection}>

  <View style={styles.heroText}>
    <Text style={styles.heroSmallText}>
      NEW SEASON 2026
    </Text>

    <Text style={styles.heroTitle}>
      STEP INTO{'\n'}YOUR STYLE
    </Text>

    <Text style={styles.heroDescription}>
      Discover premium shoes and comfortable
      styles designed for every step.
    </Text>

    <TouchableOpacity style={styles.shopNowBtn}>
      <Text style={styles.shopNowText}>
        SHOP NOW →
      </Text>
    </TouchableOpacity>
  </View>

  <Image
    source={image5}
    style={styles.heroImage}
  />

</View>

        {/* PRODUCTS GRID */}
        <View style={styles.productGrid}>
          {products.map((item) => {
            const isHovered = hoveredId === item.id;

            return (
              <View key={item.id} style={styles.card}>
                {/* Discount Tag */}
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{item.badge}</Text>
                </View>

                {/* Hover-enabled Image Container */}
                <View 
                  style={styles.imageContainer}
                  //@ts-ignore (For Web Hover Mouse Events)
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <Image 
                    source={isHovered ? item.hoverImage : item.image} 
                    style={styles.productImg} 
                  />
                </View>

                {/* Details */}
                <Text style={styles.prodCategory}>{item.category}</Text>
                <Text style={styles.prodName}>{item.name}</Text>
                
                <View style={styles.priceRow}>
                  <Text style={styles.prodPrice}>{item.price}</Text>
                  <Text style={styles.oldPrice}>{item.oldPrice}</Text>
                </View>

                {/* Add to Cart Button */}
                <TouchableOpacity 
                  style={styles.addToCartBtn} 
                  onPress={() => setCartCount(cartCount + 1)}
                >
                  <Text style={styles.btnText}>Add to Cart</Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
        <Text style={styles.sectionTitle}>Slippers</Text>

<Text style={styles.subtitle}>
  Comfortable styles for every day
</Text>

<View style={styles.productGrid}>
  {slippers.map((item) => {
    const isHovered = hoveredId === `slipper-${item.id}`;

    return (
      <View key={`slipper-${item.id}`} style={styles.card}>

        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>
            {item.badge}
          </Text>
        </View>

        <View
          style={styles.imageContainer}
          onMouseEnter={() =>
            setHoveredId(`slipper-${item.id}`)
          }
          onMouseLeave={() =>
            setHoveredId(null)
          }
        >
          <Image
            source={isHovered ? item.hoverImage : item.image}
            style={styles.productImg}
          />
        </View>

        <Text style={styles.prodCategory}>
          {item.category}
        </Text>

        <Text style={styles.prodName}>
          {item.name}
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.prodPrice}>
            {item.price}
          </Text>

          <Text style={styles.oldPrice}>
            {item.oldPrice}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.addToCartBtn}
          onPress={() => setCartCount(cartCount + 1)}
        >
          <Text style={styles.btnText}>
            Add to Cart
          </Text>
        </TouchableOpacity>

      </View>
    );
  })}
</View>
      </ScrollView>

      
      {/* FOOTER */}
<View style={styles.footer}>

  {/* BRAND */}
  <View style={styles.footerColumn}>
    <Text style={styles.footerLogo}>STRIDE</Text>
    <Text style={styles.footerDescription}>
      Step into your style with premium shoes
      and comfortable everyday footwear.
    </Text>
  </View>

  {/* QUICK LINKS */}
  <View style={styles.footerColumn}>
    <Text style={styles.footerHeading}>QUICK LINKS</Text>
    <Text style={styles.footerLink}>Home</Text>
    <Text style={styles.footerLink}>Shoes</Text>
    <Text style={styles.footerLink}>Slippers</Text>
    <Text style={styles.footerLink}>Sale</Text>
  </View>

  {/* CUSTOMER SERVICE */}
  <View style={styles.footerColumn}>
    <Text style={styles.footerHeading}>CUSTOMER SERVICE</Text>
    <Text style={styles.footerLink}>Contact Us</Text>
    <Text style={styles.footerLink}>Shipping</Text>
    <Text style={styles.footerLink}>Returns</Text>
    <Text style={styles.footerLink}>FAQ</Text>
  </View>

  {/* CONTACT */}
  <View style={styles.footerColumn}>
    <Text style={styles.footerHeading}>CONTACT</Text>
    <Text style={styles.footerLink}>📞 +92 300 1234567</Text>
    <Text style={styles.footerLink}>✉️ support@stride.com</Text>
    <Text style={styles.footerLink}>📍 Islamabad, Pakistan</Text>
  </View>

</View>

{/* COPYRIGHT */}
<View style={styles.copyright}>
  <Text style={styles.copyrightText}>
    © 2026 STRIDE. All Rights Reserved.
  </Text>
</View>

</View>
  );
}

// REACT NATIVE STYLESHEET
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf8f3',
  },
  announcementBar: {
    backgroundColor: '#000',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  announcementText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  navLinks: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 30,
  marginLeft: 40,
},

navText: {
  fontSize: 16,
  color: '#222',
},

saleText: {
  fontSize: 16,
  color: '#e63946',
  fontWeight: '600',
},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  logo: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1,
  },
  searchContainer: {
    backgroundColor: '#f3ede3',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    width: '40%',
  },
  searchInput: {
    outlineStyle: 'none', // CSS outline remove karne k liye
  },
  cartBtn: {
    position: 'relative',
    padding: 8,
  },
  cartIconText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#8B6F47',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  mainContent: {
    padding: 20,
    alignItems: 'center',
  },
  heroSection: {
  width: '95%',
  minHeight: 400,
  backgroundColor: '#f1e8d8',
  borderRadius: 20,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 50,
  marginBottom: 35,
},

heroText: {
  width: '45%',
},

heroSmallText: {
  fontSize: 13,
  fontWeight: '700',
  letterSpacing: 2,
  color: '#777',
  marginBottom: 12,
},

heroTitle: {
  fontSize: 48,
  fontWeight: '900',
  lineHeight: 55,
  color: '#111',
},

heroDescription: {
  fontSize: 15,
  color: '#666',
  lineHeight: 24,
  marginTop: 15,
  marginBottom: 25,
},

shopNowBtn: {
  backgroundColor: '#111',
  paddingVertical: 14,
  paddingHorizontal: 25,
  borderRadius: 6,
  alignSelf: 'flex-start',
},

shopNowText: {
  color: '#fff',
  fontSize: 13,
  fontWeight: '700',
  letterSpacing: 1,
},

heroImage: {
  width: '45%',
  height: 350,
  resizeMode: 'contain',
},
  sectionTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 10,
  },
  subtitle: {
    color: '#666',
    marginBottom: 20,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    width: 250,
    position: 'relative',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  discountBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#8B6F47',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    zIndex: 1,
  },
  discountText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  imageContainer: {
    width: '100%',
    height: 220,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#eee',
  },
  productImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  prodCategory: {
    fontSize: 12,
    color: '#888',
    marginTop: 10,
  },
  prodName: {
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 4,
  },
  prodPrice: {
    fontSize: 16,
    color: '#8B6F47',
    fontWeight: 'bold',
  },
  oldPrice: {
    fontSize: 13,
    color: '#aaa',
    textDecorationLine: 'line-through',
  },
  addToCartBtn: {
    backgroundColor: '#000',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
  },
  footer: {
  backgroundColor: '#111',
  width: '100%',
  paddingVertical: 45,
  paddingHorizontal: 50,
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 40,
},

footerColumn: {
  width: '22%',
},

footerLogo: {
  color: '#fff',
  fontSize: 26,
  fontWeight: '900',
  letterSpacing: 2,
  marginBottom: 12,
},

footerDescription: {
  color: '#aaa',
  fontSize: 13,
  lineHeight: 21,
},

footerHeading: {
  color: '#fff',
  fontSize: 14,
  fontWeight: '700',
  marginBottom: 15,
  letterSpacing: 1,
},

footerLink: {
  color: '#aaa',
  fontSize: 13,
  marginBottom: 10,
},

copyright: {
  backgroundColor: '#000',
  width: '100%',
  paddingVertical: 15,
  alignItems: 'center',
},

copyrightText: {
  color: '#777',
  fontSize: 12,
},
});