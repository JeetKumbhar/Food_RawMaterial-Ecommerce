# Food Raw Material E-Commerce Website

## Phased Development Roadmap --- Frontend First, Owner Review, Then Backend

**Project type:** Single-vendor wholesale e-commerce website\
**Primary products:** Onion, Potato, Garlic\
**Frontend stack:** React.js, Vite, JavaScript, Tailwind CSS\
**Backend stack (later, after frontend approval):** Node.js, Express.js,
MongoDB\
**Project approach:** Complete one phase at a time. Do not start the
next phase until the current phase passes its acceptance checklist.

------------------------------------------------------------------------

# 1. Project Objective

Build a professional, attractive, mobile-responsive e-commerce website
for a business selling food raw materials, initially Onion, Potato and
Garlic.

Customers must be able to browse products, choose KG or Bag, add items
to a cart and place an order using guest checkout. Payment is Cash on
Delivery (COD). The business owner will later use a private admin
dashboard to manage products, prices, availability and orders.

**Important development strategy:**

1.  Build the complete frontend first using realistic mock data.
2.  Make the customer website and admin dashboard fully reviewable and
    interactive without a backend.
3.  Present the frontend demo to the owner and collect feedback.
4.  Freeze the approved UI and business flow.
5.  Only after owner approval, begin backend and database phases.
6.  Integrate the approved frontend with real APIs.
7.  Add WhatsApp order notifications and complete production testing.

Do not build backend functionality during the frontend phases. Do not
connect MongoDB, create Express APIs, implement real authentication, or
integrate WhatsApp until the frontend review is complete.

------------------------------------------------------------------------

# 2. Confirmed Business Requirements

  Requirement           Confirmed decision
  --------------------- --------------------------------------------------
  Business model        Single vendor / one business owner
  Main products         Onion, Potato, Garlic
  Customer access       Public website; no customer account required
  Checkout              Guest checkout
  Payment               Cash on Delivery only
  Currency              Indian Rupees (INR / ₹)
  Selling units         KG and Bag
  Bag weight            Configurable separately for each product
  Pricing               Owner can change prices
  Stock management      Manual availability; no numerical inventory
  Unit availability     KG and Bag can be enabled/disabled independently
  Minimum order         No minimum order quantity or value
  Delivery              Arranged by the owner
  Delivery charges      Decided manually by the owner
  Owner notifications   Admin dashboard + WhatsApp
  Admin access          One protected owner/admin workspace
  Product images        Cloudinary planned for backend phase
  Initial demo          Frontend only with mock data

## 2.1 Important pricing and order rules

-   Each product may have a different KG price, Bag price and Bag
    weight.
-   Example only: Onion may have a 50 KG bag, while Garlic may have a 25
    KG bag.
-   KG and Bag availability must be managed independently.
-   The customer must see the current displayed price before placing an
    order.
-   The future backend must validate current product prices and
    availability when an order is submitted.
-   Every real order must preserve a snapshot of the product name, unit,
    quantity, price and bag weight at the time of purchase.
-   A later product price change must not alter an existing order.
-   Do not assume that all bags have the same weight.
-   No automatic stock deduction is required in the initial scope.
-   Delivery charges are not automatically calculated by distance. The
    owner decides them manually.
-   The interface must clearly explain whether the displayed amount
    includes delivery charges or whether delivery charges will be
    confirmed by the owner.

------------------------------------------------------------------------

# 3. Technology and Project Structure

## 3.1 Frontend technology

Use:

-   React.js
-   Vite
-   JavaScript / JSX (do not convert the project to TypeScript unless
    explicitly requested)
-   Tailwind CSS
-   React Router
-   Lucide React icons
-   Framer Motion for purposeful animations
-   Context API or a lightweight state solution for cart and demo state
-   Local mock data for the frontend demo

Use a consistent component architecture. Avoid putting the entire
application into one large component.

## 3.2 Suggested frontend folder structure

``` text
food-raw-material-ecommerce/
└── client/
    ├── public/
    │   ├── images/
    │   ├── icons/
    │   └── logo/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── common/
    │   │   ├── layout/
    │   │   ├── customer/
    │   │   ├── products/
    │   │   ├── cart/
    │   │   └── admin/
    │   ├── data/
    │   │   ├── mockProducts.js
    │   │   ├── mockOrders.js
    │   │   ├── mockCustomers.js
    │   │   └── mockSettings.js
    │   ├── context/
    │   │   ├── CartContext.jsx
    │   │   └── DemoDataContext.jsx
    │   ├── hooks/
    │   ├── layouts/
    │   ├── pages/
    │   │   ├── customer/
    │   │   └── admin/
    │   ├── routes/
    │   ├── utils/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    └── package.json
```

The final structure may be adjusted as the project grows, but maintain
separation between customer pages, admin pages, shared components and
mock data.

## 3.3 Frontend-only demo restrictions

During frontend phases:

-   Use mock JavaScript data.
-   Do not create backend folders or APIs.
-   Do not connect to MongoDB.
-   Do not add real authentication.
-   Do not store real customer information.
-   Do not send real WhatsApp messages.
-   Do not claim an order has been sent to the business.
-   Simulate order placement and admin updates locally.
-   Clearly treat the demo as a demonstration, not a live ordering
    service.

For demo persistence, use localStorage only where useful, such as cart
contents or simulated admin changes. Keep the demo data clearly
separated from future API services so the backend integration can
replace mock services cleanly.

------------------------------------------------------------------------

# 4. Design Direction

## 4.1 Overall visual identity

The website should look like a modern, trustworthy wholesale
agricultural supplier---not a generic grocery delivery clone.

Suggested visual direction:

-   Fresh, natural and premium.
-   Warm off-white or cream backgrounds.
-   Deep green as the primary brand colour.
-   Leaf green or muted lime as an accent.
-   Dark charcoal text.
-   Warm orange or earthy tones used sparingly.
-   Large, high-quality product photography.
-   Clean spacing and strong visual hierarchy.
-   Rounded cards, restrained shadows and subtle borders.
-   Clear, highly visible prices and purchase controls.

Suggested starting palette (can be adjusted after visual review):

  Use               Suggested colour
  ----------------- -----------------------------
  Primary           Deep forest green `#174D35`
  Secondary         Fresh green `#4F8A52`
  Accent            Warm yellow `#E8B94F`
  Page background   Warm cream `#FAF9F4`
  Main text         Charcoal `#202820`
  Muted text        Grey-green `#68746B`
  Border            Soft neutral `#E6E9E1`

Do not force this palette if a client-provided logo or brand identity
requires a different direction.

## 4.2 Typography

Use a readable modern sans-serif typeface. Maintain:

-   Strong, distinctive hero heading.
-   Clear product names.
-   Highly readable prices.
-   Consistent font weights.
-   Comfortable body-text line height.
-   Accessible text contrast.

## 4.3 Animation and interaction philosophy

Animations should make the website feel fresh and polished without
making it slow, distracting or difficult to use.

Use Framer Motion for:

-   Vegetable/product card entrance animations.
-   Subtle hover lift and image movement.
-   Small floating vegetable illustrations in the hero area.
-   Smooth cart drawer transitions.
-   Page and section reveal transitions.
-   Button feedback and micro-interactions.
-   Admin sidebar and modal transitions.

Respect `prefers-reduced-motion`. Avoid continuous, excessive motion,
especially on mobile devices.

------------------------------------------------------------------------

# 5. Animated Vegetable Cards --- Special Design Requirement

This is a key visual feature of the project and should be implemented
deliberately.

## 5.1 Product card concept

Create attractive product cards for:

1.  Onion
2.  Potato
3.  Garlic

Each card should include:

-   High-quality product image or transparent-background cutout.
-   Product name.
-   Short quality/description text.
-   Starting price or available unit prices.
-   KG and Bag options where enabled.
-   Availability indicator.
-   Quantity selection or clear "View Product" / "Add to Cart" action.
-   A visually distinct but consistent design.

## 5.2 Suggested animation behaviour

### Initial appearance

-   Cards enter with a subtle fade and upward movement.
-   Stagger the cards slightly instead of animating all at once.
-   Avoid large movement or dramatic spinning.

### Hover interaction

-   Card moves upward slightly.
-   Product image scales gently.
-   A soft shadow or border emphasis appears.
-   CTA becomes more prominent.
-   Optional small decorative vegetable element moves subtly.

### Floating vegetable illustrations

On the home page hero section, consider a few decorative vegetable
cutouts:

-   Small onion illustration floating near one side.
-   Potato illustration near the opposite side.
-   Garlic illustration as a smaller decorative element.

Use slow, subtle vertical movement. Keep the hero heading and primary
CTA readable.

### Product detail transition

When a customer opens a product, use a clean transition to the product
detail page or panel. Do not make the interaction confusing.

## 5.3 Animation performance requirements

-   Prefer transform and opacity animations.
-   Do not animate large layout dimensions continuously.
-   Avoid loading many heavy animation assets.
-   Use optimized WebP/AVIF images where possible.
-   Lazy-load below-the-fold product images.
-   Keep animations smooth on mid-range mobile phones.
-   Disable or reduce non-essential motion for reduced-motion
    preferences.
-   Do not let animation delay the ability to add a product to cart.

## 5.4 Visual quality requirements

Do not use cartoon vegetables unless the owner specifically prefers that
style. The default direction should use realistic, premium product
photography or high-quality cutout illustrations.

The three product cards should feel like one coherent design system, not
three unrelated templates.

------------------------------------------------------------------------

# 6. Frontend Development Phases

## PHASE 1 --- Project Setup and Frontend Foundation

**Objective:** Establish a clean React frontend project and prepare the
reusable foundation.

### Tasks

1.  Create the frontend project using Vite and React.
2.  Configure JavaScript and JSX.
3.  Install and configure Tailwind CSS using the supported setup for the
    installed version.
4.  Install React Router.
5.  Install Lucide React.
6.  Install Framer Motion.
7.  Create the folder structure described above.
8.  Configure global CSS and responsive breakpoints.
9.  Create the shared design tokens.
10. Create a reusable button component.
11. Create reusable input, select and form-field components.
12. Create reusable loading, empty-state and error-state components.
13. Create shared layout containers.
14. Configure route placeholders for customer and admin sections.
15. Confirm the app starts without errors.

### Important restrictions

-   Do not build complete pages in this phase.
-   Do not create backend code.
-   Do not add real authentication.
-   Do not add unnecessary libraries.

### Acceptance criteria

-   [ ] React + Vite app runs.
-   [ ] Tailwind styling works.
-   [ ] React Router works.
-   [ ] Shared components render correctly.
-   [ ] Responsive layout foundation exists.
-   [ ] No console errors.
-   [ ] Folder structure is clean.

**Stop after Phase 1 and report completion. Wait for approval before
Phase 2.**

------------------------------------------------------------------------

## PHASE 2 --- Branding, Design System and Shared Layout

**Objective:** Establish the visual identity and common layout
components before developing full pages.

### Customer layout

Build:

-   Customer header.
-   Logo area.
-   Desktop navigation.
-   Mobile navigation menu.
-   Cart icon with item count.
-   Primary CTA styling.
-   Customer footer.
-   Contact-information layout.

### Admin layout foundation

Build:

-   Admin sidebar.
-   Admin topbar.
-   Responsive mobile sidebar.
-   Page heading component.
-   Breadcrumb component.
-   Reusable statistics card.
-   Reusable table styling.
-   Reusable status badges.

### Design-system requirements

-   Consistent colours.
-   Consistent typography.
-   Consistent border radius.
-   Consistent spacing.
-   Consistent shadows.
-   Consistent button states.
-   Consistent form styles.
-   Keyboard focus states.
-   Responsive behaviour.

### Acceptance criteria

-   [ ] Customer header works on desktop and mobile.
-   [ ] Mobile navigation opens and closes.
-   [ ] Footer is responsive.
-   [ ] Admin sidebar collapses or adapts on smaller screens.
-   [ ] Shared UI components are reusable.
-   [ ] Visual styles are consistent.
-   [ ] No horizontal overflow at common mobile widths.

**Stop after Phase 2 and report completion. Wait for approval before
Phase 3.**

------------------------------------------------------------------------

## PHASE 3 --- Customer Website: Home Page

**Objective:** Build a visually impressive customer landing page that
makes the business and its products immediately understandable.

### 3.1 Header

Include:

-   Business logo placeholder.
-   Home.
-   Products.
-   About.
-   Contact.
-   Cart.
-   Mobile menu.

### 3.2 Hero section

Include:

-   Strong wholesale-focused headline.
-   Short supporting description.
-   Primary CTA: Explore Products.
-   Secondary CTA: Contact Us.
-   Attractive agricultural product imagery.
-   Decorative vegetable elements.

Example headline:

"Fresh Quality. Honest Prices. Direct to Your Business."

Supporting text:

"Source quality onions, potatoes and garlic for your food business with
a simple and reliable ordering experience."

The wording is placeholder copy and should be replaced with
owner-approved business content.

### 3.3 Animated vegetable hero

Include a tasteful animated composition of onion, potato and garlic.

Requirements:

-   Use realistic images or premium cutouts.
-   Animate with slow floating motion.
-   Avoid distracting continuous rotation.
-   Maintain responsive positioning.
-   Prevent overlap with hero text and CTA.
-   Respect reduced-motion preferences.

### 3.4 Featured product cards

Display Onion, Potato and Garlic.

Each card should include:

-   Image.
-   Name.
-   Short description.
-   Price information.
-   Unit availability.
-   CTA.

Implement the animated card interaction described in Section 5.

### 3.5 Additional home sections

-   Why choose our products.
-   Wholesale supply benefits.
-   How ordering works.
-   About the business.
-   Contact section.
-   Footer.

### 3.6 How ordering works

Show a simple sequence:

1.  Browse products.
2.  Select KG or Bag.
3.  Add products to cart.
4.  Submit delivery details.
5.  Owner confirms and arranges delivery.

### Acceptance criteria

-   [ ] Home page is complete.
-   [ ] Product cards are visually attractive.
-   [ ] Vegetable animations work.
-   [ ] CTA buttons navigate correctly.
-   [ ] Responsive layout works.
-   [ ] Images are optimized.
-   [ ] Text is readable over imagery.
-   [ ] No distracting or excessive animations.

**Stop after Phase 3 and report completion. Wait for approval before
Phase 4.**

------------------------------------------------------------------------

## PHASE 4 --- Customer Website: Product Catalogue and Product Details

**Objective:** Build the complete product browsing experience using mock
data.

### 4.1 Product catalogue page

Include:

-   Page heading and introduction.
-   Product search.
-   Category filters if more categories are added later.
-   Sorting controls.
-   Responsive product grid.
-   Product availability labels.
-   Empty search state.

### 4.2 Product card

Each card should display:

-   Product image.
-   Product name.
-   Short description.
-   Available selling units.
-   Current KG price.
-   Current Bag price.
-   Bag weight.
-   Availability status.
-   View details or Add to Cart CTA.

Do not show disabled selling units as purchasable.

### 4.3 Product detail page

Include:

-   Product image gallery.
-   Product name.
-   Full description.
-   KG and Bag selection.
-   Price for selected unit.
-   Bag weight when Bag is selected.
-   Quantity selector.
-   Availability.
-   Subtotal preview.
-   Add to Cart button.
-   Related products.

### 4.4 Mock product data

Create realistic but clearly illustrative product data in
`src/data/mockProducts.js`.

Example:

``` js
export const mockProducts = [
  {
    id: "onion-001",
    name: "Fresh Red Onion",
    slug: "fresh-red-onion",
    description: "Quality red onions suitable for food businesses.",
    category: "Onion",
    image: "/images/onion.webp",
    pricing: {
      kg: {
        enabled: true,
        price: 25,
        available: true
      },
      bag: {
        enabled: true,
        price: 1200,
        weightInKg: 50,
        available: true
      }
    },
    isActive: true
  }
];
```

Create corresponding Potato and Garlic entries.

Do not present illustrative prices as verified client prices. Add a
clear demo-data note in the owner review environment if necessary.

### Acceptance criteria

-   [ ] Product listing renders from mock data.
-   [ ] Search works.
-   [ ] Filters and sorting work.
-   [ ] Product details show correct unit information.
-   [ ] KG and Bag prices are displayed correctly.
-   [ ] Bag weight changes by product.
-   [ ] Unavailable units cannot be selected.
-   [ ] Responsive product grid works.

**Stop after Phase 4 and report completion. Wait for approval before
Phase 5.**

------------------------------------------------------------------------

## PHASE 5 --- Shopping Cart and Cart State

**Objective:** Implement a complete frontend cart experience.

### Requirements

-   Add product to cart.
-   Add different products.
-   Select KG or Bag.
-   Increase/decrease quantity.
-   Remove an item.
-   Clear cart.
-   Display product image and name.
-   Display selected unit.
-   Display bag weight when relevant.
-   Display price per unit.
-   Calculate item subtotal.
-   Calculate cart subtotal.
-   Display delivery-charge information.
-   Proceed to checkout.

### Cart calculation

For KG:

`subtotal = quantity × pricePerKg`

For Bag:

`subtotal = numberOfBags × pricePerBag`

Do not multiply Bag quantity by bag weight when calculating the bag
price. The configured bag price already represents the price for one
bag.

Example:

-   Potato: ₹1,400 per Bag.
-   Quantity: 2 Bags.
-   Subtotal: ₹2,800.

### Cart behaviour

-   Use Context API or an equivalent lightweight state approach.
-   Persist the demo cart in localStorage.
-   Restore cart after page refresh.
-   Prevent unavailable products or units from being added.
-   Recheck mock product data when cart is opened.
-   If a mock price changes, clearly inform the user and update the cart
    after their acceptance.
-   Keep cart totals consistent across header, cart page and checkout.

### Acceptance criteria

-   [ ] Add-to-cart works.
-   [ ] Quantity changes work.
-   [ ] Unit selection works.
-   [ ] Cart survives refresh in the demo.
-   [ ] Totals are correct.
-   [ ] Remove and clear actions work.
-   [ ] Empty cart state is attractive.
-   [ ] Mobile cart layout works.

**Stop after Phase 5 and report completion. Wait for approval before
Phase 6.**

------------------------------------------------------------------------

## PHASE 6 --- Guest Checkout and Order Confirmation UI

**Objective:** Build the complete customer checkout journey without
backend integration.

### 6.1 Checkout page

Required fields:

-   Full name.
-   Mobile number.
-   Delivery address.
-   City.
-   State.
-   Pincode.

Optional fields:

-   Email.
-   Delivery instructions.

Payment:

-   COD only.
-   Show Cash on Delivery as the selected payment method.
-   Do not show online payment options.

### 6.2 Order summary

Display:

-   Products.
-   Unit.
-   Quantity.
-   Unit price.
-   Item subtotal.
-   Cart subtotal.
-   Delivery-charge note.
-   Final displayed amount or amount pending owner confirmation.

### 6.3 Manual delivery-charge communication

Because delivery charges are decided by the owner:

-   Do not invent a delivery charge.
-   Do not calculate charges based on distance.
-   Explain that delivery charges may be confirmed by the owner.
-   Make the final payable amount clear.
-   Do not show a misleading fixed total if delivery charges are not yet
    known.

Recommended customer-facing message:

"Delivery charges, if applicable, will be confirmed by our team after
reviewing your delivery location."

### 6.4 Validation

-   Validate required fields.
-   Validate Indian mobile number format.
-   Validate pincode format.
-   Prevent checkout with an empty cart.
-   Show clear inline validation messages.
-   Prevent accidental duplicate submissions.

### 6.5 Demo order placement

For frontend demo only:

-   Generate a mock order number.
-   Store the demo order locally.
-   Clear the cart after successful demo submission.
-   Show the confirmation page.
-   Do not send real messages.
-   Do not claim that the business owner received the order.

### 6.6 Order confirmation page

Display:

-   Success message.
-   Mock order number.
-   Customer details.
-   Delivery address.
-   Ordered products.
-   Payment method.
-   Amount summary.
-   Message explaining that the demo does not send a real order.

### Acceptance criteria

-   [ ] Guest checkout works.
-   [ ] Required fields validate.
-   [ ] COD is the only payment method.
-   [ ] Delivery-charge message is clear.
-   [ ] Mock order can be placed.
-   [ ] Order confirmation displays correct information.
-   [ ] Cart clears after demo order placement.
-   [ ] Duplicate submission is prevented.

**Stop after Phase 6 and report completion. Wait for approval before
Phase 7.**

------------------------------------------------------------------------

## PHASE 7 --- Admin Dashboard Frontend Demo

**Objective:** Build a complete, visually consistent owner dashboard
using mock data.

This is a frontend demonstration only. Do not implement real login or
backend authentication yet.

### 7.1 Admin login screen

Create a professional login page with:

-   Business logo.
-   Email field.
-   Password field.
-   Show/hide password.
-   Demo login interaction.
-   Validation messages.

Use clearly labelled demo credentials. Do not hardcode real credentials.

### 7.2 Admin dashboard overview

Create statistics cards for:

-   Total orders.
-   New orders.
-   Pending orders.
-   Confirmed orders.
-   Preparing orders.
-   Shipped orders.
-   Delivered orders.
-   Cancelled orders.
-   Total order value.

Include:

-   Recent orders table.
-   Order status distribution.
-   Recent activity.
-   Quick actions.

### 7.3 Product management page

Include:

-   Product list.
-   Search.
-   Product filters.
-   Add product.
-   Edit product.
-   Deactivate product.
-   Product image preview.
-   KG price.
-   Bag price.
-   Individual bag weight.
-   KG availability.
-   Bag availability.

### 7.4 Add/edit product form

Fields:

-   Product name.
-   Category.
-   Description.
-   Product image.
-   KG enabled.
-   KG price.
-   KG available.
-   Bag enabled.
-   Bag price.
-   Bag weight in KG.
-   Bag available.
-   Active/inactive status.

Conditional form behaviour:

-   If Bag is disabled, do not require Bag price or Bag weight.
-   If KG is disabled, do not require KG price.
-   Do not allow both selling units to be disabled while the product
    remains marked as actively purchasable.
-   Show image preview.

### 7.5 Manual availability management

The owner should be able to independently change:

-   Overall product status.
-   KG availability.
-   Bag availability.

This is not numerical inventory management.

### 7.6 Orders page

Include:

-   Order list.
-   Order ID.
-   Customer name.
-   Mobile number.
-   Order date.
-   Item count.
-   Total amount.
-   Payment method.
-   Status.

Provide:

-   Search.
-   Status filters.
-   Date filters.
-   Pagination or demo pagination.
-   Order details action.

### 7.7 Order details page

Display:

-   Order number.
-   Customer name.
-   Mobile number.
-   Email if provided.
-   Complete delivery address.
-   Delivery instructions.
-   Product name.
-   Product image.
-   Unit.
-   Quantity.
-   Bag weight.
-   Unit price.
-   Item subtotal.
-   Delivery-charge information.
-   Total.
-   COD payment status.
-   Order status history.

### 7.8 Order status interaction

Allow the demo admin to update:

-   Pending.
-   Confirmed.
-   Preparing.
-   Shipped.
-   Delivered.
-   Cancelled.

Record the status change in mock activity history.

Do not allow nonsensical status transitions without confirmation. For
cancellation, request a reason in the demo UI.

### 7.9 Customer management

Display customers derived from mock orders:

-   Customer name.
-   Mobile.
-   Email.
-   Total orders.
-   Total purchase value.
-   Latest order.
-   Previous order history.

No customer registration or login page should be created.

### Acceptance criteria

-   [ ] Admin demo login works.
-   [ ] Dashboard renders mock statistics.
-   [ ] Product table works.
-   [ ] Add/edit product UI works.
-   [ ] Bag weight is product-specific.
-   [ ] Unit availability controls work.
-   [ ] Order table works.
-   [ ] Order detail page works.
-   [ ] Order status updates work in mock state.
-   [ ] Customer records display correctly.
-   [ ] Mobile admin layout works.
-   [ ] No real backend or authentication exists.

**Stop after Phase 7 and report completion. Wait for approval before
Phase 8.**

------------------------------------------------------------------------

## PHASE 8 --- Business Settings and Notification UI Demo

**Objective:** Complete the frontend settings and notification
experience.

### Business settings

Create settings screens for:

-   Business name.
-   Logo.
-   Contact number.
-   Email.
-   Business address.
-   Delivery information.
-   Owner WhatsApp number.
-   Currency display.
-   Website contact information.

### Delivery settings

Because delivery charges are decided manually:

-   Provide an editable customer-facing delivery information message.
-   Do not implement automatic distance-based charges.
-   Do not introduce a fixed charge unless confirmed by the owner.
-   Show the manual confirmation process.

### Notification settings

Create a frontend settings section showing:

-   Owner WhatsApp number.
-   WhatsApp notification enabled/disabled.
-   New-order notification preference.
-   Notification status/log UI using mock data.

The real WhatsApp connection will be implemented only in the backend
phase.

### New-order notification preview

Show a preview of the message the owner will eventually receive.

Do not send real messages during this phase.

### Acceptance criteria

-   [ ] Settings page works with mock data.
-   [ ] Business information can be edited in the demo.
-   [ ] Delivery information is configurable.
-   [ ] WhatsApp settings UI exists.
-   [ ] Notification preview is readable.
-   [ ] Changes are represented in mock state/localStorage.

**Stop after Phase 8 and report completion. Wait for approval before
Phase 9.**

------------------------------------------------------------------------

## PHASE 9 --- Frontend Integration, Navigation and Responsive QA

**Objective:** Connect all frontend screens and make the demo behave
like one complete application.

### Tasks

1.  Connect customer navigation.
2.  Connect product listing to product details.
3.  Connect product details to cart.
4.  Connect cart to checkout.
5.  Connect checkout to confirmation.
6.  Connect admin navigation.
7.  Connect dashboard to order details.
8.  Connect product management forms to mock state.
9.  Connect order updates to mock state.
10. Connect settings to mock state.
11. Verify all buttons and actions.
12. Remove dead links and placeholder actions.
13. Add loading, empty and error states.
14. Verify route handling and not-found pages.
15. Verify responsive layouts.

### Responsive breakpoints to inspect

-   Small mobile: 320--375 px.
-   Standard mobile: 390--430 px.
-   Tablet: 768 px.
-   Laptop: 1024--1366 px.
-   Desktop: 1440 px and wider.

### Acceptance criteria

-   [ ] Customer journey works from home to confirmation.
-   [ ] Admin journey works from login to order management.
-   [ ] No dead buttons.
-   [ ] No broken routes.
-   [ ] No horizontal overflow.
-   [ ] Images have appropriate aspect ratios.
-   [ ] Animations remain smooth.
-   [ ] Forms are usable on mobile.
-   [ ] No console errors or warnings.

**Stop after Phase 9 and report completion. Wait for approval before
Phase 10.**

------------------------------------------------------------------------

## PHASE 10 --- Frontend Final Polish and Owner Review Build

**Objective:** Prepare the complete frontend demo for presentation to
the client.

### Tasks

-   Review the complete customer website.
-   Review the complete admin dashboard.
-   Replace temporary placeholder content where information is
    available.
-   Improve spacing and typography.
-   Improve product imagery.
-   Verify animated vegetable cards.
-   Verify image loading.
-   Verify mobile navigation.
-   Verify cart calculations.
-   Verify KG and Bag selection.
-   Verify individual bag weights.
-   Verify guest checkout.
-   Verify order confirmation.
-   Verify admin order details.
-   Verify all mock data.
-   Remove development-only clutter.
-   Add a clear demo disclaimer where appropriate.
-   Build the production-style frontend preview.
-   Deploy a review version if required.

### Owner review checklist

Present the following to the owner:

**Customer website** - \[ \] Homepage and branding. - \[ \] Animated
vegetable hero. - \[ \] Onion, Potato and Garlic cards. - \[ \] Product
listing. - \[ \] Product detail. - \[ \] KG and Bag selection. - \[ \]
Shopping cart. - \[ \] Guest checkout. - \[ \] COD flow. - \[ \]
Delivery-charge explanation. - \[ \] Order confirmation.

**Admin dashboard** - \[ \] Login design. - \[ \] Dashboard overview. -
\[ \] Product management. - \[ \] Price and bag-weight management. - \[
\] Manual availability controls. - \[ \] Orders list. - \[ \] Order
details. - \[ \] Order status management. - \[ \] Customer records. - \[
\] Business settings. - \[ \] WhatsApp notification preview.

### Owner review gate

After presenting the frontend:

1.  Collect feedback from the owner.
2.  Record all requested changes.
3.  Separate essential corrections from optional enhancements.
4.  Update the frontend.
5.  Test the changed functionality.
6.  Obtain explicit owner approval.
7.  Freeze the approved frontend scope before beginning backend
    development.

**Do not start backend phases until the owner approves the frontend.**

------------------------------------------------------------------------

# 7. Backend Development --- To Begin Only After Owner Approval

The following phases are intentionally planned for later. Do not
implement them during the frontend-only stage.

## PHASE 11 --- Backend Foundation and Database

-   Create Express application.
-   Configure environment variables.
-   Connect MongoDB Atlas.
-   Create Admin model.
-   Create Product model.
-   Create Order model.
-   Create Customer model.
-   Create BusinessSettings model.
-   Add indexes and validation.
-   Establish controllers, services and routes.
-   Add centralized error handling.
-   Add request validation.

## PHASE 12 --- Admin Authentication and Security

-   Secure owner login.
-   Password hashing.
-   JWT authentication.
-   HTTP-only cookie handling.
-   Protected routes.
-   Session validation.
-   Logout.
-   Authentication and authorization middleware.
-   Rate limiting.
-   Security configuration.

## PHASE 13 --- Product Management API and Integration

-   Create product APIs.
-   Read product APIs.
-   Update product APIs.
-   Deactivate product APIs.
-   Integrate Cloudinary.
-   Implement independent KG and Bag prices.
-   Implement product-specific bag weight.
-   Implement manual availability.
-   Connect admin forms to APIs.
-   Connect public catalogue to real product data.

## PHASE 14 --- Order Creation and Guest Checkout Integration

-   Validate cart against database.
-   Validate current prices.
-   Validate unit availability.
-   Validate product status.
-   Calculate totals on backend.
-   Save guest customer information.
-   Generate unique order numbers.
-   Save order snapshots.
-   Save COD payment status.
-   Implement duplicate-submission protection.
-   Connect checkout and confirmation pages to APIs.

## PHASE 15 --- Admin Order Management Integration

-   List orders.
-   Search and filter orders.
-   Fetch full order details.
-   Update order status.
-   Record status history.
-   Record cancellation reasons.
-   Display customer address.
-   Calculate dashboard statistics.
-   Add customer records and order history.

## PHASE 16 --- Business Settings and Delivery Handling

-   Business information APIs.
-   Logo and image settings.
-   Contact information.
-   Delivery information.
-   Owner WhatsApp number.
-   Manual delivery-charge workflow.
-   Preserve delivery-charge decisions in order records.
-   Connect settings UI to APIs.

## PHASE 17 --- WhatsApp Cloud API Integration

-   Configure Meta developer application.
-   Configure WhatsApp Business Cloud API.
-   Verify business phone number.
-   Create and submit notification template.
-   Store credentials securely.
-   Implement notification service.
-   Trigger owner notification after successful order creation.
-   Add background queue and retries.
-   Log message delivery results.
-   Prevent duplicate notifications.
-   Test real notification delivery with authorized numbers.

## PHASE 18 --- Final Testing, Deployment and Production Launch

-   Complete frontend regression testing.
-   Test all backend APIs.
-   Test order creation.
-   Test pricing validation.
-   Test KG and Bag calculations.
-   Test bag weight snapshots.
-   Test manual availability.
-   Test admin authentication.
-   Test status updates.
-   Test WhatsApp notifications.
-   Test error scenarios.
-   Configure production database.
-   Configure hosting.
-   Configure custom domain.
-   Configure HTTPS.
-   Configure database backups.
-   Perform production smoke tests.
-   Handover owner credentials and usage instructions.

------------------------------------------------------------------------

# 8. Backend Integration Design Rules

To prevent unnecessary frontend rewrites after approval:

-   Keep mock data in dedicated files.
-   Keep cart calculations in reusable utility functions.
-   Keep product and order access behind service functions.
-   Avoid placing all business logic inside React page components.
-   Use consistent data shapes between mock objects and planned API
    responses.
-   Keep the customer and admin interfaces separated.
-   Avoid mixing demo authentication with future production
    authentication.
-   Use reusable form components and validation schemas.
-   Do not expose secrets or API credentials in frontend code.

Suggested service layer:

``` text
src/
├── services/
│   ├── productService.js
│   ├── orderService.js
│   ├── adminService.js
│   ├── customerService.js
│   └── settingsService.js
```

During frontend development these services can read and update mock
data. After backend approval, replace their implementation with API
calls while keeping the page components as stable as practical.

------------------------------------------------------------------------

# 9. Global Development Rules for Every Phase

These rules apply to all implementation prompts.

## One phase at a time

-   Implement only the requested phase.
-   Do not automatically continue to the next phase.
-   Do not implement future backend features early.
-   Do not skip acceptance criteria.
-   Report files created or modified.
-   Report functionality completed.
-   Report tests and build results.
-   Report known limitations.
-   Wait for explicit approval before proceeding.

## Code quality

-   Use reusable components.
-   Keep components focused.
-   Avoid duplicate logic.
-   Use descriptive naming.
-   Keep files organized.
-   Handle empty and error states.
-   Avoid unnecessary dependencies.
-   Do not break previously completed phases.
-   Do not rewrite working functionality without a clear reason.

## Design quality

-   Professional wholesale business appearance.
-   Responsive on all common screen sizes.
-   High-quality product imagery.
-   Consistent typography.
-   Subtle animations.
-   Accessible controls.
-   Clear pricing and selling units.
-   No excessive gradients or visual clutter.
-   No generic dashboard template appearance.

## Testing quality

At the end of each phase:

1.  Run the development server.
2.  Check the affected pages.
3.  Test all interactions implemented in that phase.
4.  Test relevant mobile layouts.
5.  Check browser console.
6.  Run the production build.
7.  Fix errors before declaring completion.

------------------------------------------------------------------------

# 10. Definition of Frontend Completion

The frontend is considered complete only when:

-   All customer pages are implemented.
-   All admin pages are implemented.
-   Customer shopping flow works using mock data.
-   Admin management interactions work using mock data.
-   Product-specific Bag weights work.
-   KG and Bag prices work independently.
-   Manual availability controls work.
-   COD checkout works as a frontend simulation.
-   Delivery charges are communicated correctly.
-   Animated vegetable cards are implemented.
-   The website is responsive.
-   The owner can review the entire experience.
-   No major console errors or broken interactions remain.

**The frontend approval is a mandatory milestone before backend
development begins.**

------------------------------------------------------------------------

# 11. Final Project Delivery Sequence

``` text
START
  |
  v
Phase 1: Frontend Setup
  |
  v
Phase 2: Design System
  |
  v
Phase 3: Home Page
  |
  v
Phase 4: Products
  |
  v
Phase 5: Shopping Cart
  |
  v
Phase 6: Checkout
  |
  v
Phase 7: Admin Dashboard
  |
  v
Phase 8: Settings and Notifications UI
  |
  v
Phase 9: Frontend Integration and QA
  |
  v
Phase 10: Owner Review
  |
  v
Owner Feedback and Corrections
  |
  v
Owner Approval?
  |             |
  No            Yes
  |              |
  v              v
Revise UI     Phase 11: Backend
                 |
                 v
             Phase 12–18
                 |
                 v
             Production Launch
```

------------------------------------------------------------------------

# 12. First Development Instruction

When starting implementation, use **Phase 1 only**.

The first development prompt should instruct the coding agent to:

1.  Inspect the existing workspace before making changes.
2.  Confirm whether an existing project should be reused or a new
    frontend created.
3.  Set up React + Vite with JavaScript.
4.  Configure Tailwind CSS correctly for the installed version.
5.  Install only the required frontend dependencies.
6.  Create the planned folder structure.
7.  Establish global styles and design tokens.
8.  Create minimal reusable foundation components.
9.  Configure placeholder customer and admin routes.
10. Verify the development server and production build.
11. Provide a completion report.
12. Stop and wait for approval.

Do not ask the coding agent to implement Phase 2 or any subsequent phase
in the same prompt.

**Project principle: Build carefully, review with the owner, then
integrate the backend.**
