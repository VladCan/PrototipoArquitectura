import { Hono } from "hono";

const  authrouter = new Hono
authrouter.post('/login')
authrouter.post('/register')
authrouter.post('/logout')
authrouter.get('/protected')

export default authrouter;