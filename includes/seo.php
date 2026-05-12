<?php

function seoAudit($html, $url)
{
    libxml_use_internal_errors(true);

    $dom = new DOMDocument();

    $dom->loadHTML($html);

    $xpath = new DOMXPath($dom);

    $title = $xpath->query("//title");

    $meta = $xpath->query("//meta[@name='description']");

    $canonical = $xpath->query("//link[@rel='canonical']");

    $h1s = $xpath->query("//h1");

    $imgs = $xpath->query("//img");

    $missingAlt = 0;

    foreach($imgs as $img){

        if(!$img->getAttribute('alt')){
            $missingAlt++;
        }
    }

    return [

        'title' =>
            $title->length
            ? trim($title[0]->textContent)
            : '',

        'meta_description' =>
            $meta->length
            ? $meta[0]->getAttribute('content')
            : '',

        'canonical' =>
            $canonical->length
            ? $canonical[0]->getAttribute('href')
            : '',

        'h1_count' => $h1s->length,

        'missing_alt_tags' => $missingAlt,

        'robots_txt' =>
            urlExists($url.'/robots.txt'),

        'sitemap_xml' =>
            urlExists($url.'/sitemap.xml')

    ];
}
