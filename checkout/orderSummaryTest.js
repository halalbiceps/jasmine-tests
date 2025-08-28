import { loadFromStorage, cart } from "../../data/cart.js";
import { renderOrderSummary } from "../../scripts/checkout/orderSummary.js";

describe('Test Suite : renderOrderSummary', () => {
  // Sample product IDs for testing
  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';

  beforeEach(() => {
    // Mock localStorage to return a predefined cart
    spyOn(localStorage, 'setItem');
    spyOn(localStorage, 'getItem').and.callFake(() => JSON.stringify([
      { productId: productId1, quantity: 2, deliveryOptionId: "1" },
      { productId: productId2, quantity: 1, deliveryOptionId: "2" }
    ]));

    // Load cart from storage and render the order summary
    loadFromStorage();
    renderOrderSummary();
  });

  afterEach(() => {
    // Clear the containers after each test to keep tests isolated
    document.querySelector('.js-order-summary').innerHTML = '';
    document.querySelector('.js-payment-summary').innerHTML = '';
    document.querySelector('.js-return-to-home-link').innerHTML = '';
  });

  it('display order summary correctly', () => {
    // Check that 2 cart items are rendered
    expect(document.querySelectorAll('.cart-item-container').length).toEqual(2);

    // Check that cart has correct product IDs
    expect(cart[0].productId).toEqual(productId1);
    expect(cart[1].productId).toEqual(productId2);

    // Check that quantity labels are correct
    expect(document.querySelector(`.js-quantity-label-${productId1}`).innerHTML).toEqual('2');
    expect(document.querySelector(`.js-quantity-label-${productId2}`).innerHTML).toEqual('1');
  });

  it('display order summary correctly after removing an item', () => {
    // Simulate clicking the delete button for product 2
    document.querySelector(`.js-delete-link-${productId2}`).click();

    // Check that only 1 cart item remains
    expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(1);

    // Check that the remaining cart item is product 1
    expect(cart[0].productId).toEqual(productId1);

    // Check that product 2 container is removed from DOM
    expect(document.querySelector(`.js-cart-item-container-${productId2}`)).toEqual(null);

    // Check that product 1 container still exists
    expect(document.querySelector(`.js-cart-item-container-${productId1}`)).not.toEqual(null);
  });
});
