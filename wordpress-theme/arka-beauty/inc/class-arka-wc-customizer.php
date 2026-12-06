<?php
/**
 * Arka WooCommerce Persian Personalizer & Per-Demo Cart/Checkout Styler
 *
 * Ensures all WooCommerce Cart, Checkout, Product Page, and My Account strings are
 * clean idiomatic Persian, adds RTL Iranian checkout fields, step indicator bars,
 * free-shipping progress bar, demo-specific coupon helpers, and trust seals.
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

class Arka_WC_Customizer {

    public static function init() {
        add_filter( 'gettext', [ __CLASS__, 'translate_wc_strings' ], 20, 3 );
        add_filter( 'ngettext', [ __CLASS__, 'translate_wc_plural' ], 20, 5 );
        add_filter( 'woocommerce_checkout_fields', [ __CLASS__, 'persian_checkout_fields' ], 20 );
        add_filter( 'woocommerce_order_button_text', [ __CLASS__, 'order_button_text' ] );
        add_filter( 'woocommerce_product_tabs', [ __CLASS__, 'persian_product_tabs' ], 98 );
        add_filter( 'woocommerce_product_add_to_cart_text', [ __CLASS__, 'add_to_cart_text' ], 20, 2 );
        add_filter( 'woocommerce_product_single_add_to_cart_text', [ __CLASS__, 'single_add_to_cart_text' ] );
        add_filter( 'woocommerce_get_availability_text', [ __CLASS__, 'availability_text' ], 20, 2 );
        add_filter( 'woocommerce_account_menu_items', [ __CLASS__, 'persian_account_menu' ], 20 );
        add_filter( 'woocommerce_sale_flash', [ __CLASS__, 'persian_sale_flash' ], 20, 3 );

        // Checkout Progress Bar + Free Shipping Bar + Trust Seals inside Cart & Checkout
        add_action( 'woocommerce_before_cart', [ __CLASS__, 'render_cart_progress_banner' ], 5 );
        add_action( 'woocommerce_before_checkout_form', [ __CLASS__, 'render_checkout_progress_banner' ], 5 );
        add_action( 'woocommerce_review_order_after_submit', [ __CLASS__, 'render_checkout_trust_seals' ], 15 );
        add_filter( 'body_class', [ __CLASS__, 'add_wc_demo_body_class' ] );
    }

    public static function add_wc_demo_body_class( $classes ) {
        $demo      = Arka_Demo_DB::get_active_demo();
        $classes[] = 'arka-wc-' . sanitize_html_class( $demo );
        return $classes;
    }

    public static function translate_wc_strings( $translated, $text, $domain ) {
        if ( 'woocommerce' !== $domain ) {
            return $translated;
        }

        static $map = [
            'Shopping cart'                 => 'سبد خرید شما',
            'Cart'                          => 'سبد خرید',
            'Cart totals'                   => 'جمع کل سبد خرید',
            'Subtotal'                      => 'جمع جزء کالاها',
            'Total'                         => 'مبلغ قابل پرداخت',
            'Shipping'                      => 'هزینه ارسال',
            'Free shipping'                 => 'ارسال رایگان',
            'Flat rate'                     => 'پست پیشتاز / پیک اکسپرس',
            'Calculate shipping'            => 'محاسبه هزینه ارسال',
            'Update cart'                   => 'به‌روزرسانی سبد خرید',
            'Apply coupon'                  => 'اعمال کد تخفیف',
            'Coupon code'                   => 'کد تخفیف',
            'Coupon:'                       => 'کد تخفیف:',
            'Proceed to checkout'           => 'ادامه جهت تسویه حساب',
            'Return to shop'                => 'بازگشت به فروشگاه',
            'Your cart is currently empty.' => 'سبد خرید شما در حال حاضر خالی است.',
            'Billing details'               => 'مشخصات تحویل‌گیرنده و آدرس ارسال',
            'Additional information'        => 'توضیحات تکمیلی سفارش',
            'Your order'                    => 'خلاصه سفارش و پرداخت',
            'Place order'                   => 'ثبت نهایی سفارش و پرداخت آنلاین',
            'Product'                       => 'محصول',
            'Price'                         => 'قیمت واحد',
            'Quantity'                      => 'تعداد',
            'Remove item'                   => 'حذف محصول',
            'Have a coupon?'                => 'کد تخفیف یا هدیه دارید؟',
            'Click here to enter your code' => 'برای وارد کردن کد تخفیف کلیک کنید',
            'Returning customer?'           => 'قبلاً از آرکا خرید کرده‌اید؟',
            'Click here to login'           => 'ورود به حساب کاربری',
            'View cart'                     => 'مشاهده سبد خرید',
            'Checkout'                      => 'تسویه حساب',
            'Sale!'                         => 'فروش ویژه',
            'Related products'              => 'محصولات مشابه و پیشنهادی',
            'Description'                   => 'توضیحات تخصصی',
            'Reviews'                       => 'دیدگاه و امتیاز مشتریان',
            'Out of stock'                  => 'ناموجود در انبار',
            'In stock'                      => 'موجود و آماده ارسال',
            'Add to cart'                   => 'افزودن به سبد خرید',
            'Read more'                     => 'مشاهده جزئیات',
            'Select options'                => 'انتخاب رنگ و گزینه',
            'Dashboard'                     => 'پیشخوان حساب',
            'Orders'                        => 'سفارش‌های من',
            'Downloads'                     => 'دانلودها',
            'Addresses'                     => 'آدرس‌های ثبت‌شده',
            'Account details'               => 'مشخصات کاربری',
            'Log out'                       => 'خروج از حساب',
            'Thank you. Your order has been received.' => 'سپاسگزاریم! سفارش شما با موفقیت در آرکا بیوتی ثبت شد.',
        ];

        return isset( $map[ $text ] ) ? $map[ $text ] : $translated;
    }

    public static function translate_wc_plural( $translated, $single, $plural, $number, $domain ) {
        if ( 'woocommerce' !== $domain ) {
            return $translated;
        }
        if ( '%s customer review' === $single ) {
            return arka_to_persian_digits( $number ) . ' دیدگاه خریدار';
        }
        return $translated;
    }

    public static function persian_checkout_fields( $fields ) {
        if ( isset( $fields['billing'] ) && is_array( $fields['billing'] ) ) {
            $b = &$fields['billing'];

            if ( isset( $b['billing_first_name'] ) ) {
                $b['billing_first_name']['label']       = 'نام';
                $b['billing_first_name']['placeholder'] = 'مثلاً سارا';
                $b['billing_first_name']['priority']    = 10;
            }
            if ( isset( $b['billing_last_name'] ) ) {
                $b['billing_last_name']['label']       = 'نام خانوادگی';
                $b['billing_last_name']['placeholder'] = 'مثلاً محمدی';
                $b['billing_last_name']['priority']    = 20;
            }
            if ( isset( $b['billing_phone'] ) ) {
                $b['billing_phone']['label']       = 'شماره موبایل (جهت ارسال کد رهگیری پستی)';
                $b['billing_phone']['placeholder'] = '09123456789';
                $b['billing_phone']['priority']    = 30;
            }
            if ( isset( $b['billing_state'] ) ) {
                $b['billing_state']['label']    = 'استان';
                $b['billing_state']['priority'] = 40;
            }
            if ( isset( $b['billing_city'] ) ) {
                $b['billing_city']['label']       = 'شهر';
                $b['billing_city']['placeholder'] = 'تهران، شیراز، اصفهان...';
                $b['billing_city']['priority']    = 50;
            }
            if ( isset( $b['billing_address_1'] ) ) {
                $b['billing_address_1']['label']       = 'نشانی دقیق پستی (خیابان، کوچه، پلاک، واحد)';
                $b['billing_address_1']['placeholder'] = 'خیابان ولیعصر، کوچه گلستان، پلاک ۱۲، واحد ۴';
                $b['billing_address_1']['priority']    = 60;
            }
            if ( isset( $b['billing_address_2'] ) ) {
                unset( $b['billing_address_2'] );
            }
            if ( isset( $b['billing_postcode'] ) ) {
                $b['billing_postcode']['label']       = 'کد پستی ۱۰ رقمی';
                $b['billing_postcode']['placeholder'] = '1234567890';
                $b['billing_postcode']['required']    = false;
                $b['billing_postcode']['priority']    = 70;
            }
            if ( isset( $b['billing_email'] ) ) {
                $b['billing_email']['label']       = 'ایمیل (اختیاری — جهت ارسال فاکتور)';
                $b['billing_email']['placeholder'] = 'example@mail.com';
                $b['billing_email']['required']    = false;
                $b['billing_email']['priority']    = 80;
            }
            if ( isset( $b['billing_company'] ) ) {
                unset( $b['billing_company'] );
            }
        }

        if ( isset( $fields['order']['order_comments'] ) ) {
            $fields['order']['order_comments']['label']       = 'توضیحات سفارش یا ساعت مناسب تحویل پیک';
            $fields['order']['order_comments']['placeholder'] = 'مثلاً: سفارش بسته‌بندی هدیه شود یا عصرها بین ۵ تا ۸ ارسال گردد.';
        }

        return $fields;
    }

    public static function order_button_text() {
        return esc_html__( 'تکمیل خرید و انتقال به درگاه پرداخت امن', 'arka-beauty' );
    }

    public static function persian_product_tabs( $tabs ) {
        if ( isset( $tabs['description'] ) ) {
            $tabs['description']['title'] = esc_html__( 'توضیحات تخصصی و روش مصرف', 'arka-beauty' );
        }
        if ( isset( $tabs['additional_information'] ) ) {
            $tabs['additional_information']['title'] = esc_html__( 'مشخصات فنی و حجم', 'arka-beauty' );
        }
        if ( isset( $tabs['reviews'] ) ) {
            $tabs['reviews']['title'] = esc_html__( 'نظرات خریداران', 'arka-beauty' );
        }
        return $tabs;
    }

    public static function add_to_cart_text( $text, $product ) {
        if ( $product && $product->is_type( 'simple' ) && $product->is_purchasable() && $product->is_in_stock() ) {
            return esc_html__( 'افزودن به سبد', 'arka-beauty' );
        }
        return $text;
    }

    public static function single_add_to_cart_text() {
        return esc_html__( 'افزودن به سبد خرید آرکا', 'arka-beauty' );
    }

    public static function availability_text( $availability, $product ) {
        if ( $product && ! $product->is_in_stock() ) {
            return esc_html__( 'اتمام موجودی موقت', 'arka-beauty' );
        }
        return esc_html__( 'موجود در انبار · آماده ارسال سریع', 'arka-beauty' );
    }

    public static function persian_account_menu( $items ) {
        return [
            'dashboard'       => 'پیشخوان حساب کاربری',
            'orders'          => 'سفارش‌های من',
            'edit-address'    => 'آدرس‌های ارسال',
            'edit-account'    => 'اطلاعات و رمز عبور',
            'customer-logout' => 'خروج از حساب',
        ];
    }

    public static function persian_sale_flash() {
        return '<span class="onsale arka-wc-sale-pill">تخفیف ویژه</span>';
    }

    public static function get_free_shipping_threshold( $demo ) {
        if ( 'demo1' === $demo ) {
            return 1800000;
        }
        if ( 'demo2' === $demo ) {
            return 2000000;
        }
        return 2500000;
    }

    public static function get_demo_coupon_code( $demo ) {
        if ( 'demo1' === $demo ) {
            return 'ARKA1';
        }
        if ( 'demo2' === $demo ) {
            return 'GIFT300';
        }
        return 'ARKA3';
    }

    public static function render_step_bar( $step = 1 ) {
        $demo   = Arka_Demo_DB::get_active_demo();
        $config = Arka_Demo_Presets::get_demo_config( $demo );
        $steps  = [
            1 => [ 'title' => 'سبد خرید و انتخاب تخفیف', 'url' => function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : '#' ],
            2 => [ 'title' => 'مشخصات ارسال و درگاه امن', 'url' => function_exists( 'wc_get_checkout_url' ) ? wc_get_checkout_url() : '#' ],
            3 => [ 'title' => 'ثبت نهایی و کد رهگیری', 'url' => '#' ],
        ];
        ?>
        <div class="arka-wc-stepbar arka-wc-stepbar-<?php echo esc_attr( $demo ); ?>">
            <div class="arka-wc-stepbar-brand">
                <span class="arka-wc-stepbar-tag"><?php echo esc_html( $config['brand'] ); ?></span>
                <span class="arka-wc-stepbar-sub">تضمین اصالت کالا + بسته‌بندی ایمن</span>
            </div>
            <div class="arka-wc-steps-list">
                <?php foreach ( $steps as $num => $st ) :
                    $active = ( $num === $step );
                    $done   = ( $num < $step );
                    ?>
                    <div class="arka-wc-step-item <?php echo $active ? 'is-active' : ( $done ? 'is-done' : '' ); ?>">
                        <span class="arka-wc-step-num tabular-nums"><?php echo esc_html( arka_to_persian_digits( $num ) ); ?></span>
                        <span class="arka-wc-step-label"><?php echo esc_html( $st['title'] ); ?></span>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
        <?php
    }

    public static function render_free_shipping_bar() {
        if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
            return;
        }
        $demo      = Arka_Demo_DB::get_active_demo();
        $threshold = self::get_free_shipping_threshold( $demo );
        $subtotal  = (float) WC()->cart->get_subtotal();
        $pct       = min( 100, (int) round( ( $subtotal / max( 1, $threshold ) ) * 100 ) );
        $remaining = max( 0, $threshold - $subtotal );
        ?>
        <div class="arka-wc-freeship-box">
            <div class="arka-wc-freeship-text">
                <?php if ( $remaining <= 0 ) : ?>
                    <strong>تبریک! سفارش شما مشمول ارسال رایگان اکسپرس <?php echo esc_html( Arka_Demo_Presets::get_demo_config( $demo )['brand'] ); ?> شد.</strong>
                <?php else : ?>
                    <span>تنها <strong><?php echo esc_html( arka_to_persian_digits( number_format( $remaining ) ) ); ?> تومان</strong> تا ارسال رایگان فاصله دارید</span>
                <?php endif; ?>
                <span class="tabular-nums"><?php echo esc_html( arka_to_persian_digits( $pct ) ); ?>٪</span>
            </div>
            <div class="arka-wc-freeship-track">
                <div class="arka-wc-freeship-fill" style="width: <?php echo esc_attr( $pct ); ?>%;"></div>
            </div>
        </div>
        <?php
    }

    public static function render_cart_progress_banner() {
        self::render_step_bar( 1 );
        self::render_free_shipping_bar();
    }

    public static function render_checkout_progress_banner() {
        $step = ( function_exists( 'is_wc_endpoint_url' ) && is_wc_endpoint_url( 'order-received' ) ) ? 3 : 2;
        self::render_step_bar( $step );
    }

    public static function render_checkout_trust_seals() {
        $badges = [
            [ 'title' => 'نماد اعتماد الکترونیکی', 'img' => 'enamad_trust_badge_1796574830764.jpg' ],
            [ 'title' => 'درگاه پرداخت زرین‌پلاس', 'img' => 'zarinplus_gateway_badge_1796574829889.jpg' ],
            [ 'title' => 'درگاه پرداخت امن زیبال', 'img' => 'zibal_gateway_badge_1796574831409.jpg' ],
        ];
        ?>
        <div class="arka-checkout-trust-wrap">
            <p class="arka-checkout-trust-note">پرداخت امن از طریق شبکه بانکی شاپرک با ضمانت ۷ روزه بازگشت وجه</p>
            <div class="arka-checkout-trust-row">
                <?php foreach ( $badges as $b ) : ?>
                    <div class="arka-checkout-trust-tile">
                        <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/' . $b['img'] ); ?>" alt="<?php echo esc_attr( $b['title'] ); ?>" />
                        <span><?php echo esc_html( $b['title'] ); ?></span>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
        <?php
    }
}

Arka_WC_Customizer::init();
