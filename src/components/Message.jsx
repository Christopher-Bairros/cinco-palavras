export default function Message({ title, children, role }) {
  return (
    <div role={role} className="flex grow flex-col justify-center bg-amarelo px-5 py-12 md:px-10">
      <p className="max-w-[16ch] text-4xl leading-tight font-semibold tracking-tight md:text-6xl">{title}</p>
      <p className="mt-4 max-w-[45ch] text-xl leading-snug">{children}</p>
    </div>
  )
}
