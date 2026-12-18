import { defineConfig, type Plugin, type ResolvedConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

interface NodeFsModule {
  readFileSync(filePath: string, encoding: 'utf8'): string
}

interface NodePathModule {
  resolve(...segments: string[]): string
}

interface NodeGlobalProcess {
  env?: Record<string, string | undefined>
}

function stripCommentsPreservingStrings(source: string): string {
  return source.replace(
    /'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,
    match => (match.startsWith('//') || match.startsWith('/*') ? '' : match),
  )
}

function resumePlaceholderGuard(): Plugin {
  let resolvedConfig: ResolvedConfig | null = null
  let checked = false

  return {
    name: 'resume-placeholder-guard',
    configResolved(config) {
      resolvedConfig = config
    },
    async buildStart() {
      if (checked || !resolvedConfig || resolvedConfig.command !== 'build') return
      checked = true

      const fsModuleName = 'node:fs'
      const pathModuleName = 'node:path'
      const [fs, path] = (await Promise.all([
        import(fsModuleName),
        import(pathModuleName),
      ])) as [NodeFsModule, NodePathModule]

      const profilePath = path.resolve(resolvedConfig.root, 'src/data/profile.ts')
      const source = fs.readFileSync(profilePath, 'utf8')
      const codeOnly = stripCommentsPreservingStrings(source)

      const hasPlaceholderFlag = /\bresumeIsPlaceholder\s*:\s*true\b/.test(codeOnly)
      const resumeUrlMatch = codeOnly.match(/\bresumeUrl\s*:\s*['"`]([^'"`]+)['"`]/)
      const resumeUrl = resumeUrlMatch?.[1]?.trim() ?? ''
      const pointsToYoutube = /(?:^|\/\/|\.)(?:youtube\.com|youtu\.be)(?:\/|$|\?|#)/i.test(resumeUrl)

      if (!hasPlaceholderFlag && !pointsToYoutube) return

      const reasons: string[] = []
      if (hasPlaceholderFlag) reasons.push('resumeIsPlaceholder is set to true')
      if (pointsToYoutube) reasons.push(`resumeUrl points to a placeholder YouTube link (${resumeUrl})`)

      const banner = [
        '',
        '========================================================================',
        '[RESUME PLACEHOLDER WARNING]',
        'Temporary resume configuration detected in src/data/profile.ts:',
        ...reasons.map(reason => `  - ${reason}`),
        '',
        'Before publishing to production:',
        '  1. Replace `resumeUrl` in src/data/profile.ts with your Google Drive',
        '     PDF sharing link (https://drive.google.com/file/d/FILE_ID/view?usp=sharing).',
        '  2. Set `resumeIsPlaceholder: false` in src/data/profile.ts.',
        '  3. Set REQUIRE_FINAL_RESUME=true in CI/production to fail builds if a',
        '     placeholder link is still present.',
        '========================================================================',
        '',
      ].join('\n')

      resolvedConfig.logger.warn(banner)

      const nodeEnv = (globalThis as { process?: NodeGlobalProcess }).process?.env
      if (nodeEnv?.REQUIRE_FINAL_RESUME === 'true') {
        throw new Error(
          '[RESUME PLACEHOLDER WARNING] Build blocked because REQUIRE_FINAL_RESUME=true and src/data/profile.ts still uses a placeholder resume link. Replace resumeUrl with your Google Drive PDF link and set resumeIsPlaceholder: false.',
        )
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), resumePlaceholderGuard()],
})
