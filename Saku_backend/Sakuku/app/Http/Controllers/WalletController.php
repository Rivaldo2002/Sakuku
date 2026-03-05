<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Transaction;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use SebastianBergmann\Timer\Duration;
use Symfony\Component\VarDumper\Caster\TraceStub;

class WalletController extends Controller
{
    //
    public function getWallet(request $request)
    {
        $wallet = $request->user()->wallet;

        return response()->json([
            'status' => 'successs',
            'data' => [
                'balance' => $wallet->balance
            ]
        ], 200);
    }

    public function topup(Request $request)
    {
        $request->validate([
            'amount' => 'required|integer|min:1',
        ], [
            'amount.required' => 'Nominal tidak boleh kosong',
            'amount.integer' => 'Nominal harus berupa angka dan bilangan bulat',
            'amount.min' => 'Topup tidak boleh angka negatif atau nol',
        ]);

        $wallet = $request->user()->wallet;

        DB::beginTransaction();
        try {
            $wallet->balance += $request->amount;
            $wallet->save();

            $transaction = Transaction::create([
                'wallet_id' => $wallet->id,
                'type' => 'deposit',
                'amount' => $request->amount,
                'reference_id' => 'TOPUP-' . Str::uuid(),
                'description' => 'Top up Saldo'
            ]);

            DB::commit();
            return response()->json([
                'status' => 'success',
                'message' => 'Top up berhasil',
                'data' => $wallet
            ], 200);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['status' => 'error', 'message' => 'Gagal: ' . $e->getMessage()], 500);
        }
    }

    public function transfer(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
            'amount' => 'required|integer|min:1',
        ], [
            'amount.required' => 'Nominal tidak boleh kosong.',
            'amount.integer' => 'Nomial harus berupa angka dan bilangan bulat.',
            'amount.min' => 'Nominal transfer tidak boleh negatif.',
            'email.exists' => 'Email penerima tidak ditemukan.'

        ]);

        $sender = $request->user();
        $receiver = User::where('email', $request->email)->first();

        if ($sender->id === $receiver->id) {
            return response()->json(['status' => 'error', 'message' => 'Tidak bisa transfer ke diri sendiri.'], 400);
        }

        if ($sender->wallet->balance < $request->amount) {
            return response()->json(['status' => 'error', 'message' => 'Nominal melebihi batas saldo transaksi.'], 400);
        }

        DB::beginTransaction();
        try {
            $sender->wallet->balance -= $request->amount;
            $sender->wallet->save();

            $receiver->wallet->balance += $request->amount;
            $receiver->wallet->save();

            $refId = 'TRF-' . Str::uuid();

            Transaction::create([
                'wallet_id' => $sender->wallet->id,
                'type' => 'transfer',
                'amount' => -$request->amount,
                'reference_id' => $refId . '-OUT',
                'description' => 'Transfer ke ' . $receiver->email
            ]);

            Transaction::create([
                'wallet_id' => $receiver->wallet->id,
                'type' => 'transfer',
                'amount' => $request->amount,
                'reference_id' => $refId . '-IN',
                'description' => 'Menerima transfer dari ' . $sender->email
            ]);

            DB::commit();
            return response()->json([
                'status' => 'success',
                'message' => 'Transfer berhasil',
                'data' => ['sisa_saldo' => $sender->wallet->balance]
            ], 200);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['status' => 'error', 'message' => 'Transfer gagal diproses'], 500);
        }
    }

    public function transactions(Request $request)
    {
        $transactions = $request->user()->wallet->transactions()->latest()->get();

        return response()->json([
            'status' => 'success',
            'data' => $transactions
        ], 200);
    }
}
