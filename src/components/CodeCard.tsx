import type { Profile } from '../types'

const STACK = ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker']

/** Tarjeta decorativa estilo editor, generada desde los datos (plan 001: decisión 4). */
export function CodeCard({ profile }: { profile: Profile }) {
  const stack = STACK.filter((s) => profile.skills.some((sk) => sk.name.includes(s)))

  const str = (s: string) => <span className="text-accent-soft">"{s}"</span>
  const key = (k: string) => <span className="text-sky-300/90">{k}</span>
  const kw = (k: string) => <span className="text-violet-300/90">{k}</span>

  return (
    <div className="card w-full max-w-md overflow-hidden shadow-2xl shadow-black/40" aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-xs text-muted">Developer.java</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-ink/90 sm:text-sm">
        <span className="text-muted">@Component</span>
        {'\n'}
        {kw('public class')} <span className="text-white">Developer</span> {'{'}
        {'\n  '}
        {kw('String')} {key('name')} = {str(profile.name)};{'\n  '}
        {kw('String')} {key('role')} = {str(profile.roles[0])};{'\n  '}
        {kw('String')} {key('city')} = {str(profile.location.split(',')[0])};{'\n  '}
        {kw('List')}&lt;{kw('String')}&gt; {key('stack')} = List.of({'\n'}
        {stack.map((s, i) => (
          <span key={s}>
            {'    '}
            {str(s)}
            {i < stack.length - 1 ? ',' : ''}
            {'\n'}
          </span>
        ))}
        {'  '});{'\n  '}
        {kw('boolean')} {key('openToWork')} = <span className="text-amber-300/90">true</span>;{'\n'}
        {'}'}
      </pre>
    </div>
  )
}
