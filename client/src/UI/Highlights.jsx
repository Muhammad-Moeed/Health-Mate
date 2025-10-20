import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import PsychologyIcon from '@mui/icons-material/Psychology';
import LanguageIcon from '@mui/icons-material/Language';
import TimelineIcon from '@mui/icons-material/Timeline';
import SecurityIcon from '@mui/icons-material/Security';
import FavoriteIcon from '@mui/icons-material/Favorite';

const items = [
  {
    icon: <PsychologyIcon />,
    title: 'AI-Powered Analysis',
    description:
      'Get intelligent analysis of your medical reports using advanced AI technology. Understand your health data in simple, clear language.',
  },
  {
    icon: <LanguageIcon />,
    title: 'Bilingual Support',
    description:
      'Receive health insights in both English and Roman Urdu, making medical information accessible to everyone.',
  },
  {
    icon: <HealthAndSafetyIcon />,
    title: 'Comprehensive Health Tracking',
    description:
      'Track your vitals, medical reports, and health timeline all in one place. Monitor your health journey effortlessly.',
  },
  {
    icon: <TimelineIcon />,
    title: 'Medical Timeline',
    description:
      'View your complete health history with a chronological timeline of all your medical reports and vital measurements.',
  },
  {
    icon: <SecurityIcon />,
    title: 'Secure & Private',
    description:
      'Your health data is encrypted and stored securely. We prioritize your privacy and data protection above all.',
  },
  {
    icon: <FavoriteIcon />,
    title: 'Personalized Insights',
    description:
      'Get personalized dietary recommendations, home remedies, and questions to ask your doctor based on your specific health data.',
  },
];

export default function Highlights() {
  return (
    <Box
      id="highlights"
      sx={{
        pt: { xs: 4, sm: 12 },
        pb: { xs: 8, sm: 16 },
        color: 'white',
        bgcolor: 'grey.900',
      }}
    >
      <Container
        sx={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: { xs: 3, sm: 6 },
        }}
      >
        <Box
          sx={{
            width: { sm: '100%', md: '60%' },
            textAlign: { sm: 'left', md: 'center' },
          }}
        >
          <Typography component="h2" variant="h4" gutterBottom>
            Why Choose HealthMate?
          </Typography>
          <Typography variant="body1" sx={{ color: 'grey.400' }}>
            Experience the future of personal healthcare with AI-powered analysis, bilingual support,
            comprehensive tracking, and personalized insights. Your health companion that understands you.
          </Typography>
        </Box>
        <Grid container spacing={2}>
          {items.map((item, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <Stack
                direction="column"
                component={Card}
                spacing={1}
                useFlexGap
                sx={{
                  color: 'inherit',
                  p: 3,
                  height: '100%',
                  borderColor: 'hsla(220, 25%, 25%, 0.3)',
                  backgroundColor: 'grey.800',
                }}
              >
                <Box sx={{ opacity: '50%' }}>{item.icon}</Box>
                <div>
                  <Typography gutterBottom sx={{ fontWeight: 'medium' }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'grey.400' }}>
                    {item.description}
                  </Typography>
                </div>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}