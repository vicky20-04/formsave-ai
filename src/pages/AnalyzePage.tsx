import {
  Alert,
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  LinearProgress,
  List,
  ListItem,
  MenuItem,
  Select,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/esm/AccessTime';
import HealthAndSafetyIcon from '@mui/icons-material/esm/HealthAndSafety';
import CurrencyRupeeIcon from '@mui/icons-material/esm/CurrencyRupee';
import { useMemo, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { requestOpenRouter } from '../api/openrouter';
import { useAppContext, type AnalysisResult } from '../context/AppContext';

type FormState = {
  foodName: string;
  category: string;
  quantity: string;
  condition: 'Fresh' | 'Medium' | 'Overripe' | 'Damaged';
  shelfLife: string;
};

const categories = ['Fruit', 'Vegetable', 'Grain', 'Dairy', 'Bio Waste', 'Food Waste'];

const productOptions: Record<string, Record<FormState['condition'], string[]>> = {
  mango: {
    Fresh: ['sorting', 'bulk sale', 'pulp'],
    Medium: ['juice', 'pulp', 'aam papad'],
    Overripe: ['jam', 'mango leather', 'vinegar'],
    Damaged: ['compost', 'cattle feed'],
  },
  banana: {
    Fresh: ['sorting', 'bulk sale', 'banana chips'],
    Medium: ['banana puree', 'banana chips', 'banana flour'],
    Overripe: ['banana puree', 'banana halwa base', 'banana flour'],
    Damaged: ['compost', 'cattle feed'],
  },
  tomato: {
    Fresh: ['sorting', 'bulk sale', 'puree'],
    Medium: ['puree', 'sauce base', 'pickle'],
    Overripe: ['ketchup base', 'puree', 'dehydrated powder'],
    Damaged: ['compost', 'cattle feed'],
  },
  orange: {
    Fresh: ['sorting', 'juice', 'peeled packs'],
    Medium: ['juice', 'marmalade', 'candied peel'],
    Overripe: ['marmalade', 'vinegar', 'candied peel'],
    Damaged: ['compost', 'cattle feed'],
  },
};

const defaultByCategory: Record<string, Record<FormState['condition'], string[]>> = {
  Fruit: {
    Fresh: ['sorting', 'bulk sale', 'juice'],
    Medium: ['juice', 'jam', 'pulp'],
    Overripe: ['jam', 'vinegar', 'dried slices'],
    Damaged: ['compost', 'cattle feed'],
  },
  Vegetable: {
    Fresh: ['sorting', 'bulk sale', 'pickle'],
    Medium: ['pickle', 'puree', 'dehydrated mix'],
    Overripe: ['puree', 'dehydrated powder', 'compost'],
    Damaged: ['compost', 'cattle feed'],
  },
  Grain: {
    Fresh: ['sorting', 'bulk sale', 'powder'],
    Medium: ['powder', 'bulk sale', 'cattle feed'],
    Overripe: ['powder', 'compost', 'cattle feed'],
    Damaged: ['compost', 'cattle feed'],
  },
  Dairy: {
    Fresh: ['sorting', 'curd', 'paneer'],
    Medium: ['paneer', 'khoa base', 'flavored milk base'],
    Overripe: ['ghee', 'whey drink', 'compost'],
    Damaged: ['compost', 'biogas slurry'],
  },
  'Bio Waste': {
    Fresh: ['compost', 'vermicompost', 'mulch'],
    Medium: ['vermicompost', 'biogas slurry', 'mulch'],
    Overripe: ['biogas slurry', 'compost', 'briquettes'],
    Damaged: ['biogas slurry', 'compost'],
  },
  'Food Waste': {
    Fresh: ['sorting', 'meal kits', 'bulk sale'],
    Medium: ['breadcrumbs', 'soup base', 'animal feed blend'],
    Overripe: ['animal feed blend', 'compost', 'biogas slurry'],
    Damaged: ['biogas slurry', 'compost'],
  },
};

const initialState: FormState = {
  foodName: '',
  category: '',
  quantity: '',
  condition: 'Fresh',
  shelfLife: '',
};

function normalizeName(value: string) {
  return value.trim().toLowerCase();
}

function getProcessingOptions(form: FormState): string[] {
  const specific = productOptions[normalizeName(form.foodName)];
  if (specific) {
    return specific[form.condition];
  }

  return defaultByCategory[form.category]?.[form.condition] ?? ['sorting', 'bulk sale', 'compost'];
}

function buildFallbackResult(form: FormState): AnalysisResult {
  const processingOptions = getProcessingOptions(form);
  const quantity = Number(form.quantity || 1);
  const directSale = form.condition === 'Fresh' || form.condition === 'Medium';
  const urgencyLevel =
    form.condition === 'Damaged'
      ? 'critical'
      : form.condition === 'Overripe' || form.shelfLife === '1 day'
        ? 'high'
        : 'medium';

  const recommendedSteps =
    form.condition === 'Fresh'
      ? [
          `Sort and grade the ${form.foodName || 'stock'} immediately for fresh-market sale.`,
          'Sell the highest-quality lot to local shops, canteens, or mandis first.',
          'Keep only the slower-moving quantity aside for light processing.',
        ]
      : form.condition === 'Medium'
        ? [
            `Separate the ${form.foodName || 'stock'} into direct-sale and processing batches.`,
            `Process the softer pieces into ${processingOptions[0]} or ${processingOptions[1]}.`,
            'Package and move the value-added stock within the same day.',
          ]
        : form.condition === 'Overripe'
          ? [
              `Move the ${form.foodName || 'stock'} fully out of fresh-sale stock.`,
              `Convert the usable portion into ${processingOptions[0]} or ${processingOptions[1]} immediately.`,
              'Discard unsafe material and seal processed stock in clean containers.',
            ]
          : [
              `Inspect the ${form.foodName || 'stock'} carefully and remove unsafe material first.`,
              'Send usable residue only to compost or safe feed channels.',
              'Clean the work area and isolate any spoiled waste from saleable stock.',
            ];

  return {
    directSale,
    directSaleNote: directSale
      ? 'Suitable for direct retail if graded quickly and moved through nearby buyers.'
      : 'Fresh sale is not recommended. Focus on safer conversion or recovery channels.',
    processingOptions,
    urgencyLevel,
    estimatedValue: {
      min: Math.max(1200, quantity * 180),
      max: Math.max(3400, quantity * 420),
      currency: 'INR',
    },
    recommendedSteps,
    safetyNotes:
      form.condition === 'Damaged'
        ? 'Check carefully for spoilage or contamination. Do not route unsafe stock into human food processing.'
        : 'Ensure clean processing surfaces, food-grade containers, and separate spoiled material immediately.',
    aiAnalysis: {
      overview: `${form.foodName || 'This stock'} is currently in ${form.condition.toLowerCase()} condition with ${form.quantity || 'the available'} kg available.`,
      actionWindow:
        form.shelfLife === '1 day'
          ? 'Move this batch within the same day for the best recovery value.'
          : 'Act quickly to preserve value and avoid extra holding loss.',
      bestChannel: directSale
        ? 'Prioritize nearby retail, hotel, supermarket, or bulk buyers that can absorb stock quickly.'
        : `Lead with ${processingOptions[0]} and target buyers who can take processed or lower-grade stock.`,
      profitFocus: `The strongest value recovery will come from matching the current condition to ${processingOptions[0]} while avoiding extra holding time.`,
      liveReport: `${form.foodName || 'This stock'} falls under ${form.category || 'the selected category'} with ${form.quantity || 'the available quantity'} kg in ${form.condition.toLowerCase()} condition.\n\nBest recovery path:\n${directSale ? 'Start with quick grading and sell the best portion immediately.' : 'Skip slow fresh-sale attempts and move straight into processing.'}\n\nSuggested options:\n${processingOptions.join(', ')}.`,
    },
  };
}

function sanitizeJson(text: string): string {
  return text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();
}

function ResultCard({
  result,
  onGetMoreInformation,
}: {
  result: AnalysisResult;
  onGetMoreInformation: () => void;
}) {
  const urgencyColor =
    result.urgencyLevel === 'critical'
      ? 'error'
      : result.urgencyLevel === 'high'
        ? 'warning'
        : 'success';

  const progressValue =
    result.urgencyLevel === 'critical' ? 100 : result.urgencyLevel === 'high' ? 75 : 50;

  return (
    <Card elevation={0} sx={{ p: { xs: 2, md: 3 }, borderRadius: 4, border: '1px solid #E7E0D8' }}>
      <Stack spacing={2.5}>
        <Box>
          <Typography variant="h4" sx={{ mb: 1 }}>Analysis Result</Typography>
          <Chip color={urgencyColor} label={`Urgency: ${result.urgencyLevel}`} />
        </Box>

        <Box>
          <Typography variant="h6" sx={{ mb: 1 }}>1. Live AI Report</Typography>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', color: 'text.secondary' }}>
            {result.aiAnalysis.liveReport}
          </Typography>
        </Box>

        <Divider />

        <Box>
          <Typography variant="h6" sx={{ mb: 1 }}>2. Processing Options</Typography>
          <Stack spacing={1}>
            {result.processingOptions.map((option) => (
              <Chip key={option} label={option} sx={{ width: 'fit-content', textTransform: 'capitalize' }} />
            ))}
          </Stack>
        </Box>

        <Divider />

        <Box>
          <Typography variant="h6" sx={{ mb: 1 }}>3. Step-by-Step Action Plan</Typography>
          <List component="ol" sx={{ pl: 3, m: 0 }}>
            {result.recommendedSteps.map((step) => (
              <ListItem key={step} component="li" sx={{ display: 'list-item', py: 0.5, pl: 0 }}>
                <Typography variant="body1">{step}</Typography>
              </ListItem>
            ))}
          </List>
        </Box>

        <Divider />

        <Box>
          <Typography variant="h6" sx={{ mb: 1 }}>4. Value Summary</Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <CurrencyRupeeIcon color="success" />
            <Typography variant="body1">
              Expected return range: Rs {result.estimatedValue.min} - Rs {result.estimatedValue.max}
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary">
            Based on current Indian market rates and the likely processing path.
          </Typography>
        </Box>

        <Divider />

        <Box>
          <Typography variant="h6" sx={{ mb: 1 }}>5. Safety and Hygiene Notes</Typography>
          <Alert severity="info" icon={<HealthAndSafetyIcon />}>
            {result.safetyNotes}
          </Alert>
        </Box>

        <Divider />

        <Box>
          <Typography variant="h6" sx={{ mb: 1 }}>6. Urgency Snapshot</Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <AccessTimeIcon color="warning" />
            <Typography variant="body2" color="text.secondary">
              {result.aiAnalysis.actionWindow}
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            color={urgencyColor}
            value={progressValue}
            sx={{ height: 10, borderRadius: 999 }}
          />
        </Box>

        <Divider />

        <Box>
          <Typography variant="h6" sx={{ mb: 1 }}>7. Get More Information</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Open the AI Assistant page for more help after the main analysis report is ready.
          </Typography>
          <Button variant="contained" onClick={onGetMoreInformation}>
            Get More Information
          </Button>
        </Box>
      </Stack>
    </Card>
  );
}

export default function AnalyzePage() {
  const navigate = useNavigate();
  const { setAnalysisResult, setSelectedProduct, showSnackbar } = useAppContext();
  const [form, setForm] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const prompt = useMemo(
    () => `You are a food waste management expert for the Indian agricultural market.
Analyze the food item details and respond ONLY in valid JSON.

Food: ${form.foodName}
Category: ${form.category}
Quantity: ${form.quantity} kg
Condition: ${form.condition}
Shelf life left: ${form.shelfLife}

Return:
{
  "directSale": true,
  "directSaleNote": "",
  "processingOptions": ["", "", ""],
  "urgencyLevel": "medium",
  "estimatedValue": { "min": 0, "max": 0, "currency": "INR" },
  "recommendedSteps": ["", "", ""],
  "safetyNotes": "",
  "aiAnalysis": {
    "overview": "",
    "actionWindow": "",
    "bestChannel": "",
    "profitFocus": "",
    "liveReport": ""
  }
}`,
    [form],
  );

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);

    try {
      let nextResult: AnalysisResult;

      try {
        const response = await requestOpenRouter(
          'Return valid JSON only for FoodSave AI analysis.',
          prompt,
        );
        nextResult = JSON.parse(sanitizeJson(response)) as AnalysisResult;
      } catch {
        nextResult = buildFallbackResult(form);
      }

      setResult(nextResult);
      setAnalysisResult(nextResult);
      setSelectedProduct(nextResult.directSale ? 'Fresh Produce' : 'Juice');
      showSnackbar('success', 'Analysis complete!');
    } catch {
      const fallback = buildFallbackResult(form);
      setResult(fallback);
      setAnalysisResult(fallback);
      setSelectedProduct(fallback.directSale ? 'Fresh Produce' : 'Juice');
      showSnackbar('error', 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ px: { xs: 2, md: 4 }, py: 4 }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 100%)',
          p: { xs: 3, md: 5 },
          borderRadius: 4,
          mb: 4,
        }}
      >
        <Typography variant="h2" sx={{ color: '#D8F3DC', mb: 1 }}>
          Analyze Your Food Waste
        </Typography>
        <Typography variant="body2" sx={{ color: '#74C69D' }}>
          Get AI-powered processing and profit recommendations
        </Typography>
      </Box>

      <Card elevation={0} sx={{ border: '1px solid #E7E0D8', borderRadius: 4, p: { xs: 2, md: 4 }, mb: 4 }}>
        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Food Name"
                placeholder="e.g. Apple, Mango, Tomato"
                value={form.foodName}
                onChange={(event) => setForm((prev) => ({ ...prev, foodName: event.target.value }))}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth required>
                <InputLabel>Category</InputLabel>
                <Select
                  label="Category"
                  value={form.category}
                  onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
                >
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Quantity"
                value={form.quantity}
                onChange={(event) => setForm((prev) => ({ ...prev, quantity: event.target.value }))}
                required
                InputProps={{ endAdornment: <Typography sx={{ color: 'text.secondary' }}>kg</Typography> }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Condition
              </Typography>
              <ToggleButtonGroup
                exclusive
                fullWidth
                value={form.condition}
                onChange={(_, value: FormState['condition'] | null) => {
                  if (value) {
                    setForm((prev) => ({ ...prev, condition: value }));
                  }
                }}
              >
                {(['Fresh', 'Medium', 'Overripe', 'Damaged'] as const).map((condition) => (
                  <ToggleButton
                    key={condition}
                    value={condition}
                    sx={{ '&.Mui-selected': { bgcolor: '#D8F3DC', color: '#1B4332', borderColor: '#40916C' } }}
                  >
                    {condition}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth required>
                <InputLabel>Shelf Life Left</InputLabel>
                <Select
                  label="Shelf Life Left"
                  value={form.shelfLife}
                  onChange={(event) => setForm((prev) => ({ ...prev, shelfLife: event.target.value }))}
                >
                  {['1 day', '2-3 days', '1 week', '2 weeks'].map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <Button type="submit" variant="contained" fullWidth size="large" disabled={loading}>
                {loading ? <CircularProgress size={20} sx={{ color: '#FFFFFF' }} /> : 'Analyze & Get Recommendations'}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Card>

      {result && <ResultCard result={result} onGetMoreInformation={() => navigate('/assistant')} />}
    </Box>
  );
}
