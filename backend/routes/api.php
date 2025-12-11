<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\TeacherController;
use App\Http\Controllers\GuardianController;
use App\Http\Controllers\CashierController;
use App\Http\Controllers\ExamofficerController;
use App\Http\Controllers\SubjectController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});


Route::prefix('admin')->group(function () {
    Route::post('/register', [AdminController::class, 'register_admin']);
    Route::post('/login', [AdminController::class, 'login']);
});


Route::prefix('student')->group(function () {
    Route::post('/register', [StudentController::class, 'register_student']);
    Route::post('/login', [StudentController::class, 'login']);
    Route::get('/', [StudentController::class, 'index']);
    Route::get('/{id}', [StudentController::class, 'show']);
    Route::put('/{id}', [StudentController::class, 'update']);
    Route::delete('/{id}', [StudentController::class, 'destroy']);
});


Route::prefix('teacher')->group(function () {
    Route::post('/register', [TeacherController::class, 'register_teacher']);
    Route::post('/login', [TeacherController::class, 'login']);
});


Route::prefix('guardian')->group(function () {
    Route::post('/register', [GuardianController::class, 'register_guardian']);
    Route::post('/login', [GuardianController::class, 'login']);
});


Route::prefix('cashier')->group(function () {
    Route::post('/register', [CashierController::class, 'register_cashier']);
    Route::post('/login', [CashierController::class, 'login']);
});


Route::prefix('examofficer')->group(function () {
    Route::post('/register', [ExamofficerController::class, 'register_examofficer']);
    Route::post('/login', [ExamofficerController::class, 'login']);
});


Route::prefix('subjects')->group(function () {
    Route::get('/', [SubjectController::class, 'index']);
    Route::post('/', [SubjectController::class, 'store']);
    Route::get('/{id}', [SubjectController::class, 'show']);
    Route::put('/{id}', [SubjectController::class, 'update']);
    Route::delete('/{id}', [SubjectController::class, 'destroy']);
});




