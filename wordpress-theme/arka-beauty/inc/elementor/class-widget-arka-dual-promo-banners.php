<?php
/**
 * Arka Micro Widget #30: Dual Gradient Promo Banners (Skin + Hair)
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Dual_Promo_Banners extends Arka_Base_Widget {
    public function get_name() { return 'arka_dual_promo_banners'; }
    public function get_title() { return esc_html__( 'بنرهای دوقلوی سلامت پوست و مو', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-columns'; }
    public function get_categories() { return [ 'arka-studio-banners', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'بنرهای دوقلو' ] );
        $this->add_control( 'left_title', [ 'label' => 'تیتر بنر اول (سلامت پوست)', 'type' => Controls_Manager::TEXT, 'default' => 'سلامت پوست و زیبایی ماندگار' ] );
        $this->add_control( 'left_sub', [ 'label' => 'زیرتیتر بنر اول', 'type' => Controls_Manager::TEXT, 'default' => 'بهترین سرم‌های هیالورونیک، ویتامین C و ترمیم‌کننده' ] );
        $this->add_control( 'left_img', [ 'label' => 'تصویر بنر اول', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ] ] );
        $this->add_control( 'right_title', [ 'label' => 'تیتر بنر دوم (سلامت مو)', 'type' => Controls_Manager::TEXT, 'default' => 'سلامت مو و درخشندگی ابریشمی' ] );
        $this->add_control( 'right_sub', [ 'label' => 'زیرتیتر بنر دوم', 'type' => Controls_Manager::TEXT, 'default' => 'شامپوهای ضدریزش بدون سولفات و اکسیر آرگان' ] );
        $this->add_control( 'right_img', [ 'label' => 'تصویر بنر دوم', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_hair_argan_brushes_1796502504228.jpg' ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-dual-banner-card', '#E11D6C' );
    }

    protected function render() {
        $s  = $this->get_settings_for_display();
        $i1 = ! empty( $s['left_img']['url'] ) ? $s['left_img']['url'] : ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg';
        $i2 = ! empty( $s['right_img']['url'] ) ? $s['right_img']['url'] : ARKA_THEME_URI . '/assets/images/prod_hair_argan_brushes_1796502504228.jpg';
        ?>
        <section class="arka-dual-promos-section">
            <div class="arka-container">
                <div class="arka-dual-promos-grid">
                    <a href="#catalog" class="arka-dual-banner-card arka-dual-rose arka-micro-box">
                        <div class="arka-dual-copy">
                            <h3><?php echo esc_html( $s['left_title'] ); ?></h3>
                            <p><?php echo esc_html( $s['left_sub'] ); ?></p>
                            <span class="arka-dual-btn">مشاهده و خرید</span>
                        </div>
                        <img src="<?php echo esc_url( $i1 ); ?>" alt="<?php echo esc_attr( $s['left_title'] ); ?>" />
                    </a>

                    <a href="#catalog" class="arka-dual-banner-card arka-dual-plum arka-micro-box">
                        <div class="arka-dual-copy">
                            <h3><?php echo esc_html( $s['right_title'] ); ?></h3>
                            <p><?php echo esc_html( $s['right_sub'] ); ?></p>
                            <span class="arka-dual-btn">مشاهده و خرید</span>
                        </div>
                        <img src="<?php echo esc_url( $i2 ); ?>" alt="<?php echo esc_attr( $s['right_title'] ); ?>" />
                    </a>
                </div>
            </div>
        </section>
        <?php
    }
}
