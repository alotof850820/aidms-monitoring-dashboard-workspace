import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';

type ChartErrorProps = {
  message: string;
  height?: number;
};

export function ChartError({ message, height = 260 }: ChartErrorProps) {
  return (
    <Box
      sx={{
        alignItems: 'center',
        display: 'flex',
        minHeight: height,
        width: '100%'
      }}
    >
      <Alert severity="error" sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Box>
  );
}
