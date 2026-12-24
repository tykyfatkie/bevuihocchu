import type { Forms, Letter } from '../../lib/content.ts'
export interface StepProps { letter: Letter; forms: Forms; done: () => void }
