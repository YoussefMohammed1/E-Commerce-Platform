<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Container\Attributes\Auth;

class RoleMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {

        $userRole = auth("api")->user()->role;
        if(!in_array($userRole, $roles)) {
            return response()->json([
                'error' => 'Unauthorized, you do not have access'
            ], 403);

        }
        return $next($request);
    }
}
