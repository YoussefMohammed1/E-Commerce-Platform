<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use App\Models\Order_items;
use App\Models\Product;
use App\traits\ResponceTrait;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Stripe\Checkout\Session;
use Stripe\Stripe;

class PaymentController extends Controller
{
    use ResponceTrait;

    public function checkout(Request $request)
    {
        try {
            Stripe::setApiKey(config('services.stripe.secret'));

            $cartItems = Cart::where('user_id', Auth::id())
                ->with('product')
                ->get();

            if ($cartItems->isEmpty()) {
                return $this->showResponce("Cart Is Empty", null, 400);
            }

            $totalPrice = $cartItems->sum(fn($item) => $item->product->price * $item->quantity);

            $order = Order::create([
                'user_id'        => Auth::id(),
                'total_price'    => $totalPrice,
                'payment_status' => 'unpaid',
                'status'         => 'pending',
            ]);

            foreach ($cartItems as $item) {
                Order_items::create([
                    'order_id'   => $order->id,
                    'product_id' => $item->product_id,
                    'quantity'   => $item->quantity,
                    'price'      => $item->product->price,
                    'total'      => $item->product->price * $item->quantity,
                ]);
            }

            $lineItems = $cartItems->map(fn($item) => [
                'price_data' => [
                    'currency'     => 'egp',
                    'unit_amount'  => (int)($item->product->price * 100),
                    'product_data' => [
                        'name' => $item->product->product_name ?? 'Product',
                    ],
                ],
                'quantity' => $item->quantity,
            ])->values()->toArray();

            $stripeSession = Session::create([
                'payment_method_types' => ['card'],
                'line_items'           => $lineItems,
                'mode'                 => 'payment',
                'success_url' => env('FRONTEND_URL') . '/payment/success?session_id={CHECKOUT_SESSION_ID}',
                'cancel_url'  => env('FRONTEND_URL') . '/cart',
            ]);

            $order->update([
                'stripe_session_id' => $stripeSession->id,
            ]);

            return $this->showResponce("Checkout Created", [
                'checkout_url' => $stripeSession->url,
                'session_id'   => $stripeSession->id,
                'order_id'     => $order->id,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function success(Request $request)
    {
        Stripe::setApiKey(config('services.stripe.secret'));

        $stripeSession = Session::retrieve($request->session_id);

        if ($stripeSession->payment_status !== 'paid') {
            return $this->showResponce("Payment Failed", null, 400);
        }

        //  هات الـ"order" عن طريق الـ"stripe_session_id"
        $order = Order::where('stripe_session_id', $stripeSession->id)->first();

        if (!$order) {
            return $this->showResponce("Order Not Found", null, 404);
        }

        $order->update([
            'payment_status' => 'paid',
            'status'         => 'processing',
        ]);

        //  امسح الكارت من الـ"database" بعد الدفع
        Cart::where('user_id', $order->user_id)->delete();

        return $this->showResponce("Payment Success", $order, 200);
    }

    public function cancel()
    {
        return $this->showResponce("Payment Cancelled", null, 200);
    }
}
