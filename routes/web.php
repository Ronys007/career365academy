<?php

use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::post('/pilot-inquiries', [HomeController::class, 'storePilotInquiry'])->name('pilot-inquiries.store');
