<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\traits\ResponceTrait;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    use ResponceTrait;

    // Admin - كل الأوردرات
    public function index()
    {
        $orders = Order::with(['user', 'orderItems.product'])->get();
        return $this->showResponce("Orders Fetched Successfully", $orders, 200);
    }

    // User - أوردراته هو بس
    public function userOrders()
    {
        $orders = Order::with('orderItems.product')
            ->where('user_id', auth()->id())
            ->get();
        return $this->showResponce("Orders Fetched Successfully", $orders, 200);
    }


    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Order $order)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Order $order)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, int $id)
    {
        $request->validate([
            'status' => 'required|string'
        ]);

        $order = Order::findOrFail($id);
        $order->update(['status' => $request->status]);
        return $this->showResponce("Order Updated Successfully", $order, 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id)
    {
        Order::findOrFail($id)->delete();
        return $this->showResponce("Order Deleted Successfully", null, 200);
    }
}
