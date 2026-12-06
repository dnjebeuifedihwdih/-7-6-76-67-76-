<?php
/**
 * Arka Micro Widget #26: Side Promo Card (Demo 1 & Demo 3 Split Stack)
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Hero_Side_Promo extends Arka_Base_Widget {
    public function get_name() { return 'arka_hero_side_promo'; }
    public function get_title() { return esc_html__( 'بنر کناری پاستلی هیرو (تکی)', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-call-to-action'; }
    public function get_categories() { return [ 'arka-studio-banners', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'محتوای بنر کناری' ] );
        $this->add_control( 'kicker', [ 'label' => 'برچسب بالا', 'type' => Controls_Manager::TEXT, 'default' => 'محافظت بدون رد سفیدی' ] );
        $this->add_control( 'title', [ 'label' => 'تیتر بنر', 'type' => Controls_Manager::TEXT, 'default' => 'ضدآفتاب سبک و بدون روغن' ] );
        $this->add_control( 'pill_text', [ 'label' => 'متن دکمه قرصی', 'type' => Controls_Manager::TEXT, 'default' => 'مشاهده و خرید' ] );
        $this->add_control( 'theme_tint', [
            'label'   => 'طیف رنگی',
            'type'    => Controls_Manager::SELECT,
            'default' => 'sky',
            'options' => [
                'sky'  => 'آبی آسمانی پاستلی',
                'mint' => 'سبز نعنایی پاستلی',
                'rose' => 'صورتی رز پاستلی',
            ],
        ] );
        $this->add_control( 'image', [ 'label' => 'تصویر محصول', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_sunscreen_cream_1796502504087.jpg' ] ] );
        $this->add_control( 'url', [ 'label' => 'لینک مقصد', 'type' => Controls_Manager::URL, 'default' => [ 'url' => '#catalog' ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-hero-side-card', '#0369A1' );
    }

    protected function render() {
        $s    = $this->get_settings_for_display();
        $tint = 'arka-side-' . sanitize_html_class( $s['theme_tint'] ?? 'sky' );
        $img  = ! empty( $s['image']['url'] ) ? $s['image']['url'] : ARKA_THEME_URI . '/assets/images/prod_sunscreen_cream_1796502504087.jpg';
        ?>
        <a href="<?php echo esc_url( $s['url']['url'] ?? '#catalog' ); ?>" class="arka-hero-side-card arka-micro-box <?php echo esc_attr( $tint ); ?>">
            <div>
                <span class="arka-accent-text"><?php echo esc_html( $s['kicker'] ); ?></span>
                <h3><?php echo esc_html( $s['title'] ); ?></h3>
                <span class="arka-side-pill"><?php echo esc_html( $s['pill_text'] ); ?></span>
            </div>
            <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $s['title'] ); ?>" />
        </a>
        <?php
    }
}
