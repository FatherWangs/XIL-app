export type AiProvider = 'OpenAI' | 'Claude' | 'Gemini'

export interface ProviderOption {
  id: AiProvider
  label: string
  description: string
  keyUrl: string
}

export const providerOptions: ProviderOption[] = [
  {
    id: 'OpenAI',
    label: 'OpenAI',
    description: 'Use GPT models you already know.',
    keyUrl: 'https://platform.openai.com/api-keys',
  },
  {
    id: 'Claude',
    label: 'Claude',
    description: 'Anthropic models, often praised for creative writing support.',
    keyUrl: 'https://console.anthropic.com/settings/keys',
  },
  {
    id: 'Gemini',
    label: 'Gemini',
    description: 'Google Gemini models.',
    keyUrl: 'https://aistudio.google.com/app/apikey',
  },
]
