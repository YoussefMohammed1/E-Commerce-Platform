<?php

namespace App\traits;

trait ResponceTrait
{

    public function showResponce($message, $data, $status_code = 200)
    {
        return response()->json([
            "message" => $message,
            "data" => $data
        ], $status_code);
    }
}
