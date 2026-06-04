<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\OrderItemsController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json(['message' => 'Hello world!']);
});

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('jwt')->group(function () {
    Route::get('/user', [AuthController::class, 'getUser']);
    Route::put('/user', [AuthController::class, 'updateUser']);
    Route::post('/logout', [AuthController::class, 'logout']);
});

Route::middleware(['jwt', 'admin'])->group(function () {
    Route::get('/users', [AuthController::class, 'allUsers']);
    Route::get('/user/{id}', [AuthController::class, 'specificUser']);
});

Route::controller(CategoryController::class)->group(function () {
    Route::get('/categories', "index");
    Route::get("/categories/{id}", "show");
    Route::get("/categories/{id}/products", "show_product_of_specific_category");


    Route::middleware(["jwt", "admin"])->group(function () {
        Route::post('/categories', 'store');

        Route::patch('/categories/{id}', 'update');

        Route::delete('/categories/{id}', 'destroy');
    });
});

Route::controller(ProductController::class)->group(function () {
    Route::get('/products', "index");
    Route::get("/products/{id}", "show");


    Route::middleware(["jwt", "admin"])->group(function () {
        Route::post('/products', 'store');

        Route::patch('/products/{id}', 'update');

        Route::delete('/products/{id}', 'destroy');
    });
});



// User
Route::middleware(['jwt'])->group(function () {
    Route::get('/orders/my', [OrderController::class, 'userOrders']);
});

// Admin
Route::middleware(["jwt", "admin"])->group(function () {
    Route::get('/orders', [OrderController::class, 'index']);
    Route::put('/orders/{id}', [OrderController::class, 'update']);
    Route::delete('/orders/{id}', [OrderController::class, 'destroy']);
});


// Route::controller(OrderItemsController::class)->group(function () {

//     Route::get('/orders/{order_id}/items', 'index');

//     Route::get('/orders/{order_id}/items/{id}', 'show');
// });



Route::controller(PaymentController::class)->group(function () {
    Route::get('/payment/success', 'success')->name('payment.success');
    Route::get('/payment/cancel', 'cancel')->name('payment.cancel');


    Route::middleware("jwt")->group(function () {

        Route::post('/checkout', 'checkout');
    });
});

Route::middleware("jwt")->controller(CartController::class)->group(function () {

    Route::post('/cart/add', 'addToCart');
    Route::get('/cart', 'showCart');
    Route::put('/cart/{id}', 'editCart');
    Route::delete('/cart/{id}', 'removeItem');

});
