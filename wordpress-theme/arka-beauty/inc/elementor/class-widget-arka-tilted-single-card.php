<?php
/**
 * Arka Micro Widget #38: Individual Tilted / Studio Portrait Card
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Tilted_Single_Card extends Arka_Base_Widget {
    public function get_name() { return 'arka_tilted_single_card'; }
    public function get_title() { return esc_html__( 'تک‌کارت کج / استودیویی (قابل تنظیم زاویه)', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-image'; }
    public function get_categories() { return [ 'arka-studio-shop', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'جزئیات کارت' ] );
        $this->add_control( 'title', [ 'label' => 'عنوان', 'type' => Controls_Manager::TEXT, 'default' => 'سرم پپتاید جوانساز' ] );
        $this->add_control( 'subtitle', [ 'label' => 'زیرعنوان', 'type' => Controls_Manager::TEXT, 'default' => 'تقویت سد پوستی و شادابی چهره' ] );
        $this->add_control( 'badge', [ 'label' => 'برچسب', 'type' => Controls_Manager::TEXT, 'default' => 'پیشنهاد ویژه' ] );
        $this->add_control( 'tilt_deg', [ 'label' => 'زاویه کجی (درجه)', 'type' => Controls_Manager::NUMBER, 'default' => -2, 'min' => -10, 'max' => 10 ] );
        $this->add_control( 'image', [ 'label' => 'تصویر', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ] ] );
        $this->add_control( 'url', [ 'label' => 'لینک', 'type' => Controls_Manager::URL, 'default' => [ 'url' => '#catalog' ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-tilted-card', '#E11D6C' );
    }

    protected function render() {
        $s   = $this->get_settings_for_display();
        $img = ! empty( $s['image']['url'] ) ? $s['image']['url'] : ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg';
        $deg = isset( $s['tilt_deg'] ) ? (int) $s['tilt_deg'] : 0;
        ?>
        <a href="<?php echo esc_url( $s['url']['url'] ?? '#catalog' ); ?>" class="arka-tilted-card arka-micro-box" style="display:block; --arka-tilt: <?php echo esc_attr( $deg ); ?>deg;">
            <div class="arka-tilted-media">
                <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $s['title'] ); ?>" loading="lazy" />
                <?php if ( ! empty( $s['badge'] ) ) : ?>
                    <span class="arka-tilted-badge arka-accent-text"><?php echo esc_html( $s['badge'] ); ?></span>
                <?php endif; ?>
            </div>
            <div class="arka-tilted-body">
                <h3><?php echo esc_html( $s['title'] ); ?></h3>
                <p><?php echo esc_html( $s['subtitle'] ); ?></p>
            </div>
        </a>
        <?php
    }
}
