import { z } from 'zod'

// The site's security policy blocks `eval`, so Zod should not try it. This has to run before any schema is made.
z.config({ jitless: true })

export { z }
