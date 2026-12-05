# Test Plan: SauceDemo Login

**Target:** https://www.saucedemo.com/
**Seed:** No seed file exists in the repository.
**Date:** 2026-12-05

## Overview
This plan covers the SauceDemo login form for successful access, locked accounts, missing fields, and invalid credentials. The scenarios are independent and return to the login page at the start of each flow.

## Preconditions
- The application is available at https://www.saucedemo.com/.
- The login page is loaded with no active session.
- Use password `secret_sauce` for standard, locked-out, and invalid-credential submissions.

## Scenarios

### Scenario 1.1 - Standard user successful login
- **Priority:** P0
- **Tags:** @smoke @critical
- **Preconditions:** The login page is loaded and no user is authenticated.
- **Steps:**
  1. Enter `standard_user` in the Username field and `secret_sauce` in the Password field — expected: both values are displayed in the form.
  2. Click the Login button — expected: the browser navigates to `/inventory.html`.
- **Assertions:**
  - The Products heading is visible.
  - Inventory item names and the Cart control are visible.
- **Edge cases considered:** The happy path, successful redirect, and authenticated inventory state.

### Scenario 1.2 - Locked-out user shows locked error
- **Priority:** P1
- **Tags:** @regression @critical
- **Preconditions:** The login page is loaded and no user is authenticated.
- **Steps:**
  1. Enter `locked_out_user` in the Username field and `secret_sauce` in the Password field — expected: both values are displayed in the form.
  2. Click the Login button — expected: the page remains on the login URL.
- **Assertions:**
  - An alert shows `Epic sadface: Sorry, this user has been locked out.`
  - The inventory page is not displayed.
- **Edge cases considered:** A valid password is used with a deliberately locked account.

### Scenario 1.3 - Empty username submission
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The login page is loaded and no user is authenticated.
- **Steps:**
  1. Leave Username empty and enter `secret_sauce` in the Password field — expected: Password contains `secret_sauce` and Username is empty.
  2. Click the Login button — expected: the page remains on the login page.
- **Assertions:**
  - An alert shows `Epic sadface: Username is required`
  - The Password field retains `secret_sauce`.
- **Edge cases considered:** Password populated with Username omitted.

### Scenario 1.4 - Empty password submission
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The login page is loaded and no user is authenticated.
- **Steps:**
  1. Enter `standard_user` in the Username field and leave Password empty — expected: Username contains `standard_user` and Password is empty.
  2. Click the Login button — expected: the page remains on the login page.
- **Assertions:**
  - An alert shows `Epic sadface: Password is required`
  - The Username field retains `standard_user`.
- **Edge cases considered:** Username populated with Password omitted.

### Scenario 1.5 - Invalid credentials
- **Priority:** P1
- **Tags:** @regression @critical
- **Preconditions:** The login page is loaded and no user is authenticated.
- **Steps:**
  1. Enter `invalid_user` in the Username field and `secret_sauce` in the Password field — expected: both values are displayed in the form.
  2. Click the Login button — expected: the page remains on the login page.
- **Assertions:**
  - An alert shows `Epic sadface: Username and password do not match any user in this service`
  - Inventory content is not displayed.
- **Edge cases considered:** An unrecognized username paired with the otherwise valid password.

## Not covered (and why)
- Dismissing each alert: the request focuses on submission validation, not error-dismissal behavior.
- Other SauceDemo user roles: they are outside the requested login scenarios.
- Logout and session reuse: they are separate post-login flows.
