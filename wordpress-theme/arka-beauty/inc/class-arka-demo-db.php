<?php
/**
 * Arka Demo Database Layer — Dedicated Per-Demo Database Tables & Query Scoping
 *
 * Gives Demo 1 (آرکا بیوتی ۱), Demo 2 (آرکا بیوتی ۲), and Demo 3 (آرکا بیوتی ۳)
 * each their own isolated custom database table (arka_demo1_records, arka_demo2_records,
 * arka_demo3_records) to store products, standard pages, stories, Elementor Header/Footer
 * IDs, and demo-specific settings independently, while seamlessly syncing with WooCommerce.
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

class Arka_Demo_DB {

    const ALLOWED_DEMOS = [ 'demo1', 'demo2', 'demo3' ];

    public static function init() {
        add_action( 'after_switch_theme', [ __CLASS__, 'install_tables' ] );
        add_action( 'init', [ __CLASS__, 'maybe_install_tables' ], 5 );
        add_action( 'pre_get_posts', [ __CLASS__, 'scope_woocommerce_queries_by_demo' ] );
    }

    public static function normalize_demo( $demo ) {
        $demo = sanitize_key( (string) $demo );
        return in_array( $demo, self::ALLOWED_DEMOS, true ) ? $demo : 'demo3';
    }

    public static function get_table_name( $demo ) {
        global $wpdb;
        $demo = self::normalize_demo( $demo );
        return $wpdb->prefix . 'arka_' . $demo . '_records';
    }

    public static function maybe_install_tables() {
        $installed_ver = get_option( 'arka_demo_db_version', '' );
        if ( ARKA_THEME_VERSION !== $installed_ver ) {
            self::install_tables();
        }
    }

    /**
     * Create 3 dedicated custom SQL tables — one for each demo database.
     */
    public static function install_tables() {
        global $wpdb;
        require_once ABSPATH . 'wp-admin/includes/upgrade.php';

        $charset_collate = $wpdb->get_charset_collate();

        foreach ( self::ALLOWED_DEMOS as $demo ) {
            $table_name = self::get_table_name( $demo );
            $sql        = "CREATE TABLE {$table_name} (
                id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
                record_type varchar(48) NOT NULL,
                record_key varchar(120) NOT NULL,
                wp_object_id bigint(20) unsigned NOT NULL DEFAULT 0,
                payload_json longtext NOT NULL,
                updated_at datetime NOT NULL,
                PRIMARY KEY  (id),
                UNIQUE KEY record_lookup (record_type, record_key),
                KEY wp_object_idx (wp_object_id)
            ) {$charset_collate};";
            dbDelta( $sql );
        }

        if ( ! get_option( 'arka_active_demo' ) ) {
            update_option( 'arka_active_demo', 'demo3' );
        }
        if ( ! get_option( 'arka_isolate_demo_queries' ) ) {
            update_option( 'arka_isolate_demo_queries', 'yes' );
        }

        update_option( 'arka_demo_db_version', ARKA_THEME_VERSION );
    }

    public static function get_active_demo() {
        return self::normalize_demo( get_option( 'arka_active_demo', 'demo3' ) );
    }

    public static function set_active_demo( $demo ) {
        $demo = self::normalize_demo( $demo );
        update_option( 'arka_active_demo', $demo );

        // Automatically switch WordPress front page & active Elementor Header/Footer to this demo's own records
        $home_record = self::get_record( $demo, 'page', 'home' );
        if ( $home_record && ! empty( $home_record['wp_object_id'] ) && 'publish' === get_post_status( (int) $home_record['wp_object_id'] ) ) {
            update_option( 'show_on_front', 'page' );
            update_option( 'page_on_front', (int) $home_record['wp_object_id'] );
        }

        $shop_record = self::get_record( $demo, 'page', 'shop' );
        if ( $shop_record && ! empty( $shop_record['wp_object_id'] ) && function_exists( 'wc_get_page_id' ) ) {
            update_option( 'woocommerce_shop_page_id', (int) $shop_record['wp_object_id'] );
        }

        return $demo;
    }

    /**
     * Upsert a record into the specific demo's dedicated table.
     */
    public static function insert_record( $demo, $record_type, $record_key, $wp_object_id, array $payload ) {
        global $wpdb;
        $table_name  = self::get_table_name( $demo );
        $record_type = sanitize_key( $record_type );
        $record_key  = sanitize_text_field( $record_key );
        $wp_object_id = absint( $wp_object_id );
        $json        = wp_json_encode( $payload, JSON_UNESCAPED_UNICODE );
        $now         = current_time( 'mysql' );

        $existing_id = $wpdb->get_var(
            $wpdb->prepare(
                "SELECT id FROM {$table_name} WHERE record_type = %s AND record_key = %s",
                $record_type,
                $record_key
            )
        );

        if ( $existing_id ) {
            $wpdb->update(
                $table_name,
                [
                    'wp_object_id' => $wp_object_id,
                    'payload_json' => $json,
                    'updated_at'   => $now,
                ],
                [ 'id' => (int) $existing_id ],
                [ '%d', '%s', '%s' ],
                [ '%d' ]
            );
            return (int) $existing_id;
        }

        $wpdb->insert(
            $table_name,
            [
                'record_type'  => $record_type,
                'record_key'   => $record_key,
                'wp_object_id' => $wp_object_id,
                'payload_json' => $json,
                'updated_at'   => $now,
            ],
            [ '%s', '%s', '%d', '%s', '%s' ]
        );

        return (int) $wpdb->insert_id;
    }

    public static function get_record( $demo, $record_type, $record_key ) {
        global $wpdb;
        $table_name = self::get_table_name( $demo );
        $row        = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT * FROM {$table_name} WHERE record_type = %s AND record_key = %s LIMIT 1",
                sanitize_key( $record_type ),
                sanitize_text_field( $record_key )
            ),
            ARRAY_A
        );

        if ( ! $row ) {
            return null;
        }
        $row['payload'] = json_decode( $row['payload_json'], true );
        return $row;
    }

    public static function get_records_by_type( $demo, $record_type ) {
        global $wpdb;
        $table_name = self::get_table_name( $demo );
        $rows       = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT * FROM {$table_name} WHERE record_type = %s ORDER BY id ASC",
                sanitize_key( $record_type )
            ),
            ARRAY_A
        );

        foreach ( $rows as &$row ) {
            $row['payload'] = json_decode( $row['payload_json'], true );
        }
        return $rows;
    }

    public static function get_demo_stats( $demo ) {
        global $wpdb;
        $table_name = self::get_table_name( $demo );
        $counts     = [
            'product'  => 0,
            'page'     => 0,
            'template' => 0,
            'post'     => 0,
            'story'    => 0,
            'total'    => 0,
        ];

        // Verify table exists cleanly before querying
        $exists = $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $table_name ) );
        if ( $exists !== $table_name ) {
            return $counts;
        }

        $results = $wpdb->get_results(
            "SELECT record_type, COUNT(*) AS cnt FROM {$table_name} GROUP BY record_type",
            ARRAY_A
        );

        if ( is_array( $results ) ) {
            foreach ( $results as $row ) {
                $type = $row['record_type'];
                $cnt  = (int) $row['cnt'];
                if ( isset( $counts[ $type ] ) ) {
                    $counts[ $type ] = $cnt;
                }
                $counts['total'] += $cnt;
            }
        }
        return $counts;
    }

    public static function get_demo_product_ids( $demo ) {
        $records = self::get_records_by_type( $demo, 'product' );
        $ids     = [];
        foreach ( $records as $r ) {
            if ( ! empty( $r['wp_object_id'] ) ) {
                $ids[] = (int) $r['wp_object_id'];
            }
        }
        return $ids;
    }

    /**
     * Isolate WooCommerce product archives & searches to the active demo's own product database
     * (when demo products have been imported for that demo and isolation is enabled).
     */
    public static function scope_woocommerce_queries_by_demo( $query ) {
        if ( is_admin() || ! $query->is_main_query() ) {
            return;
        }
        if ( 'yes' !== get_option( 'arka_isolate_demo_queries', 'yes' ) ) {
            return;
        }

        $is_wc_query = ( function_exists( 'is_shop' ) && is_shop() )
            || ( function_exists( 'is_product_category' ) && is_product_category() )
            || ( function_exists( 'is_product_tag' ) && is_product_tag() )
            || ( 'product' === $query->get( 'post_type' ) );

        if ( ! $is_wc_query ) {
            return;
        }

        $active_demo = self::get_active_demo();
        $product_ids = self::get_demo_product_ids( $active_demo );

        // Only scope if this demo has products in its own isolated table (so fresh user stores still work normally)
        if ( ! empty( $product_ids ) ) {
            $meta_query   = (array) $query->get( 'meta_query' );
            $meta_query[] = [
                'key'     => '_arka_demo_owner',
                'value'   => $active_demo,
                'compare' => '=',
            ];
            $query->set( 'meta_query', $meta_query );
        }
    }
}

Arka_Demo_DB::init();
