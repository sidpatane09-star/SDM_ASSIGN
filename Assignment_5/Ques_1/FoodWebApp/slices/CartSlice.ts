import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem } from '../src/types/Food';

const initialState: { cartItems: CartItem[] } = { cartItems: [] }

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCartAction: (state, action: PayloadAction<CartItem>) => {
            const index = state.cartItems.findIndex((c) => c.fid == action.payload.fid)
            if (index == -1)
                state.cartItems.push(action.payload)
            else
                state.cartItems.at(index)!.qty += 1
        },
        incrementQtyAction: (state, action: PayloadAction<number>) => {
            const index = state.cartItems.findIndex(c => c.fid == action.payload)
            state.cartItems.at(index)!.qty += 1
        },
        decrementQtyAction: (state, action: PayloadAction<number>) => {
            const index = state.cartItems.findIndex(c => c.fid == action.payload)
            if (state.cartItems.at(index)!.qty == 1)
                state.cartItems.splice(index, 1)
            else
                state.cartItems.at(index)!.qty -= 1
        },
        clearCartAction: (state) => {
            state.cartItems.length = 0
        }
    }
})

export const cartReducer = cartSlice.reducer
export const { addToCartAction, incrementQtyAction, decrementQtyAction, clearCartAction } = cartSlice.actions