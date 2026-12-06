<?php
/**
 * Arka Micro Widget #42: Shop Category Pills Filter Toolbar
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Shop_Toolbar extends Arka_Base_Widget {
    public function get_name() { return 'arka_shop_toolbar'; }
    public function get_title() { return esc_html__( 'نوار فیلتر دسته‌بندی فروشگاه ووکامرس', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-tabs'; }
    public function get_categories() { return [ 'arka-studio-shop', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'عنوان فیلتر' ] );
        $this->add_control( 'title', [ 'label' => 'تیتر کنار فیلترها', 'type' => Controls_Manager::TEXT, 'default' => 'فیلتر بر اساس دسته‌بندی:' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-shop-toolbar', '#B8156B' );
    }

    protected function render() {
        $s     = $this->get_settings_for_display();
        $terms = taxonomy_exists( 'product_cat' ) ? get_terms( [ 'taxonomy' => 'product_cat', 'hide_empty' => false, 'number' => 7 ] ) : [];
        ?>
        <div class="arka-container">
            <div class="arka-shop-toolbar arka-micro-box">
                <strong class="arka-shop-toolbar-title"><?php echo esc_html( $s['title'] ); ?></strong>
                <div class="arka-shop-pills">
                    <a href="<?php echo esc_url( function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : '/shop/' ); ?>" class="arka-shop-pill is-active arka-accent-bg">همه محصولات</a>
                    <?php if ( ! is_wp_error( $terms ) && is_array( $terms ) ) :
                        foreach ( $terms as $term ) :
                            $link = get_term_link( $term );
                            if ( is_wp_error( $link ) ) continue;
                            ?>
                            <a href="<?php echo esc_url( $link ); ?>" class="arka-shop-pill"><?php echo esc_html( $term->name ); ?></a>
                        <?php endforeach;
                    endif; ?>
                </div>
            </div>
        </div>
        <?php
    }
}
