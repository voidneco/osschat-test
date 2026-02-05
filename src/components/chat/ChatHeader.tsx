'use client';

import { Paper, Typography } from "@mui/material";
import { alpha } from '@mui/material/styles';

export default function ChatHeader() {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 2,
                backgroundColor: alpha('#00151a', 0.8),
                backdropFilter: 'blur(10px)',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1.5,
                zIndex: 10
            }}
        >
            <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 1, color: 'white' }}>
                OSSchat <span style={{ opacity: 0.5, fontWeight: 300 }}>Asystent</span>
            </Typography>
        </Paper>
    );
}