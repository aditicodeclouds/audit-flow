<?php

function detectForms($html)
{
    libxml_use_internal_errors(true);

    $dom = new DOMDocument();

    $dom->loadHTML($html);

    $forms = $dom->getElementsByTagName('form');

    $results = [];

    foreach($forms as $form){

        $results[] = [

            'action' =>
                $form->getAttribute('action'),

            'method' =>
                $form->getAttribute('method')

        ];
    }

    return $results;
}
