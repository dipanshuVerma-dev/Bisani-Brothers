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


Route::get('/about', function () {
    return view('app');
});
Route::get('/partner-with-us', function () {
    return view('welcome');
});

Route::get('/why-work-with-us', function () {
    return view('welcome');
});


Route::get('/contact', function () {
    return view('app');
});