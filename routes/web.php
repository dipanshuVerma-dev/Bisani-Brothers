<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/{service}', function () {
    return view('welcome');
})->whereIn('service', [
    'sales-growth',
    'survey-market-research',
    'staffing-solutions',
    'btl-atl',
    'lending-collection',
    'ev-infrastructure',
]);
