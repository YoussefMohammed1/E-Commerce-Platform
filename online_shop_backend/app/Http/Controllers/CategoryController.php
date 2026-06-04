<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\traits\ResponceTrait;
use Exception;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    use ResponceTrait;

    public function index()
    {
        $all_categories = Category::withCount("product")->get();

        foreach ($all_categories as $category) {
            $category->image = asset($category->image);
        }

        if ($all_categories->count() != 0) {

            return $this->showResponce("Category Added Successfully", $all_categories, 200);
        } else {

            return $this->showResponce("There is No Category Added Yet", $all_categories, 200);
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create() {}

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {

        $request->validate([
            "category_name" => "required|string",
            "image" => "required|image|mimes:jpeg,jpg,png"
        ]);

        try {
            $image_name = time() . "_" . $request->file("image")->getClientOriginalName();
            $image = $request->file("image")->storeAs("categories", $image_name, "public");

            $category = Category::create([
                "category_name" => $request->category_name,
                "image" => asset($image)
            ]);

            return $this->showResponce("Category Added Successfully", $category, 201);
        } catch (Exception $e) {
            return $this->showResponce("Something went wrong", null, 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id)
    {
        $category = Category::findOrFail($id);
        return $this->showResponce("Category Shown Successfully", $category, 200);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Category $category)
    {
        //
    }

    public function update(Request $request, int $id)
    {
        $request->validate([
            'category_name' => 'required|string'
        ]);

        $category = Category::findOrFail($id);

        $image = $category->image;

        if ($request->hasFile('image')) {

            $image_name = time() . "_" . $request->file("image")->getClientOriginalName();
            $image = $request->file("image")->storeAs("categories", $image_name, "public");
        }


        $category->update([
            "category_name" => $request->category_name,
            "image" => asset($image)
        ]);

        return $this->showResponce("Category Updated Successfully", $category, 201);
    }

    public function show_product_of_specific_category(int $id)
    {

        $category = Category::with("product")->find($id);

        if (!$category) {
            return $this->showResponce("Category not exist", null, 404);
        }

        $products = $category->product;

        foreach ($products as $product) {
            $product->image = asset($product->image);
        }

        return $this->showResponce("Products Bring Successfully", $products, 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id)
    {
        Category::findOrFail($id)->delete();
        return $this->showResponce("Category Deleted Successfully", null, 200);
    }
}
