/* =========================================================
   components/footer.js - الفوتر
   ========================================================= */

import { storeInfo, navLinks, socialLinks } from "../mockData.js";

export function renderFooter() {
  const container = document.getElementById("footer-container");
  if (!container) return;

  const quickLinks = navLinks
    .map(
      (link) => `
        <li>
            <a href="${link.href}">
                <i class="bi bi-chevron-left"></i>
                ${link.label}
            </a>
        </li>`,
    )
    .join("");

  const socials = socialLinks
    .map(
      (s) => `
        <a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.platform}">
            <i class="bi ${s.icon}"></i>
        </a>`,
    )
    .join("");

  container.innerHTML = `
    <div class="site-footer">
        <div class="container">
            <div class="row g-4">
                <!-- العمود الأول: الشعار والوصف -->
                <div class="col-lg-4 col-md-6">
                    <div class="footer-brand">
                        <i class="bi bi-shield-fill-check brand-logo-icon"></i>
                        <span>${storeInfo.name}</span>
                    </div>
                    <p class="footer-about">
                        ${storeInfo.tagline}. نقدم لكم أحدث إصدارات الهواتف العالمية
                        وأفخم الإكسسوارات مع ضمان استثنائي وخدمة عملاء متميزة.
                    </p>
                    <div class="footer-social">${socials}</div>
                </div>

          

                <!-- العمود الثالث: معلومات الاتصال -->
                <div class="col-lg-3 col-md-6 col-6">
                    <h6 class="footer-heading">معلومات الاتصال</h6>
                    <div class="footer-contact-item">
                        <i class="bi bi-telephone"></i>
                        <span dir="ltr">${storeInfo.phone}</span>
                    </div>
 
                    <div class="footer-contact-item">
                        <i class="bi bi-geo-alt"></i>
                        <span>${storeInfo.address}</span>
                    </div>
                    <div class="footer-contact-item">
                        <i class="bi bi-clock"></i>
                        <span>${storeInfo.workHours}</span>
                    </div>
                </div>

                <!-- العمود الرابع: واتساب -->
                <div class="col-lg-3 col-md-6">
                    <h6 class="footer-heading">تواصل معنا</h6>
                    <p class="footer-about mb-3">
                        لأي استفسار أو طلب، تواصل معنا مباشرة عبر واتساب.
                    </p>
                    <a href="https://wa.me/${storeInfo.whatsapp}"
                       target="_blank" rel="noopener"
                       class="btn-whatsapp-nav">
                        <i class="bi bi-whatsapp"></i>
                        <span>راسلنا الآن</span>
                        <br />
                    </a>
                </div>
            </div>
        </div>

     
    </div>
    `;
}
