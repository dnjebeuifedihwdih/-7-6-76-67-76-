<?php
/**
 * Arka Studio Widget: Beauty Journal / Editorial Articles Grid + Reader Modal
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Journal extends Widget_Base {

    public function get_name() {
        return 'arka_journal';
    }

    public function get_title() {
        return esc_html__( 'مجله زیبایی و خواندنی‌های آرکا', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-posts-grid';
    }

    public function get_categories() {
        return [ 'arka-studio' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_journal',
            [
                'label' => esc_html__( 'تنظیمات مجله زیبایی', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'heading',
            [
                'label'   => esc_html__( 'تیتر بخش', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'مجله زیبایی آرکا بیوتی',
            ]
        );

        $this->add_control(
            'post_count',
            [
                'label'   => esc_html__( 'تعداد مقالات قابل نمایش', 'arka-beauty' ),
                'type'    => Controls_Manager::NUMBER,
                'default' => 4,
                'min'     => 2,
                'max'     => 8,
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s           = $this->get_settings_for_display();
        $active_demo = Arka_Demo_DB::get_active_demo();
        $limit       = ! empty( $s['post_count'] ) ? absint( $s['post_count'] ) : 4;

        $args = [
            'post_type'      => 'post',
            'post_status'    => 'publish',
            'posts_per_page' => $limit,
        ];

        $demo_posts = Arka_Demo_DB::get_records_by_type( $active_demo, 'post' );
        if ( ! empty( $demo_posts ) ) {
            $args['meta_query'] = [
                [
                    'key'   => '_arka_demo_owner',
                    'value' => $active_demo,
                ],
            ];
        }

        $q = new \WP_Query( $args );
        ?>
        <section class="arka-journal-section" id="journal">
            <div class="arka-container">
                <?php if ( ! empty( $s['heading'] ) ) : ?>
                    <div class="arka-section-head">
                        <h2 class="arka-section-title"><?php echo esc_html( $s['heading'] ); ?></h2>
                        <a href="<?php echo esc_url( home_url( '/journal/' ) ); ?>" class="arka-section-more">مشاهده بیشتر</a>
                    </div>
                <?php endif; ?>

                <div class="arka-journal-grid">
                    <?php if ( $q->have_posts() ) :
                        while ( $q->have_posts() ) :
                            $q->the_post();
                            $pid   = get_the_ID();
                            $thumb = get_the_post_thumbnail_url( $pid, 'medium_large' ) ?: ARKA_THEME_URI . '/assets/images/journal_editorial_makeup_1796501661285.jpg';
                            $date  = get_the_date( 'j F' );
                            ?>
                            <article class="arka-journal-card">
                                <a href="<?php the_permalink(); ?>" class="arka-journal-thumb">
                                    <img src="<?php echo esc_url( $thumb ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy" />
                                </a>
                                <div class="arka-journal-body">
                                    <span class="arka-journal-date"><?php echo esc_html( arka_to_persian_digits( $date ) ); ?></span>
                                    <h3 class="arka-journal-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                                    <p class="arka-journal-excerpt"><?php echo esc_html( wp_trim_words( get_the_excerpt(), 18, '...' ) ); ?></p>
                                </div>
                            </article>
                        <?php endwhile;
                        wp_reset_postdata();
                    else : ?>
                        <p class="arka-empty-notice">مقالات تخصصی پس از نصب دمو از بخش «آرکا استادیو» نمایش داده می‌شوند.</p>
                    <?php endif; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
