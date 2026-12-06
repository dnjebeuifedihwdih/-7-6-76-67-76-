/**
 * Arka Beauty Studio — Interactive Frontend Behavior
 * Stories Player, WooCommerce Quick View, Routine Bundle AJAX, Theme Toggle & Forms
 */
(function ($) {
    'use strict';

    var toastTimer = null;

    function showToast(msg) {
        var el = document.getElementById('arka-toast');
        if (!el || !msg) return;
        el.textContent = msg;
        el.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            el.classList.remove('is-visible');
        }, 3200);
    }

    // 1. Stories Fullscreen Player
    var storyList = [];
    var currentStoryIdx = 0;

    function collectStories() {
        storyList = [];
        document.querySelectorAll('.arka-story-btn').forEach(function (btn) {
            storyList.push({
                handle: btn.closest('.arka-stories-section')?.getAttribute('data-handle') || '@arkabeauty',
                kicker: btn.getAttribute('data-story-kicker') || '',
                headline: btn.getAttribute('data-story-headline') || '',
                caption: btn.getAttribute('data-story-caption') || '',
                image: btn.getAttribute('data-story-image') || '',
                url: btn.getAttribute('data-story-url') || '#'
            });
        });
    }

    function renderStoryModal(idx) {
        var modal = document.getElementById('arka-story-modal');
        if (!modal || !storyList.length) return;
        currentStoryIdx = ((idx % storyList.length) + storyList.length) % storyList.length;
        var s = storyList[currentStoryIdx];

        document.getElementById('arka-story-handle').textContent = s.handle;
        document.getElementById('arka-story-kicker').textContent = s.kicker;
        document.getElementById('arka-story-headline').textContent = s.headline;
        document.getElementById('arka-story-caption').textContent = s.caption;
        document.getElementById('arka-story-img').setAttribute('src', s.image);
        document.getElementById('arka-story-cta').setAttribute('href', s.url);

        var barWrap = modal.querySelector('.arka-story-progress-bar');
        if (barWrap) {
            barWrap.innerHTML = '<span></span>';
        }
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
    }

    function closeStoryModal() {
        var modal = document.getElementById('arka-story-modal');
        if (!modal) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
    }

    $(document).on('click', '.arka-story-btn', function () {
        collectStories();
        var idx = parseInt($(this).attr('data-story-index') || '0', 10);
        renderStoryModal(idx);
    });

    $(document).on('click', '.arka-story-close', closeStoryModal);
    $(document).on('click', '.arka-story-next', function () { renderStoryModal(currentStoryIdx + 1); });
    $(document).on('click', '.arka-story-prev', function () { renderStoryModal(currentStoryIdx - 1); });

    // 2. Demo 2 Light/Dark Mode Toggle
    try {
        var savedTheme = localStorage.getItem('arka_d2_theme');
        if (document.body.classList.contains('arka-active-demo2') && savedTheme === 'dark') {
            document.body.classList.remove('d2-light');
            document.body.classList.add('d2-dark');
        }
    } catch (e) {}

    $(document).on('click', '.arka-theme-toggle-btn', function () {
        document.body.classList.toggle('d2-dark');
        document.body.classList.toggle('d2-light');
        try {
            localStorage.setItem('arka_d2_theme', document.body.classList.contains('d2-dark') ? 'dark' : 'light');
        } catch (e) {}
    });

    // 3. Copy Coupon Code
    $(document).on('click', '.arka-coupon-copy-btn', function () {
        var code = $(this).attr('data-coupon') || 'GIFT300';
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code);
        }
        showToast((window.ArkaFrontendData?.i18n?.copiedCoupon || 'کد تخفیف کپی شد: ') + ' ' + code);
    });

    // 4. Quick View AJAX + Preset Fallback Quick View
    $(document).on('click', '.arka-quickview-btn', function () {
        var presetRaw = $(this).attr('data-preset-qv');
        if (presetRaw) {
            try {
                var p = JSON.parse(presetRaw);
                $('#arka-qv-img').attr('src', p.image || '');
                $('#arka-qv-vol').text(p.volume || '');
                $('#arka-qv-title').text(p.name || '');
                $('#arka-qv-price').html((p.regular ? '<del>' + p.regular + '</del> ' : '') + '<ins>' + (p.price || '') + '</ins>');
                $('#arka-qv-desc').text(p.desc || '');
                $('#arka-qv-link').attr('href', p.url || '#');
                $('#arka-qv-add').attr('href', '#').attr('data-preset-key', p.key || '').attr('data-preset-demo', p.demo || '').addClass('arka-preset-add-btn');

                var shHtml = '';
                if (Array.isArray(p.shades)) {
                    p.shades.forEach(function (sh) {
                        shHtml += '<span class="arka-swatch-dot" style="background:' + (sh.hex || '#C81E3D') + '"></span>';
                    });
                }
                $('#arka-qv-shades').html(shHtml);
                $('#arka-quickview-modal').addClass('is-open').attr('aria-hidden', 'false');
                return;
            } catch (err) {}
        }

        var pid = $(this).attr('data-product-id');
        if (!pid || !window.ArkaFrontendData) return;

        $.post(ArkaFrontendData.ajaxUrl, {
            action: 'arka_quick_view',
            nonce: ArkaFrontendData.nonce,
            product_id: pid
        }).done(function (res) {
            if (!res || !res.success) return;
            var d = res.data;
            $('#arka-qv-img').attr('src', d.image);
            $('#arka-qv-vol').text(d.volume || '');
            $('#arka-qv-title').text(d.name || '');
            $('#arka-qv-price').html(d.priceHtml || '');
            $('#arka-qv-desc').html(d.shortDesc || '');
            $('#arka-qv-add').attr('href', d.addToCartUrl || '#').removeClass('arka-preset-add-btn');
            $('#arka-qv-link').attr('href', d.permalink || '#');

            var shadesHtml = '';
            if (Array.isArray(d.shades)) {
                d.shades.forEach(function (sh) {
                    shadesHtml += '<span class="arka-swatch-dot" style="background:' + (sh.hex || '#C81E3D') + '"></span>';
                });
            }
            $('#arka-qv-shades').html(shadesHtml);
            $('#arka-quickview-modal').addClass('is-open').attr('aria-hidden', 'false');
        });
    });

    // 4b. Preset Add-to-Cart AJAX
    $(document).on('click', '.arka-preset-add-btn', function (e) {
        e.preventDefault();
        if (!window.ArkaFrontendData) return;
        var key = $(this).attr('data-preset-key') || '';
        var demo = $(this).attr('data-preset-demo') || ArkaFrontendData.activeDemo;
        $.post(ArkaFrontendData.ajaxUrl, {
            action: 'arka_add_preset_to_cart',
            nonce: ArkaFrontendData.nonce,
            product_key: key,
            demo: demo
        }).done(function (res) {
            if (res && res.success) {
                $('.arka-cart-count-badge').text(res.data.cartCount);
                showToast(res.data.message || ArkaFrontendData.i18n.addedToCart);
            } else {
                showToast(res?.data?.message || ArkaFrontendData.i18n.errorGeneric);
            }
        }).fail(function (xhr) {
            showToast(xhr?.responseJSON?.data?.message || ArkaFrontendData.i18n.errorGeneric);
        });
    });

    // 4c. WooCommerce Cart +/- Quantity Controls & Coupon Helper Chip
    $(document).on('click', '.arka-qty-btn', function () {
        var wrap = $(this).closest('.arka-qty-control');
        var input = wrap.find('input.qty');
        if (!input.length) return;
        var val = parseFloat(input.val() || '1');
        var min = parseFloat(input.attr('min') || '0');
        var max = parseFloat(input.attr('max') || '999');
        if ($(this).hasClass('arka-qty-plus')) {
            if (isNaN(max) || val < max) val += 1;
        } else {
            if (val > (isNaN(min) ? 0 : min)) val -= 1;
        }
        input.val(val).trigger('change');
        var updateBtn = wrap.closest('form.woocommerce-cart-form').find('[name="update_cart"]');
        if (updateBtn.length) {
            updateBtn.prop('disabled', false).trigger('click');
        }
    });

    $(document).on('click', '.arka-coupon-suggest-chip', function () {
        var code = $(this).attr('data-fill-coupon') || '';
        var form = $(this).closest('form.woocommerce-cart-form');
        var input = form.find('#coupon_code');
        if (input.length && code) {
            input.val(code);
            form.find('[name="apply_coupon"]').trigger('click');
        }
    });

    $(document).on('click', '.arka-qv-close, #arka-quickview-modal', function (e) {
        if (e.target === this || $(e.target).hasClass('arka-qv-close')) {
            $('#arka-quickview-modal').removeClass('is-open').attr('aria-hidden', 'true');
        }
    });

    // 5. Routine Bundle AJAX Cart Add
    $(document).on('click', '.arka-add-bundle-btn', function () {
        if (!window.ArkaFrontendData) return;
        var raw = $(this).attr('data-product-ids');
        var demo = $(this).attr('data-demo') || ArkaFrontendData.activeDemo;
        var ids = [];
        try { ids = JSON.parse(raw || '[]'); } catch (e) {}
        $.post(ArkaFrontendData.ajaxUrl, {
            action: 'arka_add_bundle',
            nonce: ArkaFrontendData.nonce,
            demo: demo,
            product_ids: ids
        }).done(function (res) {
            if (res && res.success) {
                $('.arka-cart-count-badge').text(res.data.cartCount);
                showToast(ArkaFrontendData.i18n.addedBundle);
            } else {
                showToast(res?.data?.message || ArkaFrontendData.i18n.errorGeneric);
            }
        }).fail(function (xhr) {
            showToast(xhr?.responseJSON?.data?.message || ArkaFrontendData.i18n.errorGeneric);
        });
    });

    // 6. FAQ Accordion
    $(document).on('click', '.arka-faq-trigger', function () {
        var item = $(this).closest('.arka-faq-item');
        item.toggleClass('is-open');
        $(this).attr('aria-expanded', item.hasClass('is-open') ? 'true' : 'false');
    });

    // 7. Contact Form AJAX
    $(document).on('submit', '.arka-ajax-contact-form', function (e) {
        e.preventDefault();
        var form = $(this);
        var box = form.find('.arka-form-feedback');
        $.post(ArkaFrontendData.ajaxUrl, form.serialize() + '&action=arka_contact_submit&nonce=' + encodeURIComponent(ArkaFrontendData.nonce))
            .done(function (res) {
                if (res && res.success) {
                    box.text(res.data.message);
                    form[0].reset();
                } else {
                    box.text(res?.data?.message || ArkaFrontendData.i18n.errorGeneric);
                }
            });
    });

    // 8. WooCommerce Order Tracking AJAX
    $(document).on('submit', '.arka-ajax-track-form', function (e) {
        e.preventDefault();
        var form = $(this);
        var box = form.find('.arka-form-feedback');
        $.post(ArkaFrontendData.ajaxUrl, form.serialize() + '&action=arka_track_order&nonce=' + encodeURIComponent(ArkaFrontendData.nonce))
            .done(function (res) {
                if (res && res.success) {
                    box.html('سفارش شماره <strong>' + res.data.orderNumber + '</strong> · وضعیت: <strong>' + res.data.statusName + '</strong> · مبلغ: ' + res.data.totalHtml);
                } else {
                    box.text(res?.data?.message || ArkaFrontendData.i18n.errorGeneric);
                }
            })
            .fail(function (xhr) {
                box.text(xhr?.responseJSON?.data?.message || ArkaFrontendData.i18n.errorGeneric);
            });
    });

    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') {
            closeStoryModal();
            $('#arka-quickview-modal').removeClass('is-open').attr('aria-hidden', 'true');
        }
    });
})(jQuery);
