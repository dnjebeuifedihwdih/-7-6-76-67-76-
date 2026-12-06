<?php
/**
 * Arka Micro Widget #31: Mid-Page Fragrance Full-Width Banner
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Mid_Fragrance_Banner extends Arka_Base_Widget {
    public function get_name() { return 'arka_mid_fragrance_banner'; }
    public function get_title() { return esc_html__( 'بنر عریض عطر و ادکلن میانه صفحه', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-image-box'; }
    public function get_categories() { return [ 'arka-studio-banners', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'محتوای بنر عطر' ] );
        $this->add_control( 'title', [ 'label' => 'تیتر بزرگ', 'type' => Controls_Manager::TEXT, 'default' => 'رایحه‌ای که هواتو عوض می‌کنه!' ] );
        $this->add_control( 'subtitle', [ 'label' => 'توضیح کوتاه', 'type' => Controls_Manager::TEXT, 'default' => 'انواع ادکلن، بادی میست و عطرهای پاستلی با ماندگاری ۲۴ ساعته' ] );
        $this->add_control( 'cta_text', [ 'label' => 'متن دکمه', 'type' => Controls_Manager::TEXT, 'default' => 'مشاهده و خرید کالکشن عطر' ] );
        $this->add_control( 'image', [ 'label' => 'تصویر شیشه عطر', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_mist_perfume_1796507182964.jpg' ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-fragrance-banner', '#B8156B' );
    }

    protected function render() {
        $s   = $this->get_settings_for_display();
        $img = ! empty( $s['image']['url'] ) ? $s['image']['url'] : ARKA_THEME_URI . '/assets/images/d3_glass_mist_perfume_1796507182964.jpg';
        ?>
        <section class="arka-fragrance-section">
            <div class="arka-container">
                <div class="arka-fragrance-banner arka-micro-box">
                    <div class="arka-fragrance-copy">
                        <h2><?php echo esc_html( $s['title'] ); ?></h2>
                        <p><?php echo esc_html( $s['subtitle'] ); ?></p>
                        <a href="#catalog" class="arka-hero-cta arka-accent-bg"><?php echo esc_html( $s['cta_text'] ); ?></a>
                    </div>
                    <div class="arka-fragrance-img">
                        <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $s['title'] ); ?>" loading="lazy" />
                    </div>
                </div>
            </div>
        </section>
        <?php
    }
}
