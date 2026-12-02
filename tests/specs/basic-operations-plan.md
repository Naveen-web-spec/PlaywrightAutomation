# Test Plan — "Let's Shop" Client App (Basic Operations)

**App under test:** https://rahulshettyacademy.com/client/#/auth/login
**Test account:** test6991@gmail.com / Humana@9
**Note:** The app has no guest checkout — login is mandatory before shopping. Checkout scenarios therefore run as an authenticated user.

### 1. Authentication

#### 1.1 Login with Valid Credentials
**Steps:**
1. Navigate to https://rahulshettyacademy.com/client/#/auth/login
2. Fill the "email@example.com" textbox with `test6991@gmail.com`
3. Fill the "enter your passsword" textbox with `Humana@9`
4. Click the "Login" button
**Expected:**
- URL changes to `#/dashboard/dash`
- Product grid is visible with HOME, ORDERS, Cart, Sign Out in the navigation bar

#### 1.2 Login with Invalid Credentials
**Steps:**
1. Navigate to the login page
2. Fill email with `test6991@gmail.com` and password with `WrongPass@1`
3. Click the "Login" button
**Expected:**
- Error toast "Incorrect email or password." is shown
- User stays on the login page

#### 1.3 Sign Out
**Steps:**
1. Log in with valid credentials
2. Click the "Sign Out" button in the navigation bar
**Expected:**
- User is redirected back to the login page (`#/auth/login`)

### 2. Product Browsing & Filtering

#### 2.1 View Product Catalog
**Steps:**
1. Log in with valid credentials
**Expected:**
- "Showing 3 results" label is visible
- Product cards "ADIDAS ORIGINAL" ($ 11500), "ZARA COAT 3" ($ 11500), "iphone 13 pro" ($ 55000) are visible, each with "View" and "Add To Cart" buttons

#### 2.2 Search for a Product
**Steps:**
1. Log in with valid credentials
2. Type `zara` in the "search" textbox in the Filters panel
**Expected:**
- Result list shows only "ZARA COAT 3"

#### 2.3 Filter by Category
**Steps:**
1. Log in with valid credentials
2. Check the "fashion" category checkbox in the Filters panel
**Expected:**
- Only fashion products (ADIDAS ORIGINAL, ZARA COAT 3) are listed; "iphone 13 pro" is not shown

### 3. Cart Management

#### 3.1 Add Product to Cart
**Steps:**
1. Log in with valid credentials
2. Click "Add To Cart" on the "ZARA COAT 3" product card
**Expected:**
- Cart badge in the navigation shows "1"

#### 3.2 View Cart Contents
**Steps:**
1. Log in and add "ZARA COAT 3" to the cart
2. Click the "Cart" button in the navigation bar
**Expected:**
- URL changes to `#/dashboard/cart`; "My Cart" heading visible
- Cart lists "ZARA COAT 3" at "$ 11500" with "In Stock" status
- Subtotal and Total both show "$11500"
- "Buy Now", "Checkout" and "Continue Shopping" buttons are visible

#### 3.3 Remove Product from Cart
**Steps:**
1. Log in and add "ZARA COAT 3" to the cart
2. Open the Cart page
3. Click the delete ("❯" trash) button on the cart item
**Expected:**
- Item disappears from the cart and the cart badge count decreases

### 4. Checkout and Order Placement

#### 4.1 Place Order with Default Payment Details (end-to-end)
**Steps:**
1. Log in with valid credentials
2. Add "ZARA COAT 3" to the cart
3. Open the Cart page and click "Checkout"
4. Verify the checkout page shows "ZARA COAT 3", "$ 11500", shipping email `test6991@gmail.com`, and payment fields (pre-filled Credit Card Number, Expiry, CVV, Name on Card, Apply Coupon)
5. Type `ind` slowly into the "Select Country" textbox
6. Click "India" in the country suggestion dropdown
7. Click "Place Order"
**Expected:**
- URL changes to `#/dashboard/thanks`
- "Thankyou for the order." confirmation is visible with an order ID

#### 4.2 Verify Placed Order in Order History
**Steps:**
1. Complete scenario 4.1 and capture the order ID from the confirmation page
2. Click the "ORDERS" button in the navigation bar
**Expected:**
- "Your Orders" table is visible with columns Order Id, Product Image, Name, Price, Ordered Date, View, Delete
- A row with the captured order ID and "ZARA COAT 3" / "$ 11500" is present

### 5. Order History

#### 5.1 View Order Details
**Steps:**
1. Log in with valid credentials
2. Open the ORDERS page
3. Click "View" on the first order row
**Expected:**
- Order summary page opens showing the ordered product name and billing/delivery details

#### 5.2 Delete an Order
**Steps:**
1. Place an order (scenario 4.1) and open the ORDERS page
2. Click "Delete" on the row with the new order ID
**Expected:**
- Row is removed from the table; the order ID is no longer present
