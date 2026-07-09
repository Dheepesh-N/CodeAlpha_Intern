from django.test import TestCase
from django.urls import reverse
from django.contrib.auth.models import User
from decimal import Decimal
from shop.models import Product, Order, OrderItem

class ShopTestCase(TestCase):
    def setUp(self):
        # Create user
        self.user = User.objects.create_user(username='testuser', password='testpassword')
        
        # Create mock products
        self.product1 = Product.objects.create(
            name='Test Mouse',
            price=49.99,
            category='accessories',
            stock=10
        )
        self.product2 = Product.objects.create(
            name='Test Keyboard',
            price=99.99,
            category='accessories',
            stock=5
        )

    def test_product_list_view(self):
        response = self.client.get(reverse('shop:product_list'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Test Mouse')
        self.assertContains(response, 'Test Keyboard')

    def test_product_detail_view(self):
        response = self.client.get(reverse('shop:product_detail', args=[self.product1.id, self.product1.slug]))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Test Mouse')
        self.assertContains(response, '$49.99')

    def test_cart_operations(self):
        # Add product1 to cart
        response = self.client.post(reverse('shop:cart_add', args=[self.product1.id]), {'quantity': 2})
        self.assertEqual(response.status_code, 302) # Redirect to cart_detail
        
        # Check cart page
        response = self.client.get(reverse('shop:cart_detail'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Test Mouse')
        self.assertContains(response, '99.98') # Total price for 2 items

    def test_checkout_requires_login(self):
        # Try checking out without logging in
        response = self.client.get(reverse('shop:checkout'))
        # Should redirect to login page
        self.assertEqual(response.status_code, 302)
        self.assertIn(reverse('shop:login'), response.url)

    def test_checkout_successful_with_login(self):
        # Login
        self.client.login(username='testuser', password='testpassword')
        
        # Add item to cart
        self.client.post(reverse('shop:cart_add', args=[self.product1.id]), {'quantity': 2})
        
        # Submit checkout
        checkout_data = {
            'first_name': 'John',
            'last_name': 'Doe',
            'email': 'john@example.com',
            'address': '123 Test St',
            'city': 'Testville',
            'postal_code': '12345'
        }
        response = self.client.post(reverse('shop:checkout'), checkout_data)
        self.assertEqual(response.status_code, 200) # Renders order success page
        self.assertContains(response, 'Order Successful!')
        
        # Verify order details in DB
        order = Order.objects.latest('id')
        self.assertEqual(order.user, self.user)
        self.assertEqual(order.first_name, 'John')
        self.assertEqual(order.total_price, Decimal('99.98'))
        
        # Verify product stock reduction
        self.product1.refresh_from_db()
        self.assertEqual(self.product1.stock, 8) # 10 - 2
