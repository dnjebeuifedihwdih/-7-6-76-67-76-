<?php
/**
 * Arka Studio WordPress Dashboard Hub
 *
 * Lets site owners switch between Demo 1 (آرکا بیوتی ۱), Demo 2 (آرکا بیوتی ۲),
 * and Demo 3 (آرکا بیوتی ۳), inspect each demo's isolated database records,
 * install full WooCommerce products + Elementor pages + Header/Footer templates
 * per demo with one click, and jump directly into "ویرایش با المنتور".
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

class Arka_Admin_Dashboard {

    public static function init() {
        add_action( 'admin_menu', [ __CLASS__, 'register_menus' ] );
        add_action( 'admin_post_arka_activate_demo', [ __CLASS__, 'handle_activate_demo' ] );
        add_action( 'admin_post_arka_install_demo', [ __CLASS__, 'handle_install_demo' ] );
        add_action( 'admin_post_arka_toggle_isolation', [ __CLASS__, 'handle_toggle_isolation' ] );
    }

    public static function register_menus() {
        add_menu_page(
            esc_html__( 'آرکا استادیو', 'arka-beauty' ),
            esc_html__( 'آرکا استادیو', 'arka-beauty' ),
            'manage_options',
            'arka-studio',
            [ __CLASS__, 'render_dashboard' ],
            'dashicons-art',
            2
        );

        add_submenu_page(
            'arka-studio',
            esc_html__( 'مدیریت دموها و دیتابیس', 'arka-beauty' ),
            esc_html__( 'انتخاب دمو و دیتابیس', 'arka-beauty' ),
            'manage_options',
            'arka-studio',
            [ __CLASS__, 'render_dashboard' ]
        );

        add_submenu_page(
            'arka-studio',
            esc_html__( 'هدر و فوترهای المنتور', 'arka-beauty' ),
            esc_html__( 'هدر و فوتر المنتور', 'arka-beauty' ),
            'manage_options',
            'edit.php?post_type=arka_template'
        );
    }

    public static function handle_activate_demo() {
        if ( ! current_user_can( 'manage_options' ) ) {
            wp_die( esc_html__( 'دسترسی غیرمجاز.', 'arka-beauty' ) );
        }
        check_admin_referer( 'arka_demo_action', 'arka_nonce' );

        $demo = isset( $_POST['demo_id'] ) ? sanitize_key( wp_unslash( $_POST['demo_id'] ) ) : 'demo3';
        Arka_Demo_DB::set_active_demo( $demo );

        wp_safe_redirect(
            add_query_arg(
                [
                    'page'        => 'arka-studio',
                    'arka_notice' => 'activated',
                    'demo'        => $demo,
                ],
                admin_url( 'admin.php' )
            )
        );
        exit;
    }

    public static function handle_install_demo() {
        if ( ! current_user_can( 'manage_options' ) ) {
            wp_die( esc_html__( 'دسترسی غیرمجاز.', 'arka-beauty' ) );
        }
        check_admin_referer( 'arka_demo_action', 'arka_nonce' );

        $demo   = isset( $_POST['demo_id'] ) ? sanitize_key( wp_unslash( $_POST['demo_id'] ) ) : 'demo3';
        $result = Arka_Demo_Importer::import_demo( $demo );
        Arka_Demo_DB::set_active_demo( $demo );

        wp_safe_redirect(
            add_query_arg(
                [
                    'page'        => 'arka-studio',
                    'arka_notice' => 'imported',
                    'demo'        => $demo,
                    'created'     => absint( $result['created'] ),
                ],
                admin_url( 'admin.php' )
            )
        );
        exit;
    }

    public static function handle_toggle_isolation() {
        if ( ! current_user_can( 'manage_options' ) ) {
            wp_die( esc_html__( 'دسترسی غیرمجاز.', 'arka-beauty' ) );
        }
        check_admin_referer( 'arka_demo_action', 'arka_nonce' );

        $mode = isset( $_POST['isolation_mode'] ) && 'no' === $_POST['isolation_mode'] ? 'no' : 'yes';
        update_option( 'arka_isolate_demo_queries', $mode );

        wp_safe_redirect(
            add_query_arg(
                [
                    'page'        => 'arka-studio',
                    'arka_notice' => 'isolation_updated',
                ],
                admin_url( 'admin.php' )
            )
        );
        exit;
    }

    public static function render_dashboard() {
        if ( ! current_user_can( 'manage_options' ) ) {
            return;
        }

        $active_demo    = Arka_Demo_DB::get_active_demo();
        $isolation_mode = get_option( 'arka_isolate_demo_queries', 'yes' );
        $has_elementor  = did_action( 'elementor/loaded' );
        $has_woo        = class_exists( 'WooCommerce' );

        $demos = [
            'demo1' => [
                'title'  => 'آرکا بیوتی ۱ (فروشگاه مدرن کامل)',
                'desc'   => 'طراحی مدرن ادیتوریال با مگامنو، استوری اینستاگرامی، تایمر فروش شگفت‌انگیز، فیلتر دغدغه پوستی و فوتر چندستونه تیره.',
                'accent' => '#C81E3D',
                'img'    => ARKA_THEME_URI . '/assets/images/hero_campaign_lip_1796501659288.jpg',
            ],
            'demo2' => [
                'title'  => 'آرکا بیوتی ۲ (طراحی گرد صورتی مدرن)',
                'desc'   => 'هدر و فوتر گرد شناور، کلید تم روشن/تیره، کاروسل پیشنهاد آف صورتی، کارت‌های کج با انیمیشن اسکرول و آیکون‌های سریع پاستلی.',
                'accent' => '#E11D6C',
                'img'    => ARKA_THEME_URI . '/assets/images/d2_hero_pop_lip_1796503037057.jpg',
            ],
            'demo3' => [
                'title'  => 'آرکا بیوتی ۳ (لیکوید گلس اپل + صورتی)',
                'desc'   => 'نام تایپوگرافی خالص بدون آیکون لوگو، هیرو نامتقارن، نوار تمام‌عرض حراج روزانه و جدیدترین‌ها، ویترین برندها و المان‌های شیشه‌ای ملایم.',
                'accent' => '#B8156B',
                'img'    => ARKA_THEME_URI . '/assets/images/d3_bento_pastel_hero_1796573105322.jpg',
            ],
        ];
        ?>
        <div class="wrap" dir="rtl" style="font-family: Tahoma, Vazirmatn, sans-serif; max-width: 1220px;">
            <div style="background: #fff; border: 1px solid #e5e7eb; border-radius: 18px; padding: 24px; margin-top: 16px;">
                <h1 style="margin: 0 0 8px; font-size: 22px; font-weight: 800; color: #171614;">
                    پنل مدیریت قالب آرکا استادیو (Arka Beauty Studio)
                </h1>
                <p style="margin: 0; color: #666; font-size: 13px;">
                    هر دمو دارای جدول دیتابیس اختصاصی برای محصولات، برگه‌های استاندارد، هدر، فوتر و استوری‌های خود است و تمامی بخش‌ها با المنتور و ووکامرس قابل ویرایش هستند.
                </p>

                <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px;">
                    <span style="padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: bold; background: <?php echo $has_elementor ? '#DCFCE7' : '#FEF2F2'; ?>; color: <?php echo $has_elementor ? '#166534' : '#991B1B'; ?>;">
                        <?php echo $has_elementor ? 'المنتور فعال است (۵۰ المان اختصاصی آرکا استادیو آماده ویرایش)' : 'افزونه Elementor نصب یا فعال نیست — برای ویرایش نصب کنید'; ?>
                    </span>
                    <span style="padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: bold; background: <?php echo $has_woo ? '#DCFCE7' : '#FEF2F2'; ?>; color: <?php echo $has_woo ? '#166534' : '#991B1B'; ?>;">
                        <?php echo $has_woo ? 'ووکامرس فعال است (محصولات و رهگیری سفارش آماده)' : 'افزونه WooCommerce نصب یا فعال نیست — برای فروشگاه نصب کنید'; ?>
                    </span>
                </div>
            </div>

            <?php if ( isset( $_GET['arka_notice'] ) ) : ?>
                <div class="notice notice-success is-dismissible" style="margin: 16px 0; border-radius: 10px;">
                    <p>
                        <?php
                        $notice = sanitize_key( wp_unslash( $_GET['arka_notice'] ) );
                        if ( 'imported' === $notice ) {
                            $cnt = isset( $_GET['created'] ) ? absint( $_GET['created'] ) : 0;
                            echo esc_html( sprintf( 'دمو با موفقیت نصب و در دیتابیس اختصاصی ذخیره شد (%d آیتم ایجاد/به‌روزرسانی شد) و اکنون فعال است.', $cnt ) );
                        } elseif ( 'activated' === $notice ) {
                            echo esc_html__( 'دموی انتخابی با موفقیت فعال شد و برگه اصلی و هدر/فوتر آن جایگزین گردید.', 'arka-beauty' );
                        } else {
                            echo esc_html__( 'تنظیمات جداسازی دیتابیس دموها ذخیره شد.', 'arka-beauty' );
                        }
                        ?>
                    </p>
                </div>
            <?php endif; ?>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 18px; margin-top: 20px;">
                <?php foreach ( $demos as $demo_id => $info ) :
                    $is_active = ( $active_demo === $demo_id );
                    $stats     = Arka_Demo_DB::get_demo_stats( $demo_id );
                    $header_id = Arka_Header_Footer::get_template_id( $demo_id, 'header' );
                    $footer_id = Arka_Header_Footer::get_template_id( $demo_id, 'footer' );
                    $home_rec  = Arka_Demo_DB::get_record( $demo_id, 'page', 'home' );
                    $home_id   = $home_rec && ! empty( $home_rec['wp_object_id'] ) ? (int) $home_rec['wp_object_id'] : 0;
                    $table     = Arka_Demo_DB::get_table_name( $demo_id );
                    ?>
                    <div style="background: #fff; border: 2px solid <?php echo $is_active ? esc_attr( $info['accent'] ) : '#e5e7eb'; ?>; border-radius: 20px; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between;">
                        <div>
                            <div style="position: relative; height: 180px; overflow: hidden; background: #f3f4f6;">
                                <img src="<?php echo esc_url( $info['img'] ); ?>" alt="<?php echo esc_attr( $info['title'] ); ?>" style="width: 100%; height: 100%; object-fit: cover;">
                                <?php if ( $is_active ) : ?>
                                    <span style="position: absolute; top: 12px; right: 12px; background: <?php echo esc_attr( $info['accent'] ); ?>; color: #fff; padding: 4px 12px; border-radius: 999px; font-size: 11px; font-weight: bold;">
                                        دموی فعال فعلی
                                    </span>
                                <?php endif; ?>
                            </div>

                            <div style="padding: 18px;">
                                <h2 style="margin: 0 0 8px; font-size: 16px; font-weight: 800; color: #171614;">
                                    <?php echo esc_html( $info['title'] ); ?>
                                </h2>
                                <p style="margin: 0 0 14px; font-size: 12px; line-height: 1.8; color: #555;">
                                    <?php echo esc_html( $info['desc'] ); ?>
                                </p>

                                <div style="background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 12px; padding: 10px 12px; font-size: 11px; color: #374151; line-height: 1.9;">
                                    <div><strong>جدول دیتابیس اختصاصی:</strong> <code dir="ltr"><?php echo esc_html( $table ); ?></code></div>
                                    <div>
                                        محصولات: <strong><?php echo esc_html( arka_to_persian_digits( $stats['product'] ) ); ?></strong> ·
                                        برگه‌ها: <strong><?php echo esc_html( arka_to_persian_digits( $stats['page'] ) ); ?></strong> ·
                                        هدر/فوتر المنتور: <strong><?php echo esc_html( arka_to_persian_digits( $stats['template'] ) ); ?></strong> ·
                                        مقالات: <strong><?php echo esc_html( arka_to_persian_digits( $stats['post'] ) ); ?></strong>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style="padding: 0 18px 18px; display: flex; flex-direction: column; gap: 8px;">
                            <form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" style="margin: 0;">
                                <input type="hidden" name="action" value="arka_install_demo" />
                                <input type="hidden" name="demo_id" value="<?php echo esc_attr( $demo_id ); ?>" />
                                <?php wp_nonce_field( 'arka_demo_action', 'arka_nonce' ); ?>
                                <button type="submit" class="button button-primary" style="width: 100%; height: 42px; border-radius: 12px; background: <?php echo esc_attr( $info['accent'] ); ?>; border-color: <?php echo esc_attr( $info['accent'] ); ?>; font-weight: 800; font-size: 12px;">
                                    <?php
                                    if ( $is_active && $stats['total'] > 0 ) {
                                        echo 'دموی فعال · نصب مجدد و بازسازی کامل (۹ برگه + محصولات + منو + هدر و فوتر)';
                                    } else {
                                        echo 'نصب و فعالسازی کامل دمو با یک کلیک (محصولات + ۹ برگه + منو + هدر و فوتر)';
                                    }
                                    ?>
                                </button>
                            </form>

                            <?php
                            $about_rec   = Arka_Demo_DB::get_record( $demo_id, 'page', 'about' );
                            $contact_rec = Arka_Demo_DB::get_record( $demo_id, 'page', 'contact' );
                            $shop_rec    = Arka_Demo_DB::get_record( $demo_id, 'page', 'shop' );
                            $about_id    = $about_rec && ! empty( $about_rec['wp_object_id'] ) ? (int) $about_rec['wp_object_id'] : 0;
                            $contact_id  = $contact_rec && ! empty( $contact_rec['wp_object_id'] ) ? (int) $contact_rec['wp_object_id'] : 0;
                            $shop_id     = $shop_rec && ! empty( $shop_rec['wp_object_id'] ) ? (int) $shop_rec['wp_object_id'] : 0;
                            if ( $has_elementor && ( $home_id || $header_id || $footer_id ) ) :
                                ?>
                                <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; padding-top: 4px;">
                                    <?php if ( $home_id ) : ?>
                                        <a href="<?php echo esc_url( admin_url( 'post.php?post=' . $home_id . '&action=elementor' ) ); ?>" class="button button-small" style="text-align: center;">صفحه اصلی (المنتور)</a>
                                    <?php endif; ?>
                                    <?php if ( $header_id ) : ?>
                                        <a href="<?php echo esc_url( admin_url( 'post.php?post=' . $header_id . '&action=elementor' ) ); ?>" class="button button-small" style="text-align: center;">هدر (المنتور)</a>
                                    <?php endif; ?>
                                    <?php if ( $footer_id ) : ?>
                                        <a href="<?php echo esc_url( admin_url( 'post.php?post=' . $footer_id . '&action=elementor' ) ); ?>" class="button button-small" style="text-align: center;">فوتر (المنتور)</a>
                                    <?php endif; ?>
                                    <?php if ( $shop_id ) : ?>
                                        <a href="<?php echo esc_url( admin_url( 'post.php?post=' . $shop_id . '&action=elementor' ) ); ?>" class="button button-small" style="text-align: center;">فروشگاه (المنتور)</a>
                                    <?php endif; ?>
                                    <?php if ( $about_id ) : ?>
                                        <a href="<?php echo esc_url( admin_url( 'post.php?post=' . $about_id . '&action=elementor' ) ); ?>" class="button button-small" style="text-align: center;">درباره ما</a>
                                    <?php endif; ?>
                                    <?php if ( $contact_id ) : ?>
                                        <a href="<?php echo esc_url( admin_url( 'post.php?post=' . $contact_id . '&action=elementor' ) ); ?>" class="button button-small" style="text-align: center;">تماس با ما</a>
                                    <?php endif; ?>
                                </div>
                            <?php endif; ?>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>

            <div style="background: #fff; border: 1px solid #e5e7eb; border-radius: 18px; padding: 20px; margin-top: 20px; display: flex; flex-wrap: wrap; items-center; justify-content: space-between; gap: 16px;">
                <div>
                    <h3 style="margin: 0 0 4px; font-size: 14px;">جداسازی خودکار دیتابیس دموها در فروشگاه ووکامرس</h3>
                    <p style="margin: 0; font-size: 12px; color: #666;">
                        وقتی فعال باشد، در هر دمو فقط محصولات و برگه‌های اختصاصی همان دمو در فروشگاه و المنتور نمایش داده می‌شوند و دیتابیس دموهای دیگر دست‌نخورده باقی می‌ماند.
                    </p>
                </div>
                <form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
                    <input type="hidden" name="action" value="arka_toggle_isolation" />
                    <input type="hidden" name="isolation_mode" value="<?php echo 'yes' === $isolation_mode ? 'no' : 'yes'; ?>" />
                    <?php wp_nonce_field( 'arka_demo_action', 'arka_nonce' ); ?>
                    <button type="submit" class="button">
                        <?php echo 'yes' === $isolation_mode ? 'جداسازی دیتابیس فعال است (تغییر وضعیت)' : 'جداسازی دیتابیس غیرفعال است (فعالسازی)'; ?>
                    </button>
                </form>
            </div>
        </div>
        <?php
    }
}

Arka_Admin_Dashboard::init();
