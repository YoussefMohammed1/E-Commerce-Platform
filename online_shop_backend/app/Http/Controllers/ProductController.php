<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProductRequest;
use App\Models\Product;
use App\traits\ResponceTrait;
use Exception;
use Illuminate\Http\Request;

class ProductController extends Controller
{

    use ResponceTrait;
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $all_products = Product::all();

        if ($all_products->count() != 0) {

            foreach($all_products as $product) {
                $product->image = asset($product->image);
            }

            return $this->showResponce("Products Successfully Bring", $all_products, 200);
        } else {

            return $this->showResponce("No Products Exists", $all_products, 200);
        }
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
    public function store(ProductRequest $request)
    {
        try {
            $image_name = time() . "_" . $request->file("image")->getClientOriginalName();
            $image = $request->file("image")->storeAs("products", $image_name, "public");

            $product = Product::create([
                "category_id" => $request->category_id,
                "product_name" => $request->product_name,
                "price" => $request->price,
                "stock" => $request->stock,
                "image" => asset($image),
                "is_active" => $request->is_active ?? true
            ]);



            return $this->showResponce("Product Added Successfully", $product, 201);
        } catch (\Exception $e) {

            return $this->showResponce("Something went wrong", null, 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id)
    {
        $product = Product::findOrFail($id);
        return $this->showResponce("Product Showen Successfully", $product, 200);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, int $id)
    {

        try {
            $product = Product::findOrFail($id);

            $image = $product->image;

            if ($request->hasFile('image')) {

                $image_name = time() . "_" . $request->file("image")->getClientOriginalName();
                $image = $request->file("image")->storeAs("products", $image_name, "public");
            }

            $product->update([
                "category_id" => $request->category_id,
                "product_name" => $request->product_name,
                "price" => $request->price,
                "stock" => $request->stock,
                "image" => asset($image),
                "is_active" => $request->is_active ?? true
            ]);

            return $this->showResponce("Product Updated Successfully", $product, 200);
        } catch (Exception $e) {
            return $this->showResponce("Something went wrong", null, 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id)
    {
        Product::findOrFail($id)->delete();
        return $this->showResponce("Product Deleted Successfully", null, 200);
    }
}
