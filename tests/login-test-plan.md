# Swag Labs Login Test Plan

## Application Overview

Validate successful and rejected login attempts on the public Swag Labs sample application (https://www.saucedemo.com/). Each test starts from a fresh login page with no authenticated session. The page lists standard_user and locked_out_user as available usernames and secret_sauce as the shared password.

## Test Scenarios

### 1. Login

**Seed:** `tests/seed.spec.ts`

#### 1.1. Standard user can log in successfully

**File:** `tests/login/valid-login.spec.ts`

**Steps:**
  1. Start from a fresh visit to https://www.saucedemo.com/ and confirm the Login form is displayed.
    - expect: Username and Password fields and the Login button are visible.
  2. Enter standard_user in Username and secret_sauce in Password.
    - expect: The entered credentials are present in their respective fields.
  3. Click Login.
    - expect: The user is redirected to /inventory.html.
    - expect: The Products page and product catalog are displayed.
    - expect: No login error is visible.

#### 1.2. Unknown username is rejected

**File:** `tests/login/invalid-credentials.spec.ts`

**Steps:**
  1. Start from a fresh visit to https://www.saucedemo.com/.
    - expect: The Login form is displayed and no credentials are prefilled.
  2. Enter not_a_user as Username and any non-empty value such as wrong_password as Password, then click Login.
    - expect: The user remains on the login page.
    - expect: An alert displays: Epic sadface: Username and password do not match any user in this service.
    - expect: The inventory page is not accessible through this login attempt.

#### 1.3. Incorrect password is rejected for a valid username

**File:** `tests/login/invalid-credentials.spec.ts`

**Steps:**
  1. Start from a fresh visit to https://www.saucedemo.com/.
    - expect: The Login form is displayed and no credentials are prefilled.
  2. Enter standard_user as Username and wrong_password as Password, then click Login.
    - expect: The user remains on the login page.
    - expect: An alert displays: Epic sadface: Username and password do not match any user in this service.

#### 1.4. Empty login form shows username-required validation

**File:** `tests/login/required-fields.spec.ts`

**Steps:**
  1. Start from a fresh visit to https://www.saucedemo.com/ with both fields empty.
    - expect: The Login form is displayed.
  2. Click Login without entering either field.
    - expect: The user remains on the login page.
    - expect: An alert displays: Epic sadface: Username is required.

#### 1.5. Missing password shows password-required validation

**File:** `tests/login/required-fields.spec.ts`

**Steps:**
  1. Start from a fresh visit to https://www.saucedemo.com/.
    - expect: The Login form is displayed and no credentials are prefilled.
  2. Enter standard_user in Username, leave Password empty, and click Login.
    - expect: The user remains on the login page.
    - expect: An alert displays: Epic sadface: Password is required.

#### 1.6. Locked-out user cannot log in with the correct password

**File:** `tests/login/locked-account.spec.ts`

**Steps:**
  1. Start from a fresh visit to https://www.saucedemo.com/.
    - expect: The Login form is displayed and no credentials are prefilled.
  2. Enter locked_out_user as Username and secret_sauce as Password, then click Login.
    - expect: The user remains on the login page.
    - expect: An alert displays: Epic sadface: Sorry, this user has been locked out.
    - expect: The user is not redirected to /inventory.html.
