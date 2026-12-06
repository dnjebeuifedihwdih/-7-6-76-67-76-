<?php
/**
 * Arka Demo Importer — Populates Isolated Demo DB, WooCommerce Products, WP Media Library & Elementor Pages
 *
 * One-click installer that imports all WooCommerce products, journal articles,
 * Elementor Header/Footer templates, Homepage, and 8 Standard E-Commerce Pages
 * cleanly into each demo's dedicated SQL table without affecting the other two demos.
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

class Arka_Demo_Importer {

    public static function init() {
        add_action( 'after_switch_theme', [ __CLASS__, 'auto_seed_on_activation' ] );
        add_action( 'admin_init', [ __CLASS__, 'maybe_sync_woocommerce_after_plugin_activation' ] );
    }

    public static function auto_seed_on_activation() {
        $demo  = Arka_Demo_DB::get_active_demo();
        $stats = Arka_Demo_DB::get_demo_stats( $demo );
        if ( empty( $stats['total'] ) ) {
            self::import_demo( $demo );
        }
    }

    public static function maybe_sync_woocommerce_after_plugin_activation() {
        if ( ! class_exists( 'WC_Product_Simple' ) || ! current_user_can( 'manage_options' ) ) {
            return;
        }
        $demo       = Arka_Demo_DB::get_active_demo();
        $flag_key   = 'arka_wc_autoseeded_' . $demo . '_' . ARKA_THEME_VERSION;
        if ( get_option( $flag_key ) ) {
            return;
        }
        $stats = Arka_Demo_DB::get_demo_stats( $demo );
        if ( empty( $stats['product'] ) || empty( $stats['page'] ) ) {
            self::import_demo( $demo );
        }
        update_option( $flag_key, 'yes', false );
    }

    public static function import_demo( $demo ) {
        $demo      = Arka_Demo_DB::normalize_demo( $demo );
        $config    = Arka_Demo_Presets::get_demo_config( $demo );
        $created   = 0;
        $page_urls = [];

        Arka_Demo_DB::install_tables();

        // 0. Ensure WooCommerce utility pages (Cart, Checkout, My Account) exist automatically
        if ( class_exists( 'WC_Install' ) && function_exists( 'wc_get_page_id' ) ) {
            if ( wc_get_page_id( 'cart' ) <= 0 || wc_get_page_id( 'checkout' ) <= 0 ) {
                \WC_Install::create_pages();
            }
        }

        // 1. Import Stories into isolated demo table
        foreach ( $config['stories'] as $idx => $story ) {
            Arka_Demo_DB::insert_record( $demo, 'story', 'story_' . ( $idx + 1 ), 0, $story );
            $created++;
        }

        // 2. Import WooCommerce Products into isolated demo DB & WP Catalog
        foreach ( $config['products'] as $p ) {
            $pid = self::upsert_product( $demo, $p );
            if ( $pid ) {
                Arka_Demo_DB::insert_record( $demo, 'product', $p['key'], $pid, $p );
                $created++;
            }
        }

        // 3. Import Beauty Journal Posts
        foreach ( $config['posts'] as $art ) {
            $post_id = self::upsert_journal_post( $demo, $art );
            if ( $post_id ) {
                Arka_Demo_DB::insert_record( $demo, 'post', $art['key'], $post_id, $art );
                $created++;
            }
        }

        // 4. Import Homepage + 8 Standard E-Commerce Pages with Full Elementor JSON first so live permalinks are ready
        foreach ( $config['pages'] as $page_key => $page_data ) {
            $page_id = self::upsert_elementor_page( $demo, $page_key, $page_data );
            if ( $page_id ) {
                $permalink              = get_permalink( $page_id );
                $page_urls[ $page_key ] = $permalink;
                Arka_Demo_DB::insert_record( $demo, 'page', $page_key, $page_id, [ 'slug' => $page_data['slug'], 'title' => $page_data['title'] ] );
                $created++;
            }
        }

        // Resolve internal relative links inside header & footer settings to live permalinks
        $header_settings = self::resolve_menu_links( $config['header'], 'nav_items', 'url', $demo, $page_urls );
        $footer_settings = self::resolve_menu_links( $config['footer'], 'links_list', 'link', $demo, $page_urls );

        // 5. Import Editable Elementor Header & Footer Templates
        $header_id = self::upsert_hf_template( $demo, 'header', $config['brand'] . ' — هدر المنتور', 'arka_header', $header_settings );
        if ( $header_id ) {
            Arka_Demo_DB::insert_record( $demo, 'template', 'header', $header_id, $header_settings );
            $created++;
        }

        $footer_id = self::upsert_hf_template( $demo, 'footer', $config['brand'] . ' — فوتر المنتور', 'arka_footer', $footer_settings );
        if ( $footer_id ) {
            Arka_Demo_DB::insert_record( $demo, 'template', 'footer', $footer_id, $footer_settings );
            $created++;
        }

        // 6. Sync real WordPress Menus ('arka_primary' and 'arka_footer') for Elementor Nav Menu & WP compatibility
        self::sync_wp_menus( $demo, $header_settings, $footer_settings );

        // 7. Activate this demo automatically (sets Front Page, Shop Page, active theme style)
        Arka_Demo_DB::set_active_demo( $demo );

        // 8. Clear Elementor CSS cache and flush rewrite rules so all 9 pages work immediately without 404
        if ( did_action( 'elementor/loaded' ) && class_exists( '\Elementor\Plugin' ) ) {
            \Elementor\Plugin::$instance->files_manager->clear_cache();
        }
        flush_rewrite_rules();

        return [
            'demo'    => $demo,
            'created' => $created,
        ];
    }

    private static function resolve_menu_links( array $settings, $list_key, $url_key, $demo, array $page_urls ) {
        if ( empty( $settings[ $list_key ] ) || ! is_array( $settings[ $list_key ] ) ) {
            return $settings;
        }

        $slug_map = [
            '/' . $demo . '-shop/'             => $page_urls['shop'] ?? home_url( '/shop/' ),
            '/' . $demo . '-about/'            => $page_urls['about'] ?? home_url( '/about/' ),
            '/' . $demo . '-contact/'          => $page_urls['contact'] ?? home_url( '/contact/' ),
            '/' . $demo . '-faq/'              => $page_urls['faq'] ?? home_url( '/faq/' ),
            '/' . $demo . '-shipping-returns/' => $page_urls['shipping'] ?? home_url( '/shipping/' ),
            '/' . $demo . '-terms/'            => $page_urls['terms'] ?? home_url( '/terms/' ),
            '/' . $demo . '-track-order/'      => $page_urls['track-order'] ?? home_url( '/track-order/' ),
            '/' . $demo . '-journal/'          => $page_urls['journal'] ?? home_url( '/journal/' ),
        ];

        $home_url = $page_urls['home'] ?? home_url( '/' );
        foreach ( $settings[ $list_key ] as &$item ) {
            if ( empty( $item[ $url_key ]['url'] ) ) {
                continue;
            }
            $raw = $item[ $url_key ]['url'];
            if ( isset( $slug_map[ $raw ] ) ) {
                $item[ $url_key ]['url'] = $slug_map[ $raw ];
            } elseif ( 0 === strpos( $raw, '#' ) ) {
                $item[ $url_key ]['url'] = trailingslashit( $home_url ) . $raw;
            }
        }

        return $settings;
    }

    private static function sync_wp_menus( $demo, array $header_settings, array $footer_settings ) {
        $locations = get_theme_mod( 'nav_menu_locations', [] );
        if ( ! is_array( $locations ) ) {
            $locations = [];
        }

        $specs = [
            'arka_primary' => [
                'name'  => 'منوی اصلی آرکا (' . $demo . ')',
                'items' => $header_settings['nav_items'] ?? [],
                'key'   => 'label',
                'url'   => 'url',
            ],
            'arka_footer'  => [
                'name'  => 'منوی فوتر آرکا (' . $demo . ')',
                'items' => $footer_settings['links_list'] ?? [],
                'key'   => 'title',
                'url'   => 'link',
            ],
        ];

        foreach ( $specs as $loc => $spec ) {
            $menu_obj = wp_get_nav_menu_object( $spec['name'] );
            $menu_id  = $menu_obj ? (int) $menu_obj->term_id : wp_create_nav_menu( $spec['name'] );

            if ( is_wp_error( $menu_id ) || ! $menu_id ) {
                continue;
            }

            // Replace items cleanly so re-running never duplicates links
            $existing_items = wp_get_nav_menu_items( $menu_id );
            if ( is_array( $existing_items ) ) {
                foreach ( $existing_items as $ex ) {
                    wp_delete_post( $ex->ID, true );
                }
            }

            foreach ( $spec['items'] as $idx => $item ) {
                $title = $item[ $spec['key'] ] ?? '';
                $href  = $item[ $spec['url'] ]['url'] ?? home_url( '/' );
                if ( '' === $title ) {
                    continue;
                }
                wp_update_nav_menu_item(
                    $menu_id,
                    0,
                    [
                        'menu-item-title'    => sanitize_text_field( $title ),
                        'menu-item-url'      => esc_url_raw( $href ),
                        'menu-item-status'   => 'publish',
                        'menu-item-position' => $idx + 1,
                    ]
                );
            }

            $locations[ $loc ] = $menu_id;
        }

        set_theme_mod( 'nav_menu_locations', $locations );
    }

    /**
     * Sideloads a local theme asset image once into WordPress Media Library cleanly.
     */
    public static function ensure_media_attachment( $filename, $title = '' ) {
        $filename = basename( sanitize_file_name( $filename ) );
        $existing = get_posts(
            [
                'post_type'      => 'attachment',
                'posts_per_page' => 1,
                'post_status'    => 'any',
                'meta_key'       => '_arka_asset_filename',
                'meta_value'     => $filename,
                'fields'         => 'ids',
            ]
        );

        if ( ! empty( $existing ) ) {
            return (int) $existing[0];
        }

        $source_path = ARKA_THEME_DIR . '/assets/images/' . $filename;
        if ( ! file_exists( $source_path ) || 0 === filesize( $source_path ) ) {
            return 0;
        }

        $upload_dir = wp_upload_dir();
        if ( ! empty( $upload_dir['error'] ) ) {
            return 0;
        }

        wp_mkdir_p( $upload_dir['path'] );
        $dest_file = wp_unique_filename( $upload_dir['path'], $filename );
        $dest_path = trailingslashit( $upload_dir['path'] ) . $dest_file;

        if ( ! copy( $source_path, $dest_path ) ) {
            return 0;
        }

        $filetype   = wp_check_filetype( $dest_path, null );
        $attachment = [
            'guid'           => trailingslashit( $upload_dir['url'] ) . $dest_file,
            'post_mime_type' => $filetype['type'] ?: 'image/jpeg',
            'post_title'     => sanitize_text_field( $title ?: pathinfo( $filename, PATHINFO_FILENAME ) ),
            'post_content'   => '',
            'post_status'    => 'inherit',
        ];

        $attach_id = wp_insert_attachment( $attachment, $dest_path );
        if ( ! is_wp_error( $attach_id ) && $attach_id ) {
            require_once ABSPATH . 'wp-admin/includes/image.php';
            $meta = wp_generate_attachment_metadata( $attach_id, $dest_path );
            wp_update_attachment_metadata( $attach_id, $meta );
            update_post_meta( $attach_id, '_arka_asset_filename', $filename );
            return (int) $attach_id;
        }

        return 0;
    }

    public static function upsert_product( $demo, array $p ) {
        $rec         = Arka_Demo_DB::get_record( $demo, 'product', $p['key'] );
        $existing_id = ( $rec && ! empty( $rec['wp_object_id'] ) && 'product' === get_post_type( (int) $rec['wp_object_id'] ) )
            ? (int) $rec['wp_object_id']
            : 0;

        $img_id = self::ensure_media_attachment( $p['img'], $p['title'] );

        if ( class_exists( 'WC_Product_Simple' ) ) {
            $product = $existing_id ? wc_get_product( $existing_id ) : new \WC_Product_Simple();
            if ( ! $product ) {
                $product = new \WC_Product_Simple();
            }

            $regular = (string) $p['regular'];
            $has_sale = ! empty( $p['sale'] ) && (float) $p['sale'] < (float) $p['regular'];
            $active_price = $has_sale ? (string) $p['sale'] : $regular;

            $product->set_name( sanitize_text_field( $p['title'] ) );
            $product->set_status( 'publish' );
            $product->set_catalog_visibility( 'visible' );
            $product->set_featured( true );
            $product->set_regular_price( $regular );
            if ( $has_sale ) {
                $product->set_sale_price( $active_price );
            } else {
                $product->set_sale_price( '' );
            }
            $product->set_price( $active_price );
            $product->set_short_description( sanitize_text_field( $p['desc'] ) );
            $product->set_description( sanitize_textarea_field( $p['desc'] ) );
            $product->set_manage_stock( false );
            $product->set_stock_status( 'instock' );

            if ( $img_id ) {
                $product->set_image_id( $img_id );
            }

            if ( ! empty( $p['cat'] ) && taxonomy_exists( 'product_cat' ) ) {
                $term = term_exists( $p['cat'], 'product_cat' );
                if ( ! $term ) {
                    $term = wp_insert_term( $p['cat'], 'product_cat' );
                }
                if ( ! is_wp_error( $term ) && ! empty( $term['term_id'] ) ) {
                    $product->set_category_ids( [ (int) $term['term_id'] ] );
                }
            }

            $pid = $product->save();
            if ( $pid && function_exists( 'wc_delete_product_transients' ) ) {
                wc_delete_product_transients( $pid );
                delete_transient( 'wc_products_onsale' );
            }
        } else {
            // Clean fallback if admin activates theme before activating WooCommerce
            $post_data = [
                'ID'           => $existing_id,
                'post_type'    => 'product',
                'post_status'  => 'publish',
                'post_title'   => sanitize_text_field( $p['title'] ),
                'post_content' => sanitize_textarea_field( $p['desc'] ),
                'post_excerpt' => sanitize_text_field( $p['desc'] ),
            ];
            $pid = $existing_id ? wp_update_post( $post_data ) : wp_insert_post( $post_data );
            if ( $pid && $img_id ) {
                set_post_thumbnail( $pid, $img_id );
            }
            update_post_meta( $pid, '_regular_price', (string) $p['regular'] );
            if ( ! empty( $p['sale'] ) && $p['sale'] < $p['regular'] ) {
                update_post_meta( $pid, '_sale_price', (string) $p['sale'] );
            }
            update_post_meta( $pid, '_price', (string) ( $p['sale'] ?: $p['regular'] ) );
        }

        if ( $pid && ! is_wp_error( $pid ) ) {
            update_post_meta( $pid, '_arka_demo_owner', $demo );
            update_post_meta( $pid, '_arka_volume', sanitize_text_field( $p['volume'] ) );
            update_post_meta( $pid, '_arka_shades_json', wp_json_encode( $p['shades'], JSON_UNESCAPED_UNICODE ) );
            return (int) $pid;
        }
        return 0;
    }

    private static function upsert_journal_post( $demo, array $art ) {
        $rec         = Arka_Demo_DB::get_record( $demo, 'post', $art['key'] );
        $existing_id = ( $rec && ! empty( $rec['wp_object_id'] ) && 'post' === get_post_type( (int) $rec['wp_object_id'] ) )
            ? (int) $rec['wp_object_id']
            : 0;

        $body = $art['excerpt'] . "\n\n" . 'این مقاله تخصصی توسط تیم علمی آرکا استادیو تهیه شده و قابل ویرایش کامل از طریق ویرایشگر وردپرس یا المنتور است.';

        $args = [
            'ID'           => $existing_id,
            'post_type'    => 'post',
            'post_status'  => 'publish',
            'post_title'   => sanitize_text_field( $art['title'] ),
            'post_excerpt' => sanitize_text_field( $art['excerpt'] ),
            'post_content' => wp_kses_post( wpautop( $body ) ),
        ];

        $post_id = $existing_id ? wp_update_post( $args ) : wp_insert_post( $args );
        if ( $post_id && ! is_wp_error( $post_id ) ) {
            update_post_meta( $post_id, '_arka_demo_owner', $demo );
            $img_id = self::ensure_media_attachment( $art['img'], $art['title'] );
            if ( $img_id ) {
                set_post_thumbnail( $post_id, $img_id );
            }
            return (int) $post_id;
        }
        return 0;
    }

    private static function upsert_hf_template( $demo, $slot, $title, $widget_type, array $settings ) {
        $rec         = Arka_Demo_DB::get_record( $demo, 'template', $slot );
        $existing_id = ( $rec && ! empty( $rec['wp_object_id'] ) && 'arka_template' === get_post_type( (int) $rec['wp_object_id'] ) )
            ? (int) $rec['wp_object_id']
            : 0;

        $args = [
            'ID'          => $existing_id,
            'post_type'   => 'arka_template',
            'post_status' => 'publish',
            'post_title'  => sanitize_text_field( $title ),
        ];

        $tid = $existing_id ? wp_update_post( $args ) : wp_insert_post( $args );
        if ( ! $tid || is_wp_error( $tid ) ) {
            return 0;
        }

        $elementor_tree = [
            [
                'id'       => substr( md5( $demo . '_' . $slot . '_sec' ), 0, 7 ),
                'elType'   => 'section',
                'isInner'  => false,
                'settings' => [ 'layout' => 'full_width' ],
                'elements' => [
                    [
                        'id'       => substr( md5( $demo . '_' . $slot . '_col' ), 0, 7 ),
                        'elType'   => 'column',
                        'isInner'  => false,
                        'settings' => [ '_column_size' => 100 ],
                        'elements' => [
                            [
                                'id'         => substr( md5( $demo . '_' . $slot . '_wdg' ), 0, 7 ),
                                'elType'     => 'widget',
                                'widgetType' => $widget_type,
                                'settings'   => $settings,
                                'elements'   => [],
                            ],
                        ],
                    ],
                ],
            ],
        ];

        update_post_meta( $tid, '_elementor_edit_mode', 'builder' );
        update_post_meta( $tid, '_elementor_template_type', 'wp-post' );
        update_post_meta( $tid, '_elementor_version', '3.24.0' );
        update_post_meta( $tid, '_elementor_data', wp_slash( wp_json_encode( $elementor_tree, JSON_UNESCAPED_UNICODE ) ) );
        update_post_meta( $tid, '_wp_page_template', 'page-elementor-full.php' );
        update_post_meta( $tid, '_arka_demo_owner', $demo );

        return (int) $tid;
    }

    private static function upsert_elementor_page( $demo, $page_key, array $page_data ) {
        $rec         = Arka_Demo_DB::get_record( $demo, 'page', $page_key );
        $existing_id = ( $rec && ! empty( $rec['wp_object_id'] ) && 'page' === get_post_type( (int) $rec['wp_object_id'] ) )
            ? (int) $rec['wp_object_id']
            : 0;

        $args = [
            'ID'          => $existing_id,
            'post_type'   => 'page',
            'post_status' => 'publish',
            'post_title'  => sanitize_text_field( $page_data['title'] ),
            'post_name'   => sanitize_title( $page_data['slug'] ),
        ];

        $pid = $existing_id ? wp_update_post( $args ) : wp_insert_post( $args );
        if ( ! $pid || is_wp_error( $pid ) ) {
            return 0;
        }

        update_post_meta( $pid, '_elementor_edit_mode', 'builder' );
        update_post_meta( $pid, '_elementor_template_type', 'wp-page' );
        update_post_meta( $pid, '_elementor_version', '3.24.0' );
        update_post_meta( $pid, '_elementor_data', wp_slash( wp_json_encode( $page_data['elements'], JSON_UNESCAPED_UNICODE ) ) );
        update_post_meta( $pid, '_wp_page_template', 'page-elementor-full.php' );
        update_post_meta( $pid, '_arka_demo_owner', $demo );

        return (int) $pid;
    }
}

Arka_Demo_Importer::init();
