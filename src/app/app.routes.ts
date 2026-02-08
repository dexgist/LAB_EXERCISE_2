import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { ProductListComponent } from './pages/product-list.component';
import { ProductDetailComponent } from './pages/product-detail.component';
import { ShoppingCartComponent } from './pages/shopping-cart.component';
import { CheckoutComponent } from './pages/checkout.component';
import { OrderConfirmationComponent } from './pages/order-confirmation.component';
import { WishlistComponent } from './pages/wishlist.component';
import { TrackOrderComponent } from './pages/track-order.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'products', component: ProductListComponent },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'cart', component: ShoppingCartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'order-confirmation', component: OrderConfirmationComponent },
  { path: 'wishlist', component: WishlistComponent },
  { path: 'track-order', component: TrackOrderComponent }
];
