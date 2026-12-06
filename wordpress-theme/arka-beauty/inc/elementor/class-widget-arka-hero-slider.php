<?php
/**
 * Arka Studio Widget: Hero Campaign Slider & Split Side Promo Banners (Demo 1, 2, 3)
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Group_Control_Typography;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Hero_Slider extends Widget_Base {

    public function get_name() {
        return 'arka_hero_slider';
    }

    public function get_title() {
        return esc_html__( 'هیرو و بنرهای تبلیغاتی آرکا', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-slides';
    }

    public function get_categories() {
        return [ 'arka-studio' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_hero_main',
            [
                'label' => esc_html__( 'محتوای اصلی هیرو', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'layout_preset',
            [
                'label'   => esc_html__( 'چیدمان هیرو', 'arka-beauty' ),
                'type'    => Controls_Manager::SELECT,
                'default' => 'demo3_split',
                'options' => [
                    'demo1_editorial' => esc_html__( 'دمو ۱ · دوگانه کمپین ادیتوریال', 'arka-beauty' ),
                    'demo2_coupon'    => esc_html__( 'دمو ۲ · بنر گیفت کد تخفیف گرد', 'arka-beauty' ),
                    'demo3_split'     => esc_html__( 'دمو ۳ · اسلایدر ۸ ستونه + ۲ بنر کناری', 'arka-beauty' ),
                ],
            ]
        );

        $this->add_control(
            'kicker',
            [
                'label'   => esc_html__( 'برچسب بالای تیتر', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'روتین بهاری آرکا بیوتی',
            ]
        );

        $this->add_control(
            'title',
            [
                'label'   => esc_html__( 'تیتر اصلی هیرو', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'پوستتو برای درخشش بیدار کن',
                'dynamic' => [ 'active' => true ],
            ]
        );

        $this->add_control(
            'subtitle',
            [
                'label'   => esc_html__( 'متن توضیح زیر تیتر', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXTAREA,
                'default' => 'پاکسازی ملایم و آبرسانی عمیق با سرم ۵ وزن هیالورونیک و ترکیبات گیاهی اصیل.',
            ]
        );

        $this->add_control(
            'cta_text',
            [
                'label'   => esc_html__( 'متن دکمه', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'مشاهده و خرید',
            ]
        );

        $this->add_control(
            'cta_url',
            [
                'label'   => esc_html__( 'لینک دکمه', 'arka-beauty' ),
                'type'    => Controls_Manager::URL,
                'default' => [ 'url' => '#catalog' ],
            ]
        );

        $this->add_control(
            'hero_image',
            [
                'label'   => esc_html__( 'تصویر اصلی هیرو', 'arka-beauty' ),
                'type'    => Controls_Manager::MEDIA,
                'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_bento_pastel_hero_1796573105322.jpg' ],
            ]
        );

        $this->add_control(
            'coupon_code',
            [
                'label'     => esc_html__( 'کد تخفیف (برای حالت دمو ۲)', 'arka-beauty' ),
                'type'      => Controls_Manager::TEXT,
                'default'   => 'GIFT300',
                'condition' => [ 'layout_preset' => 'demo2_coupon' ],
            ]
        );

        $this->end_controls_section();

        $this->start_controls_section(
            'section_side_banners',
            [
                'label'     => esc_html__( 'دو بنر کناری (حالت دمو ۱ و دمو ۳)', 'arka-beauty' ),
                'tab'       => Controls_Manager::TAB_CONTENT,
                'condition' => [ 'layout_preset!' => 'demo2_coupon' ],
            ]
        );

        $this->add_control(
            'side1_title',
            [
                'label'   => esc_html__( 'تیتر بنر کناری ۱', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'ضدآفتاب سبک و بدون روغن',
            ]
        );
        $this->add_control(
            'side1_img',
            [
                'label'   => esc_html__( 'تصویر بنر ۱', 'arka-beauty' ),
                'type'    => Controls_Manager::MEDIA,
                'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_sunscreen_cream_1796502504087.jpg' ],
            ]
        );
        $this->add_control(
            'side2_title',
            [
                'label'   => esc_html__( 'تیتر بنر کناری ۲', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'سرم درخشان‌کننده و ضدوز مو',
            ]
        );
        $this->add_control(
            'side2_img',
            [
                'label'   => esc_html__( 'تصویر بنر ۲', 'arka-beauty' ),
                'type'    => Controls_Manager::MEDIA,
                'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_hair_argan_brushes_1796502504228.jpg' ],
            ]
        );

        $this->end_controls_section();

        $this->start_controls_section(
            'section_hero_style',
            [
                'label' => esc_html__( 'تایپوگرافی و رنگ دکمه', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_STYLE,
            ]
        );

        $this->add_group_control(
            Group_Control_Typography::get_type(),
            [
                'name'     => 'title_typo',
                'selector' => '{{WRAPPER}} .arka-hero-title',
            ]
        );

        $this->add_control(
            'btn_color',
            [
                'label'     => esc_html__( 'رنگ دکمه اصلی', 'arka-beauty' ),
                'type'      => Controls_Manager::COLOR,
                'default'   => '#B8156B',
                'selectors' => [
                    '{{WRAPPER}} .arka-hero-cta' => 'background-color: {{VALUE}};',
                ],
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s      = $this->get_settings_for_display();
        $preset = ! empty( $s['layout_preset'] ) ? $s['layout_preset'] : 'demo3_split';
        $img    = ! empty( $s['hero_image']['url'] ) ? $s['hero_image']['url'] : ARKA_THEME_URI . '/assets/images/d3_bento_pastel_hero_1796573105322.jpg';
        $url    = ! empty( $s['cta_url']['url'] ) ? $s['cta_url']['url'] : '#catalog';
        ?>
        <section class="arka-hero-section arka-hero-<?php echo esc_attr( $preset ); ?>">
            <div class="arka-container">
                <?php if ( 'demo2_coupon' === $preset ) : ?>
                    <div class="arka-d2-gift-banner">
                        <div class="arka-d2-gift-copy">
                            <span class="arka-d2-gift-badge"><?php echo esc_html( $s['kicker'] ); ?></span>
                            <h1 class="arka-hero-title"><?php echo esc_html( $s['title'] ); ?></h1>
                            <p><?php echo esc_html( $s['subtitle'] ); ?></p>
                        </div>
                        <button type="button" class="arka-coupon-copy-btn" data-coupon="<?php echo esc_attr( $s['coupon_code'] ); ?>">
                            <strong dir="ltr"><?php echo esc_html( $s['coupon_code'] ); ?></strong>
                            <span>کپی کد تخفیف</span>
                        </button>
                    </div>
                <?php else : ?>
                    <div class="arka-hero-split-grid">
                        <div class="arka-hero-main-card">
                            <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $s['title'] ); ?>" class="arka-hero-bg-img" />
                            <div class="arka-hero-scrim" aria-hidden="true"></div>
                            <div class="arka-hero-content">
                                <span class="arka-hero-kicker"><?php echo esc_html( $s['kicker'] ); ?></span>
                                <h1 class="arka-hero-title"><?php echo esc_html( $s['title'] ); ?></h1>
                                <p class="arka-hero-subtitle"><?php echo esc_html( $s['subtitle'] ); ?></p>
                                <a href="<?php echo esc_url( $url ); ?>" class="arka-hero-cta"><?php echo esc_html( $s['cta_text'] ); ?></a>
                            </div>
                        </div>

                        <div class="arka-hero-side-stack">
                            <a href="<?php echo esc_url( $url ); ?>" class="arka-hero-side-card arka-side-sky">
                                <div>
                                    <span>مراقبت تخصصی</span>
                                    <h3><?php echo esc_html( $s['side1_title'] ); ?></h3>
                                    <span class="arka-side-pill">مشاهده و خرید</span>
                                </div>
                                <img src="<?php echo esc_url( $s['side1_img']['url'] ?? ARKA_THEME_URI . '/assets/images/prod_sunscreen_cream_1796502504087.jpg' ); ?>" alt="<?php echo esc_attr( $s['side1_title'] ); ?>" />
                            </a>
                            <a href="<?php echo esc_url( $url ); ?>" class="arka-hero-side-card arka-side-mint">
                                <div>
                                    <span>فرمولاسیون گیاهی</span>
                                    <h3><?php echo esc_html( $s['side2_title'] ); ?></h3>
                                    <span class="arka-side-pill">مشاهده و خرید</span>
                                </div>
                                <img src="<?php echo esc_url( $s['side2_img']['url'] ?? ARKA_THEME_URI . '/assets/images/prod_hair_argan_brushes_1796502504228.jpg' ); ?>" alt="<?php echo esc_attr( $s['side2_title'] ); ?>" />
                            </a>
                        </div>
                    </div>
                <?php endif; ?>
            </div>
        </section>
        <?php
    }
}
