<?php
/**
 * Arka Micro Widget #25: Hero Main Slide Card
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Hero_Main_Slide extends Arka_Base_Widget {
    public function get_name() { return 'arka_hero_main_slide'; }
    public function get_title() { return esc_html__( 'کارت اصلی اسلاید هیرو (تکی)', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-banner'; }
    public function get_categories() { return [ 'arka-studio-banners', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'محتوای کارت هیرو' ] );
        $this->add_control( 'kicker', [ 'label' => 'برچسب بالا', 'type' => Controls_Manager::TEXT, 'default' => 'کالکشن منتخب ۱۴۰۵' ] );
        $this->add_control( 'title', [ 'label' => 'تیتر بزرگ', 'type' => Controls_Manager::TEXT, 'default' => 'پوستتو برای درخشش تازه بیدار کن' ] );
        $this->add_control( 'subtitle', [ 'label' => 'توضیح زیر تیتر', 'type' => Controls_Manager::TEXTAREA, 'default' => 'پاکسازی ملایم و آبرسانی عمیق با ترکیبات گیاهی اصیل و هیالورونیک ۵ وزن.' ] );
        $this->add_control( 'cta_text', [ 'label' => 'متن دکمه', 'type' => Controls_Manager::TEXT, 'default' => 'مشاهده و خرید' ] );
        $this->add_control( 'cta_url', [ 'label' => 'لینک دکمه', 'type' => Controls_Manager::URL, 'default' => [ 'url' => '#catalog' ] ] );
        $this->add_control( 'image', [ 'label' => 'تصویر پس‌زمینه', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_bento_pastel_hero_1796573105322.jpg' ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-hero-main-card', '#B8156B' );
    }

    protected function render() {
        $s   = $this->get_settings_for_display();
        $img = ! empty( $s['image']['url'] ) ? $s['image']['url'] : ARKA_THEME_URI . '/assets/images/d3_bento_pastel_hero_1796573105322.jpg';
        ?>
        <div class="arka-hero-main-card arka-micro-box">
            <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $s['title'] ); ?>" class="arka-hero-bg-img" />
            <div class="arka-hero-scrim" aria-hidden="true"></div>
            <div class="arka-hero-content">
                <span class="arka-hero-kicker"><?php echo esc_html( $s['kicker'] ); ?></span>
                <h2 class="arka-hero-title"><?php echo esc_html( $s['title'] ); ?></h2>
                <p class="arka-hero-subtitle"><?php echo esc_html( $s['subtitle'] ); ?></p>
                <a href="<?php echo esc_url( $s['cta_url']['url'] ?? '#catalog' ); ?>" class="arka-hero-cta arka-accent-bg"><?php echo esc_html( $s['cta_text'] ); ?></a>
            </div>
        </div>
        <?php
    }
}
