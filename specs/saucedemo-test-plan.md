# Sauce Demo E-commerce Core User Operations

## Application Overview

Test the five core customer operations on Sauce Demo: sign in, browse the catalog, manage a cart, provide checkout information, and place an order. Each scenario starts from a fresh signed-out session with an empty cart. Use the public demo account standard_user / secret_sauce unless a scenario explicitly tests invalid or locked-out access. The catalog contains six products, supports name/price sorting, and exposes product details. Checkout collects first name, last name, and ZIP/postal code, then presents an order summary and confirmation.

## Test Scenarios

### 1. 1. Sign in

**Seed:** `tests/seed.spec.ts`

#### 1.1. Customer signs in with valid demo credentials

**File:** `tests/auth/valid-login.spec.ts`

**Steps:**
  1. Start from a fresh signed-out session on https://www.saucedemo.com.
    - expect: The Swag Labs login form is displayed with Username and Password fields and a Login button.
  2. Enter standard_user in Username and secret_sauce in Password, then select Login.
    - expect: The Products catalog opens at the inventory page.
    - expect: The catalog is available and the cart is empty.

#### 1.2. Invalid and locked-out accounts cannot sign in

**File:** `tests/auth/invalid-login.spec.ts`

**Steps:**
  1. Start from a fresh signed-out session. Enter an invalid username and password, then select Login.
    - expect: Sign-in is rejected and an error is displayed.
    - expect: The user remains on the login page; no inventory or cart is exposed.
  2. Replace the credentials with locked_out_user and secret_sauce, then select Login.
    - expect: Sign-in is rejected with a clear locked-out account error.
    - expect: The user remains on the login page.

### 2. 2. Browse products

**Seed:** `tests/seed.spec.ts`

#### 2.1. Customer browses, sorts, and inspects a product

**File:** `tests/catalog/browse-and-sort-products.spec.ts`

**Steps:**
  1. Start from a fresh session and sign in as standard_user with secret_sauce.
    - expect: The Products page displays the product catalog, sort control, and empty cart.
  2. Select Price (low to high) from Sort products.
    - expect: Products are ordered by ascending price, with the lowest-priced product first.
  3. Select Name (Z to A) from Sort products.
    - expect: Products are ordered by descending product name.
  4. Open the Sauce Labs Backpack product details.
    - expect: The detail view shows the backpack name, description, price, and Add to cart control.
    - expect: The Back to products control returns to the catalog.

### 3. 3. Manage the cart

**Seed:** `tests/seed.spec.ts`

#### 3.1. Customer adds, reviews, and removes a cart item

**File:** `tests/cart/add-review-and-remove-items.spec.ts`

**Steps:**
  1. Start from a fresh session and sign in as standard_user with secret_sauce.
    - expect: The Products page is displayed and the cart is empty.
  2. Add Sauce Labs Backpack to the cart from the catalog or product detail page.
    - expect: The item control changes to Remove.
    - expect: The cart badge shows one item.
  3. Open the cart.
    - expect: The cart lists Sauce Labs Backpack with quantity 1 and its price.
    - expect: Continue Shopping and Checkout controls are available.
  4. Remove the backpack from the cart.
    - expect: The cart no longer lists the backpack and the cart badge is empty.

### 4. 4. Enter checkout information

**Seed:** `tests/seed.spec.ts`

#### 4.1. Checkout requires customer information

**File:** `tests/checkout/checkout-information-validation.spec.ts`

**Steps:**
  1. Start from a fresh session, sign in, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The Checkout: Your Information form displays First Name, Last Name, and Zip/Postal Code fields.
  2. Leave all fields blank and select Continue.
    - expect: Checkout does not advance and an error indicates that first name is required.
  3. Enter Alex in First Name and Morgan in Last Name, leave Zip/Postal Code blank, and select Continue.
    - expect: Checkout does not advance and an error indicates that postal code is required.
  4. Enter 10001 in Zip/Postal Code and select Continue.
    - expect: Checkout advances to the Overview page.

### 5. 5. Place an order

**Seed:** `tests/seed.spec.ts`

#### 5.1. Customer reviews and completes a purchase

**File:** `tests/checkout/complete-order.spec.ts`

**Steps:**
  1. Start from a fresh session, sign in, add Sauce Labs Backpack, open the cart, select Checkout, and enter Alex Morgan with ZIP/postal code 10001.
    - expect: The Checkout: Overview page shows the backpack, payment information, shipping information, item subtotal, tax, and total.
  2. Verify the displayed total equals the item subtotal plus tax, then select Finish.
    - expect: The Checkout: Complete! page displays Thank you for your order! and the dispatch confirmation message.
    - expect: The cart is empty after order completion.
  3. Select Back Home.
    - expect: The Products page is displayed and the cart remains empty.
