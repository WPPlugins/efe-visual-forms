<?php
/**
 * Quiz score: sum of the points of the selected choice options (computed on the server, never trusted from
 * the browser). Works on the normalized fields (WPVFB_Schema::to_render_form).
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class WPVFB_Quiz {

    /** Field types whose options can carry points (filterable for add-on choice types). */
    public static function choice_types() {
        return (array) apply_filters( 'wpvfb_quiz_choice_types', array( 'radio', 'checkbox', 'dropdown', 'select' ) );
    }

    /** Fields of a (normalized) form, grid columns expanded. */
    public static function flatten( $fields ) {
        $out = array();
        foreach ( (array) $fields as $f ) {
            if ( ! is_array( $f ) || ! isset( $f['id'] ) ) {
                continue;
            }
            $type = isset( $f['type'] ) ? $f['type'] : '';
            if ( 'grid' === $type && isset( $f['columns'] ) && is_array( $f['columns'] ) ) {
                foreach ( $f['columns'] as $col ) {
                    $out = array_merge( $out, self::flatten( $col ) );
                }
                continue;
            }
            $out[] = $f;
        }
        return $out;
    }

    private static function options( $f ) {
        $options = isset( $f['options'] ) && is_array( $f['options'] ) ? $f['options'] : array();
        return (array) apply_filters( 'wpvfb_quiz_options', $options, $f );
    }

    private static function selected_options( $f, $value ) {
        $vals = is_array( $value ) ? array_map( 'strval', array_filter( $value, 'is_scalar' ) ) : ( ( null === $value || '' === $value ) ? array() : array( (string) $value ) );
        $out = array();
        foreach ( $vals as $v ) {
            foreach ( self::options( $f ) as $opt ) {
                if ( is_array( $opt ) && isset( $opt['value'] ) && (string) $opt['value'] === $v ) {
                    $out[] = $opt;
                    continue 2;
                }
            }
        }
        return $out;
    }

    /** Points of an option (`points`; `score` accepted too). */
    private static function option_points( $opt ) {
        foreach ( array( 'points', 'score' ) as $k ) {
            if ( isset( $opt[ $k ] ) && is_numeric( $opt[ $k ] ) ) {
                return (float) $opt[ $k ];
            }
        }
        return 0.0;
    }

    /** True when any choice option carries points. */
    public static function has_points( $flat ) {
        $types = self::choice_types();
        foreach ( $flat as $f ) {
            if ( in_array( isset( $f['type'] ) ? $f['type'] : '', $types, true ) ) {
                foreach ( self::options( $f ) as $opt ) {
                    if ( is_array( $opt ) && 0.0 !== self::option_points( $opt ) ) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    /** Sum of the points of every selected option (stored, i.e. visible, fields only). */
    public static function score( $flat, $data ) {
        $types = self::choice_types();
        $score = 0.0;
        foreach ( $flat as $f ) {
            $id = (string) $f['id'];
            if ( ! array_key_exists( $id, $data ) || ! in_array( isset( $f['type'] ) ? $f['type'] : '', $types, true ) ) {
                continue;
            }
            foreach ( self::selected_options( $f, $data[ $id ] ) as $opt ) {
                $score += self::option_points( $opt );
            }
        }
        return $score;
    }
}
