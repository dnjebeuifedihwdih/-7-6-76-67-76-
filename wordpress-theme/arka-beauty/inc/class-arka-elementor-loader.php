<?php
/**
 * Arka Studio Elementor Integration & Custom Widgets Loader (50 Granular Custom Widgets)
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

class Arka_Elementor_Loader {

    public static function init() {
        add_action( 'elementor/elements/categories_registered', [ __CLASS__, 'register_categories' ] );
        add_action( 'elementor/widgets/register', [ __CLASS__, 'register_widgets' ] );
    }

    public static function register_categories( $elements_manager ) {
        $elements_manager->add_category(
            'arka-studio',
            [
                'title' => esc_html__( 'المان‌های اختصاصی آرکا استادیو', 'arka-beauty' ),
                'icon'  => 'eicon-star',
            ]
        );
        $elements_manager->add_category(
            'arka-studio-hf',
            [
                'title' => esc_html__( 'آرکا استادیو · هدر و ناوبری', 'arka-beauty' ),
                'icon'  => 'eicon-header',
            ]
        );
        $elements_manager->add_category(
            'arka-studio-banners',
            [
                'title' => esc_html__( 'آرکا استادیو · هیرو، استوری و بنرها', 'arka-beauty' ),
                'icon'  => 'eicon-slides',
            ]
        );
        $elements_manager->add_category(
            'arka-studio-shop',
            [
                'title' => esc_html__( 'آرکا استادیو · فروشگاه و ووکامرس', 'arka-beauty' ),
                'icon'  => 'eicon-products',
            ]
        );
        $elements_manager->add_category(
            'arka-studio-pages',
            [
                'title' => esc_html__( 'آرکا استادیو · برگه‌ها، مجله و فوتر', 'arka-beauty' ),
                'icon'  => 'eicon-document-file',
            ]
        );
    }

    public static function get_widget_manifest() {
        return [
            // 1-14 Core Composite Widgets
            'class-widget-arka-header.php'            => 'Arka_Widget_Header',
            'class-widget-arka-footer.php'            => 'Arka_Widget_Footer',
            'class-widget-arka-stories.php'           => 'Arka_Widget_Stories',
            'class-widget-arka-hero-slider.php'       => 'Arka_Widget_Hero_Slider',
            'class-widget-arka-product-carousel.php'  => 'Arka_Widget_Product_Carousel',
            'class-widget-arka-quick-icons.php'       => 'Arka_Widget_Quick_Icons',
            'class-widget-arka-brand-spotlight.php'   => 'Arka_Widget_Brand_Spotlight',
            'class-widget-arka-routine-bundle.php'    => 'Arka_Widget_Routine_Bundle',
            'class-widget-arka-tilted-showcase.php'   => 'Arka_Widget_Tilted_Showcase',
            'class-widget-arka-journal.php'           => 'Arka_Widget_Journal',
            'class-widget-arka-faq.php'               => 'Arka_Widget_Faq',
            'class-widget-arka-reviews-ugc.php'       => 'Arka_Widget_Reviews_Ugc',
            'class-widget-arka-contact-form.php'      => 'Arka_Widget_Contact_Form',
            'class-widget-arka-page-hero.php'         => 'Arka_Widget_Page_Hero',

            // 15-23 Granular Header & Nav Micro-Widgets
            'class-widget-arka-topbar-ticker.php'     => 'Arka_Widget_Topbar_Ticker',
            'class-widget-arka-logo-wordmark.php'     => 'Arka_Widget_Logo_Wordmark',
            'class-widget-arka-ajax-search.php'       => 'Arka_Widget_Ajax_Search',
            'class-widget-arka-nav-menu.php'          => 'Arka_Widget_Nav_Menu',
            'class-widget-arka-cart-button.php'       => 'Arka_Widget_Cart_Button',
            'class-widget-arka-account-button.php'    => 'Arka_Widget_Account_Button',
            'class-widget-arka-wishlist-button.php'   => 'Arka_Widget_Wishlist_Button',
            'class-widget-arka-theme-toggle.php'      => 'Arka_Widget_Theme_Toggle',
            'class-widget-arka-hotline-chip.php'      => 'Arka_Widget_Hotline_Chip',

            // 24-34 Granular Hero, Stories & Promo Banner Micro-Widgets
            'class-widget-arka-single-story-card.php' => 'Arka_Widget_Single_Story_Card',
            'class-widget-arka-hero-main-slide.php'   => 'Arka_Widget_Hero_Main_Slide',
            'class-widget-arka-hero-side-promo.php'   => 'Arka_Widget_Hero_Side_Promo',
            'class-widget-arka-coupon-banner.php'     => 'Arka_Widget_Coupon_Banner',
            'class-widget-arka-category-discovery.php'=> 'Arka_Widget_Category_Discovery',
            'class-widget-arka-trust-strip.php'       => 'Arka_Widget_Trust_Strip',
            'class-widget-arka-dual-promo-banners.php'=> 'Arka_Widget_Dual_Promo_Banners',
            'class-widget-arka-mid-fragrance-banner.php' => 'Arka_Widget_Mid_Fragrance_Banner',
            'class-widget-arka-countdown-banner.php'  => 'Arka_Widget_Countdown_Banner',
            'class-widget-arka-floating-cta-bar.php'  => 'Arka_Widget_Floating_Cta_Bar',
            'class-widget-arka-back-to-top.php'       => 'Arka_Widget_Back_To_Top',

            // 35-43 Granular Shop & Product Micro-Widgets
            'class-widget-arka-pink-off-showcase.php' => 'Arka_Widget_Pink_Off_Showcase',
            'class-widget-arka-single-product-spot.php'=> 'Arka_Widget_Single_Product_Spot',
            'class-widget-arka-routine-step-item.php' => 'Arka_Widget_Routine_Step_Item',
            'class-widget-arka-tilted-single-card.php'=> 'Arka_Widget_Tilted_Single_Card',
            'class-widget-arka-brand-product-row.php' => 'Arka_Widget_Brand_Product_Row',
            'class-widget-arka-skin-concern-filter.php'=> 'Arka_Widget_Skin_Concern_Filter',
            'class-widget-arka-texture-studio.php'    => 'Arka_Widget_Texture_Studio',
            'class-widget-arka-shop-toolbar.php'      => 'Arka_Widget_Shop_Toolbar',
            'class-widget-arka-vip-club-tiers.php'    => 'Arka_Widget_Vip_Club_Tiers',

            // 44-50 Granular Pages, Ingredients, Journal & Footer Micro-Widgets
            'class-widget-arka-ingredients-spotlight.php' => 'Arka_Widget_Ingredients_Spotlight',
            'class-widget-arka-journal-hero-card.php' => 'Arka_Widget_Journal_Hero_Card',
            'class-widget-arka-single-testimonial.php'=> 'Arka_Widget_Single_Testimonial',
            'class-widget-arka-order-tracker-box.php' => 'Arka_Widget_Order_Tracker_Box',
            'class-widget-arka-info-stat-cards.php'   => 'Arka_Widget_Info_Stat_Cards',
            'class-widget-arka-trust-badges-bar.php'  => 'Arka_Widget_Trust_Badges_Bar',
            'class-widget-arka-newsletter-box.php'    => 'Arka_Widget_Newsletter_Box',
        ];
    }

    public static function register_widgets( $widgets_manager ) {
        $base_path = ARKA_THEME_DIR . '/inc/elementor/class-arka-base-widget.php';
        if ( file_exists( $base_path ) ) {
            require_once $base_path;
        }

        foreach ( self::get_widget_manifest() as $file => $class_name ) {
            $path = ARKA_THEME_DIR . '/inc/elementor/' . $file;
            if ( file_exists( $path ) ) {
                require_once $path;
                if ( class_exists( $class_name ) ) {
                    $widgets_manager->register( new $class_name() );
                }
            }
        }
    }
}

Arka_Elementor_Loader::init();
