<?php

function performanceAudit($html)
{
    preg_match_all(
        '/<img/i',
        $html,
        $images
    );

    preg_match_all(
        '/<script/i',
        $html,
        $scripts
    );

    preg_match_all(
        '/<link/i',
        $html,
        $css
    );

    return [

        'page_size_kb' =>

            round(
                strlen($html) / 1024,
                2
            ),

        'image_count' =>
            count($images[0]),

        'script_count' =>
            count($scripts[0]),

        'css_count' =>
            count($css[0])

    ];
}
