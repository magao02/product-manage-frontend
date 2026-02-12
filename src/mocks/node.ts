import { setupServer } from "msw/node";
import { productsHandlers } from "./handlers/products";


export const server =  setupServer(...productsHandlers)