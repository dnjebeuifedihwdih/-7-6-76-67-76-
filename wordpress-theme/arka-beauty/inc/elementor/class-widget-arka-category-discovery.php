<?php
/**
 * Arka Micro Widget #28: 7-Category Photo Discovery Grid (Demo 1 Style)
 */
use Elementor\Controls_Manager;
use Elementor\Repeater;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Category_Discovery extends Arka_Base_Widget {
    public function get_name() { return 'arka_category_discovery'; }
    public function get_title() { return esc_html__( 'کارت‌های دسته‌بندی تصویری فروشگاه (۷ ستونه)', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-gallery-grid'; }
    public function get_categories() { return [ 'arka-studio-banners', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'تیتر و دسته‌ها' ] );
        $this->add_control( 'heading', [ 'label' => 'تیتر بخش', 'type' => Controls_Manager::TEXT, 'default' => 'خرید بر اساس دسته‌بندی' ] );
        $this->add_control( 'sub', [ 'label' => 'زیرتیتر', 'type' => Controls_Manager::TEXT, 'default' => 'کالکشن‌های تخصصی آرایش، مراقبت پوست، مو و عطر' ] );
        $rep = new Repeater();
        $rep->add_control( 'title', [ 'label' => 'عنوان دسته', 'type' => Controls_Manager::TEXT, 'default' => 'مراقبت پوست' ] );
        $rep->add_control( 'desc', [ 'label' => 'توضیح', 'type' => Controls_Manager::TEXT, 'default' => 'سرم، آبرسان و ضدآفتاب' ] );
        $rep->add_control( 'count', [ 'label' => 'تعداد کالا', 'type' => Controls_Manager::TEXT, 'default' => '۴۸' ] );
        $rep->add_control( 'image', [ 'label' => 'تصویر', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/hero_campaign_skin_1796501658943.jpg' ] ] );
        $rep->add_control( 'url', [ 'label' => 'لینک', 'type' => Controls_Manager::URL, 'default' => [ 'url' => '/shop/' ] ] );

        $this->add_control(
            'categories',
            [
                'label'       => 'دسته‌بندی‌ها',
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ title }}}',
                'default'     => [
                    [ 'title' => 'آرایش لب', 'desc' => 'رژلب، روغن لب و تینت', 'count' => '۳۲', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/hero_campaign_lip_1796501659288.jpg' ] ],
                    [ 'title' => 'مراقبت پوست', 'desc' => 'سرم، کرم سد دفاعی و تونر', 'count' => '۵۴', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/hero_campaign_skin_1796501658943.jpg' ] ],
                    [ 'title' => 'آرایش چشم', 'desc' => 'ریمل، پالت سایه و خط چشم', 'count' => '۲۹', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/hero_campaign_eye_1796501660978.jpg' ] ],
                    [ 'title' => 'آرایش صورت', 'desc' => 'کرم‌پودر ابریشمی و رژگونه', 'count' => '۴۱', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/product_foundation_silk_1796501660588.jpg' ] ],
                    [ 'title' => 'مراقبت مو', 'desc' => 'اکسیر آرگان و شامپو ضدریزش', 'count' => '۲۶', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_hair_argan_brushes_1796502504228.jpg' ] ],
                    [ 'title' => 'ضدآفتاب', 'desc' => 'فلوئید نامرئی و بی‌رنگ SPF50', 'count' => '۱۸', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_sunscreen_cream_1796502504087.jpg' ] ],
                    [ 'title' => 'عطر و ادکلن', 'desc' => 'رایحه‌های گرم و گلی ماندگار', 'count' => '۲۲', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_perfume_flacon_1796502504443.jpg' ] ],
                ],
            ]
        );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-cat-disc-card', '#C81E3D' );
    }

    protected function render() {
        $s    = $this->get_settings_for_display();
        $cats = ! empty( $s['categories'] ) && is_array( $s['categories'] ) ? $s['categories'] : [];
        ?>
        <section class="arka-cat-discovery-section">
            <div class="arka-container">
                <?php if ( ! empty( $s['heading'] ) ) : ?>
                    <div class="arka-section-head">
                        <div>
                            <h2 class="arka-section-title"><?php echo esc_html( $s['heading'] ); ?></h2>
                            <p class="arka-section-sub"><?php echo esc_html( $s['sub'] ); ?></p>
                        </div>
                    </div>
                <?php endif; ?>

                <div class="arka-cat-discovery-grid">
                    <?php foreach ( $cats as $c ) :
                        $img = ! empty( $c['image']['url'] ) ? $c['image']['url'] : ARKA_THEME_URI . '/assets/images/hero_campaign_skin_1796501658943.jpg';
                        ?>
                        <a href="<?php echo esc_url( $c['url']['url'] ?? '/shop/' ); ?>" class="arka-cat-disc-card arka-micro-box">
                            <div class="arka-cat-disc-img">
                                <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $c['title'] ); ?>" loading="lazy" />
                                <span class="arka-cat-disc-count tabular-nums"><?php echo esc_html( arka_to_persian_digits( $c['count'] ) ); ?></span>
                            </div>
                            <div class="arka-cat-disc-body">
                                <h3><?php echo esc_html( $c['title'] ); ?></h3>
                                <p><?php echo esc_html( $c['desc'] ); ?></p>
                            </div>
                        </a>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
