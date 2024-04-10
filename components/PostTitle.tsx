import { SoftEaseIn } from './animations/SoftEaseIn'

export default function PostTitle({ children }) {
  return (
    <SoftEaseIn>
      <h1 className="mb-12 text-center text-4xl font-bold leading-tight tracking-tighter md:text-left md:leading-none">
        {children}
      </h1>
    </SoftEaseIn>
  )
}
