import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonGrid, 
  IonRow, 
  IonCol, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent, 
  IonButton,
  IonBadge,
  IonButtons,
  IonIcon,
  IonNote,
  IonText
} from '@ionic/angular/standalone';

// Product interface
interface Product {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  price: string;
  image: string;
  quantity?: number;
}

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.page.html',
  styleUrls: ['./product-list.page.scss'],
  standalone: true,
  imports: [
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonBadge,
    IonButtons,
    IonIcon,
    IonNote,
    IonText,
    CommonModule, 
    FormsModule
  ]
})
export class ProductListPage implements OnInit {
  
  // Cart items array
  cartItems: Product[] = [];
  
  // Products array
  products: Product[] = [
    {
      id: 1,
      name: 'Fresh Apples',
      subtitle: 'Organic Red Delicious',
      description: 'Sweet and crunchy organic apples, perfect for snacking or baking.',
      price: '$4.99/kg',
      image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400'
    },
    {
      id: 2,
      name: 'Artisan Bread',
      subtitle: 'Sourdough Loaf',
      description: 'Freshly baked sourdough bread with crispy crust and soft interior.',
      price: '$6.50',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400'
    },
    {
      id: 3,
      name: 'Greek Yogurt',
      subtitle: 'Protein Rich',
      description: 'Creamy Greek yogurt packed with protein and probiotics.',
      price: '$3.99',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_ZE91UjeQjEC0WH2Xj6jMIBY__pmb4UmoG0tXq07lqWsmmMdL9wnJiGb-YQguAOC7x4a5hiacnODfm4p8S4jyjSqMOwnwf2Pdiy25CA&s=10https://images.unsplash.com/photo-1567201864586-9d3e56eb75a7?w=400'
    },
    {
      id: 4,
      name: 'Fresh Salmon',
      subtitle: 'Atlantic Fillet',
      description: 'Premium Atlantic salmon fillet, rich in omega-3 fatty acids.',
      price: '$18.99/kg',
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400'
    },
    {
      id: 5,
      name: 'Organic Eggs',
      subtitle: 'Free Range',
      description: 'Farm-fresh organic eggs from free-range chickens.',
      price: '$5.49/dozen',
      image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400'
    },
    {
      id: 6,
      name: 'Fresh Avocado',
      subtitle: 'Hass Variety',
      description: 'Creamy Hass avocados, perfect for guacamole or toast.',
      price: '$2.99 each',
      image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400'
    },
    {
      id: 7,
      name: 'Artisan Pasta',
      subtitle: 'Fresh Fettuccine',
      description: 'Handmade fresh fettuccine pasta, ready in minutes.',
      price: '$8.99',
      image: 'https://hips.hearstapps.com/hmg-prod/images/marry-me-shrimp-pasta-index-67a283a54fefd.jpg?crop=0.8887235142118862xw:1xh;center,top&resize=1200:*'
    },
    {
      id: 8,
      name: 'Aged Cheese',
      subtitle: 'Gouda Wheel',
      description: '12-month aged Gouda cheese with rich, nutty flavor.',
      price: '$12.99/200g',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXv73JstgPTW4YyffV9Wc6JYspNbfwdqiA_s-1FJGTGmM8WrxeiGUgfhAeSy10AeA1h_7tBDLWcDMD7xj7GmyHY6txi2qf7PNNyN9t4Q&s=10'
    }
  ];

  constructor() { }

  ngOnInit() {
    // Load cart from localStorage if needed
    this.loadCartFromStorage();
  }

  // Add to cart function
  addToCart(product: Product) {
    // Check if product already exists in cart
    const existingItem = this.cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      // If exists, increase quantity
      existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
      // If new, add to cart with quantity 1
      this.cartItems.push({ ...product, quantity: 1 });
    }
    
    // Save to localStorage
    this.saveCartToStorage();
    
    // Show confirmation
    this.showAddToCartConfirmation(product.name);
    
    // Log for debugging
    console.log('Cart items:', this.cartItems);
  }

  // Remove from cart function
  removeFromCart(productId: number) {
    this.cartItems = this.cartItems.filter(item => item.id !== productId);
    this.saveCartToStorage();
  }

  // Get total items in cart
  getTotalCartItems(): number {
    return this.cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
  }

  // Get total cart value
  getTotalCartValue(): string {
    const total = this.cartItems.reduce((total, item) => {
      // Extract numeric value from price string
      const priceMatch = item.price.match(/\d+\.?\d*/);
      const price = priceMatch ? parseFloat(priceMatch[0]) : 0;
      return total + (price * (item.quantity || 1));
    }, 0);
    
    return `$${total.toFixed(2)}`;
  }

  // Get quantity of a specific product in cart
  getProductQuantityInCart(productId: number): number {
    const item = this.cartItems.find(item => item.id === productId);
    return item ? (item.quantity || 1) : 0;
  }

  // Save cart to localStorage
  private saveCartToStorage() {
    localStorage.setItem('shoppingCart', JSON.stringify(this.cartItems));
  }

  // Load cart from localStorage
  private loadCartFromStorage() {
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart) {
      this.cartItems = JSON.parse(savedCart);
    }
  }

  // Show confirmation
  private showAddToCartConfirmation(productName: string) {
    // Simple alert for now - you can replace with Ionic Toast
    console.log(`Added ${productName} to cart!`);
    // For better UX, you can implement:
    // this.presentToast(`Added ${productName} to cart!`);
  }

  // Clear cart
  clearCart() {
    this.cartItems = [];
    localStorage.removeItem('shoppingCart');
  }

  // Optional: Increment quantity
  incrementQuantity(product: Product) {
    const existingItem = this.cartItems.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + 1;
      this.saveCartToStorage();
    }
  }

  // Optional: Decrement quantity
  decrementQuantity(product: Product) {
    const existingItem = this.cartItems.find(item => item.id === product.id);
    if (existingItem) {
      if (existingItem.quantity && existingItem.quantity > 1) {
        existingItem.quantity--;
      } else {
        this.removeFromCart(product.id);
      }
      this.saveCartToStorage();
    }
  }
}