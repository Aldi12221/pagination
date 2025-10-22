<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Hash;

use Illuminate\Http\Request;
use App\Models\User;

class UserController extends Controller
{
   public function index(){
    $user = User::get();
    return response()->json(['data'=>$user]);

   }
   public function show($id){
    $user = User::find($id);
    return response()->json(['data'=>$user]);
   }
   public function store(Request $request){
    $request->validate([
        'name'=>'required|string|max:255',
        'email'=>'required|email|unique:users,email',
        'password'=>'required|string|min:6'
    ]);
    $user = User::create([
        'name'=>$request->name,
        'email'=>$request->email,
        'password' => Hash::make($request->password),
    ]);
    return response()->json(['data'=>$user]);
   }
}
