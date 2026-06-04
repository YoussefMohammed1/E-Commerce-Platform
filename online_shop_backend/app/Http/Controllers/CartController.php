<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Product;
use App\traits\ResponceTrait;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CartController extends Controller
{
    use ResponceTrait;

    public function addToCart(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id'
        ]);

        $cartItem = Cart::where('user_id', Auth::id())
            ->where('product_id', $request->product_id)
            ->first();

        $product = Product::findOrFail($request->product_id);

        if ($product->stock < 1) {
            return $this->showResponce("Out of stock", null, 400);
        }

        if ($cartItem) {

            $cartItem->increment('quantity');
            $product->update([
                $product->stock = $product->stock - 1
            ]);
            $cartItem->refresh();
        } else {

            $cartItem = Cart::create([
                'user_id'    => Auth::id(),
                'product_id' => $request->product_id,
                'quantity'   => 1,
            ]);

            $product->update([
                $product->stock = $product->stock - 1
            ]);
        }

        $data = [
            'id'           => $cartItem->id,
            'product_id'   => $cartItem->product_id,
            'product_name' => $cartItem->product->product_name,
            'price'        => $cartItem->product->price,
            'quantity'     => $cartItem->quantity,
            'image'        => asset($cartItem->product->image),
            'stock'        => $cartItem->product->stock
        ];

        return $this->showResponce("Added Successfully", $data, 200);
    }

    public function showCart()
    {
        $cart = Cart::where('user_id', Auth::id())
            ->with('product')
            ->get()
            ->map(function ($item) {
                return [
                    'id'           => $item->id,
                    'product_id'   => $item->product_id,
                    'product_name' => $item->product->product_name,
                    'price'        => $item->product->price,
                    'quantity'     => $item->quantity,
                    'image'        => asset($item->product->image),
                    'stock'        => $item->product->stock
                ];
            });

        return $this->showResponce("Show Cart", $cart, 200);
    }

    public function editCart(Request $request, int $id)
    {

        $cart = Cart::findOrFail($id);
        $product = $cart->product;

        $oldQty = $cart->quantity;
        $newQty = $request->quantity;

        if ($newQty < 1) {
            return $this->showResponce("Quantity must be at least 1", null, 400);
        }

        $diff = $newQty - $oldQty; 

        if ($diff > 0 && $product->stock < $diff) {
            return $this->showResponce("Not enough stock", null, 400);
        }

        $cart->update(['quantity' => $newQty]);

        $product->update(['stock' => $product->stock - $diff]);
        return $this->showResponce("Quantity Updated Successfully", [
            'quantity' => $cart->quantity,
            'stock'    => $product->fresh()->stock
        ], 200);
    }

    public function removeItem(int $id)
    {
        $cart = Cart::findOrFail($id);
        $product = $cart->product;
        $product->update([
            'stock' => $product->stock + $cart->quantity
        ]);

        $cart->delete();
        return $this->showResponce("Item Remove Successfully", null, 200);
    }
}
