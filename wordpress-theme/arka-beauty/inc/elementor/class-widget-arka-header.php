<?php
/**
 * Arka Studio Widget: Customizable Header (Demo 1, Demo 2 Rounded, Demo 3 Liquid Glass)
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Group_Control_Typography;
use Elementor\Repeater;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Header extends Widget_Base {

    public function get_name() {
        return 'arka_header';
    }

    public function get_title() {
        return esc_html__( 'هدر اختصاصی آرکا استادیو', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-header';
    }

    public function get_categories() {
        return [ 'arka-studio-hf', 'arka-studio' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_general',
            [
                'label' => esc_html__( 'تنظیمات کلی و چیدمان دمو', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'demo_style',
            [
                'label'   => esc_html__( 'ظاهر دمو', 'arka-beauty' ),
                'type'    => Controls_Manager::SELECT,
                'default' => 'demo3',
                'options' => [
                    'demo1' => esc_html__( 'آرکا بیوتی ۱ (کلاسیک مدرن + نوار بالا)', 'arka-beauty' ),
                    'demo2' => esc_html__( 'آرکا بیوتی ۲ (هدر گرد شناور + سوئیچ تم)', 'arka-beauty' ),
                    'demo3' => esc_html__( 'آرکا بیوتی ۳ (لیکوید گلس اپل + تایپوگرافی خالص)', 'arka-beauty' ),
                ],
            ]
        );

        $this->add_control(
            'brand_title',
            [
                'label'   => esc_html__( 'عنوان برند (تایپوگرافی)', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'آرکا بیوتی ۳',
                'dynamic' => [ 'active' => true ],
            ]
        );

        $this->add_control(
            'show_logo_icon',
            [
                'label'        => esc_html__( 'نمایش آیکون کنار لوگو (در دمو ۳ خاموش بگذارید)', 'arka-beauty' ),
                'type'         => Controls_Manager::SWITCHER,
                'return_value' => 'yes',
                'default'      => '',
            ]
        );

        $this->add_control(
            'announcement_text',
            [
                'label'   => esc_html__( 'متن نوار اطلاعیه بالای هدر', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'اطلاعیه ارسال همه‌روزه با پست پیشتاز و پیک اختصاصی · کد مزیت: ARKA3',
                'dynamic' => [ 'active' => true ],
            ]
        );

        $this->add_control(
            'hotline_number',
            [
                'label'   => esc_html__( 'شماره تماس پشتیبانی هدر', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => '۰۲۱-۲۲۶۵۴۹۱۰',
            ]
        );

        $this->add_control(
            'search_placeholder',
            [
                'label'   => esc_html__( 'متن راهنمای جستجو', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'جستجو بین سرم، روغن لب، ضدآفتاب، عطر...',
            ]
        );

        $this->add_control(
            'show_theme_toggle',
            [
                'label'        => esc_html__( 'نمایش دکمه تغییر تم روشن/تیره (ویژه دمو ۲)', 'arka-beauty' ),
                'type'         => Controls_Manager::SWITCHER,
                'return_value' => 'yes',
                'default'      => '',
            ]
        );

        $this->end_controls_section();

        $this->start_controls_section(
            'section_nav_links',
            [
                'label' => esc_html__( 'لینک‌های منو (قابل جابه‌جایی)', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $repeater = new Repeater();
        $repeater->add_control(
            'label',
            [
                'label'   => esc_html__( 'عنوان لینک', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'محصولات',
            ]
        );
        $repeater->add_control(
            'url',
            [
                'label'   => esc_html__( 'آدرس (URL)', 'arka-beauty' ),
                'type'    => Controls_Manager::URL,
                'default' => [ 'url' => '#catalog' ],
            ]
        );

        $this->add_control(
            'nav_items',
            [
                'label'       => esc_html__( 'آیتم‌های منوی افقی', 'arka-beauty' ),
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $repeater->get_controls(),
                'title_field' => '{{{ label }}}',
                'default'     => [
                    [ 'label' => 'فروشگاه و دسته‌بندی‌ها', 'url' => [ 'url' => '#catalog' ] ],
                    [ 'label' => 'فروش ویژه', 'url' => [ 'url' => '#daily-off' ] ],
                    [ 'label' => 'برندهای منتخب', 'url' => [ 'url' => '#brands' ] ],
                    [ 'label' => 'مجله زیبایی', 'url' => [ 'url' => '#journal' ] ],
                    [ 'label' => 'تماس با ما', 'url' => [ 'url' => '/contact/' ] ],
                ],
            ]
        );

        $this->end_controls_section();

        $this->start_controls_section(
            'section_style',
            [
                'label' => esc_html__( 'استایل و رنگ‌بندی جزئیات هدر', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_STYLE,
            ]
        );

        $this->add_control(
            'brand_color',
            [
                'label'     => esc_html__( 'رنگ اصلی برند و دکمه‌ها', 'arka-beauty' ),
                'type'      => Controls_Manager::COLOR,
                'default'   => '#B8156B',
                'selectors' => [
                    '{{WRAPPER}} .arka-hd-brand'      => 'color: {{VALUE}};',
                    '{{WRAPPER}} .arka-hd-search-btn' => 'background-color: {{VALUE}};',
                    '{{WRAPPER}} .arka-hd-badge'      => 'background-color: {{VALUE}};',
                ],
            ]
        );

        $this->add_control(
            'topbar_bg',
            [
                'label'     => esc_html__( 'پس‌زمینه نوار اطلاعیه بالا', 'arka-beauty' ),
                'type'      => Controls_Manager::COLOR,
                'default'   => '#961057',
                'selectors' => [
                    '{{WRAPPER}} .arka-topbar' => 'background: {{VALUE}};',
                ],
            ]
        );

        $this->add_group_control(
            Group_Control_Typography::get_type(),
            [
                'name'     => 'brand_typo',
                'label'    => esc_html__( 'تایپوگرافی نام برند', 'arka-beauty' ),
                'selector' => '{{WRAPPER}} .arka-hd-brand',
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s          = $this->get_settings_for_display();
        $style      = ! empty( $s['demo_style'] ) ? sanitize_key( $s['demo_style'] ) : 'demo3';
        $cart_url   = function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : home_url( '/cart/' );
        $acct_url   = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : home_url( '/my-account/' );
        $shop_url   = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' );
        $cart_count = ( function_exists( 'WC' ) && WC()->cart ) ? WC()->cart->get_cart_contents_count() : 0;
        $nav_items  = ! empty( $s['nav_items'] ) && is_array( $s['nav_items'] ) ? $s['nav_items'] : [];
        ?>
        <div class="arka-hd-wrapper arka-hd-<?php echo esc_attr( $style ); ?>">
            <?php if ( ! empty( $s['announcement_text'] ) ) : ?>
                <div class="arka-topbar">
                    <div class="arka-container arka-topbar-inner">
                        <span><?php echo esc_html( $s['announcement_text'] ); ?></span>
                    </div>
                </div>
            <?php endif; ?>

            <header class="arka-header <?php echo 'demo2' === $style ? 'arka-header-rounded' : ( 'demo3' === $style ? 'arka-header-glass' : 'arka-header-classic' ); ?>">
                <div class="arka-container">
                    <div class="arka-hd-row1">
                        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="arka-hd-brand">
                            <?php if ( 'yes' === ( $s['show_logo_icon'] ?? '' ) ) : ?>
                                <span class="arka-hd-logo-dot" aria-hidden="true"></span>
                            <?php endif; ?>
                            <span><?php echo esc_html( $s['brand_title'] ); ?></span>
                        </a>

                        <form role="search" method="get" class="arka-hd-search" action="<?php echo esc_url( $shop_url ); ?>">
                            <input type="search" name="s" value="<?php echo esc_attr( get_search_query() ); ?>" placeholder="<?php echo esc_attr( $s['search_placeholder'] ); ?>" />
                            <input type="hidden" name="post_type" value="product" />
                            <button type="submit" class="arka-hd-search-btn" aria-label="<?php esc_attr_e( 'جستجو', 'arka-beauty' ); ?>">جستجو</button>
                        </form>

                        <div class="arka-hd-actions">
                            <?php if ( 'yes' === ( $s['show_theme_toggle'] ?? '' ) ) : ?>
                                <button type="button" class="arka-btn-icon arka-theme-toggle-btn" aria-label="<?php esc_attr_e( 'تغییر حالت روشن و تیره', 'arka-beauty' ); ?>">تم</button>
                            <?php endif; ?>
                            <a href="<?php echo esc_url( $acct_url ); ?>" class="arka-hd-btn-outline">ورود / حساب</a>
                            <a href="<?php echo esc_url( $cart_url ); ?>" class="arka-hd-cart-btn">
                                <span>سبد خرید</span>
                                <span class="arka-hd-badge arka-cart-count-badge"><?php echo esc_html( arka_to_persian_digits( $cart_count ) ); ?></span>
                            </a>
                        </div>
                    </div>

                    <nav class="arka-hd-nav" aria-label="<?php esc_attr_e( 'منوی اصلی', 'arka-beauty' ); ?>">
                        <ul class="arka-hd-nav-list">
                            <?php foreach ( $nav_items as $item ) :
                                $href = ! empty( $item['url']['url'] ) ? $item['url']['url'] : '#';
                                ?>
                                <li><a href="<?php echo esc_url( $href ); ?>"><?php echo esc_html( $item['label'] ); ?></a></li>
                            <?php endforeach; ?>
                        </ul>
                        <?php if ( ! empty( $s['hotline_number'] ) ) : ?>
                            <div class="arka-hd-hotline" dir="ltr"><?php echo esc_html( $s['hotline_number'] ); ?></div>
                        <?php endif; ?>
                    </nav>
                </div>
            </header>
        </div>
        <?php
    }
}
