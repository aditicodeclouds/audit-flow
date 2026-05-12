<?php

function wooAudit($html)
{
    return [

        'woocommerce' =>
            strpos(
                $html,
                'woocommerce'
            ) !== false,

        'cart' =>
            strpos(
                $html,
                '/cart'
            ) !== false,

        'checkout' =>
            strpos(
                $html,
                '/checkout'
            ) !== false

    ];
}
