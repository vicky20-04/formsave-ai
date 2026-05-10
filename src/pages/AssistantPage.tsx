import {
  Avatar,
  Box,
  Card,
  Chip,
  CircularProgress,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/esm/ArrowForward';
import AutoAwesomeIcon from '@mui/icons-material/esm/AutoAwesome';
import BackspaceIcon from '@mui/icons-material/esm/Backspace';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { requestOpenRouter } from '../api/openrouter';
import { useAppContext } from '../context/AppContext';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};

const quickPrompts = [
  'What can I make from tomatoes?',
  'Best profit from mangoes?',
  'How to store overripe bananas?',
  'Convert damaged veggies to compost?',
  'Step-by-step juice making process',
];

const systemPrompt = `You are FoodSave AI, an expert food waste reduction advisor for Indian farmers and vendors.
Keep all rupee amounts in INR.
Respond in plain text only.
Do not use markdown, hashtags, tables, or code formatting.
Use short section titles and simple numbered or line-by-line formatting only.
Be practical, specific to Indian markets, and easy to follow.`;

function fallbackAnswer(question: string): string {
  return `Processing Options
Tomato pulp for local restaurants
Spiced chutney for kirana stores
Solar-dried flakes for wholesalers

Best Profit Method
Split the stock: sell the best lot fresh and process the softer pieces into value-added products.

Storage Tips
Fresh sorted produce: 2-4 days in ventilated crates
Pulp: 24-48 hours refrigerated
Dried product: 2-3 months in sealed pouches

Safety and Hygiene Notes
Wash, trim damaged spots, and sanitize cutting tools.
Keep processed stock in food-grade containers only.

Step-by-step Process
1. Sort by quality and remove spoiled pieces.
2. Sell grade-A produce to nearby buyers first.
3. Process the rest into a shelf-stable product.
4. Label with production date before sale.

Based on your question: "${question}"`;
}

function cleanAssistantText(text: string): string {
  return text
    .replace(/\r/g, '')
    .replace(/^\s{0,3}#{1,6}\s*/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^\s*[-*]\s+/gm, '- ')
    .replace(/^\|(.+)\|$/gm, '$1')
    .replace(/^[ \t]*\|?[ \t]*:?-{3,}:?[ \t]*(\|[ \t]*:?-{3,}:?[ \t]*)*\|?[ \t]*$/gm, '')
    .replace(/\s+\|\s+/g, ' - ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function getTimeLabel(): string {
  return new Date().toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function AssistantPage() {
  const { showSnackbar } = useAppContext();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const isEmpty = useMemo(() => messages.length === 0, [messages.length]);

  const sendMessage = async (preset?: string) => {
    const prompt = (preset ?? input).trim();

    if (!prompt || loading) {
      return;
    }

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: 'user', content: prompt, timestamp: getTimeLabel() },
    ];

    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      let reply: string;

      try {
        const combinedPrompt = nextMessages
          .map((message) => `${message.role.toUpperCase()}: ${message.content}`)
          .join('\n\n');

        reply = cleanAssistantText(await requestOpenRouter(systemPrompt, combinedPrompt));
      } catch {
        reply = fallbackAnswer(prompt);
      }

      setMessages([
        ...nextMessages,
        { role: 'assistant', content: reply, timestamp: getTimeLabel() },
      ]);
    } catch {
      showSnackbar('error', 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
        width: '100%',
        overflowX: 'hidden',
        height: { xs: 'calc(100vh - 120px)', md: 'calc(100vh - 64px)' },
      }}
    >
      <Box sx={{ bgcolor: '#1B4332', px: 3, py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
          <Avatar sx={{ bgcolor: '#40916C' }}>
            <AutoAwesomeIcon sx={{ color: '#D8F3DC' }} />
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="h6" sx={{ color: '#D8F3DC' }}>
              FoodSave Assistant
            </Typography>
            <Typography variant="body2" sx={{ color: '#74C69D' }}>
              Ask me anything about food waste
            </Typography>
          </Box>
        </Stack>
        <IconButton onClick={() => setMessages([])}>
          <BackspaceIcon sx={{ color: '#74C69D' }} />
        </IconButton>
      </Box>

      <Box sx={{ flex: 1, minWidth: 0, overflowY: 'auto', overflowX: 'hidden', px: { xs: 2, md: 3 }, py: 2, bgcolor: '#F5F0EB' }}>
        {messages.map((message, index) => {
          const isUser = message.role === 'user';

          return (
            <Box key={`${message.timestamp}-${index}`} sx={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', mb: 2, minWidth: 0 }}>
              {!isUser && (
                <Avatar sx={{ width: 28, height: 28, bgcolor: '#D8F3DC', mr: 1, mt: 0.5 }}>
                  <AutoAwesomeIcon sx={{ color: '#40916C', fontSize: 18 }} />
                </Avatar>
              )}
              <Box sx={{ maxWidth: isUser ? '75%' : '80%', minWidth: 0 }}>
                <Card
                  elevation={0}
                  sx={{
                    px: 2,
                    py: 1.25,
                    color: isUser ? '#FFFFFF' : 'text.primary',
                    bgcolor: isUser ? '#40916C' : '#FFFFFF',
                    border: isUser ? 'none' : '1px solid #E7E0D8',
                    borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                    whiteSpace: 'pre-wrap',
                    overflowWrap: 'anywhere',
                  }}
                >
                  <Typography variant="body2">{message.content}</Typography>
                </Card>
                <Typography variant="caption" sx={{ color: '#78716C', mt: 0.5, px: 1 }}>
                  {message.timestamp}
                </Typography>
              </Box>
            </Box>
          );
        })}

        {loading && (
          <Box sx={{ display: 'inline-flex', gap: 0.75, px: 2, py: 1.5, bgcolor: '#FFFFFF', border: '1px solid #E7E0D8', borderRadius: '18px 18px 18px 4px' }}>
            <CircularProgress size={18} />
            <Typography variant="body2" color="text.secondary">
              Thinking...
            </Typography>
          </Box>
        )}
        <Box ref={bottomRef} />
      </Box>

      <Box sx={{ bgcolor: '#FFFFFF', borderTop: '1px solid #E7E0D8', px: 2, py: 1.5, overflowX: 'hidden' }}>
        {isEmpty && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, py: 1, px: 1 }}>
            {quickPrompts.map((prompt) => (
              <Chip
                key={prompt}
                label={prompt}
                variant="outlined"
                color="primary"
                onClick={() => sendMessage(prompt)}
                sx={{
                  maxWidth: '100%',
                  height: 'auto',
                  '& .MuiChip-label': {
                    display: 'block',
                    whiteSpace: 'normal',
                    py: 0.75,
                  },
                }}
              />
            ))}
          </Box>
        )}
        <TextField
          fullWidth
          multiline
          maxRows={4}
          placeholder="Ask anything about your food waste..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              void sendMessage();
            }
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => {
                    void sendMessage();
                  }}
                  disabled={loading}
                  sx={{ bgcolor: '#40916C', color: '#FFFFFF', '&:hover': { bgcolor: '#2D6A4F' } }}
                >
                  {loading ? <CircularProgress size={20} sx={{ color: '#FFFFFF' }} /> : <ArrowForwardIcon />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Box>
    </Box>
  );
}
