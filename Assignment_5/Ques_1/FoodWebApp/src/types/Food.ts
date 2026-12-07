export interface Food {
    fid: number
    name: string
    description: string
    price: number
    image: string
}

export interface CartItem extends Food {
    qty: number
}