<?php

namespace App\Http\Middleware;

use Closure;
use Exception;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Exceptions\JWTException;
use Tymon\JWTAuth\Exceptions\TokenExpiredException;
use Tymon\JWTAuth\Exceptions\TokenInvalidException;
use Tymon\JWTAuth\Facades\JWTAuth;

class JwtMiddleware
{
    public function handle(Request $request, Closure $next)
    {
            try {
            JWTAuth::parseToken()->authenticate();
        } catch (TokenExpiredException $e) {
            return response()->json([
                'error' => 'Token expired, please login again'
            ], 401);
        } catch (TokenInvalidException $e) {
            return response()->json([
                'error' => 'Token is invalid'
            ], 401);
        } catch (JWTException $e) {
            return response()->json([
                'error' => 'Token not found'
            ], 401);
        }

        return $next($request);
    }
}
