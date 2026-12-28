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

Route::get('/careers', function () {
    return view('welcome');
});
Route::get('/faqs', function () {
    return view('welcome');
});

Route::get('/blog', function () {
    return view('welcome');
});

Route::get('/industriesPage', function () {
    return view('welcome');
});

Route::get('/industries/{slug}', function ($slug) {
    return view('app');
});

Route::get('/case-studies/{slug}', function () {
    return view('welcome');
});

Route::get('/case-studies', function () {
    return view('welcome');
});
Route::get('/privacy', function () {
    return view('welcome');
});

Route::get('/terms', function () {
    return view('app');
});