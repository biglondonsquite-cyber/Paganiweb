export function CopyrightBar({ darkChrome = false }: { darkChrome?: boolean }) {
  return (
    <p
      className={`pointer-events-none fixed bottom-7 left-6 z-20 hidden text-[15px] transition-colors duration-300 md:block lg:left-9 ${
        darkChrome ? 'text-black/60' : 'text-white/65'
      }`}
    >
      {'© 2026 Pagani S.P.A. - rights reserved - P.IVA 02054560368 - '}
      <a
        href="#"
        className={`pointer-events-auto transition-colors ${darkChrome ? 'hover:text-black' : 'hover:text-white'}`}
      >
        credits
      </a>
    </p>
  )
}
