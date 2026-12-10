/* =========================================================
   components/productCard.js - بطاقة منتج (للاستخدام لاحقاً)
   ========================================================= */

import { storeInfo } from "../mockData.js";

/**
 * يرجع HTML لبطاقة منتج واحدة
 * @param {object} product - كائن المنتج
 * @param {number} exchangeRate - سعر الصرف (1$ = X ل.س)
 */
export function productCardHTML(product, exchangeRate = 15000) {
  const statusClass = product.status === "new" ? "text-success" : "text-muted";
  const statusLabel = product.status === "new" ? "جديد" : "مستعمل";
  const sypPrice = (product.priceUsd * exchangeRate).toLocaleString("en-US");

  const whatsappUrl = `https://wa.me/${storeInfo.whatsapp}?text=${encodeURIComponent(
    `مرحباً، أرغب بحجز: ${product.name} - السعر: $${product.priceUsd}`,
  )}`;

  return `
    <div class="product-card" data-id="${product.id}">
        <div class="product-image-wrap">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <span class="badge-status ${statusClass}">${statusLabel}</span>
        </div>
        <div class="product-body">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">
                <span class="price-usd">$${product.priceUsd}</span>
                <span class="price-syp">${sypPrice} ل.س</span>
            </div>
            <a href="${whatsappUrl}" target="_blank" rel="noopener"
               class="btn-sky w-100 text-center mt-2">
                <i class="bi bi-whatsapp"></i> اطلب الآن
            </a>
        </div>
    </div>
    `;
}
