'use client';

import { SBCAproducts } from '../data/sbcaData';
import { SBCPproducts } from '../data/sbcpData';

import { useSearchParams } from 'next/navigation'

// Add or remove entries to control which product loads in cart page. The key should match the product query parameter in the URL, and the value should be the corresponding product object from SBCAproducts or SBCPproducts.
const PRODUCT_CONFIG = {
  'accounting_start': SBCAproducts[0],
  'accounting': SBCAproducts[1],
  'payroll_essentials': SBCPproducts[0],
  'payroll_standard': SBCPproducts[1],
  'payroll_premium': SBCPproducts[2],

};

const VATRate = 0.23; // 23% VAT rate

const CartPage = () => {

    const searchParams = useSearchParams();
    const productParam = searchParams.get('product');
    const addonParam = searchParams.get('addon');
    const selectedProduct = productParam ? PRODUCT_CONFIG[productParam] : null;
    const selectedAddon = addonParam ? PRODUCT_CONFIG[addonParam] : null;

    const nthNumber = (number: number) => {
    if (number > 3 && number < 21) return "th";
        switch (number % 10) {
            case 1:
            return "st";
            case 2:
            return "nd";
            case 3:
            return "rd";
            default:
            return "th";
        }
    };

    return (
        <div className="container">
            <div className="next-cart-row">
                {selectedProduct ? 
                (<>
                <div className="next-cart-details">
                    <h3>Enter your email</h3>
                    <p>Your email will be used to create your account, which gives you access to your Saiste products.</p>
                    <div className="next-cart-form-group">
                        <label htmlFor="email">Email*</label>
                        <input type="email" id="email" name="email" required />
                    </div>
                    <button className="next-card-button next-cta-primary">Continue</button>
                </div>
                <div className="next-cart-summary">
                    <div className="next-cart-summary-header">
                        <h3>Order Summary</h3>
                        <div className="next-cart-summary-details">
                            <div className="next-cart-summary-item">
                                <span>{selectedProduct.title}</span>
                                <span className="next-cart-rrp">{new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedProduct.currency }).format(selectedProduct.price)}/mo</span>
                            </div>
                            <div className="next-cart-summary-item-offer">
                                <span className="promo-text">{selectedProduct.savingsText}</span>
                                <span>{new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedProduct.currency }).format(selectedProduct.price * 0.1)}/mo</span>
                            </div>
                        </div>
                        {addonParam && selectedAddon && (                        
                        <div className="next-cart-summary-details next-cart-summary-addon">
                            <div className="next-cart-summary-item">
                                <span>{selectedAddon.title}</span>
                                <span className="next-cart-rrp">{new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedAddon.currency }).format(selectedAddon.price)}/mo</span>
                            </div>
                            <div className="next-cart-summary-item-offer">
                                <span className="promo-text">{selectedAddon.savingsText}</span>
                                <span>{new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedAddon.currency }).format(selectedAddon.price * 0.1)}/mo</span>
                            </div>
                        </div>)}
                    </div>

                    <div className="next-cart-summary-savings">
                        <p>You save {selectedAddon ? new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedAddon.currency }).format(selectedAddon.savingsAmount + selectedProduct.savingsAmount) : new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedProduct.currency }).format(selectedProduct.savingsAmount)}</p>
                    </div>
                    <div className="next-cart-summary-total">
                        <div className="next-cart-summary-total-rrp">
                            <span>Subtotal</span>
                            <span>{selectedAddon ? new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedAddon.currency }).format((selectedAddon.price + selectedProduct.price) * 0.1) : new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedProduct.currency }).format(selectedProduct.price * 0.1)}/mo</span>
                        </div>
                       <div className="next-cart-summary-total-vat">
                            <span>VAT ({VATRate * 100}%)</span>
                            <span>{selectedAddon ? new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedAddon.currency }).format(((selectedAddon.price + selectedProduct.price) * 0.1) * VATRate) : new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedProduct.currency }).format((selectedProduct.price * 0.1) * VATRate)}/mo</span>
                        </div>
                    </div>
                    <div className="next-cart-summary-total-payable">
                        <span>Billed Now</span>
                        <div className="next-cart-summary-total-payable-amount">
                            <span>{selectedAddon ? new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedAddon.currency }).format(((selectedAddon.price + selectedProduct.price) * 0.1) * (1 + VATRate)) : new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedProduct.currency }).format((selectedProduct.price * 0.1) * (1 + VATRate))}/mo</span>
                            <span className="next-cart-summary-total-payable-note">includes VAT</span>
                        </div>
                    </div>
                    <div className="next-cart-summary-footer">
                        <p>After 6 months, your monthly subscription will be billed at <strong>{selectedAddon ? new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedAddon.currency }).format((selectedAddon.price + selectedProduct.price) * (1 + VATRate)) : new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedProduct.currency }).format(selectedProduct.price * (1 + VATRate))}</strong> (includes VAT of {selectedAddon ? new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedAddon.currency }).format((selectedAddon.price + selectedProduct.price) * VATRate) : new Intl.NumberFormat('en-IE', { style: 'currency', currency: selectedProduct.currency }).format(selectedProduct.price * VATRate)}) every {new Date().getDate()}{nthNumber(new Date().getDate())} of the month.</p>
                        <p>You can cancel your subscription at anytime.</p>
                    </div>
                </div>
                </>) : 
                (<div className="next-cart-details">
                    <h3>No product selected</h3>
                    <p>Please go back and select a product to continue.</p>
                </div>)}
            </div>
        </div>
    )
}

export default CartPage;