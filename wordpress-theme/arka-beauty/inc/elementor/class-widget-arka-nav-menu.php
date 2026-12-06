<?php
/**
 * Arka Micro Widget #18: Horizontal Navigation Menu
 */
use Elementor\Controls_Manager;
use Elementor\Repeater;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Nav_Menu extends Arka_Base_Widget {
    public function get_name() { return 'arka_nav_menu'; }
    public function get_title() { return esc_html__( 'منوی افقی لینک‌های هدر', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-nav-menu'; }
    public function get_categories() { return [ 'arka-studio-hf', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'آیتم‌های منو' ] );
        $rep = new Repeater();
        $rep->add_control( 'label', [ 'label' => 'عنوان', 'type' => Controls_Manager::TEXT, 'default' => 'فروشگاه' ] );
        $rep->add_control( 'url', [ 'label' => 'لینک', 'type' => Controls_Manager::URL, 'default' => [ 'url' => '#catalog' ] ] );
        $this->add_control(
            'items',
            [
                'label'       => 'لینک‌ها',
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ label }}}',
                'default'     => [
                    [ 'label' => 'دسته‌بندی‌ها', 'url' => [ 'url' => '#catalog' ] ],
                    [ 'label' => 'حراج روزانه', 'url' => [ 'url' => '#daily-off' ] ],
                    [ 'label' => 'برندهای منتخب', 'url' => [ 'url' => '#brands' ] ],
                    [ 'label' => 'مجله زیبایی', 'url' => [ 'url' => '#journal' ] ],
                ],
            ]
        );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-micro-nav', '#B8156B' );
    }

    protected function render() {
        $s     = $this->get_settings_for_display();
        $items = ! empty( $s['items'] ) && is_array( $s['items'] ) ? $s['items'] : [];
        ?>
        <nav class="arka-micro-box arka-micro-nav" aria-label="منوی سفارشی">
            <ul class="arka-hd-nav-list">
                <?php foreach ( $items as $it ) : ?>
                    <li><a href="<?php echo esc_url( $it['url']['url'] ?? '#' ); ?>"><?php echo esc_html( $it['label'] ); ?></a></li>
                <?php endforeach; ?>
            </ul>
        </nav>
        <?php
    }
}
