import { Button } from '@/components/ui/button'
import { SignUp, UserButton } from '@clerk/nextjs'

export default function Page() {
  return (
    <div className='flex items-center justify-center h-screen'>
      <SignUp />
      <Button>Subscribe</Button>
      <UserButton />
    </div>
  )
}