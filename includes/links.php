<?php

function brokenLinks($html)
{
    libxml_use_internal_errors(true);

    $dom = new DOMDocument();

    $dom->loadHTML($html);

    $links = $dom->getElementsByTagName('a');

    $results = [];

    foreach($links as $link){

        $href = $link->getAttribute('href');

        if(!$href){
            continue;
        }

        if(!str_starts_with($href, 'http')){
            continue;
        }

        $status = getStatusCode($href);

        if($status >= 400){

            $results[] = [

                'url' => $href,

                'status' => $status

            ];
        }
    }

    return $results;
}
