import { Order } from "../types/domain";
import { randomUUID } from 'crypto';

const orders: Order[] = [] // in-memory


export async function submitOrder(reqBody: any): Promise<Order> {
    
    const order: Order = {
        id: randomUUID(),
        term: reqBody.term,
        amount: reqBody.amount,
        createdAt: new Date().toISOString()
    } satisfies Order
    
    orders.push(order)
    return order
}

export async function getOrders(): Promise<Order[]> {
    return orders;
}