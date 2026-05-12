<?php

header('Content-Type: application/json');

require_once 'includes/helpers.php';
require_once 'includes/seo.php';
require_once 'includes/tracking.php';
require_once 'includes/links.php';
require_once 'includes/forms.php';
require_once 'includes/woo.php';
require_once 'includes/performance.php';

$url = $_POST['url'] ?? '';

if(!$url){
    die(json_encode([
        'error' => 'URL missing'
    ]));
}

$html = getHTML($url);

$report = [

    'seo' => seoAudit($html, $url),

    'tracking' => trackingAudit($html),

    'broken_links' => brokenLinks($html),

    'forms' => detectForms($html),

    'woocommerce' => wooAudit($html),

    'performance' => performanceAudit($html)

];

echo json_encode($report);
