<?php
/**
 * Arka Micro Widget #49: Standalone Real Trust Badges Bar (eNAMAD, ZarinPlus & Zibal)
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Trust_Badges_Bar extends Arka_Base_Widget {
    public function get_name() { return 'arka_trust_badges_bar'; }
    public function get_title() { return esc_html__( 'نوار مستقل نمادهای اعتماد (اینماد، زرین‌پلاس، زیبال)', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-lock-user'; }
    public function get_categories() { return [ 'arka-studio-pages', 'arka-studio-hf' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'تصاویر نماد اعتماد' ] );
        $this->add_control( 'enamad', [ 'label' => 'اینماد', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/enamad_trust_badge_1796574830764.jpg' ] ] );
        $this->add_control( 'zarinplus', [ 'label' => 'زرین‌پلاس', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/zarinplus_gateway_badge_1796574829889.jpg' ] ] );
        $this->add_control( 'zibal', [ 'label' => 'زیبال', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/zibal_gateway_badge_1796574831409.jpg' ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-trust-badges-row', '#B8156B' );
    }

    protected function render() {
        $s      = $this->get_settings_for_display();
        $badges = [
            [ 'label' => 'اینماد', 'url' => ! empty( $s['enamad']['url'] ) ? $s['enamad']['url'] : ARKA_THEME_URI . '/assets/images/enamad_trust_badge_1796574830764.jpg' ],
            [ 'label' => 'زرین‌پلاس', 'url' => ! empty( $s['zarinplus']['url'] ) ? $s['zarinplus']['url'] : ARKA_THEME_URI . '/assets/images/zarinplus_gateway_badge_1796574829889.jpg' ],
            [ 'label' => 'زیبال', 'url' => ! empty( $s['zibal']['url'] ) ? $s['zibal']['url'] : ARKA_THEME_URI . '/assets/images/zibal_gateway_badge_1796574831409.jpg' ],
        ];
        ?>
        <div class="arka-trust-badges-row arka-micro-box">
            <?php foreach ( $badges as $b ) : ?>
                <div class="arka-trust-badge-tile">
                    <div class="arka-trust-badge-imgbox">
                        <img src="<?php echo esc_url( $b['url'] ); ?>" alt="<?php echo esc_attr( $b['label'] ); ?>" />
                    </div>
                    <span><?php echo esc_html( $b['label'] ); ?></span>
                </div>
            <?php endforeach; ?>
        </div>
        <?php
    }
}
