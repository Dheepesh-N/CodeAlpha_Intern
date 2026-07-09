from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import login as auth_login, logout as auth_logout, authenticate
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .models import Product, Order, OrderItem
from .cart import Cart

# Catalog Views
def product_list(request):
    products = Product.objects.filter(stock__gt=0)
    query = request.GET.get('q')
    category = request.GET.get('category')
    
    # Get distinct categories for the filter panel
    categories = Product.objects.values_list('category', flat=True).distinct()
    
    if query:
        products = products.filter(name__icontains=query) | products.filter(description__icontains=query)
    
    if category:
        products = products.filter(category=category)
        
    return render(request, 'shop/product_list.html', {
        'products': products,
        'categories': categories,
        'selected_category': category,
        'query': query
    })

def product_detail(request, pk, slug):
    product = get_object_or_404(Product, id=pk, slug=slug)
    # Suggestions based on category
    recommendations = Product.objects.filter(category=product.category).exclude(id=product.id)[:4]
    return render(request, 'shop/product_detail.html', {
        'product': product,
        'recommendations': recommendations
    })

# Cart Views
def cart_detail(request):
    cart = Cart(request)
    return render(request, 'shop/cart.html', {'cart': cart})

def cart_add(request, product_id):
    cart = Cart(request)
    product = get_object_or_404(Product, id=product_id)
    
    quantity = int(request.POST.get('quantity', 1))
    override = request.POST.get('override', 'False') == 'True'
    
    # Check stock limit
    current_in_cart = 0
    if str(product.id) in cart.cart:
        current_in_cart = cart.cart[str(product.id)]['quantity']
        
    requested_total = quantity if override else current_in_cart + quantity
    
    if requested_total > product.stock:
        messages.error(request, f'Cannot add {quantity} of {product.name}. Only {product.stock} in stock (you have {current_in_cart} in cart).')
    else:
        cart.add(product=product, quantity=quantity, override_quantity=override)
        messages.success(request, f'Successfully added {product.name} to your cart.')
        
    return redirect('shop:cart_detail')

def cart_remove(request, product_id):
    cart = Cart(request)
    product = get_object_or_404(Product, id=product_id)
    cart.remove(product)
    messages.success(request, f'Removed {product.name} from your cart.')
    return redirect('shop:cart_detail')

# Checkout View
@login_required(login_url='shop:login')
def checkout(request):
    cart = Cart(request)
    if len(cart) == 0:
        messages.warning(request, 'Your cart is empty. Add products before checking out.')
        return redirect('shop:product_list')
        
    if request.method == 'POST':
        first_name = request.POST.get('first_name')
        last_name = request.POST.get('last_name')
        email = request.POST.get('email')
        address = request.POST.get('address')
        postal_code = request.POST.get('postal_code')
        city = request.POST.get('city')
        
        if not all([first_name, last_name, email, address, postal_code, city]):
            messages.error(request, 'Please fill in all checkout fields.')
        else:
            # Check stock again for all items before placing order
            stock_ok = True
            for item in cart:
                prod = item['product']
                if item['quantity'] > prod.stock:
                    messages.error(request, f'Sorry, {prod.name} has only {prod.stock} items remaining. Please adjust your cart.')
                    stock_ok = False
            
            if stock_ok:
                # Create Order
                order = Order.objects.create(
                    user=request.user,
                    first_name=first_name,
                    last_name=last_name,
                    email=email,
                    address=address,
                    postal_code=postal_code,
                    city=city,
                    total_price=cart.get_total_price(),
                    paid=True # Mark paid immediately for mock processing
                )
                
                # Create Order Items and decrease product stock
                for item in cart:
                    OrderItem.objects.create(
                        order=order,
                        product=item['product'],
                        price=item['price'],
                        quantity=item['quantity']
                    )
                    # Deduct from stock
                    prod = item['product']
                    prod.stock -= item['quantity']
                    prod.save()
                    
                # Clear cart
                cart.clear()
                messages.success(request, f'Order placed successfully! Order ID: #{order.id}')
                return render(request, 'shop/order_success.html', {'order': order})
                
    return render(request, 'shop/checkout.html', {'cart': cart})

# Order History View
@login_required(login_url='shop:login')
def order_history(request):
    orders = Order.objects.filter(user=request.user)
    return render(request, 'shop/orders.html', {'orders': orders})

# Authentication Views
def register_user(request):
    if request.user.is_authenticated:
        return redirect('shop:product_list')
        
    if request.method == 'POST':
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            auth_login(request, user)
            messages.success(request, f'Account created successfully! Welcome, {user.username}!')
            return redirect('shop:product_list')
        else:
            for error in form.errors.values():
                messages.error(request, error)
    else:
        form = UserCreationForm()
        
    return render(request, 'shop/register.html', {'form': form})

def login_user(request):
    if request.user.is_authenticated:
        return redirect('shop:product_list')
        
    if request.method == 'POST':
        form = AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            username = form.cleaned_data.get('username')
            password = form.cleaned_data.get('password')
            user = authenticate(username=username, password=password)
            if user is not None:
                auth_login(request, user)
                messages.success(request, f'Logged in successfully. Welcome back, {username}!')
                
                # Check for "next" URL redirect
                next_url = request.GET.get('next')
                if next_url:
                    return redirect(next_url)
                return redirect('shop:product_list')
        else:
            messages.error(request, 'Invalid username or password.')
    else:
        form = AuthenticationForm()
        
    return render(request, 'shop/login.html', {'form': form})

def logout_user(request):
    auth_logout(request)
    messages.success(request, 'You have been logged out.')
    return redirect('shop:product_list')
