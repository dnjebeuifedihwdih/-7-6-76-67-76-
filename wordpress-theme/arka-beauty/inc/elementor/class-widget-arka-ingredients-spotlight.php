<?php
/**
 * Arka Micro Widget #44: Persian Botanicals & Active Ingredients Spotlight
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Ingredients_Spotlight extends Arka_Base_Widget {
    public function get_name() { return 'arka_ingredients_spotlight'; }
    public function get_title() { return esc_html__( 'داستان ترکیبات فعال و گیاهی (زعفران، گلاب، پپتاید)', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-featured-image'; }
    public function get_categories() { return [ 'arka-studio-pages', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'محتوای ترکیبات' ] );
        $this->add_control( 'kicker', [ 'label' => 'برچسب', 'type' => Controls_Manager::TEXT, 'default' => 'هم‌افزایی طبیعت و علم' ] );
        $this->add_control( 'title', [ 'label' => 'تیتر', 'type' => Controls_Manager::TEXT, 'default' => 'عصاره زعفران قائنات، گلاب کاشان و هیالورونیک خالص' ] );
        $this->add_control( 'desc', [ 'label' => 'توضیح', 'type' => Controls_Manager::TEXTAREA, 'default' => 'فرمولاسیون بدون پارابن و تست حیوانی با بیشترین غلظت ترکیبات آنتی‌اکسیدان برای شفافیت پوست.' ] );
        $this->add_control( 'image', [ 'label' => 'تصویر ترکیبات', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/story_persian_botanicals_1796501660049.jpg' ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-bundle-card', '#C81E3D' );
    }

    protected function render() {
        $s   = $this->get_settings_for_display();
        $img = ! empty( $s['image']['url'] ) ? $s['image']['url'] : ARKA_THEME_URI . '/assets/images/story_persian_botanicals_1796501660049.jpg';
        ?>
        <section class="arka-bundle-section" id="ingredients-story">
            <div class="arka-container">
                <div class="arka-bundle-card arka-micro-box">
                    <div class="arka-bundle-media">
                        <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $s['title'] ); ?>" loading="lazy" />
                    </div>
                    <div class="arka-bundle-content">
                        <span class="arka-eyebrow arka-accent-text"><?php echo esc_html( $s['kicker'] ); ?></span>
                        <h2 class="arka-bundle-title"><?php echo esc_html( $s['title'] ); ?></h2>
                        <p class="arka-bundle-sub"><?php echo esc_html( $s['desc'] ); ?></p>
                        <a href="#catalog" class="arka-hero-cta arka-accent-bg">مشاهده محصولات گیاهی</a>
                    </div>
                </div>
            </div>
        </section>
        <?php
    }
}
