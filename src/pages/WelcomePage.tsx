import {
  Box,
  Button,
  Card,
  Chip,
  Grid,
  Link,
  Stack,
  Typography,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/esm/ArrowForward';
import EmailIcon from '@mui/icons-material/esm/Email';
import PsychologyIcon from '@mui/icons-material/esm/Psychology';
import RecyclingIcon from '@mui/icons-material/esm/Recycling';
import AddShoppingCartIcon from '@mui/icons-material/esm/AddShoppingCart';
import { useNavigate } from 'react-router-dom';

const steps = [
  {
    title: '1. Analyze Food Condition',
    description:
      'Enter your food item details so FoodSave AI can check condition, urgency, and the best recovery path.',
    icon: <PsychologyIcon sx={{ color: '#1B4332', fontSize: 28 }} />,
  },
  {
    title: '2. Recover More Value',
    description:
      'We suggest ideas like fresh sale, juice, pickle, powder, compost, or feed based on your food quality.',
    icon: <RecyclingIcon sx={{ color: '#1B4332', fontSize: 28 }} />,
  },
  {
    title: '3. Connect With Buyers',
    description:
      'After analysis, you can move into buyer discovery and find nearby businesses that match your product.',
    icon: <AddShoppingCartIcon sx={{ color: '#1B4332', fontSize: 28 }} />,
  },
];

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: 'calc(100vh - 64px)', px: { xs: 2, md: 4 }, py: { xs: 3, md: 5 } }}>
      <Card
        elevation={0}
        sx={{
          p: { xs: 3, md: 5 },
          borderRadius: 6,
          border: '1px solid #D8E8DB',
          background:
            'radial-gradient(circle at top right, rgba(116,198,157,0.20), transparent 30%), linear-gradient(135deg, #F8FCF8 0%, #EEF8F0 45%, #D8F3DC 100%)',
        }}
      >
        <Chip label="Welcome to FoodSave AI" sx={{ bgcolor: '#1B4332', color: '#FFFFFF', mb: 2 }} />
        <Typography variant="h2" sx={{ mb: 1.5, maxWidth: 720 }}>
          Welcome to FoodSave AI
        </Typography>
        <Typography variant="body1" sx={{ maxWidth: 760, color: '#2A3B32', mb: 4 }}>
          Our idea is simple: help people reduce food waste, recover more value from available produce,
          and turn every usable batch into a smart selling opportunity. You will start by analyzing the
          food item, then get recovery guidance, and finally connect with the right buyers.
        </Typography>

        <Grid container spacing={2.5} sx={{ mb: 5 }}>
          {steps.map((step) => (
            <Grid key={step.title} item xs={12} md={4}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  p: 3,
                  borderRadius: 4,
                  bgcolor: 'rgba(255,255,255,0.82)',
                  border: '1px solid rgba(64,145,108,0.18)',
                }}
              >
                <Stack spacing={1.5}>
                  <Box>{step.icon}</Box>
                  <Typography variant="h5">{step.title}</Typography>
                  <Typography variant="body2" sx={{ color: '#4A5C52' }}>
                    {step.description}
                  </Typography>
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ display: 'grid', placeItems: 'center', mb: 5 }}>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate('/analyze')}
            sx={{
              px: 4.5,
              py: 1.5,
              fontSize: '1rem',
              borderRadius: 999,
              background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 100%)',
            }}
          >
            Get Started
          </Button>
        </Box>

        <Card
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 3 },
            borderRadius: 4,
            bgcolor: 'rgba(255,255,255,0.72)',
            border: '1px solid rgba(64,145,108,0.14)',
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12} md={3}>
              <Typography variant="h6" sx={{ mb: 1 }}>About</Typography>
              <Typography variant="body2" sx={{ color: '#4A5C52' }}>
                FoodSave AI helps users analyze extra food, choose recovery options, and reach buyers faster.
              </Typography>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="h6" sx={{ mb: 1 }}>Privacy Policy</Typography>
              <Typography variant="body2" sx={{ color: '#4A5C52' }}>
                We focus on using your entered food details only to support your workflow inside the app.
              </Typography>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="h6" sx={{ mb: 1 }}>Terms</Typography>
              <Typography variant="body2" sx={{ color: '#4A5C52' }}>
                Use recommendations as planning support and confirm pricing, quality, and safety before selling.
              </Typography>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="h6" sx={{ mb: 1 }}>Help</Typography>
              <Stack direction="row" spacing={1} alignItems="center">
                <EmailIcon sx={{ color: '#2D6A4F', fontSize: 20 }} />
                <Link href="mailto:help@foodsaveai.in" underline="hover" sx={{ fontWeight: 700, color: '#1B4332' }}>
                  help@foodsaveai.in
                </Link>
              </Stack>
              <Typography variant="body2" sx={{ color: '#4A5C52', mt: 1 }}>
                Contact us anytime for support, onboarding, or guidance.
              </Typography>
            </Grid>
          </Grid>
        </Card>
      </Card>
    </Box>
  );
}
