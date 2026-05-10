import { OpenRouter } from '@openrouter/sdk';

function getEnv(name: string, fallback = ''): string {
  return (import.meta.env[name] as string | undefined) ?? fallback;
}

function createOpenRouterClient() {
  const apiKey = getEnv('VITE_OPENROUTER_API_KEY');

  if (!apiKey) {
    throw new Error('OpenRouter API key is missing.');
  }

  return new OpenRouter({
    apiKey,
  });
}

export const openrouter = createOpenRouterClient();

function extractTextContent(content: unknown): string {
  if (typeof content === 'string') {
    return content.trim();
  }

  if (Array.isArray(content)) {
    const text = content
      .map((item) => {
        if (typeof item === 'string') {
          return item;
        }

        if (item && typeof item === 'object' && 'text' in item && typeof item.text === 'string') {
          return item.text;
        }

        return '';
      })
      .filter(Boolean)
      .join('\n')
      .trim();

    if (text) {
      return text;
    }
  }

  return '';
}

export async function requestOpenRouter(
  systemPrompt: string,
  userPrompt: string,
): Promise<string> {
  const model = getEnv('VITE_OPENROUTER_MODEL', 'minimax/minimax-m2.5:free');

  const stream = await openrouter.chat.send({
    chatRequest: {
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      stream: true,
    },
  });

  let response = '';
  let reasoningTokens: number | undefined;

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;

    if (content) {
      response += content;
    }

    if (chunk.usage?.completionTokensDetails?.reasoningTokens !== undefined) {
      reasoningTokens = chunk.usage.completionTokensDetails.reasoningTokens ?? undefined;
    }
  }

  const content = extractTextContent(response);

  if (!content) {
    throw new Error('OpenRouter returned an empty response.');
  }

  if (reasoningTokens !== undefined) {
    console.info('OpenRouter reasoning tokens:', reasoningTokens);
  }

  return content;
}

export async function generateOpenRouterImages(prompt: string): Promise<string[]> {
  const result = await openrouter.chat.send({
    chatRequest: {
      model: getEnv('VITE_OPENROUTER_IMAGE_MODEL', 'recraft/recraft-v4-pro'),
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      modalities: ['image'],
    },
  });

  const message = result.choices[0]?.message;
  const imageUrls = message?.images?.map((image) => image.imageUrl.url).filter(Boolean) ?? [];

  if (imageUrls.length === 0) {
    throw new Error('OpenRouter did not return any generated images.');
  }

  return imageUrls;
}
