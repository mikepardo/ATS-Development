import { auth } from '@/auth'

export default auth((req) => {
  // Your custom middleware logic here
  // The req object has auth information attached
})

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
