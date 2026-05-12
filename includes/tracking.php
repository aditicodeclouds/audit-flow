<?php

function trackingAudit($html)
{
    // Extract only script contents
    $activeScripts = '';

    preg_match_all(
        '/<script\b[^>]*>(.*?)<\/script>/is',
        $html,
        $matches
    );

    if (!empty($matches[1])) {

        foreach ($matches[1] as $script) {

            // Remove HTML comments
            $script = preg_replace(
                '/<!--(.*?)-->/s',
                '',
                $script
            );

            // Remove multi-line JS comments
            $script = preg_replace(
                '/\/\*.*?\*\//s',
                '',
                $script
            );

            // Remove single-line JS comments
            $script = preg_replace(
                '/^\s*\/\/.*$/m',
                '',
                $script
            );

            $activeScripts .= $script;
        }
    }

    // GTM ID
    preg_match(
        '/GTM-[A-Z0-9]+/i',
        $activeScripts,
        $gtm_matches
    );

    // GA4 ID
    preg_match(
        '/G-[A-Z0-9]{6,}/i',
        $activeScripts,
        $ga4_matches
    );

    // Facebook Pixel ID
    preg_match(
        '/fbq\\([\'"]init[\'"]\\s*,\\s*[\'"]([0-9]+)[\'"]\\)/i',
        $activeScripts,
        $fb_matches
    );

    // Hotjar ID
    preg_match(
        '/hjid\s*:\s*([0-9]+)/i',
        $activeScripts,
        $hotjar_matches
    );

    // Microsoft Clarity ID
    preg_match(
        '/clarity\\.ms\\/tag\\/([a-z0-9]+)/i',
        $activeScripts,
        $clarity_matches
    );

    return [

        'gtm' => [
            'installed' =>
                strpos(
                    $activeScripts,
                    'googletagmanager.com'
                ) !== false,

            'id' =>
                $gtm_matches[0] ?? null
        ],

        'ga4' => [
            'installed' =>
                strpos(
                    $activeScripts,
                    'gtag('
                ) !== false,

            'id' =>
                $ga4_matches[0] ?? null
        ],

        'facebook_pixel' => [
            'installed' =>
                strpos(
                    $activeScripts,
                    'connect.facebook.net'
                ) !== false,

            'id' =>
                $fb_matches[1] ?? null
        ],

        'hotjar' => [
            'installed' =>
                strpos(
                    $activeScripts,
                    'hotjar'
                ) !== false,

            'id' =>
                $hotjar_matches[1] ?? null
        ],

        'clarity' => [
            'installed' =>
                strpos(
                    $activeScripts,
                    'clarity.ms'
                ) !== false,

            'id' =>
                $clarity_matches[1] ?? null
        ]

    ];
}